import type { Metadata, Viewport } from 'next';
import { Encode_Sans } from 'next/font/google';
import type { ReactNode } from 'react';
import './globals.css';

const encodeSans = Encode_Sans({ subsets: ['latin'], axes: ['wdth'], variable: '--font-encode' });

// The deploy workflow sets both from the repository's Pages settings. GitHub reports a custom domain
// as http until it has its own certificate for it, but js.org always serves https.
const origin = process.env.SITE_ORIGIN?.replace(/^http:/, 'https:') || 'http://localhost:3000';
const home = `${process.env.BASE_PATH ?? ''}/`;

const title = 'React Pure Loaders';
const description =
  '32 lightweight, pure CSS loading animations for React. Preview each one, pick a color and copy the code.';

export const metadata: Metadata = {
  metadataBase: new URL(origin),
  title,
  description,
  alternates: { canonical: home },
  openGraph: { title, description, url: home, type: 'website' },
};

export const viewport: Viewport = { themeColor: '#04379c' };

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={encodeSans.variable}>
      <body>{children}</body>
    </html>
  );
}
