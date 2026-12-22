import type { Metadata, Viewport } from 'next';
import Link from 'next/link';
import type { ReactNode } from 'react';
import { preload } from 'react-dom';
import './globals.css';
import Header, { Tabs } from '@/components/Header';
import QuotePopup from '@/components/Quote';
import { Logo } from '@/components/Icons';
import { nav, site, tel } from '@/lib/site';
import { villas } from '@/lib/villas';

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: `${site.name}: homes, plots and offices`, template: `%s | ${site.name}` },
  description: 'Flats, villas, plots, offices and shops to buy or rent, with every title checked. We also design and build villas on your plot.',
};

export const viewport: Viewport = { themeColor: '#0b241f', viewportFit: 'cover' };

const columns: [string, [string, string][]][] = [
  ['Property', [['Flats to buy', '/#properties'], ['Homes to rent', '/#properties'], ['Plots', '/#site-plan'], ['Offices and shops', '/#properties']]],
  ['Villa designs', villas.map((v) => [`Villa ${v.code}, ${v.name}`, `/villas/${v.slug}`] as [string, string])],
  ['Company', nav.slice(4).concat([['Questions', '/#faqs'], ['Contact', '/#contact']])],
];

export default function RootLayout({ children }: { children: ReactNode }) {
  for (const font of ['anybody', 'instrument-sans']) preload(`/fonts/${font}.woff2`, { as: 'font', type: 'font/woff2', crossOrigin: 'anonymous' });
  return (
    <html lang="en-IN">
      <body>
        <a href="#main" className="skip">Skip to content</a>
        <Header />
        <main id="main">{children}</main>
        <footer>
          <div className="foot">
            <div className="foot-brand">
              <strong className="flex items-center gap-2.5"><Logo />{site.name}</strong>
              <address>
                <a href={tel}>{site.phone}</a>
                <a href={`mailto:${site.email}`}>{site.email}</a>
                <span>{site.office}</span>
              </address>
            </div>
            {columns.map(([title, links]) => (
              <nav key={title} aria-label={title}>
                <h2>{title}</h2>
                <ul>{links.map(([label, to]) => <li key={label}><Link href={to}>{label}</Link></li>)}</ul>
              </nav>
            ))}
          </div>
          <div className="legal">
            <p>© {new Date().getFullYear()} {site.name}. {site.rera}.</p>
            <p>Drawings are indicative. Prices are asking prices and can change.</p>
          </div>
        </footer>
        <Tabs />
        <QuotePopup />
      </body>
    </html>
  );
}
