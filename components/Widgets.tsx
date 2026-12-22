'use client';
import { useEffect, useState, type CSSProperties, type FormEvent } from 'react';
import { places, steps } from '@/lib/content';
import { villas } from '@/lib/villas';
import { inr, short } from '@/lib/format';
import Icon, { type IconName } from './Icons';
import PropertyArt from './PropertyArt';
import { useInView } from './useInView';

/** Six steps as a staircase; a ball climbs it (as on bim-site). */
export function Steps() {
  const [ref, seen] = useInView<HTMLOListElement>('0px 0px -25% 0px');
  return (
    <ol ref={ref} className="works" data-on={seen || undefined}>
      {steps.map((s, i) => (
        <li key={s.id} id={s.id} style={{ '--i': i } as CSSProperties}>
          <div><Icon name={s.icon as IconName} weight={4} /><h3>{s.title}</h3><p>{s.text}</p></div>
        </li>
      ))}
      <li className="climber" aria-hidden="true" />
    </ol>
  );
}

const kinds = [
  { kind: 'apartment', label: 'Flat', factor: 1, min: 500, max: 4000, unit: 'sq ft', start: 1500 },
  { kind: 'villa', label: 'Villa', factor: 1.18, min: 1500, max: 6000, unit: 'sq ft', start: 3000 },
  { kind: 'plot', label: 'Plot', factor: 3.1, min: 100, max: 1000, unit: 'sq yd', start: 300 },
  { kind: 'office', label: 'Office', factor: 1.08, min: 400, max: 10000, unit: 'sq ft', start: 2000 },
] as const;
const ages = [['Under 3 years', 1], ['3 to 10 years', 0.92], ['Over 10 years', 0.82]] as const;

/** A quick price guide for sellers, worked out from our own asking rates (sample figures). */
export function Worth() {
  const [k, setK] = useState(0);
  const [place, setPlace] = useState(places[2].name);
  const [size, setSize] = useState(1500);
  const [age, setAge] = useState(0);
  const t = kinds[k], rate = places.find((p) => p.name === place)!.rate, land = t.kind === 'plot';
  const mid = size * rate * t.factor * (land ? 1 : ages[age][1]);
  const low = mid * 0.93, high = mid * 1.07;
  const rates = places.map((p) => p.rate), pos = ((rate - Math.min(...rates)) / (Math.max(...rates) - Math.min(...rates))) * 100;
  const ask = () => {
    window.dispatchEvent(new CustomEvent('enquire', { detail: { about: `Sell: ${t.label} in ${place}, ${size} ${t.unit}. Guide price ${short(low)} to ${short(high)}.` } }));
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="grid overflow-hidden rounded-[30px] bg-white ring-1 ring-line lg:grid-cols-[1fr_1.1fr]">
      <div className="relative min-h-[220px] bg-paper sm:min-h-[300px]">
        <div key={t.kind} className="worth-art absolute inset-0 p-5 sm:p-8"><PropertyArt kind={t.kind} seed={3} label={`Drawing of a ${t.label.toLowerCase()}`} /></div>
        <p className="absolute top-5 left-5 rounded-full bg-white px-4 py-1.5 text-[14px] font-semibold text-ink">{t.label} in {place}</p>
      </div>
      <div className="grid content-start gap-6 p-6 md:p-9">
        <div className="seg justify-self-start" aria-label="Property type">
          {kinds.map((x, n) => <button key={x.kind} aria-pressed={k === n} onClick={() => { setK(n); setSize(x.start); }}>{x.label}</button>)}
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          <label className="field">Area
            <select value={place} onChange={(e) => setPlace(e.target.value)}>{places.map((p) => <option key={p.name}>{p.name}</option>)}</select>
          </label>
          <label className="field">Age of the building
            <select value={age} disabled={land} onChange={(e) => setAge(+e.target.value)}>{ages.map(([l], n) => <option key={l} value={n}>{land ? 'Not needed for land' : l}</option>)}</select>
          </label>
        </div>
        <label className="grid gap-2">
          <span className="flex justify-between font-semibold">Size<output className="tabular-nums">{size.toLocaleString('en-IN')} {t.unit}</output></span>
          <input type="range" min={t.min} max={t.max} step={land ? 10 : 50} value={size} onChange={(e) => setSize(+e.target.value)} />
        </label>
        <div className="rounded-[22px] bg-ink p-6 text-white">
          <p className="text-[15px] text-[#b9cfc5]">Likely selling price</p>
          <p className="mt-1 font-display text-[clamp(30px,3.4vw,46px)] leading-tight font-bold tracking-[-0.02em] text-white tabular-nums max-sm:text-[clamp(21px,6.2vw,30px)]">{short(low)} – {short(high)}</p>
          <div className="relative mt-5 h-2 rounded-full bg-white/15" aria-hidden="true">
            <i className="absolute top-1/2 h-5 w-5 -translate-x-1/2 -translate-y-1/2 rounded-full border-4 border-ink bg-sun transition-[left] duration-500" style={{ left: `${pos}%` }} />
          </div>
          <p className="mt-2 flex justify-between text-[13px] text-[#b9cfc5]"><span>Lowest-priced area we cover</span><span>Highest</span></p>
        </div>
        <div className="flex flex-wrap items-center gap-x-6 gap-y-3 max-sm:flex-col max-sm:text-center">
          <button className="button max-sm:w-full" onClick={ask}>Get an exact price</button>
          <p className="max-w-[300px] text-[14px]">A rough guide from asking prices on our books, not a valuation.</p>
        </div>
      </div>
    </div>
  );
}

export function Emi() {
  const [price, setPrice] = useState(9500000);
  const [down, setDown] = useState(20);
  const [rate, setRate] = useState(8.5);
  const [years, setYears] = useState(20);
  const loan = price * (1 - down / 100), r = rate / 1200, n = years * 12;
  const emi = (loan * r * (1 + r) ** n) / ((1 + r) ** n - 1);
  const interest = emi * n - loan;
  const field = (label: string, value: number, set: (n: number) => void, min: number, max: number, step: number, show: string) => (
    <label className="grid gap-2">
      <span className="flex justify-between text-[15px] text-[#b9cfc5]">{label}<output className="font-semibold text-white tabular-nums">{show}</output></span>
      <input type="range" min={min} max={max} step={step} value={value} onChange={(e) => set(+e.target.value)} />
    </label>
  );
  return (
    <div className="grid gap-8 lg:grid-cols-2 lg:gap-16">
      <div className="grid content-start gap-6">
        <div className="flex flex-wrap gap-2 max-lg:justify-center">
          {[['2 BHK flat', 7500000], ['3 BHK flat', 14500000], ...villas.map((v) => [`Villa ${v.code}`, v.price] as const)].map(([l, v]) => (
            <button key={l} aria-pressed={price === v} onClick={() => setPrice(+v)} className="h-10 rounded-full px-4 text-[14px] font-semibold shadow-[inset_0_0_0_1.5px_rgb(255_255_255/0.4)] aria-pressed:bg-signal aria-pressed:text-deep aria-pressed:shadow-none">{l}</button>
          ))}
        </div>
        <div className="grid gap-6 max-lg:rounded-[24px] max-lg:bg-white/[0.06] max-lg:p-5">
          {field('Property price', price, setPrice, 2000000, 60000000, 100000, short(price))}
          {field('Down payment', down, setDown, 10, 60, 1, `${down}% · ${short(price * down / 100)}`)}
          {field('Interest rate', rate, setRate, 7, 11, 0.05, `${rate.toFixed(2)}%`)}
          {field('Loan tenure', years, setYears, 5, 30, 1, `${years} years`)}
        </div>
      </div>
      <div className="rounded-[30px] bg-white p-6 text-ink md:p-9">
        <p className="text-[15px] font-semibold text-quiet">Your monthly EMI</p>
        <p className="font-display text-[clamp(38px,5vw,64px)] leading-tight font-bold tracking-[-0.03em] text-ink tabular-nums">{inr(emi)}</p>
        <div className="mt-5 flex h-3 overflow-hidden rounded-full bg-sun" aria-hidden="true"><i className="block h-full bg-leaf transition-[width] duration-300" style={{ width: `${(loan / (loan + interest)) * 100}%` }} /></div>
        <dl className="mt-5 text-[15px]">
          {[['Loan amount', loan, 'bg-leaf'], ['Total interest', interest, 'bg-sun'], ['Total paid to the bank', loan + interest, '']].map(([k, v, c]) => (
            <div key={k as string} className="flex justify-between border-t border-line py-3"><dt className="flex items-center gap-2 text-quiet">{c && <b className={`h-2.5 w-2.5 rounded-full ${c}`} />}{k}</dt><dd className="font-semibold tabular-nums">{inr(v as number)}</dd></div>
          ))}
        </dl>
        <p className="mt-2 text-[14px]">A rough guide. We get exact offers from four or more banks for you.</p>
      </div>
    </div>
  );
}

type State = { kind: 'idle' } | { kind: 'sending' } | { kind: 'done'; name: string; phone: string } | { kind: 'error'; msg: string };
const wants = ['Buy', 'Rent', 'Sell', 'Build a villa'];

export function Enquiry({ about = '' }: { about?: string }) {
  const [state, setState] = useState<State>({ kind: 'idle' });
  const [topic, setTopic] = useState(about);
  useEffect(() => {
    const on = (e: Event) => setTopic((e as CustomEvent<{ about: string }>).detail.about);
    window.addEventListener('enquire', on);
    return () => window.removeEventListener('enquire', on);
  }, []);

  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(e.currentTarget)) as Record<string, string>;
    setState({ kind: 'sending' });
    try {
      const res = await fetch('/api/enquiry', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(data) });
      const out = await res.json();
      if (!res.ok) throw new Error(out.error || 'Something went wrong. Please call us.');
      setState({ kind: 'done', name: data.name, phone: data.phone });
    } catch (err) {
      setState({ kind: 'error', msg: (err as Error).message });
    }
  }

  if (state.kind === 'done') {
    return (
      <div className="form-card" role="status">
        <h3 className="text-[28px]">Thank you, {state.name.split(' ')[0]}.</h3>
        <p className="mt-3">We will call you on {state.phone} within one working day.</p>
        <button className="button mt-6" onClick={() => setState({ kind: 'idle' })}>Send another</button>
      </div>
    );
  }
  return (
    <form className="form-card quote" onSubmit={submit}>
      <fieldset className="wide">
        <legend>I want to</legend>
        <div className="grid grid-cols-2 gap-1.5 sm:grid-cols-4">
          {wants.map((w, i) => <div key={w} className="check"><input type="radio" name="want" value={w} id={`want-${i}`} defaultChecked={i === 0} /><label htmlFor={`want-${i}`}>{w}</label></div>)}
        </div>
      </fieldset>
      <label className="field">Your name<input name="name" required autoComplete="name" minLength={2} /></label>
      <label className="field">Mobile number<input name="phone" required type="tel" autoComplete="tel" inputMode="tel" pattern="[0-9+ \(\)\-]{10,16}" /></label>
      <label className="field">Email <small>(optional)</small><input name="email" type="email" autoComplete="email" /></label>
      <label className="field">Budget
        <select name="budget" defaultValue="">
          <option value="">Not sure yet</option><option>Under ₹50 lakh</option><option>₹50 lakh to ₹1 Cr</option><option>₹1 to 2 Cr</option><option>₹2 to 4 Cr</option><option>Above ₹4 Cr</option>
        </select>
      </label>
      <label className="field wide">What are you looking for?<textarea name="note" value={topic} onChange={(e) => setTopic(e.target.value)} placeholder="Area, size, when you want to move" /></label>
      {state.kind === 'error' && <p className="status error" role="alert">{state.msg}</p>}
      <button className="submit" disabled={state.kind === 'sending'}>{state.kind === 'sending' ? 'Sending…' : 'Request a call back'}</button>
      <p className="wide text-[13.5px]">We use your number only to reply to you. No newsletters.</p>
    </form>
  );
}
