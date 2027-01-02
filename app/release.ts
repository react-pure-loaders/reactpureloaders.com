/**
 * Everything on the site that depends on the published react-pure-loaders version, apart from the
 * dependencies in package.json.
 *
 * 3.0.1 needs Emotion 10, renders nothing unless `loading` is passed, and is white by default.
 */
export const EMOTION = '@emotion/core@10';

export const INSTALL = `npm install react-pure-loaders ${EMOTION}`;

export const INSTALL_NOTE =
  'Styles come from Emotion, which your project has to provide. Use version 10: with any other, importing the loaders fails.';

export const LOADING_NOTE =
  'Boolean. The loader shows while this is true. Always pass it: without it, nothing renders.';

export const COLOR_NOTE =
  'Any CSS color. White by default, so set it when the background is light.';

/** The code that renders one loader. */
export const usage = (name: string, color: string) => `import { ${name} } from 'react-pure-loaders';

<${name} loading color="${color}" />`;
