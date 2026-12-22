'use client';
import Link from 'next/link';
import { useState, type CSSProperties, type ReactNode } from 'react';
import { areas, villas, type Floor, type Opening, type Room, type Villa } from '@/lib/villas';

const U = 32; // px per metre
const PAD = 46;
const WALL = 6;
const inner = new Set(['bed', 'bath', 'dress', 'store', 'utility', 'puja', 'study', 'kitchen']);

function roomAt(rooms: Room[], x: number, y: number) {
  return rooms.find((r) => x > r.x && x < r.x + r.w && y > r.y && y < r.y + r.h);
}

function furniture(r: Room): ReactNode {
  const X = (m: number) => (r.x + m) * U, Y = (m: number) => (r.y + m) * U;
  const rect = (x: number, y: number, w: number, h: number, rx = 0) => <rect x={X(x)} y={Y(y)} width={w * U} height={h * U} rx={rx} />;
  const cx = r.w / 2, cy = r.h / 2;
  switch (r.kind) {
    case 'bed': {
      const bw = r.w >= 3.4 ? 1.8 : 1.5;
      return <>{rect(cx - bw / 2, 0.15, bw, 2)}{rect(cx - bw / 2 + 0.12, 0.25, bw / 2 - 0.18, 0.4, 3)}{rect(cx + 0.06, 0.25, bw / 2 - 0.18, 0.4, 3)}{rect(cx - bw / 2 - 0.55, 0.15, 0.45, 0.45)}{rect(cx + bw / 2 + 0.1, 0.15, 0.45, 0.45)}{r.h > 4 && rect(0.1, r.h - 0.7, Math.min(2.4, r.w - 0.6), 0.6)}</>;
    }
    case 'living':
      return <>{rect(0.2, cy - 1.2, 0.85, 2.4, 4)}{rect(1.6, cy - 0.5, 0.9, 1, 2)}{rect(r.w - 0.75, cy - 0.45, 0.55, 0.9, 3)}{rect(1.4, r.h - 0.55, 1.4, 0.35)}</>;
    case 'dining':
      return <>{rect(cx - 0.9, cy - 0.45, 1.8, 0.9)}{[-0.6, 0, 0.6].map((d) => <g key={d}>{rect(cx + d - 0.22, cy - 0.95, 0.44, 0.4, 2)}{rect(cx + d - 0.22, cy + 0.55, 0.44, 0.4, 2)}</g>)}</>;
    case 'kitchen':
      return <>{rect(0.05, 0.05, r.w - 0.1, 0.6)}{rect(r.w - 0.65, 0.65, 0.6, r.h * 0.6)}<circle cx={X(0.9)} cy={Y(0.35)} r={6} /><circle cx={X(1.45)} cy={Y(0.35)} r={6} />{rect(cx, 0.12, 0.8, 0.45, 4)}{r.h > 4 && rect(cx - 0.9, cy + 0.2, 1.4, 0.8)}</>;
    case 'bath':
      return <>{rect(0.15, 0.15, 0.4, 0.55, 8)}{rect(r.w - 0.65, 0.12, 0.5, 0.38, 6)}{r.h > 1.9 && <rect x={X(r.w - 1.05)} y={Y(r.h - 1.05)} width={0.9 * U} height={0.9 * U} strokeDasharray="3 3" />}</>;
    case 'stair': {
      const steps = Math.max(6, Math.floor((r.w - 0.4) / 0.28));
      const run = (y0: number) => Array.from({ length: steps }, (_, j) => `M${X(0.2 + j * 0.28)} ${Y(y0)}V${Y(y0 + r.h / 2 - 0.25)}`).join('');
      return <><path d={run(0.15) + run(r.h / 2 + 0.1)} /><path d={`M${X(0.3)} ${Y(r.h * 0.73)}H${X(r.w - 0.5)}V${Y(r.h * 0.27)}H${X(0.3)}`} className="arrow" /></>;
    }
    case 'court':
      return <><circle cx={X(cx)} cy={Y(cy)} r={0.9 * U} className="leaf" />{rect(cx - 0.12, cy - 0.12, 0.24, 0.24)}{[[0.2, 0.2], [r.w - 0.7, 0.2], [0.2, r.h - 0.7], [r.w - 0.7, r.h - 0.7]].map(([a, b], j) => <rect key={j} x={X(a)} y={Y(b)} width={0.5 * U} height={0.5 * U} className="leaf" />)}</>;
    case 'porch':
      return <rect x={X(cx - 0.9)} y={Y(Math.max(0.3, cy - 2.2))} width={1.8 * U} height={Math.min(4.4, r.h - 0.6) * U} rx={14} strokeDasharray="5 4" />;
    case 'study':
      return <>{rect(0.2, 0.1, Math.min(1.8, r.w - 0.4), 0.6)}<circle cx={X(0.2 + Math.min(1.8, r.w - 0.4) / 2)} cy={Y(1.05)} r={8} />{r.w > 4 && rect(r.w - 1.1, cy - 0.4, 0.9, 1.6, 4)}</>;
    case 'lounge':
      return <>{rect(cx - 1, 0.15, 2, 0.8, 4)}{rect(cx - 0.45, 1.25, 0.9, 0.6, 2)}{rect(cx - 0.8, r.h - 0.35, 1.6, 0.2)}</>;
    case 'puja':
      return rect(cx - 0.35, 0.15, 0.7, 0.5);
    case 'utility':
      return <>{rect(0.15, 0.15, 0.6, 0.6)}{rect(0.9, 0.15, 0.6, 0.6)}<circle cx={X(0.45)} cy={Y(0.45)} r={6} /></>;
    case 'void':
      return <path d={`M${X(0)} ${Y(0)}L${X(r.w)} ${Y(r.h)}M${X(r.w)} ${Y(0)}L${X(0)} ${Y(r.h)}`} strokeDasharray="6 5" />;
    case 'deck':
      return <path d={Array.from({ length: Math.floor(r.h / 0.3) }, (_, j) => `M${X(0.05)} ${Y(0.15 + j * 0.3)}H${X(r.w - 0.05)}`).join('')} className="planks" />;
    default:
      return null;
  }
}

export function PlanDrawing({ v, floor, active, setActive }: { v: Villa; floor: Floor; active: number; setActive: (n: number) => void }) {
  const W = v.width * U + PAD * 2, H = v.depth * U + PAD * 2 + 26;
  const closed = floor.rooms.filter((r) => !r.open);
  const cut = (o: Opening) => (o.d === 'h' ? { x: o.x * U + 1, y: o.y * U - WALL / 2 - 1, width: o.w * U - 2, height: WALL + 2 } : { x: o.x * U - WALL / 2 - 1, y: o.y * U + 1, width: WALL + 2, height: o.w * U - 2 });

  const swing = (o: Opening) => {
    const probe = (s: number) => (o.d === 'h' ? roomAt(floor.rooms, o.x + o.w / 2, o.y + s * 0.3) : roomAt(floor.rooms, o.x + s * 0.3, o.y + o.w / 2));
    const a = probe(-1), b = probe(1);
    if (!a) return 1;
    if (!b) return -1;
    if (inner.has(a.kind) !== inner.has(b.kind)) return inner.has(a.kind) ? -1 : 1;
    return a.w * a.h < b.w * b.h ? -1 : 1;
  };

  return (
    <svg className="plan" viewBox={`${-PAD} ${-PAD} ${W} ${H}`} role="img" aria-label={`${floor.name} plan of Villa ${v.code}`}>
      <defs>
        <pattern id={`hatch-${v.code}`} width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><path d="M0 0V8" stroke="#c9c0ae" strokeWidth="1" /></pattern>
      </defs>
      {floor.rooms.map((r, n) => (
        <rect key={n} className={`room k-${r.kind}${r.open ? ' open' : ''}${active === n ? ' on' : ''}`} x={r.x * U} y={r.y * U} width={r.w * U} height={r.h * U}
          fill={r.kind === 'porch' || r.kind === 'deck' ? `url(#hatch-${v.code})` : undefined}
          onMouseEnter={() => setActive(n)} onMouseLeave={() => setActive(-1)} onClick={() => setActive(n)} />
      ))}
      <g className="furn">{floor.rooms.map((r, n) => <g key={n}>{furniture(r)}</g>)}</g>
      <g className="openline">{floor.rooms.filter((r) => r.open).map((r, n) => <rect key={n} x={r.x * U} y={r.y * U} width={r.w * U} height={r.h * U} />)}</g>
      <g className="walls">
        {closed.map((r, n) => <path key={n} pathLength={1} style={{ '--i': n } as CSSProperties} d={`M${r.x * U} ${r.y * U}h${r.w * U}v${r.h * U}h${-r.w * U}Z`} />)}
      </g>
      <g className="cuts">
        {[...floor.doors, ...floor.windows].map((o, n) => <rect key={n} {...cut(o)} />)}
      </g>
      <g className="doors">
        {floor.doors.map((o, n) => {
          if (o.t === 'gap') return null;
          if (o.t === 'slide') {
            return o.d === 'h'
              ? <path key={n} d={`M${o.x * U} ${o.y * U - 2}h${o.w * U * 0.55}M${(o.x + o.w * 0.45) * U} ${o.y * U + 2}h${o.w * U * 0.55}`} />
              : <path key={n} d={`M${o.x * U - 2} ${o.y * U}v${o.w * U * 0.55}M${o.x * U + 2} ${(o.y + o.w * 0.45) * U}v${o.w * U * 0.55}`} />;
          }
          const s = swing(o), w = o.w * U, x = o.x * U, y = o.y * U;
          return o.d === 'h'
            ? <path key={n} d={`M${x} ${y}v${s * w}M${x + w} ${y}A${w} ${w} 0 0 ${s > 0 ? 1 : 0} ${x} ${y + s * w}`} />
            : <path key={n} d={`M${x} ${y}h${s * w}M${x} ${y + w}A${w} ${w} 0 0 ${s > 0 ? 0 : 1} ${x + s * w} ${y}`} />;
        })}
      </g>
      <g className="windows">
        {floor.windows.map((o, n) => (o.d === 'h'
          ? <path key={n} d={`M${o.x * U} ${o.y * U - 2}h${o.w * U}M${o.x * U} ${o.y * U + 2}h${o.w * U}`} />
          : <path key={n} d={`M${o.x * U - 2} ${o.y * U}v${o.w * U}M${o.x * U + 2} ${o.y * U}v${o.w * U}`} />))}
      </g>
      <g className="labels">
        {floor.rooms.map((r, n) => {
          const small = r.w < 2.1 || r.h < 2.1;
          const name = r.name.replace(' (double height)', '');
          return (
            <g key={n} transform={`translate(${(r.x + r.w / 2) * U} ${(r.y + r.h / 2) * U})`} className={active === n ? 'on' : ''}>
              <text className="rn" y={r.kind === 'void' ? 4 : -2} fontSize={small ? 8.5 : 10.5}>{name.toUpperCase()}</text>
              {r.kind !== 'void' && r.kind !== 'lobby' && <text className="rd" y={small ? 9 : 12} fontSize={small ? 8 : 9.5}>{r.w.toFixed(1)} × {r.h.toFixed(1)}</text>}
            </g>
          );
        })}
      </g>
      <g className="north" transform={`translate(${v.width * U + 18} ${-24})`}>
        <circle r="13" /><path d="M0 -11L5 7L0 3L-5 7Z" /><text y="-17">N</text>
      </g>
      <g className="scalebar" transform={`translate(0 ${v.depth * U + 30})`}>
        {[0, 1, 2, 3, 4].map((m) => <rect key={m} x={m * U} y={0} width={U} height={5} className={m % 2 ? 'b' : ''} />)}
        <text x={0} y={18}>0</text><text x={U} y={18}>1</text><text x={5 * U} y={18}>5 m</text>
      </g>
    </svg>
  );
}

export default function PlanViewer({ only }: { only?: string }) {
  const list = only ? villas.filter((v) => v.slug === only) : villas;
  const [vi, setVi] = useState(0);
  const [fi, setFi] = useState(0);
  const [active, setActive] = useState(-1);
  const v = list[vi], floor = v.floors[fi], a = areas(v);

  return (
    <div className="planview">
      <div className="planbar">
        {list.length > 1 && (
          <div className="seg" role="tablist" aria-label="Villa">
            {list.map((x, n) => <button key={x.code} role="tab" aria-selected={n === vi} onClick={() => { setVi(n); setActive(-1); }}>Villa {x.code}<span> · {x.name}</span></button>)}
          </div>
        )}
        <div className="seg" role="tablist" aria-label="Floor">
          {v.floors.map((f, n) => <button key={f.name} role="tab" aria-selected={n === fi} onClick={() => { setFi(n); setActive(-1); }}>{f.name}</button>)}
        </div>
      </div>
      <div className="plangrid">
        <div className="planframe" key={v.code + fi}>
          <PlanDrawing v={v} floor={floor} active={active} setActive={setActive} />
        </div>
        <div className="schedule">
          <table>
            <caption>{floor.name}, Villa {v.code}. Sizes in metres.</caption>
            <thead><tr><th>Room</th><th>Size</th><th>m²</th></tr></thead>
            <tbody>
              {floor.rooms.map((r, n) => r.kind === 'void' || r.kind === 'lobby' ? null : (
                <tr key={n} className={active === n ? 'on' : ''} onMouseEnter={() => setActive(n)} onMouseLeave={() => setActive(-1)}>
                  <td>{r.name}{r.open && <small> open</small>}</td><td>{r.w.toFixed(1)} × {r.h.toFixed(1)}</td><td>{(r.w * r.h).toFixed(1)}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <dl className="sums">
            <div><dt>Built-up, both floors</dt><dd>{a.built.toLocaleString('en-IN')} sq ft</dd></div>
            <div><dt>Carpet area, approx.</dt><dd>{a.carpet.toLocaleString('en-IN')} sq ft</dd></div>
            <div><dt>Plot</dt><dd>{v.plot} sq yd</dd></div>
          </dl>
          {!only && <Link className="ask" href={`/villas/${v.slug}`}>Full details of Villa {v.code} →</Link>}
        </div>
      </div>
    </div>
  );
}
