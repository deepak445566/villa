'use client';
import { useState, type CSSProperties } from 'react';
import type { PType } from '@/lib/listings';
import Icon, { Arrow } from './Icons';
import { openQuote } from './Quote';
import { Block } from './PropertyArt';

const modes: { kind: PType; label: string }[] = [
  { kind: 'villa', label: 'Villas' },
  { kind: 'apartment', label: 'Flats' },
  { kind: 'office', label: 'Offices' },
  { kind: 'plot', label: 'Plots' },
];

export type Filters = { deal: 'buy' | 'rent'; type: PType | 'all'; area: string };
export function search(f: Partial<Filters>) {
  window.dispatchEvent(new CustomEvent('search', { detail: f }));
  document.getElementById('properties')?.scrollIntoView({ behavior: 'smooth' });
}

export default function Hero() {
  const [n, setN] = useState(0);
  const [paused, setPaused] = useState(false);
  const here = modes[n].kind;

  return (
    <section className="hero relative overflow-clip bg-deep text-paper" data-mode={here}>
      <div className="grid min-h-[min(100svh,980px)] items-center gap-6 px-[var(--edge)] pt-[calc(var(--top)+24px)] pb-10 max-lg:min-h-0 max-lg:content-start max-lg:gap-5 max-lg:pb-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)] lg:pb-14">
        <div className="relative z-[1] max-lg:contents">
          <h1 className="text-[clamp(40px,min(5.2vw,9svh),84px)] leading-none tracking-[-0.03em] max-lg:text-center">
            <b data-word="villa">Villas</b>, <b data-word="apartment">flats</b>, <b data-word="office">offices</b> and <b data-word="plot">plots</b>, sold the honest way.
          </h1>
          <p className="mt-6 max-w-[460px] text-[19px] leading-normal text-[#c5d8cf] max-lg:mx-auto max-lg:mt-0 max-lg:text-center">We check every title before we show you a home. We also design and build villas on your own plot.</p>

          <div className="relative z-[1] mt-9 flex flex-wrap gap-3 max-lg:order-2 max-lg:mt-2 max-lg:justify-center">
            <button type="button" className="button max-sm:flex-1 max-sm:px-4" onClick={openQuote}><span>Get a quote</span><Arrow /></button>
            <a href="#properties" className="button plain max-sm:flex-1 max-sm:px-4">See properties</a>
          </div>
        </div>

        <div className="relative h-[clamp(260px,44svh,520px)] max-lg:order-1 max-lg:mx-auto max-lg:h-auto max-lg:w-full max-lg:max-w-[560px] lg:h-[min(72svh,720px)]">
          <div className="h-full max-lg:-mt-[10%] max-lg:aspect-[1440/1130] max-lg:h-auto"><Block here={here} /></div>
          <div className="modes absolute right-0 bottom-0 left-0 flex items-center gap-1 max-lg:relative max-lg:mt-1 lg:left-auto lg:w-[min(460px,100%)]" data-paused={paused || undefined}>
            {modes.map((m, i) => (
              <button key={m.kind} aria-pressed={i === n} onClick={() => setN(i)}>
                {m.label}
                {i === n && <i style={{ animationDuration: '4.5s' } as CSSProperties} onAnimationEnd={() => setN((n + 1) % modes.length)} />}
              </button>
            ))}
            <button className="hold" aria-label={paused ? 'Play' : 'Pause'} onClick={() => setPaused(!paused)}>
              <Icon name={paused ? 'play' : 'pause'} size={16} weight={6} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
