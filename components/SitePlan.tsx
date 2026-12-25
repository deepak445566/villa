'use client';
import { useState } from 'react';
import { plots, type Plot } from '@/lib/content';
import { villas } from '@/lib/villas';
import { short } from '@/lib/format';
import { enquire } from '@/lib/events';

const neems: [number, number, number][] = [[395, 200, 16], [450, 222, 20], [520, 196, 15], [600, 215, 18], [612, 268, 14], [560, 258, 12], [420, 262, 13], [500, 245, 11]];
const statusText = { available: 'Available', booked: 'Booked, on hold', sold: 'Sold' };

/** Neem Court's 32 plots on one plan. Tap a plot to see its size, facing and price. */
export default function SitePlan() {
  const [type, setType] = useState<'all' | Plot['type']>('all');
  const [free, setFree] = useState(false);
  const [sel, setSel] = useState('07');
  const match = (p: Plot) => (type === 'all' || p.type === type) && (!free || p.status === 'available');
  const counts = { available: 0, booked: 0, sold: 0 };
  plots.forEach((p) => counts[p.status]++);

  // When a filter hides the chosen plot, move to the first plot still shown.
  const shown = plots.find((p) => p.no === sel && match(p)) ?? plots.find(match) ?? plots[0];
  const p = shown, v = villas.find((x) => x.code === p.type)!;
  const price = v.price * (p.corner ? 1.04 : 1) * (p.area / v.plot);
  const pick = (x: Plot) => match(x) && setSel(x.no);

  return (
    <>
      <div className="sp-bar">
        <div className="seg" role="group" aria-label="Villa type">
          {(['all', 'A', 'B', 'C'] as const).map((k) => <button key={k} type="button" aria-pressed={type === k} onClick={() => setType(k)}>{k === 'all' ? 'All types' : `Villa ${k}`}</button>)}
        </div>
        <label className="tick"><input type="checkbox" checked={free} onChange={(e) => setFree(e.target.checked)} /> Available only</label>
        <ul className="legend">
          <li className="available">Available {counts.available}</li><li className="booked">Booked {counts.booked}</li><li className="sold">Sold {counts.sold}</li>
        </ul>
      </div>
      <div className="sp-grid">
        <div className="scroll sp-map">
          <svg viewBox="0 0 1000 540" role="group" aria-label="Site plan of Neem Court with 32 plots">
            <defs><pattern id="grass" width="12" height="12" patternUnits="userSpaceOnUse"><path d="M2 10l2-4 2 4M8 5l1.5-3 1.5 3" stroke="#a3ab8a" fill="none" strokeWidth=".8" /></pattern></defs>
            <rect x="20" y="20" width="960" height="480" className="boundary" />
            <rect x="40" y="130" width="920" height="40" className="road" /><rect x="40" y="350" width="920" height="40" className="road" />
            <rect x="320" y="170" width="40" height="180" className="road" /><rect x="640" y="170" width="40" height="180" className="road" /><rect x="450" y="390" width="100" height="110" className="road" />
            <path d="M40 150H960M40 370H960M340 170V350M660 170V350M500 390V500" className="lane" />
            <rect x="0" y="504" width="1000" height="30" className="mainroad" /><text x="500" y="524" className="roadname">24 m main road</text>
            <rect x="360" y="170" width="280" height="180" className="park" /><rect x="360" y="170" width="280" height="180" fill="url(#grass)" />
            <ellipse cx="500" cy="250" rx="118" ry="62" className="walk" />
            <rect x="372" y="290" width="92" height="48" className="club" /><text x="418" y="318" className="lbl">Clubhouse</text>
            <rect x="478" y="300" width="80" height="34" className="pool" /><text x="518" y="321" className="lbl">Pool</text>
            {neems.map(([x, y, r]) => <circle key={`${x}-${y}`} cx={x} cy={y} r={r} className="neem" />)}
            <text x="500" y="190" className="lbl">Neem grove, 1.1 acres</text>
            <rect x="462" y="470" width="20" height="16" className="club" /><text x="488" y="482" className="lbl" style={{ textAnchor: 'start' }}>Gate</text>
            {plots.map((x) => {
              const on = match(x);
              return (
                <g key={x.no} className={`plot ${x.status}${on ? '' : ' dim'}${x.no === p.no ? ' sel' : ''}`} role="button" tabIndex={on ? 0 : -1}
                  aria-label={`Plot ${x.no}, Villa ${x.type}, ${x.facing} facing, ${x.status}`} aria-pressed={x.no === p.no}
                  onClick={() => pick(x)} onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && (e.preventDefault(), pick(x))}>
                  <rect x={x.x} y={x.y} width={x.w} height={x.h} className="lot" />
                  <rect x={x.x + 10} y={x.y + 10 + (x.facing.startsWith('South') ? 0 : 6)} width={x.w - 20} height={x.h - 26} className="house" />
                  <text x={x.x + x.w / 2} y={x.y + x.h / 2 + 5}>{x.no}</text>
                </g>
              );
            })}
            <g transform="translate(948 56)" className="north"><circle r="14" /><path d="M0 -10L5 8L0 4L-5 8Z" /><text y="-19">N</text></g>
          </svg>
        </div>
        <aside className="plotcard" aria-live="polite">
          <p className="no">Plot {p.no}</p>
          <p className={`pst ${p.status}`}>{statusText[p.status]}</p>
          <dl>
            <div><dt>Villa</dt><dd>{v.code}, {v.name}</dd></div>
            <div><dt>Plot area</dt><dd>{p.area} sq yd</dd></div>
            <div><dt>Facing</dt><dd>{p.facing}</dd></div>
            <div><dt>Home</dt><dd>{v.bhk}</dd></div>
            {p.status !== 'sold' && <div><dt>Price from</dt><dd>{short(price)}{p.corner && <small>incl. corner premium</small>}</dd></div>}
          </dl>
          {p.status === 'available'
            ? <button type="button" className="btn" onClick={() => enquire(`I am interested in plot ${p.no} at Neem Court, Villa ${v.code} (${v.name}).`)}>Ask about plot {p.no}</button>
            : <p>{p.status === 'sold' ? 'This one is gone. Plots still open are marked in blue.' : 'On hold for a buyer. Ask us to put you on the waiting list.'}</p>}
        </aside>
      </div>
      <p className="hint">Swipe the plan sideways to see all 32 plots.</p>
    </>
  );
}
