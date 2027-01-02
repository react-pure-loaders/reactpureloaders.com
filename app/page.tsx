import Image from 'next/image';
import { Gallery } from './gallery';
import mark from './icon.png';
import { COLOR_NOTE, INSTALL, INSTALL_NOTE, LOADING_NOTE } from './release';

const REPOSITORY = 'https://github.com/react-pure-loaders/react-pure-loaders';

export default function Home() {
  return (
    <>
      <header className="site-header">
        <p className="brand">
          <Image src={mark} alt="" width={40} height={40} priority />
          React Pure Loaders
        </p>
        <nav aria-label="Project">
          <a href="#install">Install</a>
          <a href={REPOSITORY}>GitHub</a>
          <a href="https://www.npmjs.com/package/react-pure-loaders">npm</a>
        </nav>
      </header>

      <main>
        <div className="intro">
          <h1>32 loading animations for React</h1>
          <p>
            Each one is a single component drawn entirely in CSS, with no images and no JavaScript
            timers. Choose a loader to get its code.
          </p>
        </div>

        <Gallery />

        <div className="docs">
          <section>
            <h2 id="install">Install</h2>
            <pre>
              <code>{INSTALL}</code>
            </pre>
            <p>{INSTALL_NOTE}</p>
            <p>
              Upgrading from version 3? Read the{' '}
              <a href={`${REPOSITORY}/blob/master/MIGRATION.md`}>migration guide</a>.
            </p>
          </section>

          <section>
            <h2>Show it while you wait</h2>
            <pre>
              <code>{`import { useState } from 'react';
import { BallBeat } from 'react-pure-loaders';

function Example() {
  const [loading, setLoading] = useState(true);

  return <BallBeat color="#04379c" loading={loading} />;
}`}</code>
            </pre>
          </section>

          <section>
            <h2>Props</h2>
            <p>
              Every loader takes these two, plus any attribute of a <code>div</code>, such as{' '}
              <code>className</code>. Screen readers announce “Loading” unless you set your own{' '}
              <code>aria-label</code>.
            </p>
            <dl>
              <dt>
                <code>loading</code>
              </dt>
              <dd>{LOADING_NOTE}</dd>
              <dt>
                <code>color</code>
              </dt>
              <dd>{COLOR_NOTE}</dd>
            </dl>
          </section>

          <section>
            <h2>Contribute</h2>
            <p>
              Report a bug or add a loader in the <a href={REPOSITORY}>package repository</a>. This
              site has{' '}
              <a href="https://github.com/react-pure-loaders/react-pure-loaders.js.org">its own</a>.
            </p>
          </section>
        </div>
      </main>

      <footer>Released under the MIT License.</footer>
    </>
  );
}
