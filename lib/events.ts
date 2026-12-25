// Small page-wide messages between sections: a listing or plot fills the contact form,
// an area row filters the listings, a listing sets the EMI price.
const smooth = () => (matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth') as ScrollBehavior;
const go = (id: string) => document.getElementById(id)?.scrollIntoView({ behavior: smooth() });

export function enquire(about: string) {
  window.dispatchEvent(new CustomEvent('enquire', { detail: about }));
  go('contact');
}
export function pickArea(area: string) {
  window.dispatchEvent(new CustomEvent('pick-area', { detail: area }));
  go('properties');
}
export function setEmiPrice(price: number) {
  window.dispatchEvent(new CustomEvent('emi-price', { detail: price }));
  go('emi');
}
