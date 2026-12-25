'use client';
import Link from 'next/link';
import { payment } from '@/lib/content';
import { short } from '@/lib/format';
import { enquire } from '@/lib/events';
import { villas } from '@/lib/villas';
import Art from './Art';

/** The three villa designs as cards, then the payment plan as a run of stages. */
export default function Villas() {
  let paid = 0;
  return (
    <>
      <div className="vgrid">
        {villas.map((v, i) => (
          <article key={v.slug} className="villa">
            <Art kind="villa" seed={i} v={v.code} label={`Drawing of Villa ${v.code}, ${v.name}`} />
            <div className="vb">
              <p className="code">Villa {v.code}</p>
              <h3>{v.name}</h3>
              <p>{v.line}</p>
              <dl className="vfacts">
                <div><dt>Home</dt><dd>{v.bhk}</dd></div>
                <div><dt>Plot</dt><dd>{v.plot} sq yd</dd></div>
                <div><dt>Facing</dt><dd>{v.facing}</dd></div>
              </dl>
              <p className="from"><span>From</span><b>{short(v.price)}</b></p>
              <div className="vacts">
                <Link className="btn" href={`/villas/${v.slug}`}>Plans and details</Link>
                <button type="button" className="btn line" onClick={() => enquire(`I am interested in Villa ${v.code}, ${v.name} (${v.bhk}).`)}>Ask about it</button>
              </div>
            </div>
          </article>
        ))}
      </div>
      <div className="pay">
        <div>
          <h3>Pay as the walls go up</h3>
          <p>Eight instalments, each due when that stage is finished on site. This is a sample plan: the signed agreement carries the final one.</p>
        </div>
        <ol className="paylist">
          {payment.map(([stage, pct]) => {
            const before = paid;
            paid += pct;
            return (
              <li key={stage}>
                <span>{stage}</span><b>{pct}%</b>
                <span className="run" aria-hidden="true"><i className="was" style={{ width: `${before}%` }} /><i className="now" style={{ width: `${pct}%` }} /></span>
              </li>
            );
          })}
        </ol>
      </div>
    </>
  );
}
