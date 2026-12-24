'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';
import { nav, site, tel } from '@/lib/site';
import Icon, { Logo, type IconName } from './Icons';

export default function Header() {
  const [open, setOpen] = useState(false);
  const bar = useRef<HTMLElement>(null);
  // Over the opening video the bar floats as a rounded strip; once the video has scrolled away it becomes a full-width bar.
  // Pages without the video start with the full bar.
  const home = usePathname() === '/';
  const [full, setFull] = useState(!home);
  useEffect(() => {
    const hero = document.querySelector<HTMLElement>('.hero');
    if (!hero) { setFull(true); return; }
    const onScroll = () => setFull(hero.getBoundingClientRect().bottom <= (bar.current?.offsetHeight ?? 62) + 14);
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

  return (
    <header className="top" ref={bar} data-full={full || undefined}>
      <Link href="/" className="brand" aria-label={`${site.name}, home`} onClick={() => setOpen(false)}><Logo /></Link>
      <button type="button" className="burger" aria-expanded={open} aria-controls="menu" aria-label={open ? 'Close menu' : 'Open menu'} onClick={() => setOpen(!open)}><span /><span /><span /></button>
      <div id="menu" className={`menu${open ? ' open' : ''}`}>
        <nav aria-label="Main">
          {nav.map(([label, href]) => <Link key={label} href={href} onClick={() => setOpen(false)}>{label}</Link>)}
        </nav>
        <div className="actions">
          <a href={tel} className="tel"><Icon name="phone" size={17} weight={4} />{site.phone}</a>
          <Link href="/#contact" className="button" onClick={() => setOpen(false)}>Book a visit</Link>
        </div>
      </div>
    </header>
  );
}

const tabs: { id: string; label: string; icon: IconName }[] = [
  { id: 'main', label: 'Home', icon: 'home' },
  { id: 'properties', label: 'Buy & rent', icon: 'key' },
  { id: 'contact', label: 'Enquire', icon: 'send' },
  { id: 'villas', label: 'Villas', icon: 'villa' },
  { id: 'faqs', label: 'Help', icon: 'help' },
];

/** The bar at the bottom of the screen on phones. Names fold away while you scroll down. */
export function Tabs() {
  const bar = useRef<HTMLElement>(null);
  const home = usePathname() === '/';
  const [active, setActive] = useState('main');
  useEffect(() => {
    if (!home) return;
    let last = scrollY;
    const onScroll = () => {
      const y = scrollY;
      if (Math.abs(y - last) > 6) { bar.current?.toggleAttribute('data-mini', y > last && y > 80); last = y; }
      const passed = tabs.filter((t) => t.id !== 'contact' && (document.getElementById(t.id)?.getBoundingClientRect().top ?? Infinity) < innerHeight * 0.4);
      setActive(passed.at(-1)?.id ?? 'main');
    };
    onScroll();
    addEventListener('scroll', onScroll, { passive: true });
    return () => removeEventListener('scroll', onScroll);
  }, [home]);
  return (
    <nav className="tabs" ref={bar} aria-label="Quick links">
      {tabs.map(({ id, label, icon }) => (
        <Link key={id} href={id === 'main' ? '/' : `/#${id}`} className={id === 'contact' ? 'main' : undefined} aria-current={home && active === id ? 'true' : undefined}>
          <Icon name={icon} size={22} weight={4} /><span>{label}</span>
        </Link>
      ))}
    </nav>
  );
}
