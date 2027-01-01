import Image from 'next/image';
import { Gallery } from './gallery';
import mark from './icon.png';

const REPOSITORY = 'https://github.com/react-pure-loaders/react-pure-loaders';

// 3.x needs Emotion 10. From 4.0.0 on this becomes `react-pure-loaders @emotion/react`.
const INSTALL = 'npm install react-pure-loaders @emotion/core@10';

export default function Home() {
  return (
    <>
      <header className="site-header">
        <p className="brand">
          <Image src={mark} alt="" width={40} height={40} priority />
          React Pure Loaders
        </p>
        <nav aria-label="Project">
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
            <h2>Install</h2>
            <pre>
              <code>{INSTALL}</code>
            </pre>
            <p>
              Styles come from Emotion, which the package expects your project to provide. Version
              10 is required.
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
            <p>Every loader takes the same two.</p>
            <dl>
              <dt>
                <code>loading</code>
              </dt>
              <dd>Boolean. The loader shows while this is true and renders nothing otherwise.</dd>
              <dt>
                <code>color</code>
              </dt>
              <dd>Any CSS color. White by default, so set it on light backgrounds.</dd>
            </dl>
          </section>

          <section>
            <h2>Contribute</h2>
            <p>
              Report a bug or add a loader in the <a href={REPOSITORY}>package repository</a>. This
              site has{' '}
              <a href="https://github.com/react-pure-loaders/reactpureloaders.com">its own</a>.
            </p>
          </section>
        </div>
      </main>

      <footer>Released under the MIT License.</footer>
    </>
  );
}
