'use client';
import { useState, type CSSProperties } from 'react';
import { listings, typeNames, type Listing, type PType } from '@/lib/listings';
import { short } from '@/lib/format';
import Icon from './Icons';
import PropertyArt from './PropertyArt';

type Filters = { deal: 'buy' | 'rent'; type: PType | 'all'; area: string };

export function enquire(detail: { about: string }) {
  window.dispatchEvent(new CustomEvent('enquire', { detail }));
  document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
}

function Card({ p, i }: { p: Listing; i: number }) {
  const rent = p.deal === 'rent';
  return (
    <article className="card" style={{ '--i': i, animationDelay: `${i * 60}ms` } as CSSProperties}>
      <div className="pic">
        {p.photo ? <img src={p.photo} alt={p.title} className="h-full w-full object-cover" /> : <PropertyArt kind={p.type} seed={p.seed} label={`Drawing of ${p.title}`} />}
        <span className="tag deal">{rent ? 'For rent' : 'For sale'}</span>
        <span className="tag state">{p.status}</span>
      </div>
      <div className="body">
        <p className="meta">{typeNames[p.type].replace(/s$/, '')} · {p.area}</p>
        <h3>{p.title}</h3>
        <ul className="specs">
          {p.beds && <li><Icon name="bed" size={18} weight={3.5} />{p.beds} bed</li>}
          {p.baths && <li><Icon name="bath" size={18} weight={3.5} />{p.baths} bath</li>}
          <li><Icon name="area" size={17} weight={3.5} />{p.size.toLocaleString('en-IN')} {p.type === 'plot' ? 'sq yd' : 'sq ft'}</li>
        </ul>
        <div className="row">
          <p className="price">{short(p.price)}{rent && <small>/ month</small>}</p>
          <button onClick={() => enquire({ about: `${p.id}: ${p.title}` })} className="ask">Enquire</button>
        </div>
      </div>
    </article>
  );
}

export default function Listings() {
  const [f, setF] = useState<Filters>({ deal: 'buy', type: 'all', area: '' });
  const [more, setMore] = useState(false);
  const shown = listings.filter((p) => p.deal === f.deal && (f.type === 'all' || p.type === f.type) && (!f.area || p.area === f.area));
  const list = more ? shown : shown.slice(0, 6);
  const types: (PType | 'all')[] = ['all', 'apartment', 'villa', 'plot', 'office', 'shop'];

  return (
    <div>
      <div className="filters">
        <div className="seg" aria-label="Buy or rent">
          {(['buy', 'rent'] as const).map((d) => <button key={d} aria-pressed={f.deal === d} onClick={() => setF({ ...f, deal: d })}>{d === 'buy' ? 'Buy' : 'Rent'}</button>)}
        </div>
        <div className="chips" aria-label="Property type">
          {types.map((t) => <button key={t} aria-pressed={f.type === t} onClick={() => setF({ ...f, type: t })}>{t === 'all' ? 'All types' : typeNames[t]}</button>)}
        </div>
        {f.area && <button onClick={() => setF({ ...f, area: '' })} className="ask" aria-label={`Clear area ${f.area}`}>{f.area} · clear</button>}
        <p className="count">{shown.length} {shown.length === 1 ? 'property' : 'properties'}</p>
      </div>
      {list.length ? (
        <div key={`${f.deal}${f.type}${f.area}`} className="cards">
          {list.map((p, i) => <Card key={p.id} p={p} i={i} />)}
        </div>
      ) : (
        <div className="empty">
          <h3>Nothing listed here right now</h3>
          <p className="mt-2">New homes come in every week. Tell us what you want and we will call you first.</p>
          <button className="button dark mt-6" onClick={() => enquire({ about: `${f.deal} · ${f.type} · ${f.area || 'any area'}` })}>Tell us what you need</button>
        </div>
      )}
      {!more && shown.length > 6 && <div className="mt-10 text-center"><button onClick={() => setMore(true)} className="button plain">Show all {shown.length} properties</button></div>}
    </div>
  );
}
