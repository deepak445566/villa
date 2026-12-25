// Building drawings for listing cards: front views with a little depth, light from the left.
// artInner() returns the inside of a 400 x 260 SVG; `id` keeps each drawing's gradients apart.
import type { PType } from './listings';

type Tone = [front: string, side: string, top: string];
const T: Record<'plaster' | 'stone' | 'dark' | 'wood', Tone> = {
  plaster: ['#fbfcfd', '#d3dbe4', '#ffffff'],
  stone: ['#e5e1d8', '#bdb5a5', '#f2efe9'],
  dark: ['#3a4556', '#252e3b', '#4c5768'],
  wood: ['#b5894f', '#8a6437', '#cfa76d'],
};
const n1 = (n: number) => +n.toFixed(1);
const poly = (a: number[][], fill: string, extra = '') => `<polygon points="${a.map((p) => p.map(n1).join(',')).join(' ')}" fill="${fill}"${extra}/>`;
const rect = (x: number, y: number, w: number, h: number, fill: string, extra = '') => `<rect x="${n1(x)}" y="${n1(y)}" width="${n1(w)}" height="${n1(h)}" fill="${fill}"${extra}/>`;

function box(x: number, y: number, w: number, h: number, d: number, t: Tone) {
  const dy = -d / 2, top = y - h;
  return poly([[x + w, y], [x + w + d, y + dy], [x + w + d, top + dy], [x + w, top]], t[1]) +
    poly([[x, top], [x + d, top + dy], [x + w + d, top + dy], [x + w, top]], t[2]) + rect(x, top, w, h, t[0]);
}
const shade = (x: number, y: number, w: number, h: number, d: number) => poly([[x + w, y], [x + w + d, y - d / 2], [x + w + d + h * 0.45, y - d / 2], [x + w + h * 0.45, y]], 'rgb(11 29 51 / .12)');
function glass(x: number, y: number, w: number, h: number, n: number, id: string) {
  let s = rect(x, y, w, h, `url(#${id}a)`) + poly([[x + w * 0.52, y], [x + w * 0.74, y], [x + w * 0.46, y + h], [x + w * 0.24, y + h]], '#fff', ' opacity=".2"');
  for (let i = 1; i <= n; i++) s += rect(x + (w / (n + 1)) * i - 0.7, y, 1.4, h, '#2c3a4e', ' opacity=".55"');
  return s + rect(x, y, w, h, 'none', ' stroke="#2c3a4e" stroke-opacity=".45" stroke-width="1.2"');
}
const tree = (x: number, y: number, r: number) => `<ellipse cx="${x + r}" cy="${y}" rx="${r * 1.25}" ry="${r * 0.22}" fill="rgb(11 29 51 / .12)"/>` + rect(x - 1.6, y - r * 1.3, 3.2, r * 1.3, '#6f604c') +
  `<circle cx="${n1(x + r * 0.12)}" cy="${n1(y - r * 1.75)}" r="${r}" fill="#7d896b"/><circle cx="${n1(x - r * 0.16)}" cy="${n1(y - r * 1.86)}" r="${n1(r * 0.8)}" fill="#a1ac8a"/>`;
function rail(x: number, y: number, w: number, h: number) {
  let d = `M${x} ${y - h}h${w}`;
  for (let i = 0; i <= w; i += 7) d += `M${x + i} ${y - h}v${h}`;
  return `<path d="${d}" stroke="#2f3a48" stroke-width="1.1" fill="none" opacity=".8"/>`;
}
const rnd = (s: number) => () => ((s = (s * 1664525 + 1013904223) >>> 0) / 4294967296);

const BUILD: Record<PType, (id: string, r: () => number, v: string) => string> = {
  villa(id, _r, v) {
    const Y = 212; let s = '';
    if (v === 'B') {
      s += box(16, Y, 46, 12, 6, T.stone) + shade(80, Y, 250, 120, 22);
      s += box(80, Y, 150, 120, 20, T.plaster) + glass(96, Y - 112, 86, 104, 3, id);
      for (let i = 0; i < 8; i++) s += rect(95 + i * 11.6, Y - 117, 3.4, 113, '#2f3a48');
      s += rect(196, Y - 54, 24, 54, T.wood[0]) + rect(214, Y - 30, 2, 8, '#2f3a48');
      s += box(230, Y, 100, 64, 18, T.stone) + glass(244, Y - 54, 72, 42, 2, id) + rail(232, Y - 64, 96, 9);
      s += box(74, Y - 120, 162, 7, 22, T.dark);
      s += tree(358, Y, 20) + tree(40, Y, 14);
    } else if (v === 'C') {
      s += shade(70, Y, 250, 112, 22) + box(70, Y, 250, 58, 20, T.plaster);
      s += glass(96, Y - 48, 46, 42, 1, id) + rect(176, Y - 52, 30, 52, T.wood[0]) + glass(232, Y - 48, 70, 42, 2, id);
      for (const x of [76, 150, 224, 302]) s += rect(x, Y - 58, 7, 58, '#ffffff') + rect(x + 7, Y - 58, 2.5, 58, '#d3dbe4');
      s += box(62, Y - 58, 266, 6, 22, T.stone);
      s += box(112, Y - 64, 166, 46, 20, T.plaster) + glass(132, Y - 104, 40, 30, 1, id) + glass(218, Y - 104, 40, 30, 1, id);
      s += poly([[195, Y - 152], [215, Y - 162], [306, Y - 120], [286, Y - 110]], '#2f3a4a');
      s += poly([[104, Y - 110], [195, Y - 152], [286, Y - 110]], '#4c5768');
      let tiles = '';
      for (const t of [0.2, 0.4, 0.6, 0.8]) tiles += `M${n1(195 + 91 * t)} ${n1(Y - 152 + 42 * t)}l20 -10`;
      s += `<path d="${tiles}" stroke="#1f2733" stroke-width="1" opacity=".6"/><circle cx="195" cy="${Y - 126}" r="6" fill="url(#${id}a)" stroke="#2c3a4e" stroke-opacity=".5"/>`;
      for (let i = 0; i < 9; i++) s += `<circle cx="${84 + i * 27}" cy="${Y - 3}" r="6" fill="${i % 2 ? '#8d9878' : '#a1ac8a'}"/>`;
      s += tree(34, Y, 19) + tree(360, Y, 24);
    } else {
      s += box(16, Y, 54, 12, 6, T.stone) + box(338, Y, 46, 12, 6, T.stone) + shade(90, Y, 232, 124, 22);
      s += box(90, Y, 210, 66, 20, T.plaster) + glass(164, Y - 58, 120, 52, 3, id);
      s += rect(108, Y - 54, 28, 54, T.wood[0]) + rect(130, Y - 30, 2, 8, '#2f3a48');
      s += box(130, Y - 66, 190, 56, 20, T.stone) + rect(313, Y - 66, 5, 66, '#3a4556');
      s += glass(148, Y - 114, 92, 38, 2, id);
      for (let x = 252; x < 308; x += 6) s += rect(x, Y - 117, 2.6, 42, T.wood[1]);
      s += box(122, Y - 122, 206, 7, 22, T.dark);
      s += tree(52, Y, 21) + tree(360, Y, 15);
    }
    return s;
  },
  apartment(id, r) {
    const Y = 212, n = 9 + Math.floor(r() * 4), fh = 13, H = n * fh + 10, x = 128, w = 112, d = 24;
    let s = shade(x, Y, w + 94, H, d) + box(x, Y, w, H, d, T.plaster);
    for (let f = 0; f < n; f++) {
      const y = Y - 10 - (f + 1) * fh;
      s += glass(x + 8, y + 3, w - 16, fh - 5, 3, id);
      if (f % 2) s += rail(x + 6, y + fh - 1, w - 12, 5);
      s += `<path d="M${x + w} ${y}l${d} ${-d / 2}" stroke="#c3ccd7" stroke-width="1"/>`;
    }
    s += rect(x + 34, Y - 10, 44, 10, '#3a4556') + box(x + 28, Y - 10, 56, 3, 10, T.wood);
    const m = 5, wx = x + w, ww = 94;
    s += box(wx, Y, ww, m * fh + 10, 18, T.stone);
    for (let f = 0; f < m; f++) s += glass(wx + 9, Y - 10 - (f + 1) * fh + 3, ww - 18, fh - 5, 2, id);
    s += box(x + 34, Y - H, 40, 14, 12, T.stone);
    return s + tree(92, Y, 18) + tree(62, Y, 12) + tree(366, Y, 16);
  },
  office(id, r) {
    const Y = 212, n = 7 + Math.floor(r() * 4), fh = 16, x = 118, w = 170, d = 28, top = Y - 24 - n * fh;
    let s = shade(92, Y, 226, 24 + n * fh, d) + box(92, Y, 226, 24, d, T.stone);
    s += box(x, Y - 24, w, n * fh, d, [`url(#${id}a)`, `url(#${id}b)`, '#eef1f4']);
    s += poly([[x + w * 0.5, top], [x + w * 0.72, top], [x + w * 0.4, Y - 24], [x + w * 0.18, Y - 24]], '#fff', ' opacity=".16"');
    let lines = '';
    for (let f = 1; f < n; f++) lines += `M${x} ${Y - 24 - f * fh}h${w}l${d} ${-d / 2}`;
    for (let i = 1; i < 8; i++) lines += `M${n1(x + (i * w) / 8)} ${Y - 24}V${top}`;
    s += `<path d="${lines}" stroke="#eef2f7" stroke-opacity=".6" stroke-width="1.5" fill="none"/>`;
    s += box(x - 4, top, w + 8, 8, d, T.stone);
    s += glass(170, Y - 20, 66, 20, 2, id) + box(160, Y - 22, 86, 4, 12, T.wood);
    return s + tree(56, Y, 18) + tree(354, Y, 21);
  },
  shop(id) {
    const Y = 212, x = 46, w = 300;
    let s = shade(x, Y, w, 92, 20) + box(x, Y, w, 92, 20, T.stone);
    for (let i = 0; i < 6; i++) s += glass(x + 18 + i * 48, Y - 84, 30, 26, 1, id);
    const aw = ['#1a62c4', '#b9d6fb', '#3a4556'];
    for (let i = 0; i < 3; i++) {
      const x0 = x + i * 100;
      s += rect(x0 + 12, Y - 66, 76, 12, '#fbfcfd') + rect(x0 + 24, Y - 61.5, 52, 3, '#bdb5a5');
      s += glass(x0 + 10, Y - 44, 80, 44, 2, id);
      s += poly([[x0 + 6, Y - 50], [x0 + 94, Y - 50], [x0 + 100, Y - 37], [x0, Y - 37]], aw[i]);
      if (i) s += rect(x0 - 3, Y - 92, 6, 92, '#f2efe9');
    }
    s += box(x - 4, Y - 92, w + 8, 6, 22, T.plaster);
    return s + tree(372, Y, 14) + tree(22, Y, 10);
  },
  plot() {
    let s = rect(0, 244, 400, 16, '#d6cfc2') + '<path d="M0 252h400" stroke="#fff" stroke-width="2" stroke-dasharray="12 9"/>';
    const c = [[70, 236], [300, 236], [352, 194], [132, 194]];
    s += poly(c, 'rgb(47 139 230 / .2)', ' stroke="#1a62c4" stroke-width="1.8" stroke-dasharray="7 5"');
    for (const [px, py] of c) s += rect(px - 1.8, py - 13, 3.6, 13, '#3a4556');
    s += tree(232, 180, 7) + tree(330, 182, 10);
    s += rect(108, 202, 3.4, 34, T.wood[1]) + rect(80, 178, 62, 28, '#1a62c4', ' rx="2"') +
      '<text x="111" y="196" text-anchor="middle" font-family="Figtree, Arial, sans-serif" font-size="12" font-weight="700" fill="#fff">For sale</text>';
    return s + tree(34, 206, 20) + tree(368, 198, 16);
  },
};

const MOODS = [['#c4d6ec', '#eef3f8'], ['#b9cde8', '#f1f4f6'], ['#c9d3e6', '#f3ede4']];

export function artInner(kind: PType, seed: number, v: string | undefined, id: string) {
  const r = rnd(seed * 97 + 13), Y = kind === 'plot' ? 168 : 212, [s1, s2] = MOODS[seed % 3];
  let far = '';
  for (let x = -10; x < 410;) { const w = 16 + r() * 30, h = 10 + r() * (kind === 'plot' ? 26 : 50); far += rect(x, Y - h, w, h, '#d3dce8'); x += w + 6 + r() * 34; }
  return '<defs>' +
    `<linearGradient id="${id}s" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${s1}"/><stop offset="1" stop-color="${s2}"/></linearGradient>` +
    `<linearGradient id="${id}a" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e3eaf3"/><stop offset="1" stop-color="#7b96b8"/></linearGradient>` +
    `<linearGradient id="${id}b" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#9db1ca"/><stop offset="1" stop-color="#4d6687"/></linearGradient></defs>` +
    rect(0, 0, 400, 260, `url(#${id}s)`) + `<g opacity=".85">${far}</g>` + rect(0, Y, 400, 260 - Y, '#e7e2d8') +
    (kind === 'plot' ? '' : rect(0, Y + 24, 400, 3, '#d6cfc2')) + BUILD[kind](id, r, v || 'ABC'[seed % 3]) ;
}
