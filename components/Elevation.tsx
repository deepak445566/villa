'use client';
import { useEffect, useId, useRef, useState, type CSSProperties, type ReactNode } from 'react';
import type { Part, Villa } from '@/lib/villas';
import { clock } from '@/lib/format';
import { useInView } from './useInView';

const S = 40; // px per metre
const P = 0.45;
const box = (x: number, y: number, w: number, h: number) => `M${x} ${y}h${w}v${h}h${-w}Z`;
const clamp = (n: number, a = 0, b = 1) => Math.min(b, Math.max(a, n));
const mix = (a: string, b: string, k: number) => {
  const pa = a.match(/\w\w/g)!.map((x) => parseInt(x, 16)), pb = b.match(/\w\w/g)!.map((x) => parseInt(x, 16));
  return '#' + pa.map((x, i) => Math.round(x + (pb[i] - x) * k).toString(16).padStart(2, '0')).join('');
};

function sunAt(t: number) {
  const day = (t - 6.1) / 12.4;
  if (day <= 0 || day >= 1) return { day, alt: -5, phi: 0, dark: 1 };
  const alt = 66 * Math.sin(Math.PI * day);
  return { day, alt, phi: -72 + 144 * day, dark: clamp(1 - alt / 7) };
}

function note(t: number) {
  if (t < 6.3 || t > 18.6) return 'After dark the jaali screens and courtyard glass glow from inside.';
  if (t < 9.5) return 'Morning sun comes in low from the east and warms the courtyard first.';
  if (t < 14.5) return 'High sun: the deep slab edges keep the glass in shade through the hot hours.';
  return 'Low western sun lands on the teak screens and fins, not on bedroom glass.';
}

const fills: Record<string, string> = { plaster: '#ffffff', stone: 'STONE', teak: '#9a7352', dark: '#1b4a40', grey: '#d6e4dc' };

export default function Elevation({ v, live = false, compact = false }: { v: Villa; live?: boolean; compact?: boolean }) {
  const [ref, seen] = useInView<HTMLDivElement>();
  const uid = useId().replace(/:/g, '');
  const [t, setT] = useState(live ? 7 : 10.5);
  const touched = useRef(false);
  const raf = useRef(0);

  const play = (from = 6, to = 16, ms = 6500) => {
    cancelAnimationFrame(raf.current);
    const start = performance.now();
    const step = (now: number) => {
      const k = clamp((now - start) / ms);
      setT(from + (to - from) * (0.5 - Math.cos(Math.PI * k) / 2));
      if (k < 1) raf.current = requestAnimationFrame(step);
    };
    raf.current = requestAnimationFrame(step);
  };

  useEffect(() => {
    if (!live || !seen) return;
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) { setT(16); return; }
    const id = setTimeout(() => { if (!touched.current) play(7, 16, 6000); }, 2300);
    return () => { clearTimeout(id); cancelAnimationFrame(raf.current); };
  }, [live, seen, v.slug]);

  const ml = compact ? 2.6 : 4.4, mr = compact ? 2.6 : 3.6, top = compact ? 10.6 : 11.4, below = compact ? 0.4 : 1.1;
  const W = (v.width + ml + mr) * S, H = (top + below) * S, G = top * S;
  const X = (x: number) => (ml + x) * S, Y = (y: number) => G - y * S;
  const sun = sunAt(t);
  const sky = live ? mix(mix('#ffd9b0', '#e3efe8', clamp(sun.alt / 28)), '#10312b', sun.dark) : 'none';

  let i = 0;
  const ln = (d: string, extra?: CSSProperties) => <path key={'l' + i} className="ln" pathLength={1} d={d} style={{ '--i': i++, ...extra } as CSSProperties} />;
  const surface: ReactNode[] = [], edge: ReactNode[] = [], glow: ReactNode[] = [], clip: ReactNode[] = [], shadow: ReactNode[] = [];
  const tanA = Math.tan((Math.max(sun.alt, 0) * Math.PI) / 180), phi = (sun.phi * Math.PI) / 180;
  const cast = (pts: [number, number][], d: number, key: string) => {
    if (sun.alt <= 0) return;
    const dy = Math.min(d * tanA / Math.cos(phi), 3.2), dx = clamp(d * Math.tan(phi), -2.5, 2.5);
    const poly = [...pts, ...[...pts].reverse().map(([x, y]) => [x + dx, y - dy] as [number, number])];
    shadow.push(<polygon key={key} points={poly.map(([x, y]) => `${X(x)},${Y(y)}`).join(' ')} />);
  };

  v.elevation.forEach((p: Part, n) => {
    const k = `${p.k}${n}`;
    switch (p.k) {
      case 'wall': {
        const d = box(X(p.x), Y(p.y1), p.w * S, (p.y1 - p.y0) * S);
        clip.push(<path key={k} d={d} />);
        surface.push(<path key={k} className="fl" d={d} fill={p.mat === 'stone' ? `url(#stone${uid})` : fills[p.mat]} />, ln(d));
        if (p.mat === 'teak') surface.push(<path key={k + 'g'} className="fl dt" d={Array.from({ length: Math.floor(p.w / 0.3) }, (_, j) => `M${X(p.x + 0.15 + j * 0.3)} ${Y(p.y1)}V${Y(p.y0)}`).join('')} stroke="#6e4f36" />);
        break;
      }
      case 'col': {
        const d = box(X(p.x - 0.15), Y(p.y1), 0.3 * S, (p.y1 - p.y0) * S);
        clip.push(<path key={k} d={d} />);
        surface.push(<path key={k} className="fl" d={d} fill="#f3f6f4" />, ln(d));
        break;
      }
      case 'door': {
        const d = box(X(p.x), Y(p.y1), p.w * S, (p.y1 - p.y0) * S);
        surface.push(<path key={k} className="fl" d={d} fill="#10312b" />, ln(d), <path key={k + 'g'} className="fl dt" stroke="#2a5a50" d={Array.from({ length: Math.floor(p.w / 0.12) }, (_, j) => `M${X(p.x + 0.06 + j * 0.12)} ${Y(p.y1) + 4}V${Y(p.y0) - 2}`).join('')} />, <circle key={k + 'h'} className="fl" cx={X(p.x + p.w - 0.14)} cy={Y(1.5)} r={2} fill="#ffc23d" />);
        break;
      }
      case 'glass': {
        const n = p.n ?? 1, d = box(X(p.x), Y(p.y1), p.w * S, (p.y1 - p.y0) * S);
        const mull = Array.from({ length: n - 1 }, (_, j) => `M${X(p.x + (p.w / n) * (j + 1))} ${Y(p.y1)}V${Y(p.y0)}`).join('');
        surface.push(
          <path key={k} className="fl" d={d} fill="#8fc2c4" />,
          <path key={k + 'r'} className="fl" d={`M${X(p.x)} ${Y(p.y0 + (p.y1 - p.y0) * 0.35)}L${X(p.x + p.w * 0.45)} ${Y(p.y1)}H${X(p.x + p.w * 0.7)}L${X(p.x)} ${Y(p.y0)}Z`} fill="#e0f0ee" opacity={0.6} />,
          ln(d), mull && <path key={k + 'm'} className="fl dt" d={mull} stroke="#10312b" strokeWidth={2} />,
        );
        glow.push(<path key={k} d={d} />);
        break;
      }
      case 'louvre': {
        const bars = Array.from({ length: Math.floor(p.w / 0.17) }, (_, j) => box(X(p.x + 0.05 + j * 0.17), Y(p.y1), 0.07 * S, (p.y1 - p.y0) * S)).join('');
        surface.push(<path key={k} className="fl" d={bars} fill="#9a7352" stroke="#5e4330" strokeWidth={0.6} />, ln(box(X(p.x), Y(p.y1), p.w * S, (p.y1 - p.y0) * S)));
        break;
      }
      case 'fins': {
        const gap = p.w / (p.n - 1);
        for (let j = 0; j < p.n; j++) {
          const d = box(X(p.x + j * gap - 0.08), Y(p.y1), 0.16 * S, (p.y1 - p.y0) * S);
          surface.push(<path key={k + j} className="fl" d={d} fill="#ffffff" />, ln(d));
        }
        break;
      }
      case 'slab': {
        const th = p.t ?? 0.3, d = box(X(p.x), Y(p.y + th), p.w * S, th * S);
        edge.push(<path key={k} className="fl" d={d} fill="#f3f6f4" />, ln(d));
        if (p.d) cast([[p.x, p.y], [p.x + p.w, p.y]], p.d, k);
        break;
      }
      case 'rail': {
        const d = box(X(p.x), Y(p.y + 1), p.w * S, S);
        edge.push(<path key={k} className="fl" d={d} fill="#bfe0d6" opacity={0.4} />, ln(`M${X(p.x)} ${Y(p.y + 1)}H${X(p.x + p.w)}`, { strokeWidth: 2.4 }),
          <path key={k + 'p'} className="fl dt" d={Array.from({ length: Math.floor(p.w / 1.2) + 1 }, (_, j) => `M${X(p.x + Math.min(j * 1.2, p.w))} ${Y(p.y + 1)}V${Y(p.y)}`).join('')} stroke="#10312b" />);
        break;
      }
      case 'pergola': {
        const posts = [p.x, p.x + p.w];
        edge.push(...posts.map((x, j) => ln(box(X(x - 0.08), Y(p.y), 0.16 * S, (p.y - 7.35) * S), { '--k': j } as CSSProperties)),
          ln(box(X(p.x - 0.3), Y(p.y + 0.22), (p.w + 0.6) * S, 0.22 * S)),
          <path key={k + 's'} className="fl" d={Array.from({ length: Math.floor((p.w + 0.6) / 0.4) }, (_, j) => box(X(p.x - 0.2 + j * 0.4), Y(p.y + 0.38), 0.12 * S, 0.16 * S)).join('')} fill="#ff5b1f" stroke="#c9420f" strokeWidth={0.6} />);
        break;
      }
      case 'pitch': {
        const at = (x: number) => p.yl + ((p.yr - p.yl) * (x - p.x)) / p.w;
        const gable = `M${X(0)} ${Y(7.05)}H${X(v.width)}V${Y(at(v.width))}L${X(0)} ${Y(at(0))}Z`;
        clip.push(<path key={k + 'c'} d={gable} />);
        surface.push(<path key={k + 'g'} className="fl" d={gable} fill="#ffffff" />, ln(gable));
        const d = `M${X(p.x)} ${Y(p.yl)}L${X(p.x + p.w)} ${Y(p.yr)}L${X(p.x + p.w)} ${Y(p.yr + 0.38)}L${X(p.x)} ${Y(p.yl + 0.38)}Z`;
        edge.push(<path key={k} className="fl" d={d} fill="#d0582a" />, ln(d),
          <path key={k + 't'} className="fl dt" stroke="#10312b" d={Array.from({ length: Math.floor(p.w / 0.32) }, (_, j) => { const x = p.x + 0.16 + j * 0.32; return `M${X(x)} ${Y(at(x) + 0.38)}v${0.38 * S}`; }).join('')} />);
        cast([[p.x, p.yl], [p.x + p.w, p.yr]], 0.8, k);
        break;
      }
    }
  });

  const tree = (x: number, r: number, trunk: number, tone: string, key: string) => {
    const cy = trunk + r * 0.8;
    const blobs: [number, number, number][] = [[0, 0, 1], [-0.62, -0.18, 0.62], [0.6, -0.12, 0.66], [-0.3, 0.42, 0.6], [0.34, 0.4, 0.62]];
    return (
      <g key={key} className="tree" style={{ animationDelay: `${-x}s` }}>
        {ln(`M${X(x)} ${Y(0)}L${X(x + 0.05)} ${Y(trunk)}`, { strokeWidth: 3 })}
        {ln(`M${X(x + 0.04)} ${Y(trunk * 0.75)}L${X(x - r * 0.4)} ${Y(cy - 0.2)}`, { strokeWidth: 1.6 })}
        {blobs.map(([bx, by, br], j) => {
          const cx = X(x + bx * r), cyy = Y(cy + by * r), rr = br * r * S * 0.62;
          const d = `M${cx - rr} ${cyy}a${rr} ${rr} 0 1 0 ${2 * rr} 0a${rr} ${rr} 0 1 0 ${-2 * rr} 0Z`;
          return <g key={j}><path className="fl" d={d} fill={tone} opacity={0.92} />{ln(d, { strokeWidth: 1 })}</g>;
        })}
      </g>
    );
  };

  const levels: [number, string][] = [[P, '+0.45 FFL'], [3.75, '+3.75 FFL'], [7.05, '+7.05 TOS']];
  const sx = X(v.width + mr - 1.2) - sun.day * (v.width + ml + mr - 3) * S, sy = Y(top - 0.9) + (1 - Math.sin(Math.PI * clamp(sun.day))) * 3.2 * S;

  return (
    <div ref={ref} className={`elev${seen ? ' on' : ''}${compact ? ' compact' : ''}`}>
      <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label={`South elevation of Villa ${v.code}, ${v.name}`}>
        <defs>
          <pattern id={`stone${uid}`} width="44" height="18" patternUnits="userSpaceOnUse">
            <rect width="44" height="18" fill="#cdd9d2" />
            <path d="M0 0.5H44M0 9.5H44M14 0V9M36 0V9M6 9V18M27 9V18" stroke="#a9b8b0" strokeWidth="1" />
          </pattern>
          <pattern id={`earth${uid}`} width="10" height="10" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><path d="M0 0V10" stroke="#c4d3cb" strokeWidth="1" /></pattern>
          <clipPath id={`walls${uid}`}>{clip}</clipPath>
          <filter id={`blur${uid}`} x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="9" /></filter>
        </defs>
        {live && <rect className="sky" x={X(-ml + 2.3)} y="0" width={W - X(-ml + 2.3)} height={G} fill={sky} />}
        {live && sun.alt > 0 && <circle cx={sx} cy={sy} r={13} fill="#ffd166" opacity={clamp(sun.alt / 6)} />}
        <rect x="0" y={G} width={W} height={below * S} fill={`url(#earth${uid})`} opacity={0.7} />
        {tree(-2.3, compact ? 1.8 : 2.3, compact ? 3.2 : 3.8, '#8fbe5c', 'neem')}
        {surface}
        <g className="shadow" clipPath={`url(#walls${uid})`} fill="#10312b" opacity={0.2}>{shadow}</g>
        <path className="fl" d={box(X(-0.15), Y(P), (v.width + 0.3) * S, P * S)} fill="#a9b8b0" />
        {ln(box(X(-0.15), Y(P), (v.width + 0.3) * S, P * S))}
        {edge}
        {tree(v.width + 1.5, compact ? 1.1 : 1.35, compact ? 2.1 : 2.5, '#a9cf73', 'champa')}
        {ln(`M0 ${G}H${W}`, { strokeWidth: 2 })}
        {live && sun.dark > 0 && <rect x={X(-ml + 2.3)} y="0" width={W} height={G} fill="#06170f" opacity={sun.dark * 0.42} pointerEvents="none" />}
        {live && sun.dark > 0 && (
          <g opacity={sun.dark}>
            <g fill="#ffc23d" filter={`url(#blur${uid})`} opacity={0.7}>{glow}</g>
            <g fill="#ffe08f">{glow}</g>
          </g>
        )}
        {!compact && (
          <g className="fl labels">
            {levels.map(([y, label]) => (
              <g key={label}>
                <path d={`M${X(-ml + 0.3)} ${Y(y)}H${X(-0.4)}`} stroke="#10312b" strokeDasharray="4 4" strokeWidth={0.8} />
                <path d={`M${X(-ml + 0.5)} ${Y(y)}l-6 -9h12Z`} fill="#10312b" />
                <rect x={X(-ml + 0.75)} y={Y(y) - 21} width={78} height={15} fill="#ffffff" />
                <text x={X(-ml + 0.85)} y={Y(y) - 9}>{label}</text>
              </g>
            ))}
            <path d={`M${X(0)} ${G + 22}H${X(v.width)}M${X(0)} ${G + 14}v16M${X(v.width)} ${G + 14}v16`} stroke="#10312b" strokeWidth={0.9} />
            <rect x={X(v.width / 2) - 34} y={G + 14} width={68} height={16} fill="#ffffff" />
            <text x={X(v.width / 2)} y={G + 26} textAnchor="middle">{v.width.toFixed(2)} m</text>
            <g transform={`translate(${X(v.width + 0.6)} ${Y(0)})`} fill="#10312b" opacity={0.8}>
              <circle cx="0" cy="-62" r="5.5" />
              <path d="M-6.5 -54.5h13l1.5 24h-3.5l-2 30.5h-3l-0.8-26-0.7 26h-3l-2-30.5h-3.5z" />
            </g>
          </g>
        )}
      </svg>
      {live && (
        <div className="sunbar">
          <label htmlFor={`sun-${v.code}`}>Move the sun</label>
          <input id={`sun-${v.code}`} type="range" min={5.5} max={20} step={0.05} value={t}
            onChange={(e) => { touched.current = true; cancelAnimationFrame(raf.current); setT(+e.target.value); }} />
          <output htmlFor={`sun-${v.code}`}>{clock(t)}</output>
          <button type="button" onClick={() => { touched.current = true; play(5.6, 19.8, 9000); }}>Play a day</button>
          <p aria-live="polite">{note(t)}</p>
        </div>
      )}
    </div>
  );
}
