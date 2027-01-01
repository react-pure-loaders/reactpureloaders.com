import type { NextConfig } from 'next';

const config: NextConfig = {
  output: 'export',
  // Empty on the custom domain, "/reactpureloaders.com" on github.io. Set by the deploy workflow.
  basePath: process.env.BASE_PATH ?? '',
  images: { unoptimized: true },
};

export default config;
