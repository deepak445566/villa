import type { SVGProps } from 'react';
import { site } from '@/lib/site';

// Line icons on a 60 by 60 grid.
const shapes = {
  home: 'M5 28 30 7l25 21M12 23v30h36V23M24 53V36h12v17',
  key: 'M22 8a14 14 0 1 1 0 28 14 14 0 0 1 0-28ZM17 18a4 4 0 1 1 0 8 4 4 0 0 1 0-8ZM32 32l22 22M44 44l-6 6M50 50l-5 5',
  tag: 'M4 6v20l30 30 22-22L26 4H6a2 2 0 0 0-2 2ZM16 14a3 3 0 1 1 0 6 3 3 0 0 1 0-6Z',
  building: 'M10 56V6h26v50M36 22h14v34M4 56h52M17 14h4M27 14h2M17 24h4M27 24h2M17 34h4M27 34h2M17 44h4M27 44h2M42 32h2M42 42h2',
  villa: 'M3 56h54M8 56V30h22v26M30 56V20l22-6v42M4 30h30M26 14l30-8M14 56V44h10v12M36 30h10v8H36ZM36 44h10v8H36Z',
  bank: 'M4 22 30 6l26 16ZM4 54h52M8 50h44M12 26v20M24 26v20M36 26v20M48 26v20',
  doc: 'M12 4h26l12 12v40H12ZM38 4v12h12M20 28h22M20 36h22M20 44h14',
  search: 'M26 6a20 20 0 1 1 0 40 20 20 0 0 1 0-40ZM40 40l16 16',
  bed: 'M4 46V14M4 36h52v10M56 36V30a6 6 0 0 0-6-6H26v12M10 24a5 5 0 1 1 10 0 5 5 0 0 1-10 0Z',
  bath: 'M4 30h52v6a14 14 0 0 1-14 14H18A14 14 0 0 1 4 36ZM12 30V12a6 6 0 0 1 12 0M14 50l-4 6M46 50l4 6',
  area: 'M6 6h48v48H6ZM6 18h8M6 30h12M6 42h8M18 6v8M30 6v12M42 6v8',
  pin: 'M30 56S10 36 10 22a20 20 0 0 1 40 0c0 14-20 34-20 34ZM30 14a8 8 0 1 1 0 16 8 8 0 0 1 0-16Z',
  phone: 'M14 4h10l4 14-7 5c3 7 9 13 16 16l5-7 14 4v10c0 4-3 6-6 6C27 52 8 33 8 10c0-3 2-6 6-6Z',
  arrow: 'M4 30h50M36 12l18 18-18 18',
  up: 'M10 50 50 10M20 10h30v30',
  down: 'M14 22l16 16 16-16',
  send: 'M55 5 26 34M55 5 37 55 26 34 5 23Z',
  help: 'M30 4a26 26 0 1 1 0 52 26 26 0 0 1 0-52ZM22 23c0-5 4-8 8-8s8 3 8 7c0 6-8 6-8 13M30 43v1',
  grid: 'M2 2h24v24H2ZM34 2h24v24H34ZM2 34h24v24H2ZM34 34h24v24H34Z',
  pause: 'M18 10v40M42 10v40',
  play: 'M16 8v44l36-22Z',
} as const;

export type IconName = keyof typeof shapes;

export default function Icon({ name, size = 60, weight = 2.5, ...rest }: { name: IconName; size?: number; weight?: number } & SVGProps<SVGSVGElement>) {
  return (
    <svg width={size} height={size} viewBox="-1 -1 62 62" fill="none" stroke="currentColor" strokeWidth={weight} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...rest}>
      <path d={shapes[name]} />
    </svg>
  );
}

/** The arrow at the end of a .button; it slides on hover. */
export function Arrow() {
  return <svg className="go" width="25" height="18" viewBox="0 0 25 18" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M1.500 9h22M16.500 2l7 7-7 7" /></svg>;
}

/** The brand mark: only the round emblem from aayushmanbhava.com (transparent PNG), no wordmark or tagline. */
export function Logo() {
  // eslint-disable-next-line @next/next/no-img-element
  return <img className="logo" src="/brand/emblem.png" alt="" width={107} height={96} />;
}

/** The company name set beside the emblem: short name on top, "Private Limited" under it. */
export function BrandName() {
  return <span className="bname"><b>{site.short}</b><small>Private Limited</small></span>;
}
