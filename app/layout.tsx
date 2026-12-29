import type { Metadata, Viewport } from 'next';
import Link from 'next/link';
import type { ReactNode } from 'react';
import { preload } from 'react-dom';
import './globals.css';
import Header from '@/components/Header';
import { BrandName, Logo } from '@/components/Icons';
import { nav, site } from '@/lib/site';
import { villas } from '@/lib/villas';

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: `${site.short}: homes, plots and offices`, template: `%s | ${site.short}` },
  applicationName: site.short,
  openGraph: { siteName: site.name, type: 'website', locale: 'en_IN' },
  description: 'Flats, villas, plots, offices and shops to buy or rent, with every title checked. We also design and build villas on your plot.',
};

export const viewport: Viewport = { themeColor: '#ffffff', viewportFit: 'cover' };

export default function RootLayout({ children }: { children: ReactNode }) {
  for (const font of ['bricolage-grotesque', 'figtree']) preload(`/fonts/${font}.woff2`, { as: 'font', type: 'font/woff2', crossOrigin: 'anonymous' });
  return (
    <html lang="en-IN">
      <body suppressHydrationWarning>
        <a href="#main" className="skip">Skip to content</a>
        <Header />
        <main id="main">{children}</main>
        <footer className="foot">
          <div className="wrap">
            <div className="ftop">
              <Link className="fbrand" href="/" aria-label={`${site.name}, home`}><span className="plate"><Logo /></span><BrandName /></Link>
              <nav aria-label="Footer">
                {nav.map(([label, href]) => <Link key={label} href={href}>{label}</Link>)}
              </nav>
            </div>
            <nav className="fvillas" aria-label="Villa designs">
              {villas.map((v) => <Link key={v.slug} href={`/villas/${v.slug}`}>Villa {v.code}, {v.name}</Link>)}
            </nav>
            <p className="fine">© {new Date().getFullYear()} {site.name}. {site.rera}. Drawings are indicative; prices are asking prices and can change.</p>
          </div>
        </footer>
      </body>
    </html>
  );
}
