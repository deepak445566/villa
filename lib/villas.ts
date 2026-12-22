// Sample villa data. Plans are in metres, centre-line, north up, entry from the south (bottom).
export type Kind = 'bed' | 'living' | 'dining' | 'kitchen' | 'bath' | 'court' | 'porch' | 'stair' | 'utility' | 'deck' | 'puja' | 'study' | 'lounge' | 'store' | 'foyer' | 'dress' | 'void' | 'lobby';
export type Room = { name: string; kind: Kind; x: number; y: number; w: number; h: number; open?: boolean };
// A door or opening sits on a wall line: 'h' = on a horizontal wall at y, from x to x+w; 'v' = on a vertical wall at x, from y to y+w.
export type Opening = { d: 'h' | 'v'; x: number; y: number; w: number; t?: 'door' | 'gap' | 'slide' };
export type Floor = { name: string; rooms: Room[]; doors: Opening[]; windows: Opening[] };

type Mat = 'plaster' | 'stone' | 'teak' | 'dark' | 'grey';
export type Part =
  | { k: 'wall'; x: number; w: number; y0: number; y1: number; mat: Mat }
  | { k: 'slab'; x: number; w: number; y: number; t?: number; d?: number }
  | { k: 'glass'; x: number; w: number; y0: number; y1: number; n?: number }
  | { k: 'door'; x: number; w: number; y0: number; y1: number }
  | { k: 'louvre'; x: number; w: number; y0: number; y1: number }
  | { k: 'fins'; x: number; w: number; y0: number; y1: number; n: number }
  | { k: 'rail'; x: number; w: number; y: number }
  | { k: 'col'; x: number; y0: number; y1: number }
  | { k: 'pergola'; x: number; w: number; y: number }
  | { k: 'pitch'; x: number; w: number; yl: number; yr: number };

export type Villa = {
  slug: string;
  code: string;
  name: string;
  bhk: string;
  plot: number; // sq yd
  price: number; // ₹, starting
  facing: string;
  line: string;
  about: string;
  width: number;
  depth: number;
  floors: Floor[];
  elevation: Part[];
};

const P = 0.45, F1 = 3.75, R = 7.05;
const h = (x: number, y: number, w: number, t: Opening['t'] = 'door'): Opening => ({ d: 'h', x, y, w, t });
const v = (x: number, y: number, w: number, t: Opening['t'] = 'door'): Opening => ({ d: 'v', x, y, w, t });
const r = (name: string, kind: Kind, x: number, y: number, w: number, hh: number, open = false): Room => ({ name, kind, x, y, w, h: hh, open });

export const villas: Villa[] = [
  {
    slug: 'villa-a-courtyard',
    code: 'A',
    name: 'The Courtyard',
    bhk: '4 BHK',
    plot: 300,
    price: 24500000,
    facing: 'North or south',
    line: 'A narrow house built around an open courtyard. Every room gets light from two sides.',
    about: 'The courtyard sits at the centre of the plan. The foyer, dining, puja and stair all open onto it, so you walk past the sky every time you cross the house. Upstairs, a gallery runs along the open void and three bedrooms sit at the corners.',
    width: 10.8,
    depth: 15.6,
    floors: [
      {
        name: 'Ground floor',
        rooms: [
          r('Car porch', 'porch', 0, 10.6, 3.6, 5, true), r('Foyer', 'foyer', 3.6, 10.6, 3, 5), r('Living', 'living', 6.6, 10.6, 4.2, 5),
          r('Courtyard', 'court', 3.6, 5.4, 3, 5.2, true), r('Dining', 'dining', 6.6, 5.4, 4.2, 5.2), r('Stair', 'stair', 0, 7.8, 3.6, 2.8),
          r('Powder', 'bath', 0, 5.4, 1.8, 2.4), r('Puja', 'puja', 1.8, 5.4, 1.8, 2.4), r('Guest bed', 'bed', 0, 1.8, 3.6, 3.6),
          r('Toilet', 'bath', 0, 0, 2, 1.8), r('Dress', 'dress', 2, 0, 1.6, 1.8), r('Lobby', 'lobby', 3.6, 2.4, 3, 3),
          r('Utility', 'utility', 3.6, 0, 3, 2.4), r('Kitchen', 'kitchen', 6.6, 0, 4.2, 5.4),
        ],
        doors: [h(4.5, 15.6, 1.2), h(4, 10.6, 2.2, 'gap'), v(6.6, 12.2, 1.2, 'gap'), h(7.2, 10.6, 3, 'gap'), v(6.6, 6.2, 3.4, 'slide'), h(8.8, 5.4, 1),
          v(6.6, 0.6, 0.9), v(6.6, 3.4, 0.9), h(3.9, 5.4, 2.4, 'gap'), v(3.6, 3, 0.9), h(2.3, 1.8, 1, 'gap'), v(2, 0.5, 0.8),
          v(3.6, 8.2, 2, 'gap'), h(0.5, 7.8, 0.8), v(3.6, 5.9, 1.4, 'gap'), h(0.4, 10.6, 0.9), h(4.6, 0, 0.9)],
        windows: [h(7.2, 15.6, 3), v(10.8, 11.6, 3), v(10.8, 6.4, 3), v(10.8, 1.2, 2.4), h(7.4, 0, 2.4), v(0, 2.4, 2.2), h(0.4, 0, 1), v(0, 8.4, 1.6), v(0, 6.2, 0.8)],
      },
      {
        name: 'First floor',
        rooms: [
          r('Bedroom 2', 'bed', 0, 10.6, 3.6, 5), r('Toilet 2', 'bath', 3.6, 13.4, 3, 2.2), r('Family lounge', 'lounge', 3.6, 10.6, 3, 2.8),
          r('Master bed', 'bed', 6.6, 10.6, 4.2, 5), r('Dress', 'dress', 6.6, 8, 1.8, 2.6), r('Master toilet', 'bath', 8.4, 8, 2.4, 2.6),
          r('Study', 'study', 6.6, 5.4, 4.2, 2.6), r('Gallery', 'lobby', 3.6, 5.4, 1.2, 5.2, true), r('Open to sky', 'void', 4.8, 5.4, 1.8, 5.2, true),
          r('Stair', 'stair', 0, 7.8, 3.6, 2.8), r('Toilet 3', 'bath', 0, 5.4, 1.8, 2.4), r('Linen', 'store', 1.8, 5.4, 1.8, 2.4),
          r('Bedroom 3', 'bed', 0, 0, 3.6, 5.4), r('Lobby', 'lobby', 3.6, 2.4, 3, 3), r('Store', 'store', 3.6, 0, 3, 2.4), r('Terrace', 'deck', 6.6, 0, 4.2, 5.4, true),
        ],
        doors: [v(3.6, 13.8, 0.9), h(3.7, 10.6, 1, 'gap'), v(6.6, 11, 0.9), h(7, 10.6, 0.8), v(8.4, 8.6, 0.8), v(6.6, 5.8, 0.9), v(3.6, 8.2, 2, 'gap'),
          h(0.5, 5.4, 0.8), v(3.6, 6, 0.8), v(3.6, 3.6, 0.9), h(3.7, 5.4, 1, 'gap'), h(4.6, 2.4, 0.8), v(6.6, 3.2, 1)],
        windows: [h(0.6, 15.6, 2.4), h(4.4, 15.6, 1.4), h(7.6, 15.6, 2.4), v(10.8, 11.4, 3), v(10.8, 8.6, 1.2), v(10.8, 5.9, 1.6), v(0, 1.2, 2.6), h(0.8, 0, 2), v(0, 6.2, 0.8), v(0, 8.4, 1.6)],
      },
    ],
    elevation: [
      { k: 'wall', x: 0, w: 3.6, y0: 0, y1: F1, mat: 'dark' },
      { k: 'wall', x: 3.6, w: 3, y0: 0, y1: F1, mat: 'stone' },
      { k: 'wall', x: 6.6, w: 4.2, y0: 0, y1: F1, mat: 'plaster' },
      { k: 'wall', x: 0.2, w: 3.2, y0: R, y1: 9.9, mat: 'plaster' },
      { k: 'wall', x: 0, w: 10.8, y0: F1, y1: R, mat: 'plaster' },
      { k: 'wall', x: 0, w: 3.6, y0: F1 + 0.3, y1: R - 0.2, mat: 'teak' },
      { k: 'col', x: 0.15, y0: P, y1: F1 },
      { k: 'door', x: 4.5, w: 1.2, y0: P, y1: 3.0 },
      { k: 'glass', x: 7.2, w: 3, y0: P, y1: 3.15, n: 4 },
      { k: 'glass', x: 4.4, w: 1.4, y0: 5.6, y1: 6.4, n: 2 },
      { k: 'glass', x: 7.6, w: 2.4, y0: F1 + 0.6, y1: 6.45, n: 3 },
      { k: 'louvre', x: 0.3, w: 3, y0: F1 + 0.5, y1: R - 0.4 },
      { k: 'glass', x: 1, w: 1.4, y0: 8.1, y1: 9.1, n: 1 },
      { k: 'slab', x: -0.2, w: 11.2, y: F1, t: 0.25, d: 0.45 },
      { k: 'slab', x: 7.2, w: 3.4, y: 6.75, t: 0.12, d: 0.9 },
      { k: 'slab', x: -0.6, w: 12, y: R, t: 0.3, d: 0.75 },
      { k: 'slab', x: -0.1, w: 3.8, y: 9.9, t: 0.2, d: 0.4 },
      { k: 'rail', x: 3.4, w: 7.4, y: R + 0.3 },
    ],
  },
  {
    slug: 'villa-b-corner',
    code: 'B',
    name: 'The Corner',
    bhk: '4 BHK + lounge',
    plot: 360,
    price: 29500000,
    facing: 'Corner plots, two roads',
    line: 'A double-height living room behind a wall of fins, made for corner plots.',
    about: 'The living room rises through both floors, so the first-floor lounge looks down into it. The car porch tucks under the master bedroom, and the family room at the back opens onto a small garden deck off the kitchen.',
    width: 12.6,
    depth: 15.6,
    floors: [
      {
        name: 'Ground floor',
        rooms: [
          r('Living (double height)', 'living', 0, 9.6, 4.2, 6), r('Foyer', 'foyer', 4.2, 12, 3.6, 3.6), r('Car porch', 'porch', 7.8, 10.4, 4.8, 5.2, true),
          r('Stair', 'stair', 4.2, 8.4, 3.6, 3.6), r('Dining', 'dining', 0, 4.6, 4.2, 5), r('Kitchen', 'kitchen', 0, 0, 4.2, 4.6),
          r('Utility', 'utility', 4.2, 0, 3.6, 2.2), r('Family room', 'lounge', 4.2, 2.2, 3.6, 4.2), r('Powder', 'bath', 4.2, 6.4, 1.6, 2), r('Puja', 'puja', 5.8, 6.4, 2, 2),
          r('Guest bed', 'bed', 7.8, 4.8, 4.8, 5.6), r('Dress', 'dress', 7.8, 2.4, 2.4, 2.4), r('Toilet', 'bath', 10.2, 2.4, 2.4, 2.4), r('Garden deck', 'deck', 7.8, 0, 4.8, 2.4, true),
        ],
        doors: [h(5.4, 15.6, 1.2), v(4.2, 13, 1.4, 'gap'), h(4.6, 12, 2.8, 'gap'), h(4.5, 8.4, 0.8), h(6.2, 8.4, 1.2, 'gap'), v(4.2, 4.8, 1.4, 'gap'),
          v(4.2, 2.6, 1), h(5.6, 2.2, 1), h(0.6, 9.6, 3, 'gap'), v(4.2, 8.6, 0.9, 'gap'), v(7.8, 9.2, 0.9), h(8.4, 4.8, 1, 'gap'), v(10.2, 3, 0.8), v(7.8, 0.6, 0.9), v(7.8, 13.2, 0.9)],
        windows: [h(0.6, 15.6, 3), v(0, 10.4, 4.4), v(0, 5.6, 3), v(0, 1, 2.6), h(0.8, 0, 2.6), h(5, 0, 2), v(12.6, 6, 3.2), v(12.6, 3.2, 0.8)],
      },
      {
        name: 'First floor',
        rooms: [
          r('Living below', 'void', 0, 9.6, 4.2, 6, true), r('Family lounge', 'lounge', 4.2, 12, 3.6, 3.6), r('Master bed', 'bed', 7.8, 10.4, 4.8, 5.2),
          r('Dress', 'dress', 7.8, 7.6, 2.2, 2.8), r('Master toilet', 'bath', 10, 7.6, 2.6, 2.8), r('Stair', 'stair', 4.2, 8.4, 3.6, 3.6),
          r('Bedroom 2', 'bed', 0, 4.6, 4.2, 3.4), r('Toilet 2', 'bath', 0, 8, 2.4, 1.6), r('Dress 2', 'dress', 2.4, 8, 1.8, 1.6),
          r('Upper lobby', 'lobby', 4.2, 2.2, 3.6, 6.2), r('Laundry', 'utility', 4.2, 0, 3.6, 2.2), r('Terrace', 'deck', 0, 0, 4.2, 4.6, true),
          r('Bedroom 3', 'bed', 7.8, 2.6, 4.8, 5), r('Toilet 3', 'bath', 10.4, 0, 2.2, 2.6), r('Balcony', 'deck', 7.8, 0, 2.6, 2.6, true),
        ],
        doors: [h(4.6, 12, 2.8, 'gap'), v(7.8, 12.6, 0.9), h(8.3, 10.4, 1), v(10, 8.4, 0.8), h(4.6, 8.4, 2.8, 'gap'), v(4.2, 6.6, 0.9), h(0.6, 8, 0.8), h(2.6, 8, 1.2, 'gap'),
          v(7.8, 4, 0.9), v(4.2, 2.8, 1), h(5.4, 2.2, 1), h(11, 2.6, 0.9), h(8.4, 2.6, 1.4, 'slide')],
        windows: [h(5, 15.6, 2), h(8.4, 15.6, 3.6), v(12.6, 11.2, 3.4), v(12.6, 8.4, 1.2), v(0, 5.4, 2), v(12.6, 3.4, 3.2), h(10.9, 0, 1.2), v(4.2, 12.6, 2.4)],
      },
    ],
    elevation: [
      { k: 'wall', x: 0, w: 4.2, y0: 0, y1: R, mat: 'plaster' },
      { k: 'wall', x: 4.2, w: 3.6, y0: 0, y1: F1, mat: 'stone' },
      { k: 'wall', x: 7.8, w: 4.8, y0: 0, y1: F1, mat: 'dark' },
      { k: 'wall', x: 4.2, w: 8.4, y0: F1, y1: R, mat: 'plaster' },
      { k: 'wall', x: 4.4, w: 3.2, y0: R, y1: 9.9, mat: 'plaster' },
      { k: 'glass', x: 0.5, w: 3.2, y0: P, y1: 6.6, n: 4 },
      { k: 'fins', x: 0.3, w: 3.6, y0: P + 0.6, y1: 6.75, n: 7 },
      { k: 'door', x: 5.4, w: 1.2, y0: P, y1: 3.0 },
      { k: 'col', x: 12.3, y0: P, y1: F1 },
      { k: 'glass', x: 5, w: 2, y0: F1 + 0.3, y1: 6.45, n: 2 },
      { k: 'rail', x: 4.6, w: 2.8, y: F1 + 0.3 },
      { k: 'wall', x: 8.4, w: 3.6, y0: F1 + 0.6, y1: 6.45, mat: 'grey' },
      { k: 'louvre', x: 8.4, w: 3.6, y0: F1 + 0.6, y1: 6.45 },
      { k: 'glass', x: 5, w: 2, y0: 8.1, y1: 9.1, n: 2 },
      { k: 'slab', x: 4.2, w: 8.8, y: F1, t: 0.25, d: 0.4 },
      { k: 'slab', x: -0.5, w: 13.6, y: R, t: 0.3, d: 0.9 },
      { k: 'slab', x: 4.3, w: 3.4, y: 9.9, t: 0.2, d: 0.4 },
      { k: 'pergola', x: 8.2, w: 4.2, y: 9.6 },
    ],
  },
  {
    slug: 'villa-c-garden',
    code: 'C',
    name: 'The Garden',
    bhk: '5 BHK + office',
    plot: 420,
    price: 36000000,
    facing: 'North facing, park side',
    line: 'A deep front verandah, a tiled roof and a home office with its own door.',
    about: 'Built for large families and people who work from home. The verandah runs across the front of the house. The office sits off the car porch so visitors never walk through the home, and the guest bedroom has its own lobby off the courtyard.',
    width: 14.4,
    depth: 15.6,
    floors: [
      {
        name: 'Ground floor',
        rooms: [
          r('Verandah', 'deck', 0, 13.8, 8.4, 1.8, true), r('Car porch', 'porch', 8.4, 10.2, 6, 5.4, true), r('Living', 'living', 0, 8.4, 4.8, 5.4),
          r('Foyer', 'foyer', 4.8, 11.4, 3.6, 2.4), r('Stair', 'stair', 4.8, 7.8, 3.6, 3.6), r('Dining', 'dining', 0, 3.6, 4.8, 4.8),
          r('Courtyard', 'court', 4.8, 4.2, 3.6, 3.6, true), r('Kitchen', 'kitchen', 0, 0, 4.8, 3.6), r('Utility + pantry', 'utility', 4.8, 0, 3.6, 2),
          r('Puja', 'puja', 4.8, 2, 1.8, 2.2), r('Powder', 'bath', 6.6, 2, 1.8, 2.2), r('Home office', 'study', 8.4, 6, 6, 4.2),
          r('Lobby', 'lobby', 8.4, 4.2, 1.8, 1.8), r('Guest bed', 'bed', 10.2, 0, 4.2, 6), r('Dress', 'dress', 8.4, 2.6, 1.8, 1.6), r('Toilet', 'bath', 8.4, 0, 1.8, 2.6),
        ],
        doors: [h(5.9, 13.8, 1.4), h(1, 13.8, 2.8, 'slide'), v(4.8, 12, 1.2, 'gap'), h(5.2, 11.4, 2.8, 'gap'), h(5.2, 7.8, 2.8, 'gap'), h(0.6, 8.4, 3.6, 'gap'),
          v(4.8, 4.6, 3, 'slide'), h(1.4, 3.6, 1.2), v(4.8, 0.5, 0.9), h(7, 0, 0.9), h(5.1, 4.2, 1.2, 'gap'), h(7.1, 4.2, 0.8), v(8.4, 12, 0.9),
          v(8.4, 8.4, 0.9), h(12.4, 10.2, 1), v(8.4, 4.5, 1.2, 'gap'), v(10.2, 4.6, 0.9), v(10.2, 3, 0.9, 'gap'), h(8.8, 2.6, 0.9)],
        windows: [v(0, 9.2, 3.8), v(0, 4.4, 3.2), v(0, 0.8, 2), h(1, 0, 2.8), v(14.4, 1, 4), h(11, 0, 2.6), h(8.8, 0, 1), v(14.4, 6.8, 2.6)],
      },
      {
        name: 'First floor',
        rooms: [
          r('Balcony', 'deck', 0, 13.8, 4.8, 1.8, true), r('Master bed', 'bed', 0, 8.4, 4.8, 5.4), r('Dress', 'dress', 0, 5.6, 2.4, 2.8), r('Master toilet', 'bath', 2.4, 5.6, 2.4, 2.8),
          r('Bedroom 2', 'bed', 0, 0, 4.8, 5.6), r('Toilet 2', 'bath', 4.8, 0, 1.8, 2.4), r('Linen', 'store', 6.6, 0, 1.8, 2.4), r('Lobby', 'lobby', 4.8, 2.4, 3.6, 1.8),
          r('Gallery', 'lobby', 4.8, 4.2, 1, 3.6, true), r('Open to sky', 'void', 5.8, 4.2, 2.6, 3.6, true), r('Stair', 'stair', 4.8, 7.8, 3.6, 3.6),
          r('Family lounge', 'lounge', 4.8, 11.4, 3.6, 4.2), r('Bedroom 3', 'bed', 8.4, 10.2, 6, 5.4), r('Toilet 3', 'bath', 8.4, 7.8, 2.2, 2.4),
          r('Dress 3', 'dress', 10.6, 7.8, 3.8, 2.4), r('Terrace', 'deck', 8.4, 5, 6, 2.8, true), r('Passage', 'lobby', 8.4, 2.6, 1.8, 2.4, true),
          r('Bedroom 4', 'bed', 10.2, 0, 4.2, 5), r('Toilet 4', 'bath', 8.4, 0, 1.8, 2.6),
        ],
        doors: [h(5.2, 11.4, 2.8, 'gap'), v(4.8, 12, 1), h(1, 13.8, 2.8, 'slide'), h(0.6, 8.4, 1, 'gap'), v(2.4, 6.4, 0.8), h(4.9, 7.8, 0.8, 'gap'), h(4.9, 4.2, 0.8, 'gap'),
          v(4.8, 2.6, 0.9), v(4.8, 0.6, 0.9), h(7, 2.4, 0.9), v(8.4, 2.6, 1.4, 'gap'), v(10.2, 3, 0.9), v(10.2, 0.6, 0.8), v(8.4, 10.4, 0.9), h(8.9, 10.2, 0.9), h(11.4, 10.2, 1.2, 'gap')],
        windows: [v(0, 9.2, 3.8), v(0, 1, 3.6), h(1, 0, 2.8), h(5.2, 0, 1), v(14.4, 11, 3.8), h(9.4, 15.6, 4), v(14.4, 1, 3), h(11, 0, 2.6), h(8.8, 0, 1), h(5.4, 15.6, 2.4), v(14.4, 8.4, 1.2)],
      },
    ],
    elevation: [
      { k: 'wall', x: 0, w: 8.4, y0: 0, y1: F1, mat: 'plaster' },
      { k: 'wall', x: 8.4, w: 6, y0: 0, y1: F1, mat: 'dark' },
      { k: 'wall', x: 0, w: 14.4, y0: F1, y1: R, mat: 'plaster' },
      { k: 'wall', x: 4.8, w: 3.6, y0: F1, y1: R, mat: 'stone' },
      { k: 'glass', x: 1, w: 2.8, y0: P, y1: 3.0, n: 3 },
      { k: 'door', x: 5.9, w: 1.4, y0: P, y1: 3.0 },
      { k: 'slab', x: -0.3, w: 9, y: 3.45, t: 0.3, d: 1.8 },
      { k: 'col', x: 0.1, y0: P, y1: 3.45 },
      { k: 'col', x: 4.05, y0: P, y1: 3.45 },
      { k: 'col', x: 8.1, y0: P, y1: 3.45 },
      { k: 'col', x: 14.1, y0: P, y1: F1 },
      { k: 'rail', x: -0.3, w: 9, y: 3.75 },
      { k: 'glass', x: 1, w: 2.8, y0: F1 + 0.3, y1: 6.3, n: 3 },
      { k: 'glass', x: 5.4, w: 2.4, y0: F1 + 0.6, y1: 6.3, n: 2 },
      { k: 'glass', x: 9.4, w: 4, y0: F1 + 0.6, y1: 6.3, n: 4 },
      { k: 'louvre', x: 9.4, w: 4, y0: F1 + 0.6, y1: 6.3 },
      { k: 'slab', x: 8.4, w: 6.3, y: F1, t: 0.25, d: 0.4 },
      { k: 'pitch', x: -0.7, w: 15.8, yl: R, yr: 8.7 },
    ],
  },
];

export const villa = (slug: string) => villas.find((x) => x.slug === slug);

const sqft = (m2: number) => m2 * 10.7639;
export function areas(v: Villa) {
  const perFloor = v.floors.map((f) => ({ name: f.name, m2: f.rooms.filter((x) => !x.open).reduce((s, x) => s + x.w * x.h, 0) }));
  const built = perFloor.reduce((s, f) => s + f.m2, 0);
  const round = (n: number) => Math.round(n / 10) * 10;
  return {
    floors: perFloor.map((f) => ({ name: f.name, sqft: round(sqft(f.m2)) })),
    built: round(sqft(built)),
    carpet: round(sqft(built) * 0.86),
    open: v.floors.flatMap((f) => f.rooms.filter((x) => x.open && x.kind !== 'void' && x.kind !== 'lobby').map((x) => ({ floor: f.name, name: x.name, sqft: round(sqft(x.w * x.h)) }))),
    bedrooms: v.floors.flatMap((f) => f.rooms).filter((x) => x.kind === 'bed').length,
  };
}
