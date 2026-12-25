import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import ContactForm from '@/components/Contact';
import Elevation from '@/components/Elevation';
import PlanViewer from '@/components/Plan';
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
      <section className="band first">
        <div className="wrap">
          <p className="crumbs"><Link className="ask" href="/">Home</Link> / <Link className="ask" href="/#villas">Villa designs</Link> / Villa {v.code}</p>
          <div className="vhead">
            <div>
              <h1>Villa {v.code}, {v.name}</h1>
              <p className="lede">{v.line}</p>
              <p>{v.about}</p>
            </div>
            <dl className="vstats">
              {[['Home', v.bhk], ['Plot', `${v.plot} sq yd`], ['Built-up', `${a.built.toLocaleString('en-IN')} sq ft`], ['Price from', short(v.price)]].map(([k, val]) => (
                <div key={k}><dt>{k}</dt><dd>{val}</dd></div>
              ))}
            </dl>
          </div>
          <div className="sheet-art">
            <div><Elevation v={v} live /><p><span>South elevation · drag the sun to see the shade move</span><span>A-20{villas.indexOf(v) + 1}</span></p></div>
          </div>
        </div>
      </section>

      <section className="band alt">
        <div className="wrap">
          <div className="head"><h2>Floor plans</h2><p>Point at a room to see its size. Furniture is drawn to scale.</p></div>
          <PlanViewer only={v.slug} />
        </div>
      </section>

      <section className="band">
        <div className="wrap two">
          <div>
            <h2 className="sub">Area statement</h2>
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
            <h2 className="sub">Payment plan</h2>
            <table className="paytable">
              <tbody>
                {payment.map(([stage, pct]) => <tr key={stage}><td>{stage} <small>{pct}%</small></td><td>{inr((v.price * pct) / 100)}</td></tr>)}
                <tr className="sum"><td>Base price</td><td>{inr(v.price)}</td></tr>
              </tbody>
            </table>
            <p className="note">Base price for the standard plot. Corner and park-facing plots cost more. GST, stamp duty and registration are extra.</p>
          </div>
        </div>
      </section>

      <section className="band alt">
        <div className="wrap">
          <div className="head"><h2>What goes into the house</h2></div>
          <div className="specs">
            {specs.map(([group, rows]) => (
              <div key={group}>
                <h3>{group}</h3>
                <dl>{rows.map(([k, val]) => <div key={k}><dt>{k}</dt><dd>{val}</dd></div>)}</dl>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="band dk" id="contact">
        <div className="wrap contact">
          <div>
            <div className="head">
              <h2>See Villa {v.code} on site</h2>
              <p>The sample villa at Neem Court is open every day from 10 am to 6 pm.</p>
            </div>
            <p className="also">Also look at {others.map((o, n) => <span key={o.slug}>{n ? ' and ' : ''}<Link className="ask" href={`/villas/${o.slug}`}>Villa {o.code}, {o.name}</Link></span>)}.</p>
          </div>
          <ContactForm about={`I am interested in Villa ${v.code}, ${v.name} (${v.bhk}).`} />
        </div>
      </section>
    </>
  );
}
