'use client';
import { useState, type CSSProperties } from 'react';
import { plots, type Plot } from '@/lib/content';
import { villas } from '@/lib/villas';
import { short } from '@/lib/format';
import { useInView } from './useInView';

const neems: [number, number, number][] = [[395, 200, 16], [450, 222, 20], [520, 196, 15], [600, 215, 18], [612, 268, 14], [560, 258, 12], [420, 262, 13], [500, 245, 11], [380, 320, 0]];

function enquire(about: string) {
  window.dispatchEvent(new CustomEvent('enquire', { detail: { about } }));
  document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
}

export default function SitePlan() {
  const [ref, seen] = useInView<HTMLDivElement>();
  const [type, setType] = useState<'all' | Plot['type']>('all');
  const [free, setFree] = useState(false);
  const [sel, setSel] = useState<Plot>(plots.find((p) => p.no === '07')!);
  const match = (p: Plot) => (type === 'all' || p.type === type) && (!free || p.status === 'available');
  const counts = { available: plots.filter((p) => p.status === 'available').length, booked: plots.filter((p) => p.status === 'booked').length, sold: plots.filter((p) => p.status === 'sold').length };
  const v = villas.find((x) => x.code === sel.type)!;
  const premium = sel.corner ? 1.04 : 1;

  return (
    <div ref={ref} className={`siteplan${seen ? ' on' : ''}`}>
      <div className="planbar">
        <div className="seg" aria-label="Villa type">
          {(['all', 'A', 'B', 'C'] as const).map((k) => <button key={k} aria-pressed={type === k} onClick={() => setType(k)}>{k === 'all' ? 'All types' : `Villa ${k}`}</button>)}
        </div>
        <label className="check"><input type="checkbox" checked={free} onChange={(e) => setFree(e.target.checked)} /> Available only</label>
        <ul className="legend">
          <li className="available">Available {counts.available}</li><li className="booked">Booked {counts.booked}</li><li className="sold">Sold {counts.sold}</li>
        </ul>
      </div>
      <div className="sitegrid">
        <p className="swipe">Swipe the map sideways to see all 32 plots</p>
        <div className="sitemap">
        <svg viewBox="0 0 1000 540" role="group" aria-label="Site plan with 32 plots">
          <defs>
            <pattern id="grass" width="12" height="12" patternUnits="userSpaceOnUse"><path d="M2 10l2-4 2 4M8 5l1.5-3 1.5 3" stroke="#a3ab8a" fill="none" strokeWidth="0.8" /></pattern>
          </defs>
          <rect x="20" y="20" width="960" height="480" className="boundary" />
          <rect x="40" y="130" width="920" height="40" className="road" />
          <rect x="40" y="350" width="920" height="40" className="road" />
          <rect x="320" y="170" width="40" height="180" className="road" />
          <rect x="640" y="170" width="40" height="180" className="road" />
          <rect x="450" y="390" width="100" height="110" className="road" />
          <path d="M40 150H960M40 370H960M340 170V350M660 170V350M500 390V500" className="lane" />
          <rect x="0" y="504" width="1000" height="30" className="mainroad" />
          <text x="500" y="524" className="roadname">24 m main road</text>
          <rect x="360" y="170" width="280" height="180" fill="url(#grass)" className="park" />
          <ellipse cx="500" cy="250" rx="118" ry="62" className="walk" />
          <rect x="372" y="290" width="92" height="48" className="club" /><text x="418" y="318" className="lbl">Clubhouse</text>
          <rect x="478" y="300" width="80" height="34" className="pool" /><text x="518" y="321" className="lbl">Pool</text>
          {neems.filter(([, , r]) => r).map(([x, y, r], n) => <circle key={n} cx={x} cy={y} r={r} className="neem" style={{ '--i': n } as CSSProperties} />)}
          <text x="500" y="186" className="lbl park-l">Neem grove, 1.1 acres</text>
          <rect x="462" y="470" width="20" height="16" className="club" /><text x="440" y="482" className="lbl" textAnchor="end">Gate</text>
          {plots.map((p, n) => {
            const on = match(p);
            const inset = 10;
            return (
              <g key={p.no} className={`plot ${p.status}${on ? '' : ' dim'}${sel.no === p.no ? ' sel' : ''}`} style={{ '--i': n } as CSSProperties}
                role="button" tabIndex={on ? 0 : -1} aria-label={`Plot ${p.no}, Villa ${p.type}, ${p.facing} facing, ${p.status}`}
                onClick={() => setSel(p)} onMouseEnter={() => on && setSel(p)} onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && (e.preventDefault(), setSel(p))}>
                <rect x={p.x} y={p.y} width={p.w} height={p.h} className="lot" />
                <rect x={p.x + inset} y={p.y + inset + (p.facing.startsWith('South') ? 0 : 6)} width={p.w - inset * 2} height={p.h - inset * 2 - 6} className="house" />
                <text x={p.x + p.w / 2} y={p.y + p.h / 2 + 4}>{p.no}</text>
              </g>
            );
          })}
          <g transform="translate(948 56)" className="north"><circle r="14" /><path d="M0 -12L5 8L0 4L-5 8Z" /><text y="-19">N</text></g>
        </svg>
        </div>
        <aside className="plotcard" aria-live="polite">
          <p className="plotno">Plot {sel.no}</p>
          <p className={`pstatus ${sel.status}`}>{sel.status === 'available' ? 'Available' : sel.status === 'booked' ? 'Booked, on hold' : 'Sold'}</p>
          <dl>
            <div><dt>Villa</dt><dd>{v.code}, {v.name}</dd></div>
            <div><dt>Plot area</dt><dd>{sel.area} sq yd</dd></div>
            <div><dt>Facing</dt><dd>{sel.facing}</dd></div>
            <div><dt>Home</dt><dd>{v.bhk}</dd></div>
            {sel.status !== 'sold' && <div><dt>Price from</dt><dd>{short(v.price * premium * (sel.area / v.plot))}{sel.corner && <small> incl. corner premium</small>}</dd></div>}
          </dl>
          {sel.status === 'available'
            ? <button className="button" onClick={() => enquire(`Plot ${sel.no} at Neem Court, Villa ${v.code} (${v.name})`)}>Ask about plot {sel.no}</button>
            : <p className="mt-1 text-[15px]">{sel.status === 'sold' ? 'This one is gone. Similar plots are marked in green.' : 'On hold for a buyer. Ask us to put you on the waiting list.'}</p>}
        </aside>
      </div>
    </div>
  );
}
