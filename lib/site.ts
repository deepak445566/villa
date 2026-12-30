// Company details. Values with 0000, example.com or [brackets] are placeholders: replace before going live.
export const site = {
  name: 'Ayushman Urban Spaces Private Limited',
  short: 'Ayushman Urban Spaces',
  url: 'http://localhost:4300',
  phone: '+91 95059 71133',
  whatsapp: '919505971133',
  email: 'hello@example.com',
  office: '2nd floor, Ring Road, [Your City] 000000',
  hours: 'Mon to Sat, 10 am to 7 pm. Site visits on Sundays too.',
  rera: 'RERA agent registration no. to be added',
};

export const nav: [string, string][] = [
  ['Properties', '/#properties'],
  ['Villa designs', '/#villas'],
  ['Plots', '/#plots'],
  ['Services', '/#services'],
  ['EMI', '/#emi'],
  ['Contact', '/#contact'],
];

export const tel = `tel:${site.phone.replace(/\s/g, '')}`;
export const wa = `https://wa.me/${site.whatsapp}`;
