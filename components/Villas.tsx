'use client';
import Link from 'next/link';
import { useState } from 'react';
import { short } from '@/lib/format';
import { areas, villas } from '@/lib/villas';
import { Arrow } from './Icons';
import Elevation from './Elevation';

/** Three villa designs: pick one, the elevation redraws itself and the sun can be moved. */
export default function Villas() {
  const [n, setN] = useState(0);
  const v = villas[n], a = areas(v);
  return (
    <div className="grid items-center gap-8 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.4fr)] lg:gap-14">
      <div>
        <div className="flex border-b-2 border-line max-lg:grid max-lg:grid-cols-3 max-lg:gap-1 max-lg:rounded-full max-lg:border-0 max-lg:bg-white max-lg:p-1" role="tablist" aria-label="Villa design">
          {villas.map((x, i) => (
            <button key={x.code} role="tab" aria-selected={i === n} onClick={() => setN(i)}
              className="relative -mb-0.5 flex-1 border-b-2 border-transparent pb-3 text-left font-display text-[19px] font-semibold text-quiet transition-colors aria-selected:border-signal aria-selected:text-ink max-lg:m-0 max-lg:h-11 max-lg:rounded-full max-lg:border-0 max-lg:pb-0 max-lg:text-center max-lg:text-[17px] max-lg:aria-selected:bg-ink max-lg:aria-selected:text-white">
              Villa {x.code}
            </button>
          ))}
        </div>
        <div key={v.code} className="fade-in max-lg:text-center">
          <h3 className="mt-6 font-display text-[clamp(26px,2.4vw,34px)] leading-tight tracking-[-0.02em]">{v.name}</h3>
          <p className="mt-3 max-lg:mx-auto max-lg:max-w-[440px]">{v.line}</p>
          <dl className="mt-6 grid grid-cols-2 border-t border-line max-lg:gap-2 max-lg:border-0">
            {[['Home', v.bhk], ['Plot', `${v.plot} sq yd`], ['Built-up', `${a.built.toLocaleString('en-IN')} sq ft`], ['Price from', short(v.price)]].map(([k, val], i) => (
              <div key={k} className={`border-b border-line py-3 ${i % 2 ? 'pl-4' : 'pr-4'} max-lg:rounded-[18px] max-lg:border-0 max-lg:bg-white max-lg:px-3`}><dt className="text-[14px] text-quiet">{k}</dt><dd className="mt-0.5 font-semibold">{val}</dd></div>
            ))}
          </dl>
          <div className="mt-7 flex flex-wrap items-center gap-x-7 gap-y-4 max-lg:justify-center max-sm:flex-col">
            <Link href={`/villas/${v.slug}`} className="button max-sm:w-full max-sm:justify-center"><span>Plans and details</span><Arrow /></Link>
            <Link href="#plans" className="ask">See floor plans</Link>
          </div>
        </div>
      </div>
      <div className="sheet-art">
        <div>
          <Elevation key={v.slug} v={v} live />
          <p><span>South elevation · Villa {v.code}</span><span>A-20{n + 1}</span></p>
        </div>
      </div>
    </div>
  );
}
