import type { CSSProperties } from 'react';
import { dice, flat, front, line, side } from '@/lib/iso';
import type { PType } from '@/lib/listings';

type Tone = [top: string, front: string, side: string];
type Solid = { at: [x0: number, x1: number, y0: number, y1: number, z0: number, z1: number]; tone: Tone };

const WHITE: Tone = ['#ffffff', '#9fb8ad', '#d6e4dc'];
const STONE: Tone = ['#f3f6f4', '#a9b8b0', '#cdd9d2'];
const GLASS: Tone = ['#d9eeea', '#2f6f66', '#79b5aa'];
const BLUE: Tone = ['#ffb38f', '#c9420f', '#ff5b1f'];
const LIME: Tone = ['#ffe08f', '#c98f0f', '#ffc23d'];
const NAVY: Tone = ['#2a5a50', '#0b241f', '#10312b'];
const LEAF: Tone = ['#c6e6a0', '#3f8a5e', '#7cc28a'];

const s = (x0: number, x1: number, y0: number, y1: number, z0: number, z1: number, tone: Tone): Solid => ({ at: [x0, x1, y0, y1, z0, z1], tone });

// Each builder fills a 14 x 14 m lot whose back corner sits at (ox, oy).
function villa(ox: number, oy: number, seed: number): Solid[] {
  const r = dice(seed + 1), w = r() > 0.5 ? 1 : 0;
  return [
    s(0.8, 2, 11, 12.2, 0, 2.4, LEAF), s(0.8, 2, 2, 3.2, 0, 1.8, LEAF),
    s(2, 10, 3, 10, 0, 3.2, WHITE), s(3, 8, 9.92, 10.06, 0.3, 2.7, GLASS), s(2, 4, 10, 11.3, 2.7, 2.95, LIME),
    s(4 - w, 11.5, 2, 7.5, 3.2, 6.2, WHITE), s(5 - w, 10.6, 7.44, 7.58, 3.7, 5.7, GLASS), s(11.44, 11.58, 3, 6.6, 3.7, 5.7, GLASS),
    s(3.4 - w, 12.1, 1.5, 8.1, 6.2, 6.5, STONE),
    s(8.6, 13.2, 10.6, 13.2, 0, 0.18, BLUE),
  ].map((x) => ({ ...x, at: [x.at[0] + ox, x.at[1] + ox, x.at[2] + oy, x.at[3] + oy, x.at[4], x.at[5]] }));
}

function apartment(ox: number, oy: number, seed: number, floors?: number): Solid[] {
  const r = dice(seed + 7), n = floors ?? 8 + Math.floor(r() * 5), list: Solid[] = [];
  const low = 4 + Math.floor(r() * 3);
  for (let f = 0; f < low; f++) { const z = f * 0.95; list.push(s(1, 4.6, 1, 6, z, z + 0.16, STONE), s(1.15, 4.45, 1.15, 5.85, z + 0.16, z + 0.95, GLASS)); }
  list.push(s(0.9, 4.7, 0.9, 6.1, low * 0.95, low * 0.95 + 0.25, STONE));
  for (let f = 0; f < n; f++) {
    const z = f * 0.95;
    list.push(s(5, 11.5, 5, 11.5, z, z + 0.16, WHITE), s(5.2, 11.3, 5.2, 11.3, z + 0.16, z + 0.95, GLASS));
    if (f % 2 && f > 0) list.push(s(11.3, 12.2, 7, 9.6, z + 0.16, z + 0.28, LIME));
  }
  list.push(s(4.9, 11.6, 4.9, 11.6, n * 0.95, n * 0.95 + 0.3, WHITE), s(7, 9.5, 7, 9.5, n * 0.95 + 0.3, n * 0.95 + 1.1, LIME));
  list.push(s(1.5, 2.6, 11.6, 12.7, 0, 2, LEAF));
  return list.map((x) => ({ ...x, at: [x.at[0] + ox, x.at[1] + ox, x.at[2] + oy, x.at[3] + oy, x.at[4], x.at[5]] }));
}

function office(ox: number, oy: number, seed: number): Solid[] {
  const r = dice(seed + 3), n = 5 + Math.floor(r() * 3), list: Solid[] = [];
  for (let f = 0; f < n; f++) { const z = f * 1.25; list.push(s(2, 12, 3, 10.5, z, z + 0.22, STONE), s(2.15, 11.85, 3.15, 10.35, z + 0.22, z + 1.25, BLUE)); }
  list.push(s(1.9, 12.1, 2.9, 10.6, n * 1.25, n * 1.25 + 0.3, STONE), s(3, 5.5, 4, 6.5, n * 1.25 + 0.3, n * 1.25 + 1.4, STONE));
  list.push(s(5, 9, 10.5, 12, 1.4, 1.65, LIME), s(0.6, 1.6, 11.8, 12.8, 0, 2, LEAF), s(12.4, 13.4, 11.8, 12.8, 0, 2, LEAF));
  return list.map((x) => ({ ...x, at: [x.at[0] + ox, x.at[1] + ox, x.at[2] + oy, x.at[3] + oy, x.at[4], x.at[5]] }));
}

function shop(ox: number, oy: number): Solid[] {
  const list: Solid[] = [s(1, 13, 3, 9, 3, 5.6, STONE), s(0.9, 13.1, 2.9, 9.1, 5.6, 5.9, WHITE)];
  for (let i = 0; i < 3; i++) {
    const x = 1 + i * 4;
    list.push(s(x, x + 3.8, 3, 9, 0, 3, WHITE), s(x + 0.4, x + 3.4, 8.94, 9.08, 0.2, 2.3, GLASS), s(x + 0.2, x + 3.6, 9, 10.3, 2.4, 2.65, i === 1 ? BLUE : LIME));
  }
  list.push(s(2, 6, 4, 8, 6.2, 6.8, NAVY));
  return list.map((x) => ({ ...x, at: [x.at[0] + ox, x.at[1] + ox, x.at[2] + oy, x.at[3] + oy, x.at[4], x.at[5]] }));
}

function plot(ox: number, oy: number): Solid[] {
  const list: Solid[] = [];
  const wall = (x0: number, x1: number, y0: number, y1: number) => list.push(s(x0, x1, y0, y1, 0, 0.45, STONE));
  wall(7.4, 13.4, 7.4, 7.6); wall(7.4, 7.6, 7.6, 13.4); wall(13.2, 13.4, 7.6, 13.4);
  for (const [x, y] of [[7.4, 13.2], [13.2, 13.2]]) list.push(s(x, x + 0.25, y, y + 0.25, 0, 1, LIME));
  list.push(s(2, 2.2, 11, 11.2, 0, 2.2, NAVY), s(1.2, 3, 11.18, 11.28, 1.3, 2.4, WHITE), s(9.6, 10.8, 2, 3.2, 0, 2, LEAF), s(3.2, 4.4, 3, 4.2, 0, 2.4, LEAF));
  return list.map((x) => ({ ...x, at: [x.at[0] + ox, x.at[1] + ox, x.at[2] + oy, x.at[3] + oy, x.at[4], x.at[5]] }));
}

function Solids({ list }: { list: Solid[] }) {
  return (
    <>
      {[...list].sort((a, b) => a.at[0] + a.at[1] + a.at[2] + a.at[3] - (b.at[0] + b.at[1] + b.at[2] + b.at[3])).map(({ at: [x0, x1, y0, y1, z0, z1], tone }, i) => (
        <g key={i} strokeWidth="0.6" strokeLinejoin="round">
          <path d={front(y1, x0, x1, z0, z1)} fill={tone[1]} stroke={tone[1]} />
          <path d={side(x1, y0, y1, z0, z1)} fill={tone[2]} stroke={tone[2]} />
          <path d={flat(z1, x0, x1, y0, y1)} fill={tone[0]} stroke={tone[0]} />
        </g>
      ))}
    </>
  );
}

function Ground({ ox, oy, kind, color = '#e6eee9' }: { ox: number; oy: number; kind: PType; color?: string }) {
  return (
    <g>
      <path d={flat(0, ox, ox + 14, oy, oy + 14)} fill={color} />
      {kind === 'plot' && (
        <g fill="none" stroke="#9fb8ad" strokeWidth="1.4" strokeDasharray="6 5">
          <path d={line([ox + 7, oy + 0.6, 0], [ox + 7, oy + 13.4, 0])} />
          <path d={line([ox + 0.6, oy + 7, 0], [ox + 13.4, oy + 7, 0])} />
          <path d={flat(0, ox + 7.5, ox + 13.3, oy + 7.5, oy + 13.3)} fill="rgb(255 194 61 / 0.35)" stroke="#c98f0f" strokeDasharray="0" />
        </g>
      )}
    </g>
  );
}

export function build(kind: PType, ox: number, oy: number, seed: number, floors?: number) {
  return kind === 'villa' ? villa(ox, oy, seed) : kind === 'apartment' ? apartment(ox, oy, seed, floors) : kind === 'office' ? office(ox, oy, seed) : kind === 'shop' ? shop(ox, oy) : plot(ox, oy);
}

/** The drawing on a listing card. */
export default function PropertyArt({ kind, seed, label }: { kind: PType; seed: number; label: string }) {
  return (
    <svg viewBox="-400 -300 800 640" role="img" aria-label={label} className="h-full w-full">
      <Ground ox={0} oy={0} kind={kind} />
      <Solids list={build(kind, 0, 0, seed)} />
    </svg>
  );
}

const lots: { kind: PType; ox: number; oy: number; floors?: number }[] = [
  { kind: 'villa', ox: 0, oy: 0 },
  { kind: 'apartment', ox: 16, oy: 0, floors: 13 },
  { kind: 'office', ox: 0, oy: 16 },
  { kind: 'plot', ox: 16, oy: 16 },
];

/** Four lots on one block. The lot that matches `here` rises and takes colour. */
export function Block({ here }: { here: PType }) {
  return (
    <svg viewBox="-720 -330 1440 1130" className="h-full w-full" role="img" aria-label="A block with a villa, an apartment tower, an office and open plots">
      <path d={flat(-0.6, -2, 32, -2, 32)} fill="#12362f" />
      <g stroke="#2f5d53" strokeWidth="2" strokeDasharray="10 12" className="lanes">
        <path d={line([15, -2, 0], [15, 32, 0])} />
        <path d={line([-2, 15, 0], [32, 15, 0])} />
      </g>
      {lots.map((lot, i) => (
        <g key={lot.kind} className={`lot${here === lot.kind ? ' here' : ''}`} style={{ '--i': i } as CSSProperties}>
          <path className="shade" d={flat(0, lot.ox, lot.ox + 14, lot.oy, lot.oy + 14)} />
          <g className="lift">
            <Ground ox={lot.ox} oy={lot.oy} kind={lot.kind} color={here === lot.kind ? '#eef5f1' : '#1d4a40'} />
            <Solids list={build(lot.kind, lot.ox, lot.oy, 4, lot.floors)} />
          </g>
        </g>
      ))}
    </svg>
  );
}
