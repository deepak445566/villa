'use client';
import { useEffect, useRef, useState } from 'react';
import { listings, localities, typeNames, type Deal, type Listing, type PType } from '@/lib/listings';
import { inr, short } from '@/lib/format';
import { enquire, setEmiPrice } from '@/lib/events';
import Art from './Art';

const one: Record<PType, string> = { apartment: 'flat', villa: 'villa', plot: 'plot', office: 'office', shop: 'shop' };
const sizeText = (l: Listing) => `${l.size.toLocaleString('en-IN')} ${l.type === 'plot' ? 'sq yd' : 'sq ft'}`;
const metaText = (l: Listing) => [l.area, sizeText(l), l.beds && `${l.beds} bed`, l.baths && `${l.baths} bath`].filter(Boolean).join(' · ');
const Price = ({ l }: { l: Listing }) => (l.deal === 'rent' ? <>{inr(l.price)} <small>a month</small></> : <>{short(l.price)}</>);

/** Type tiles that filter the listings, then buy or rent, area and sort, then the cards. */
export default function Listings() {
  const [deal, setDeal] = useState<Deal>('buy');
  const [type, setType] = useState<PType | 'all'>('all');
  const [area, setArea] = useState('');
  const [sort, setSort] = useState('new');
  const [open, setOpen] = useState<Listing | null>(null);
  const dlg = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const on = (e: Event) => { setArea((e as CustomEvent<string>).detail); setType('all'); };
    window.addEventListener('pick-area', on);
    return () => window.removeEventListener('pick-area', on);
  }, []);
  useEffect(() => { if (open) dlg.current?.showModal(); }, [open]);

  const inDeal = listings.filter((l) => l.deal === deal);
  const list = inDeal
    .filter((l) => (type === 'all' || l.type === type) && (!area || l.area === area))
    .sort((a, b) => (sort === 'lo' ? a.price - b.price : sort === 'hi' ? b.price - a.price : b.id.localeCompare(a.id)));
  const noun = type === 'all' ? (list.length === 1 ? 'property' : 'properties') : list.length === 1 ? one[type] : typeNames[type].toLowerCase();
  const switchDeal = (d: Deal) => {
    setDeal(d);
    if (type !== 'all' && !listings.some((l) => l.deal === d && l.type === type)) setType('all');
  };
  const close = () => dlg.current?.close();

  return (
    <>
      <div className="types" role="group" aria-label="Property type">
        <button type="button" className="type all" aria-pressed={type === 'all'} onClick={() => setType('all')}>
          <span className="face">{inDeal.length}</span>
          <span className="tx"><b>All types</b><span>{deal === 'buy' ? 'to buy' : 'to rent'}</span></span>
        </button>
        {(Object.keys(typeNames) as PType[]).map((k) => {
          const n = inDeal.filter((l) => l.type === k).length;
          return (
            <button key={k} type="button" className="type" aria-pressed={type === k} disabled={!n} onClick={() => setType(k)}>
              <Art kind={k} seed={3} v="A" />
              <span className="tx"><b>{typeNames[k]}</b><span>{n ? `${n} ${n === 1 ? 'listing' : 'listings'}` : `None to ${deal}`}</span></span>
            </button>
          );
        })}
      </div>

      <div className="fbar">
        <div className="seg" role="group" aria-label="Buy or rent">
          {(['buy', 'rent'] as const).map((d) => <button key={d} type="button" aria-pressed={deal === d} onClick={() => switchDeal(d)}>{d === 'buy' ? 'Buy' : 'Rent'}</button>)}
        </div>
        <div className="fsel">
          <label htmlFor="f-area">Area</label>
          <select id="f-area" value={area} onChange={(e) => setArea(e.target.value)}>
            <option value="">All areas</option>
            {localities.map((a) => <option key={a}>{a}</option>)}
          </select>
          <label htmlFor="f-sort">Sort</label>
          <select id="f-sort" value={sort} onChange={(e) => setSort(e.target.value)}>
            <option value="new">Newest first</option>
            <option value="lo">Price, low to high</option>
            <option value="hi">Price, high to low</option>
          </select>
        </div>
      </div>

      <p className="count" aria-live="polite">{list.length} {noun} {deal === 'buy' ? 'for sale' : 'to rent'}{area ? ` in ${area}` : ''}</p>
      <div className="grid">
        {list.length ? list.map((l) => (
          <article key={l.id} className="card">
            <Art kind={l.type} seed={l.seed} v={l.v} label={`Drawing of a ${one[l.type]}`} />
            <span className={`tag${l.deal === 'rent' ? ' rent' : ''}`}>{l.deal === 'rent' ? 'For rent' : 'For sale'}</span>
            <div className="cb">
              <p className="price"><Price l={l} /></p>
              <h3><button type="button" className="open" onClick={() => setOpen(l)}>{l.title}</button></h3>
              <p className="meta">{metaText(l)}</p>
              <p className="st"><span>{l.status}</span><span>Details →</span></p>
            </div>
          </article>
        )) : (
          <div className="empty">
            <p>Nothing matches all of these right now.</p>
            <button type="button" className="btn line" onClick={() => { setType('all'); setArea(''); }}>Show all {deal === 'buy' ? 'for sale' : 'to rent'}</button>
          </div>
        )}
      </div>

      <dialog ref={dlg} className="dlg" aria-labelledby="dlg-title" onClose={() => setOpen(null)} onClick={(e) => e.target === dlg.current && close()}>
        {open && (
          <div className="dg">
            <Art kind={open.type} seed={open.seed} v={open.v} label={`Drawing of a ${one[open.type]}`} />
            <div className="db">
              <p className="price"><Price l={open} /></p>
              <h2 id="dlg-title">{open.title}</h2>
              <dl>
                {([['Area', open.area], ['Size', sizeText(open)], open.beds && ['Bedrooms', open.beds], open.baths && ['Bathrooms', open.baths], ['Status', open.status], ['Listing', open.id]].filter(Boolean) as [string, string | number][]).map(([k, v]) => (
                  <div key={k}><dt>{k}</dt><dd>{v}</dd></div>
                ))}
              </dl>
              <div className="acts">
                <button type="button" className="btn" onClick={() => { close(); enquire(`I would like to visit ${open.id}: ${open.title}, ${open.area}.`); }}>Book a visit</button>
                {open.deal === 'buy' && <button type="button" className="btn line" onClick={() => { close(); setEmiPrice(Math.min(60000000, Math.max(2000000, open.price))); }}>See the EMI</button>}
              </div>
            </div>
          </div>
        )}
        <button type="button" className="x" aria-label="Close" onClick={close}><span /><span /></button>
      </dialog>
    </>
  );
}
