'use client';

import { Fragment, useEffect, useState, useSyncExternalStore } from 'react';
import * as loaders from 'react-pure-loaders';
import { contrasting, spectrum } from './palette';
import { usage } from './release';

type LoaderName = keyof typeof loaders;

const NAMES = Object.keys(loaders) as LoaderName[];
const TILES = NAMES.map((name, index) => ({ name, ...spectrum(index, NAMES.length) }));

const REDUCED_MOTION = '(prefers-reduced-motion: reduce)';
const subscribeToMotion = (onChange: () => void) => {
  const query = window.matchMedia(REDUCED_MOTION);
  query.addEventListener('change', onChange);
  return () => query.removeEventListener('change', onChange);
};
const useReducedMotion = () =>
  useSyncExternalStore(
    subscribeToMotion,
    () => window.matchMedia(REDUCED_MOTION).matches,
    () => false,
  );

/**
 * Some loaders are invisible in their first frame, so one chosen while the gallery is paused skips
 * ahead to a frame worth showing.
 */
const showStillFrame = (element: HTMLElement | null) => {
  if (!element?.closest('[data-paused="true"]')) return;
  for (const animation of element.getAnimations({ subtree: true })) animation.currentTime = 300;
};

/** Hidden from assistive technology: these are samples, so nothing on the page is really loading. */
function Loader({ name, color }: { name: LoaderName; color: string }) {
  // biome-ignore lint/performance/noDynamicNamespaceImportAccess: this page shows every loader
  const Component = loaders[name];
  return <Component ref={showStillFrame} color={color} aria-hidden />;
}

function CopyButton({ text }: { text: string }) {
  const [status, setStatus] = useState<'idle' | 'copied' | 'failed'>('idle');

  useEffect(() => {
    if (status === 'idle') return;
    const timer = setTimeout(() => setStatus('idle'), 2000);
    return () => clearTimeout(timer);
  }, [status]);

  const copy = () =>
    navigator.clipboard.writeText(text).then(
      () => setStatus('copied'),
      () => setStatus('failed'),
    );

  return (
    <button type="button" className="button" onClick={copy}>
      <span aria-live="polite">
        {{ idle: 'Copy code', copied: 'Copied', failed: 'Select the code to copy it' }[status]}
      </span>
    </button>
  );
}

export function Gallery() {
  const [selected, setSelected] = useState<LoaderName>('Pacman');
  const [customColor, setCustomColor] = useState<string>();
  const [pausedByUser, setPausedByUser] = useState<boolean>();
  const reducedMotion = useReducedMotion();
  const paused = pausedByUser ?? reducedMotion;

  const tile = TILES.find(({ name }) => name === selected) ?? TILES[0];
  const color = customColor ?? tile.ink;
  const code = usage(selected, color);

  return (
    <div className="gallery" data-paused={paused}>
      <section className="detail" aria-labelledby="detail-name">
        <div
          className="stage"
          style={{ background: customColor ? contrasting(customColor) : tile.background }}
        >
          <Loader key={selected} name={selected} color={color} />
        </div>
        <div className="detail-body">
          <h2 id="detail-name">{selected}</h2>
          <pre>
            <code>{code}</code>
          </pre>
          <div className="controls">
            <CopyButton text={code} />
            <label>
              <span className="label-text">Color</span>
              <input
                type="color"
                value={color}
                onChange={(event) => setCustomColor(event.target.value)}
              />
            </label>
            <button type="button" className="link" onClick={() => setPausedByUser(!paused)}>
              {paused ? 'Play all' : 'Pause all'}
            </button>
          </div>
        </div>
      </section>

      <ul className="wall" aria-label="Loaders">
        {TILES.map(({ name, background, ink }) => (
          <li key={name}>
            <button
              type="button"
              aria-pressed={name === selected}
              style={{ background, color: ink }}
              onClick={() => setSelected(name)}
            >
              <span className="preview" aria-hidden="true">
                <Loader name={name} color={ink} />
              </span>
              <span>
                {name.split(/(?=[A-Z])/).map((word) => (
                  <Fragment key={word}>
                    <wbr />
                    {word}
                  </Fragment>
                ))}
              </span>
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
