'use client';
import { places } from '@/lib/content';
import { inr } from '@/lib/format';
import { pickArea } from '@/lib/events';

const rows = [...places].sort((a, b) => b.rate - a.rate);
const top = rows[0].rate;

/** Asking rate per sq ft by area, as bars. A row filters the listings to that area. */
export default function Areas() {
  return (
    <div className="rates">
      {rows.map((p) => (
        <button key={p.name} type="button" className={`rate${p.rate === top ? ' peak' : ''}`} onClick={() => pickArea(p.name)}>
          <b>{p.name}<span>{p.count} homes</span></b>
          <em>{inr(p.rate)}<small> / sq ft</small></em>
          <span className="bar"><i style={{ width: `${(p.rate / top) * 100}%` }} /></span>
        </button>
      ))}
    </div>
  );
}
