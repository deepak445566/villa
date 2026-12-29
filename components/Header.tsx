'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';
import { nav, site } from '@/lib/site';
import { BrandName, Logo } from './Icons';

/** A white bar floating over the opening video; once the video has scrolled away it becomes a full-width bar.
 *  Pages without the video start with the full bar. */
export default function Header() {
  const home = usePathname() === '/';
  const [full, setFull] = useState(!home);
  const [open, setOpen] = useState(false);
  const bar = useRef<HTMLElement>(null);

  useEffect(() => {
    const hero = document.querySelector<HTMLElement>('.hero');
    if (!hero) { setFull(true); return; }
    const onScroll = () => setFull(hero.getBoundingClientRect().bottom <= 90);
    onScroll();
    addEventListener('scroll', onScroll, { passive: true });
    addEventListener('resize', onScroll);
    return () => { removeEventListener('scroll', onScroll); removeEventListener('resize', onScroll); };
  }, [home]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    const onDown = (e: PointerEvent) => { if (!bar.current?.contains(e.target as Node)) setOpen(false); };
    document.addEventListener('keydown', onKey);
    document.addEventListener('pointerdown', onDown);
    return () => { document.removeEventListener('keydown', onKey); document.removeEventListener('pointerdown', onDown); };
  }, []);

  const close = () => setOpen(false);
  return (
    <header className="top" ref={bar} data-full={full || undefined}>
      <div className="bar">
        <Link href="/" className="brand" aria-label={`${site.name}, home`} onClick={close}><Logo /><BrandName /></Link>
        <nav className="links" aria-label="Main">
          {nav.map(([label, href]) => <Link key={label} href={href}>{label}</Link>)}
        </nav>
        <Link href="/#contact" className="btn sm">Book a visit</Link>
        <button type="button" className="menu" aria-expanded={open} aria-controls="sheet" aria-label={open ? 'Close menu' : 'Open menu'} onClick={() => setOpen(!open)}><span /><span /></button>
      </div>
      <nav id="sheet" className="sheet" aria-label="Main" hidden={!open}>
        {nav.map(([label, href]) => <Link key={label} href={href} onClick={close}>{label === 'EMI' ? 'EMI calculator' : label}</Link>)}
        <Link href="/#contact" className="btn" onClick={close}>Book a visit</Link>
      </nav>
    </header>
  );
}
