/**
 * Everything on the site that depends on the published react-pure-loaders version, apart from the
 * dependencies in package.json.
 */
export const INSTALL = 'npm install react-pure-loaders @emotion/react';

export const INSTALL_NOTE =
  'You need React 18 or later. Styles come from Emotion, which your project has to provide.';

export const LOADING_NOTE = 'Boolean, true by default. Set it to false to render nothing.';

export const COLOR_NOTE =
  'Any CSS color. By default, the loader matches the color of the text around it.';

/** The code that renders one loader. */
export const usage = (name: string, color: string) => `import { ${name} } from 'react-pure-loaders';

<${name} color="${color}" />`;
