'use client';
import { useEffect, useRef } from 'react';
import { site } from '@/lib/site';

/** A home tour plays full screen on loop; the words and two buttons sit over it. */
export default function Hero() {
  const video = useRef<HTMLVideoElement>(null);
  useEffect(() => {
    const v = video.current;
    if (!v) return;
    v.muted = true;
    // People who ask for less motion get the still frame instead.
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) v.pause();
    else v.play().catch(() => {});
  }, []);

  return (
    <section className="hero" id="home">
      <video ref={video} className="hv" autoPlay muted loop playsInline preload="auto" poster="/video/home-tour.jpg" aria-hidden="true">
        <source src="/video/home-tour-720.mp4" type="video/mp4" media="(max-width: 999px)" />
        <source src="/video/home-tour-1080.mp4" type="video/mp4" />
      </video>
      <div className="hin">
        <h1>Flats, villas, plots and offices, checked before you visit.</h1>
        <p>Our team walks every property and reads its title papers first. Buy, rent, sell or build a villa with {site.short}.</p>
        <div className="acts">
          <a className="btn" href="#properties">See properties</a>
          <a className="btn ghost" href="#contact">Book a site visit</a>
        </div>
      </div>
    </section>
  );
}
