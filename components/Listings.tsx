'use client';
import { useEffect, useState, type CSSProperties } from 'react';
import { listings, typeNames, type Listing, type PType } from '@/lib/listings';
import { short } from '@/lib/format';
import Icon from './Icons';
import PropertyArt from './PropertyArt';
import type { Filters } from './Hero';

export function enquire(detail: { about: string }) {
  window.dispatchEvent(new CustomEvent('enquire', { detail }));
  document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
}

function Card({ p, i }: { p: Listing; i: number }) {
  const rent = p.deal === 'rent';
  return (
    <article className="card group flex flex-col overflow-hidden rounded-[30px] bg-white ring-1 ring-line hover:ring-inktransition-shadow" style={{ '--i': i } as CSSProperties}>
      <div className="relative aspect-[5/4] bg-paper">
        {p.photo ? <img src={p.photo} alt={p.title} className="h-full w-full object-cover" /> : <PropertyArt kind={p.type} seed={p.seed} label={`Drawing of ${p.title}`} />}
        <span className="absolute top-3 left-3 rounded-full bg-ink px-3 py-1 text-[13px] font-semibold text-white">{rent ? 'For rent' : 'For sale'}</span>
        <span className="absolute top-3 right-3 rounded-full bg-white px-3 py-1 text-[13px] font-semibold text-ink">{p.status}</span>
      </div>
      <div className="flex flex-1 flex-col p-5">
        <p className="text-[14px] font-semibold text-leaf">{typeNames[p.type].replace(/s$/, '')} · {p.area}</p>
        <h3 className="mt-1.5">{p.title}</h3>
        <ul className="mt-4 mb-5 flex flex-wrap gap-x-5 gap-y-2 text-[15px] text-quiet">
          {p.beds && <li className="flex items-center gap-1.5"><Icon name="bed" size={18} weight={4} />{p.beds} bed</li>}
          {p.baths && <li className="flex items-center gap-1.5"><Icon name="bath" size={18} weight={4} />{p.baths} bath</li>}
          <li className="flex items-center gap-1.5"><Icon name="area" size={18} weight={4} />{p.size.toLocaleString('en-IN')} {p.type === 'plot' ? 'sq yd' : 'sq ft'}</li>
        </ul>
        <div className="mt-auto flex items-end justify-between gap-3 border-t border-line pt-4">
          <p className="font-display text-[26px] leading-none font-bold tracking-[-0.02em] text-ink">{short(p.price)}<small className="ml-1 font-body text-[14px] font-medium text-quiet">{rent ? '/ month' : ''}</small></p>
          <button onClick={() => enquire({ about: `${p.id}: ${p.title}` })} className="ask">Ask about it</button>
        </div>
      </div>
    </article>
  );
}

export default function Listings() {
  const [f, setF] = useState<Filters>({ deal: 'buy', type: 'all', area: '' });
  const [more, setMore] = useState(false);
  useEffect(() => {
    const on = (e: Event) => { setF((old) => ({ ...old, ...(e as CustomEvent<Partial<Filters>>).detail })); setMore(true); };
    window.addEventListener('search', on);
    return () => window.removeEventListener('search', on);
  }, []);
  const shown = listings.filter((p) => p.deal === f.deal && (f.type === 'all' || p.type === f.type) && (!f.area || p.area === f.area));
  const list = more ? shown : shown.slice(0, 6);
  const types: (PType | 'all')[] = ['all', 'apartment', 'villa', 'plot', 'office', 'shop'];

  return (
    <div>
      <div className="mb-7 flex flex-wrap items-center gap-3">
        <div className="flex rounded-full bg-mist p-1 max-sm:grid max-sm:w-full max-sm:grid-cols-2">
          {(['buy', 'rent'] as const).map((d) => (
            <button key={d} aria-pressed={f.deal === d} onClick={() => setF({ ...f, deal: d })}
              className="h-10 rounded-full px-5 font-semibold capitalize text-quiet transition-colors aria-pressed:bg-ink aria-pressed:text-white">{d}</button>
          ))}
        </div>
        <div className="-mx-[var(--edge)] flex gap-2 overflow-x-auto px-[var(--edge)] [scrollbar-width:none] md:mx-0 md:px-0">
          {types.map((t) => (
            <button key={t} aria-pressed={f.type === t} onClick={() => setF({ ...f, type: t })}
              className="h-10 shrink-0 rounded-full border border-line px-4 text-[15px] font-medium aria-pressed:border-ink aria-pressed:bg-ink aria-pressed:text-white">
              {t === 'all' ? 'All' : typeNames[t]}
            </button>
          ))}
        </div>
        {f.area && <button onClick={() => setF({ ...f, area: '' })} className="h-10 rounded-full bg-sun px-4 text-[15px] font-semibold" aria-label={`Clear area ${f.area}`}>{f.area} · clear</button>}
        <p className="ml-auto text-[15px] text-quiet">{shown.length} {shown.length === 1 ? 'property' : 'properties'}</p>
      </div>
      {list.length ? (
        <div key={`${f.deal}${f.type}${f.area}`} className="cards grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {list.map((p, i) => <Card key={p.id} p={p} i={i} />)}
        </div>
      ) : (
        <div className="rounded-[30px] border-2 border-dashed border-line p-10 text-center">
          <h3>Nothing listed here right now</h3>
          <p className="mt-2">New homes come in every week. Tell us what you want and we will call you first.</p>
          <button className="button mt-5" onClick={() => enquire({ about: `${f.deal} · ${f.type} · ${f.area || 'any area'}` })}>Tell us what you need</button>
        </div>
      )}
      {!more && shown.length > 6 && <button onClick={() => setMore(true)} className="button plain-dark mt-8">Show all {shown.length}</button>}
    </div>
  );
}
