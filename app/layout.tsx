import type { Metadata, Viewport } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Clinică stomatologică: consultații, implanturi, ortodonție',
  description: 'Clinică stomatologică pentru adulți și copii: consultații, igienizare, implanturi, ortodonție și urgențe. Vezi tarifele și programează-te.',
  openGraph: { type: 'website', locale: 'ro_RO', title: 'Clinică stomatologică', description: 'Plan de tratament și costuri spuse înainte. Programează-te online.' },
  twitter: { card: 'summary_large_image' },
};

export const viewport: Viewport = { width: 'device-width', initialScale: 1, themeColor: '#155dfc' };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ro" data-scroll-behavior="smooth">
      <head>
        <meta property="og:image" content="og.jpg" />
        {/* eslint-disable-next-line @next/next/no-sync-scripts */}
        <script src="config.js" />
        {/* eslint-disable-next-line @next/next/no-sync-scripts */}
        <script src="comun.js" />
      </head>
      <body>{children}</body>
    </html>
  );
}
