import { useId } from 'react';
import { artInner } from '@/lib/art';
import type { PType } from '@/lib/listings';

/** A drawn picture of a building. With no label it is decoration and hidden from screen readers. */
export default function Art({ kind, seed, v, label }: { kind: PType; seed: number; v?: string; label?: string }) {
  const id = 'g' + useId().replace(/[^a-zA-Z0-9]/g, '');
  const a11y = label ? { role: 'img', 'aria-label': label } : { 'aria-hidden': true };
  return <svg viewBox="0 0 400 260" preserveAspectRatio="xMidYMax slice" {...a11y} dangerouslySetInnerHTML={{ __html: artInner(kind, seed, v, id) }} />;
}
