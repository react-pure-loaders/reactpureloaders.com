import type { Metadata, Viewport } from 'next';
import { Encode_Sans } from 'next/font/google';
import type { ReactNode } from 'react';
import './globals.css';

const encodeSans = Encode_Sans({ subsets: ['latin'], axes: ['wdth'], variable: '--font-encode' });

const title = 'React Pure Loaders';
const description =
  '32 lightweight, pure CSS loading animations for React. Preview each one, pick a color and copy the code.';

export const metadata: Metadata = {
  metadataBase: new URL('https://react-pure-loaders.js.org'),
  title,
  description,
  alternates: { canonical: '/' },
  openGraph: { title, description, url: '/', type: 'website' },
};

export const viewport: Viewport = { themeColor: '#04379c' };

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={encodeSans.variable}>
      <body>{children}</body>
    </html>
  );
}
