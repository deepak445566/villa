'use client';
import { useEffect, useRef, useState, type FormEvent } from 'react';
import { localities, typeNames } from '@/lib/listings';

type State = { kind: 'idle' } | { kind: 'sending' } | { kind: 'done'; name: string; phone: string } | { kind: 'error'; msg: string };
const wants = ['Buy', 'Rent', 'Sell', 'Build a villa'];

/** Opens the quote form from anywhere on the page. */
export function openQuote() {
  window.dispatchEvent(new Event('quote'));
}

/** The quote form, in a dialog. Mounted once in the layout; opened with openQuote(). */
export default function QuotePopup() {
  const box = useRef<HTMLDialogElement>(null);
  const [state, setState] = useState<State>({ kind: 'idle' });

  useEffect(() => {
    const open = () => { setState({ kind: 'idle' }); box.current?.showModal(); };
    window.addEventListener('quote', open);
    return () => window.removeEventListener('quote', open);
  }, []);

  const close = () => box.current?.close();

  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const d = Object.fromEntries(new FormData(e.currentTarget)) as Record<string, string>;
    const kind = d.type ? typeNames[d.type as keyof typeof typeNames] : 'Any property';
    const body = { name: d.name, phone: d.phone, want: d.want, note: `Quote: ${kind} in ${d.area || 'any area'}` };
    setState({ kind: 'sending' });
    try {
      const res = await fetch('/api/enquiry', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(body) });
      const out = await res.json();
      if (!res.ok) throw new Error(out.error || 'Something went wrong. Please call us.');
      setState({ kind: 'done', name: d.name, phone: d.phone });
    } catch (err) {
      setState({ kind: 'error', msg: (err as Error).message });
    }
  }

  return (
    <dialog ref={box} className="qdialog" aria-labelledby="quote-title" onClick={(e) => e.target === box.current && close()}>
      <div className="qhead">
        <h2 id="quote-title">{state.kind === 'done' ? 'Request sent' : 'Get a quote'}</h2>
        <button type="button" className="qclose" aria-label="Close" onClick={close}><span /><span /></button>
      </div>

      {state.kind === 'done' ? (
        <div className="qbody" role="status">
          <p>Thank you, {state.name.split(' ')[0]}. We will call you on {state.phone} within one working day.</p>
          <button type="button" className="button mt-6 w-full" onClick={close}>Close</button>
        </div>
      ) : (
        <form className="qbody quote" onSubmit={submit}>
          <p className="wide text-[15px] text-quiet">Tell us what you need. The right person calls you back, usually the same day.</p>
          <fieldset className="wide">
            <legend>I want to</legend>
            <div className="grid grid-cols-2 gap-1.5 sm:grid-cols-4">
              {wants.map((w, i) => <div key={w} className="check"><input type="radio" name="want" value={w} id={`q-want-${i}`} defaultChecked={i === 0} /><label htmlFor={`q-want-${i}`}>{w}</label></div>)}
            </div>
          </fieldset>
          <label className="field">Property
            <select name="type" defaultValue=""><option value="">Any type</option>{Object.entries(typeNames).map(([k, v]) => <option key={k} value={k}>{v}</option>)}</select>
          </label>
          <label className="field">Area
            <select name="area" defaultValue=""><option value="">Any area</option>{localities.map((l) => <option key={l}>{l}</option>)}</select>
          </label>
          <label className="field">Your name<input name="name" required autoComplete="name" minLength={2} /></label>
          <label className="field">Mobile number<input name="phone" required type="tel" autoComplete="tel" inputMode="tel" pattern="[0-9+ \(\)\-]{10,16}" /></label>
          {state.kind === 'error' && <p className="status wide text-[#c9420f]" role="alert">{state.msg}</p>}
          <button className="button wide w-full" disabled={state.kind === 'sending'}>{state.kind === 'sending' ? 'Sending…' : 'Get my quote'}</button>
          <p className="wide text-center text-[13px] text-quiet">We use your number only to reply to you.</p>
        </form>
      )}
    </dialog>
  );
}
