export const inr = (n: number) => '₹' + Math.round(n).toLocaleString('en-IN');

export function short(n: number) {
  if (n >= 1e7) return `₹${(n / 1e7).toFixed(2).replace(/\.?0+$/, '')} Cr`;
  if (n >= 1e5) return `₹${(n / 1e5).toFixed(1).replace(/\.0$/, '')} lakh`;
  return inr(n);
}

export function clock(t: number) {
  const h = Math.floor(t) % 24, m = Math.round((t % 1) * 60 / 5) * 5;
  const hh = (h + (m === 60 ? 1 : 0)) % 24, mm = m === 60 ? 0 : m;
  return `${hh % 12 || 12}:${String(mm).padStart(2, '0')} ${hh < 12 ? 'am' : 'pm'}`;
}

export const m2 = (n: number) => n.toFixed(1);
