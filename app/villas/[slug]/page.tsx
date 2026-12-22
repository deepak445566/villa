import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import Elevation from '@/components/Elevation';
import PlanViewer from '@/components/Plan';
import { Enquiry } from '@/components/Widgets';
import { payment, specs } from '@/lib/content';
import { inr, short } from '@/lib/format';
import { areas, villa, villas } from '@/lib/villas';

export const dynamicParams = false;
export function generateStaticParams() {
  return villas.map((v) => ({ slug: v.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const v = villa((await params).slug);
  return v ? { title: `Villa ${v.code}, ${v.name}`, description: `${v.bhk} on a ${v.plot} sq yd plot. ${v.line}` } : {};
}

export default async function VillaPage({ params }: { params: Promise<{ slug: string }> }) {
  const v = villa((await params).slug);
  if (!v) notFound();
  const a = areas(v);
  const others = villas.filter((x) => x.slug !== v.slug);

  return (
    <>
      <section className="sec pt-[calc(var(--top)+40px)]">
        <p className="mb-6 text-[15px] text-quiet max-lg:text-center"><Link href="/" className="ask">Home</Link> / <Link href="/#villas" className="ask">Villa designs</Link> / Villa {v.code}</p>
        <div className="grid items-end gap-8 lg:grid-cols-[1fr_1fr] lg:gap-16">
          <div className="max-lg:text-center">
            <h1 className="text-[clamp(40px,5vw,80px)] leading-[0.95] tracking-[-0.03em]">Villa {v.code}, {v.name}</h1>
            <p className="mt-5 text-[19px]">{v.line}</p>
            <p className="mt-3">{v.about}</p>
          </div>
          <dl className="grid grid-cols-2 gap-2">
            {[['Home', v.bhk], ['Plot', `${v.plot} sq yd`], ['Built-up', `${a.built.toLocaleString('en-IN')} sq ft`], ['Price from', short(v.price)]].map(([k, val]) => (
              <div key={k} className="rounded-[22px] bg-mist px-5 py-4 max-lg:text-center"><dt className="text-[14px] text-quiet">{k}</dt><dd className="mt-1 font-display text-[24px] font-bold tracking-[-0.02em]">{val}</dd></div>
            ))}
          </dl>
        </div>
        <div className="sheet-art mt-12">
          <div><Elevation v={v} live /><p><span>South elevation · drag the sun to see the shade move</span><span>A-20{villas.indexOf(v) + 1}</span></p></div>
        </div>
      </section>

      <section className="sec tint">
        <h2 className="mb-8 max-lg:text-center">Floor plans</h2>
        <PlanViewer only={v.slug} />
      </section>

      <section className="sec grid gap-12 lg:grid-cols-2 lg:gap-20">
        <div>
          <h2 className="mb-6 text-[clamp(28px,3vw,44px)]">Area statement</h2>
          <table className="paytable">
            <tbody>
              <tr><td>Plot</td><td>{v.plot} sq yd</td></tr>
              {a.floors.map((f) => <tr key={f.name}><td>{f.name}, built-up</td><td>{f.sqft.toLocaleString('en-IN')} sq ft</td></tr>)}
              <tr className="sum"><td>Total built-up</td><td>{a.built.toLocaleString('en-IN')} sq ft</td></tr>
              <tr><td>Carpet area, approx.</td><td>{a.carpet.toLocaleString('en-IN')} sq ft</td></tr>
              {a.open.map((o) => <tr key={o.floor + o.name}><td>{o.name} <small>({o.floor.toLowerCase()}, open)</small></td><td>{o.sqft.toLocaleString('en-IN')} sq ft</td></tr>)}
            </tbody>
          </table>
        </div>
        <div>
          <h2 className="mb-6 text-[clamp(28px,3vw,44px)]">Payment plan</h2>
          <table className="paytable">
            <tbody>
              {payment.map(([stage, pct]) => <tr key={stage}><td>{stage} <small>{pct}%</small></td><td>{inr(v.price * pct / 100)}</td></tr>)}
              <tr className="sum"><td>Base price</td><td>{inr(v.price)}</td></tr>
            </tbody>
          </table>
          <p className="mt-4 text-[15px]">Base price for the standard plot. Corner and park-facing plots cost more. GST, stamp duty and registration are extra.</p>
        </div>
      </section>

      <section className="sec benefits">
        <h2 className="mb-10">What goes into the house</h2>
        <div className="grid gap-x-12 sm:grid-cols-2 lg:grid-cols-3">
          {specs.map(([group, rows]) => (
            <div key={group} className="border-t border-white/15 py-6">
              <h3 className="text-sun">{group}</h3>
              <dl className="mt-3 grid gap-2.5">{rows.map(([k, val]) => <div key={k}><dt className="text-[14px] text-[#b9cfc5]">{k}</dt><dd>{val}</dd></div>)}</dl>
            </div>
          ))}
        </div>
      </section>

      <section id="contact" className="sec support">
        <div className="grid items-center gap-10 lg:grid-cols-[0.8fr_1fr] lg:gap-20">
          <div>
            <h2>See Villa {v.code} on site</h2>
            <p className="mt-5 text-[19px] text-[#c5d8cf]">The sample villa at Neem Court is open every day from 10 am to 6 pm.</p>
            <p className="mt-6 text-[#c5d8cf]">Also look at {others.map((o, n) => <span key={o.slug}>{n ? ' and ' : ''}<Link className="ask text-white" href={`/villas/${o.slug}`}>Villa {o.code}, {o.name}</Link></span>)}.</p>
          </div>
          <Enquiry about={`Villa ${v.code}, ${v.name}`} />
        </div>
      </section>
    </>
  );
}
