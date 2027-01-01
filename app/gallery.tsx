'use client';

import { Fragment, memo, useEffect, useState, useSyncExternalStore } from 'react';
import * as loaders from 'react-pure-loaders';
import { spectrum } from './palette';

type LoaderName = keyof typeof loaders;

const NAMES = Object.keys(loaders) as LoaderName[];
const TILES = NAMES.map((name, index) => ({ name, ...spectrum(index, NAMES.length) }));

const subscribe = () => () => {};
const useHydrated = () =>
  useSyncExternalStore(
    subscribe,
    () => true,
    () => false,
  );

/**
 * react-pure-loaders 3.x picks random timings while rendering, which breaks hydration and restarts
 * the animation on every re-render. Rendering in the browser only, memoized, avoids both.
 * Fixed in 4.0.0, where this wrapper can go.
 */
const Loader = memo(function Loader({ name, color }: { name: LoaderName; color: string }) {
  // biome-ignore lint/performance/noDynamicNamespaceImportAccess: this page shows every loader
  const Component = loaders[name];
  return useHydrated() ? <Component loading color={color} /> : null;
});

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
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    setPaused(window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  }, []);

  const tile = TILES.find(({ name }) => name === selected) ?? TILES[0];
  const color = customColor ?? tile.ink;
  const code = `import { ${selected} } from 'react-pure-loaders';\n\n<${selected} color="${color}" />`;

  return (
    <div className="gallery" data-paused={paused}>
      <section className="detail" aria-labelledby="detail-name">
        <div className="stage" style={{ background: tile.background }}>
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
              Color
              <input
                type="color"
                value={color}
                onChange={(event) => setCustomColor(event.target.value)}
              />
            </label>
            <button type="button" className="link" onClick={() => setPaused(!paused)}>
              {paused ? 'Play animations' : 'Pause animations'}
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
