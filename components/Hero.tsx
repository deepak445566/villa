'use client';
import { useEffect, useRef } from 'react';
import { plots } from '@/lib/content';
import { localities } from '@/lib/listings';
import { villas } from '@/lib/villas';
import { Arrow } from './Icons';
import { openQuote } from './Quote';

// Every figure here comes from the site's own data (or the FAQ promise), so it changes when the data does.
const facts: [string, string][] = [
  [String(plots.filter((p) => p.status === 'available').length), 'plots still open at Neem Court'],
  [String(villas.length), 'villa designs, built at a fixed rate'],
  [String(localities.length), 'localities we know street by street'],
  ['7', 'days for a written title report on any home'],
];

export default function Hero() {
  const video = useRef<HTMLVideoElement>(null);

  // Muted autoplay is allowed everywhere; set it on the element too, since the server HTML may not carry it.
  // People who ask for less motion get the still frame instead.
  useEffect(() => {
    const v = video.current;
    if (!v) return;
    v.muted = true;
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) { v.pause(); return; }
    v.play().catch(() => {});
  }, []);

  return (
    <section className="hero">
      {/* Home tour clip: Pexels video 11630727 (free to use, no credit needed). */}
      <video ref={video} className="hero-video" autoPlay muted loop playsInline preload="auto" poster="/video/home-tour.jpg" aria-hidden="true">
        <source src="/video/home-tour-720.mp4" type="video/mp4" media="(max-width: 999px)" />
        <source src="/video/home-tour-1080.mp4" type="video/mp4" />
      </video>

      <div className="hero-inner">
        <div className="hero-copy">
          <h1>Every home visited. One promise: <span>clear papers.</span></h1>
          <p className="lede">Villas, flats, offices and plots, each one title-checked by our own team before you see it.</p>
          <div className="hero-acts">
            <a className="button" href="#properties"><span>See properties</span><Arrow /></a>
            <button type="button" className="button plain" onClick={openQuote}>Ask for a quote</button>
          </div>
        </div>
      </div>

      <dl className="facts">
        {facts.map(([k, v]) => <div key={v}><dt>{k}</dt><dd>{v}</dd></div>)}
      </dl>
    </section>
  );
}
