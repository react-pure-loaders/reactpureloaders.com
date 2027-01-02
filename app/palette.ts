type Rgb = [number, number, number];

/** The logo's spectrum, clockwise from its left edge. Reds and blues are deepened for legibility. */
const STOPS: Rgb[] = [
  [214, 14, 40],
  [240, 90, 10],
  [255, 176, 0],
  [250, 226, 0],
  [110, 204, 10],
  [0, 140, 62],
  [0, 124, 190],
  [4, 55, 156],
  [92, 0, 135],
  [207, 0, 127],
];

const DARK = '#000515';
const LIGHT = '#ffffff';

const toHex = (rgb: Rgb) =>
  `#${rgb.map((channel) => Math.round(channel).toString(16).padStart(2, '0')).join('')}`;

function luminance(rgb: Rgb) {
  const [r, g, b] = rgb.map((channel) => {
    const c = channel / 255;
    return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

const legibleOn = (rgb: Rgb) => (luminance(rgb) > 0.183 ? DARK : LIGHT);

/** The more legible backdrop for a `#rrggbb` color. */
export const contrasting = (hex: string) =>
  legibleOn([1, 3, 5].map((start) => Number.parseInt(hex.slice(start, start + 2), 16)) as Rgb);

/** Background for item `index` of `count` along the spectrum, and the more legible ink on it. */
export function spectrum(index: number, count: number) {
  const position = (index / (count - 1)) * (STOPS.length - 1);
  const from = Math.min(Math.floor(position), STOPS.length - 2);
  const mix = position - from;
  const rgb = STOPS[from].map((c, i) => c + (STOPS[from + 1][i] - c) * mix) as Rgb;
  return { background: toHex(rgb), ink: legibleOn(rgb) };
}
