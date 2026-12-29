import Areas from '@/components/Areas';
import ContactForm from '@/components/Contact';
import Emi from '@/components/Emi';
import Hero from '@/components/Hero';
import Icon, { type IconName } from '@/components/Icons';
import Listings from '@/components/Listings';
import SitePlan from '@/components/SitePlan';
import Villas from '@/components/Villas';
import { faqs, plots, services, steps } from '@/lib/content';
import { site, tel } from '@/lib/site';

const open = plots.filter((p) => p.status === 'available').length;

export default function Home() {
  return (
    <>
      <Hero />

      <section className="band" id="properties" aria-labelledby="p-title">
        <div className="wrap">
          <div className="head">
            <h2 id="p-title">Properties on our books</h2>
            <p>Pick a type, then narrow it down. Prices are the asking price on the day each listing went up. <small>Sample listings for now.</small></p>
          </div>
          <Listings />
        </div>
      </section>

      <section className="band alt" id="villas" aria-labelledby="v-title">
        <div className="wrap">
          <div className="head">
            <h2 id="v-title">Three villa designs, for Neem Court or your own plot</h2>
            <p>Drawn by our architects and built by our site team at a fixed rate per square foot.</p>
          </div>
          <Villas />
        </div>
      </section>

      <section className="band" id="plots" aria-labelledby="s-title">
        <div className="wrap">
          <div className="head">
            <h2 id="s-title">Neem Court: {plots.length} villa plots, {open} still open</h2>
            <p>A gated layout around a 1.1 acre neem grove. Tap a plot to see its size, facing and price.</p>
          </div>
          <SitePlan />
        </div>
      </section>

      <section className="band dk" id="services" aria-labelledby="sv-title">
        <div className="wrap">
          <div className="svtop">
            <div className="head">
              <h2 id="sv-title">One firm from the first visit to the keys</h2>
              <p>Buying, selling, renting, building and the paperwork in between.</p>
            </div>
            <p className="big"><b>7 days</b> for a written title report on any home we list, or one you found yourself.</p>
          </div>
          <div className="svc">
            {services.map((s) => (
              <div key={s.title}><Icon name={s.icon as IconName} size={30} weight={3.4} /><h3>{s.title}</h3><p>{s.text}</p></div>
            ))}
          </div>
        </div>
      </section>

      <section className="band alt" id="process" aria-labelledby="pr-title">
        <div className="wrap">
          <div className="head">
            <h2 id="pr-title">How buying with us works</h2>
            <p>Papers are checked before any token money changes hands.</p>
          </div>
          <ol className="steps">
            {steps.map((s) => <li key={s.id}><span className="ic"><Icon name={s.icon} size={22} weight={3.6} /></span><h3>{s.title}</h3><p>{s.text}</p></li>)}
          </ol>
        </div>
      </section>

      <section className="band" id="emi" aria-labelledby="e-title">
        <div className="wrap">
          <div className="head">
            <h2 id="e-title">Work out your home-loan EMI</h2>
            <p>Move the sliders or start from one of our homes.</p>
          </div>
          <Emi />
        </div>
      </section>

      <section className="band alt" id="areas" aria-labelledby="a-title">
        <div className="wrap side">
          <div className="head">
            <h2 id="a-title">Where we work</h2>
            <p>Average asking rate per sq ft on our books, area by area. Tap an area to see its listings. <small>Sample figures.</small></p>
          </div>
          <Areas />
        </div>
      </section>

      <section className="band" id="faq" aria-labelledby="f-title">
        <div className="wrap side">
          <div className="head">
            <h2 id="f-title">Questions people ask first</h2>
            <p>Anything else, call <a className="ask" href={tel}>{site.phone}</a> or use the form below.</p>
          </div>
          <div className="faq">
            {faqs.map(([q, a]) => <details key={q} name="faq"><summary>{q}<i aria-hidden="true" /></summary><p>{a}</p></details>)}
          </div>
        </div>
      </section>

      <section className="band dk" id="contact" aria-labelledby="c-title">
        <div className="wrap contact">
          <div>
            <div className="head">
              <h2 id="c-title">Tell us what you need</h2>
              <p>The right person calls you back, usually the same day.</p>
            </div>
            <dl className="info">
              <div><dt>Company</dt><dd>{site.name}</dd></div>
              <div><dt>Phone</dt><dd><a href={tel}>{site.phone}</a></dd></div>
              <div><dt>Email</dt><dd><a href={`mailto:${site.email}`}>{site.email}</a></dd></div>
              <div><dt>Office</dt><dd>{site.office}</dd></div>
              <div><dt>Hours</dt><dd>{site.hours}</dd></div>
              <div><dt>RERA</dt><dd>{site.rera}</dd></div>
            </dl>
          </div>
          <ContactForm />
        </div>
      </section>
    </>
  );
}
