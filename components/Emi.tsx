'use client';
import { useEffect, useState } from 'react';
import { inr, short } from '@/lib/format';
import { villas } from '@/lib/villas';

const presets: [string, number][] = [['2 BHK flat', 7500000], ['3 BHK flat', 14500000], ...villas.map((v) => [`Villa ${v.code}`, v.price] as [string, number])];

/** Home-loan EMI from four sliders, with presets from our own homes. */
export default function Emi() {
  const [price, setPrice] = useState(9500000);
  const [down, setDown] = useState(20);
  const [rate, setRate] = useState(8.5);
  const [years, setYears] = useState(20);
  useEffect(() => {
    const on = (e: Event) => setPrice((e as CustomEvent<number>).detail);
    window.addEventListener('emi-price', on);
    return () => window.removeEventListener('emi-price', on);
  }, []);

  const loan = price * (1 - down / 100), r = rate / 1200, n = years * 12;
  const emi = (loan * r * (1 + r) ** n) / ((1 + r) ** n - 1), interest = emi * n - loan;
  const slider = (id: string, label: string, value: number, set: (n: number) => void, min: number, max: number, step: number, show: string) => (
    <label className="rng" htmlFor={id}>
      <span>{label} <output htmlFor={id}>{show}</output></span>
      <input type="range" id={id} min={min} max={max} step={step} value={value} onChange={(e) => set(+e.target.value)} />
    </label>
  );

  return (
    <div className="emi">
      <div className="ctl">
        <div className="chips" role="group" aria-label="Start from a home">
          {presets.map(([l, v]) => <button key={l} type="button" aria-pressed={price === v} onClick={() => setPrice(v)}>{l}</button>)}
        </div>
        {slider('e-price', 'Property price', price, setPrice, 2000000, 60000000, 100000, short(price))}
        {slider('e-down', 'Down payment', down, setDown, 10, 60, 1, `${down}% · ${short((price * down) / 100)}`)}
        {slider('e-rate', 'Interest rate', rate, setRate, 7, 11, 0.05, `${rate.toFixed(2)}%`)}
        {slider('e-years', 'Loan tenure', years, setYears, 5, 30, 1, `${years} years`)}
      </div>
      <div className="res">
        <p className="lbl">Your monthly EMI</p>
        <p className="emi-v">{inr(emi)}</p>
        <div className="split" aria-hidden="true"><i style={{ width: `${(loan / (loan + interest)) * 100}%` }} /></div>
        <dl>
          <div><dt><b className="k1" />Loan amount</dt><dd>{inr(loan)}</dd></div>
          <div><dt><b className="k2" />Total interest</dt><dd>{inr(interest)}</dd></div>
          <div><dt>Total paid to the bank</dt><dd>{inr(loan + interest)}</dd></div>
        </dl>
        <p className="note">A rough guide. We get offers from four or more banks and put them side by side for you.</p>
      </div>
    </div>
  );
}
