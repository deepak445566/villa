// Sample project content: replace with real figures before launch.
export const specs: [string, [string, string][]][] = [
  ['Structure', [['Frame', 'RCC frame, designed for seismic zone III'], ['Walls', '230 mm outer walls in fly-ash brick, 115 mm inside'], ['Roof', '50 mm insulation board under clay-tile or brick-bat finish']]],
  ['Floors', [['Living and dining', '800 × 1600 mm vitrified tiles'], ['Bedrooms', 'Engineered oak in the master, tiles elsewhere'], ['Verandah and courtyard', 'Kota stone, leather finish'], ['Stair', 'Granite treads with teak handrail']]],
  ['Kitchen and baths', [['Kitchen', 'Granite counter, steel sink, points for hob, chimney, RO and dishwasher'], ['Bathrooms', 'Wall-hung WCs, concealed cisterns, thermostatic mixers'], ['Water', 'Hot water from solar heater on the terrace']]],
  ['Doors and windows', [['Main door', 'Solid teak, 2400 mm high'], ['Inside doors', 'Flush doors with teak veneer'], ['Windows', 'UPVC with double glazing on south and west faces']]],
  ['Power and services', [['Wiring', 'Copper wiring, modular switches, 10 kW load'], ['Backup', 'Full power backup for common areas, 5 kVA per villa'], ['Ready for', 'EV charger in the porch, 5 kW rooftop solar, fibre internet']]],
  ['Outside', [['Walls', 'Lime plaster with mineral paint'], ['Screens', 'Teak louvres on west-facing rooms'], ['Rainwater', 'Roof water piped to a 10,000 L recharge pit in each plot']]],
];

// Localities on the map: x, y on a 620 x 460 drawing. Rates are sample figures.
export const places = [
  { name: 'Ring Road', rate: 7400, count: 38, x: 300, y: 220 },
  { name: 'Civil Lines', rate: 11200, count: 24, x: 210, y: 120 },
  { name: 'Lake View', rate: 9800, count: 31, x: 450, y: 130 },
  { name: 'Airport Road', rate: 6100, count: 19, x: 500, y: 360 },
  { name: 'Old City', rate: 8600, count: 15, x: 110, y: 300 },
  { name: 'Tech Park', rate: 10400, count: 27, x: 360, y: 380 },
];

export const services = [
  { icon: 'key', title: 'Buy a home', text: 'Flats, villas and plots we have walked, measured and checked the papers for.' },
  { icon: 'tag', title: 'Sell for a fair price', text: 'We price from recent registered sales nearby, not from wishful listings.' },
  { icon: 'building', title: 'Rent and manage', text: 'Tenant checks, rent agreements, police verification and yearly renewals.' },
  { icon: 'villa', title: 'Design and build a villa', text: 'Our architects draw your villa and our site team builds it on your plot.' },
  { icon: 'bank', title: 'Home loans', text: 'We compare offers from banks and help you file. No fee from you.' },
  { icon: 'doc', title: 'Legal and registry', text: 'Title search, encumbrance check, sale deed and registration, handled.' },
] as const;

export const steps = [
  { id: 'step-1', icon: 'search', title: 'Tell us what you need', text: 'Budget, area, size, and when you want to move.' },
  { id: 'step-2', icon: 'key', title: 'Visit shortlisted homes', text: 'We drive you to three to five places in one day.' },
  { id: 'step-3', icon: 'doc', title: 'Check the papers', text: 'Title, approvals, dues and RERA, before any token money.' },
  { id: 'step-4', icon: 'bank', title: 'Arrange the loan', text: 'Offers from four or more banks, side by side.' },
  { id: 'step-5', icon: 'tag', title: 'Agree and register', text: 'We draft the agreement and book the registry slot.' },
  { id: 'step-6', icon: 'home', title: 'Get the keys', text: 'Handover with a snag list, meter transfers and society papers.' },
] as const;

export const faqs: [string, string][] = [
  ['Do you charge buyers a fee?', 'For new projects, no: the developer pays us. For resale homes and rentals our fee is fixed in writing before the first visit.'],
  ['Can you check a property I found myself?', 'Yes. We run the same title, approval and dues checks and give you a written report within a week.'],
  ['Do you build villas on my own plot?', 'Yes. Pick one of our villa designs or have one drawn for your plot. We handle approvals and build it with a fixed rate per square foot.'],
  ['Are the prices on this site final?', 'They are asking prices on the day the listing went up. Final prices are agreed with the owner or developer.'],
  ['Can NRIs buy through you?', 'Yes. We do video walk-throughs, handle the papers under power of attorney and work with banks that lend to NRIs.'],
];

export const payment: [string, number][] = [
  ['On booking', 10], ['Within 30 days of booking', 10], ['Plinth', 15], ['Ground floor slab', 15],
  ['First floor roof slab', 15], ['Brickwork and plaster', 15], ['Flooring and fittings', 10], ['On possession', 10],
];

export type Status = 'available' | 'booked' | 'sold';
export type Plot = { no: string; type: 'A' | 'B' | 'C'; x: number; y: number; w: number; h: number; facing: string; corner: boolean; area: number; status: Status };

const sold = new Set([1, 2, 4, 5, 8, 11, 12, 14, 17, 19, 23, 24, 29, 30]);
const booked = new Set([3, 15, 21, 26, 31]);
const status = (n: number): Status => (sold.has(n) ? 'sold' : booked.has(n) ? 'booked' : 'available');

function makePlots(): Plot[] {
  const out: Plot[] = [];
  const add = (n: number, type: Plot['type'], x: number, y: number, w: number, h: number, facing: string, corner: boolean, area: number) =>
    out.push({ no: String(n).padStart(2, '0'), type, x, y, w, h, facing, corner, area, status: status(n) });
  for (let i = 0; i < 10; i++) add(i + 1, 'A', 40 + i * 92, 30, 92, 100, 'South', false, i === 0 || i === 9 ? 318 : 300);
  const block = (x0: number, n0: number, innerCol: number, side: 'W' | 'E') => {
    for (let row = 0; row < 2; row++)
      for (let c = 0; c < 3; c++) {
        const corner = c === innerCol;
        add(n0 + row * 3 + c, 'B', x0 + c * 93.33, 170 + row * 90, 93.33, 90, corner ? `${row ? 'South' : 'North'}-${side === 'E' ? 'east' : 'west'} corner` : row ? 'South' : 'North', corner, corner ? 384 : 360);
      }
  };
  block(40, 11, 2, 'E');
  block(680, 17, 0, 'W');
  for (let i = 0; i < 5; i++) add(23 + i, 'C', 40 + i * 82, 390, 82, 100, i === 4 ? 'North-east corner' : 'North', i === 4, i === 4 ? 446 : 420);
  for (let i = 0; i < 5; i++) add(28 + i, 'C', 550 + i * 82, 390, 82, 100, i === 0 ? 'North-west corner' : 'North', i === 0, i === 0 ? 446 : 420);
  return out;
}
export const plots = makePlots();
