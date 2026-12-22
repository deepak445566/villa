// Company details. Values with 0000, example.com or [brackets] are placeholders: replace before going live.
export const site = {
  name: 'Plotline Realty',
  url: 'http://localhost:4300',
  phone: '+91 00000 00000',
  whatsapp: '910000000000',
  email: 'hello@example.com',
  office: 'Plotline Realty, 2nd floor, Ring Road, [Your City] 000000',
  hours: 'Mon to Sat, 10 am to 7 pm. Site visits on Sundays too.',
  rera: 'RERA agent registration no. to be added',
};

export const nav: [string, string][] = [
  ['Buy', '/#properties'],
  ['Rent', '/#properties'],
  ['Villa designs', '/#villas'],
  ['Plots', '/#site-plan'],
  ['Services', '/#services'],
  ['How it works', '/#how-it-works'],
];

export const tel = `tel:${site.phone.replace(/\s/g, '')}`;
export const wa = `https://wa.me/${site.whatsapp}`;
