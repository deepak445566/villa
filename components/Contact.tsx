'use client';
import { useEffect, useRef, useState, type FormEvent } from 'react';
import { site } from '@/lib/site';

type State = { kind: 'idle' } | { kind: 'sending' } | { kind: 'done'; name: string; phone: string } | { kind: 'error'; msg: string };
const wants = ['Buy', 'Rent', 'Sell', 'Build a villa'];

/** The call-back form. Listings, villas and plots fill its message box through the 'enquire' event. */
export default function ContactForm({ about = '' }: { about?: string }) {
  const [state, setState] = useState<State>({ kind: 'idle' });
  const [note, setNote] = useState(about);
  const nameBox = useRef<HTMLInputElement>(null);
  useEffect(() => {
    const on = (e: Event) => { setNote((e as CustomEvent<string>).detail); setState({ kind: 'idle' }); };
    window.addEventListener('enquire', on);
    return () => window.removeEventListener('enquire', on);
  }, []);

  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const d = Object.fromEntries(new FormData(e.currentTarget)) as Record<string, string>;
    if ((d.name ?? '').trim().length < 2) return setState({ kind: 'error', msg: 'Please add your name.' });
    if ((d.phone ?? '').replace(/\D/g, '').length < 10) return setState({ kind: 'error', msg: 'Please add a mobile number we can call, 10 digits or more.' });
    setState({ kind: 'sending' });
    try {
      const res = await fetch('/api/enquiry', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ name: d.name, phone: d.phone, want: d.want, note: d.note }) });
      const out = await res.json();
      if (!res.ok) throw new Error(out.error || 'Something went wrong. Please call us.');
      setState({ kind: 'done', name: d.name.trim(), phone: d.phone.trim() });
      setNote('');
    } catch (err) {
      setState({ kind: 'error', msg: (err as Error).message });
    }
  }

  if (state.kind === 'done') {
    return (
      <div className="formcard done" role="status">
        <h3>Request sent</h3>
        <p>Thank you, {state.name.split(' ')[0]}. Someone from {site.short} will call you on {state.phone} within one working day.</p>
        <button type="button" className="btn line wide" onClick={() => { setState({ kind: 'idle' }); setTimeout(() => nameBox.current?.focus()); }}>Send another request</button>
      </div>
    );
  }

  return (
    <form className="formcard" onSubmit={submit} noValidate>
      <fieldset>
        <legend>I want to</legend>
        <div className="wants">
          {wants.map((w, i) => (
            <span key={w}><input type="radio" name="want" id={`w-${i}`} value={w} defaultChecked={i === 0} /><label htmlFor={`w-${i}`}>{w}</label></span>
          ))}
        </div>
      </fieldset>
      <label className="field" htmlFor="c-name">Your name</label>
      <input ref={nameBox} id="c-name" name="name" autoComplete="name" required minLength={2} />
      <label className="field" htmlFor="c-phone">Mobile number</label>
      <input id="c-phone" name="phone" type="tel" inputMode="tel" autoComplete="tel" required />
      <label className="field" htmlFor="c-note">What are you looking for?</label>
      <textarea id="c-note" name="note" rows={3} value={note} onChange={(e) => setNote(e.target.value)} placeholder="For example: 3 BHK near Lake View, under ₹1.5 Cr" />
      {state.kind === 'error' && <p className="err" role="alert">{state.msg}</p>}
      <button className="btn wide" type="submit" disabled={state.kind === 'sending'}>{state.kind === 'sending' ? 'Sending…' : 'Send my request'}</button>
      <p className="small">We use your number only to reply to you.</p>
    </form>
  );
}
