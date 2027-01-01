import { cleanup, fireEvent, render, screen, within } from '@testing-library/react';
import { afterEach, beforeEach, expect, test, vi } from 'vitest';
import { Gallery } from '../app/gallery';

let reducedMotion = false;

beforeEach(() => {
  reducedMotion = false;
  vi.stubGlobal('matchMedia', () => ({ matches: reducedMotion }));
});

afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
});

const code = () => document.querySelector('pre')?.textContent;

test('shows every loader, animated', () => {
  render(<Gallery />);
  const tiles = within(screen.getByRole('list', { name: 'Loaders' })).getAllByRole('button');
  expect(tiles).toHaveLength(32);
  for (const tile of tiles) {
    expect(tile.querySelector('.preview')?.childElementCount, tile.textContent ?? '').toBe(1);
  }
});

test('choosing a loader shows its code', () => {
  render(<Gallery />);
  fireEvent.click(screen.getByRole('button', { name: 'LineScale' }));
  expect(screen.getByRole('heading', { name: 'LineScale' })).toBeTruthy();
  expect(code()).toContain("import { LineScale } from 'react-pure-loaders';");
});

test('a custom color is used in the code and kept between loaders', () => {
  render(<Gallery />);
  fireEvent.change(screen.getByLabelText('Color'), { target: { value: '#123abc' } });
  fireEvent.click(screen.getByRole('button', { name: 'SquareSpin' }));
  expect(code()).toContain('<SquareSpin color="#123abc" />');
});

test('copies the code', async () => {
  const writeText = vi.fn().mockResolvedValue(undefined);
  vi.stubGlobal('navigator', { clipboard: { writeText } });
  render(<Gallery />);
  fireEvent.click(screen.getByRole('button', { name: 'Copy code' }));
  expect(await screen.findByText('Copied')).toBeTruthy();
  expect(writeText).toHaveBeenCalledWith(code());
});

test('starts paused when reduced motion is preferred', () => {
  reducedMotion = true;
  render(<Gallery />);
  expect(screen.getByRole('button', { name: 'Play animations' })).toBeTruthy();
});
