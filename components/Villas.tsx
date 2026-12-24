'use client';
import Link from 'next/link';
import { useState } from 'react';
import { short } from '@/lib/format';
import { areas, villas } from '@/lib/villas';
import { Arrow } from './Icons';
import Elevation from './Elevation';

/** The three villa designs as an index; pick one and the elevation redraws itself. */
export default function Villas() {
  const [n, setN] = useState(0);
  const v = villas[n], a = areas(v);
  return (
    <div className="villas">
      <div>
        <div className="vlist" role="tablist" aria-label="Villa design">
          {villas.map((x, i) => (
            <button key={x.code} role="tab" aria-selected={i === n} onClick={() => setN(i)} className="vrow">
              <span className="code">{x.code}</span>
              <span className="nm">{x.name}</span>
              <span className="vm">{x.bhk}</span>
            </button>
          ))}
        </div>
        <div key={v.code} className="vinfo fade-in">
          <p>{v.line}</p>
          <dl className="pairs">
            {[['Home', v.bhk], ['Plot', `${v.plot} sq yd`], ['Built-up', `${a.built.toLocaleString('en-IN')} sq ft`], ['Price from', short(v.price)]].map(([k, val]) => (
              <div key={k}><dt>{k}</dt><dd>{val}</dd></div>
            ))}
          </dl>
          <div className="mt-8 flex flex-wrap items-center gap-x-7 gap-y-4 max-lg:justify-center max-sm:flex-col">
            <Link href={`/villas/${v.slug}`} className="button dark max-sm:w-full"><span>Plans and details</span><Arrow /></Link>
            <Link href="#plans" className="ask">See floor plans</Link>
          </div>
        </div>
      </div>
      <div className="sheet-art">
        <div>
          <Elevation key={v.slug} v={v} live />
          <p><span>South elevation · Villa {v.code}, {v.name}</span><span>A-20{n + 1}</span></p>
        </div>
      </div>
    </div>
  );
}
