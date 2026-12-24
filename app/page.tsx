import Hero from '@/components/Hero';
import Icon, { type IconName } from '@/components/Icons';
import Listings from '@/components/Listings';
import PlanViewer from '@/components/Plan';
import SitePlan from '@/components/SitePlan';
import Villas from '@/components/Villas';
import { Emi, Enquiry, Steps, Worth } from '@/components/Widgets';
import { faqs, services } from '@/lib/content';
import { site, tel, wa } from '@/lib/site';

export default function Home() {
  return (
    <>
      <Hero />

      <section id="properties" className="sec">
        <div className="head">
          <h2>On our books this week</h2>
          <p>Every home here has been visited by our team and its papers checked. Prices are the owner&apos;s asking price.</p>
        </div>
        <Listings />
      </section>

      <section id="villas" className="sec pale">
        <div className="head">
          <h2>Villas we design and build</h2>
          <p>Three plans drawn by our architects for 300 to 420 sq yd plots. Drag the sun across the front and watch the shade move.</p>
        </div>
        <Villas />
      </section>

      <section id="plans" className="sec">
        <div className="head">
          <h2>Walk through the floor plans</h2>
          <p>Point at a room to see its size. Furniture is drawn to scale, so you can judge the space.</p>
        </div>
        <PlanViewer />
      </section>

      <section id="services" className="sec dk">
        <div className="services">
          <div>
            <h2>One team from search to keys</h2>
            <p className="mt-6 max-w-[420px] text-[18px]">Agents, lawyers, a loan desk and a site team under one roof. You deal with one person from the first call to the handover.</p>
            <div className="cta mt-9 flex flex-wrap gap-3"><a href="#contact" className="button">Talk to us</a><a href={wa} className="button plain" target="_blank" rel="noopener noreferrer">WhatsApp</a></div>
          </div>
          <ul className="svc">
            {services.map((s) => (
              <li key={s.title}>
                <Icon name={s.icon as IconName} size={36} weight={3} />
                <h3>{s.title}</h3>
                <p>{s.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section id="how-it-works" className="sec">
        <div className="head">
          <h2>Buying with us, in six steps</h2>
          <p>No token money changes hands until the papers are clear, and the same person from our team stays with you through all six.</p>
        </div>
        <Steps />
      </section>

      <section id="site-plan" className="sec pale">
        <div className="head">
          <h2>Pick a plot at Neem Court</h2>
          <p>Our own gated layout of 32 villas on 4.2 acres, planned around nine old neem trees. Point at a plot to see its size and facing.</p>
        </div>
        <SitePlan />
      </section>

      <section id="sell" className="sec">
        <div className="head">
          <h2>Selling? See what it could fetch</h2>
          <p>Pick the type, area and size. We work out a price range from what similar places are asking on our books right now.</p>
        </div>
        <Worth />
      </section>

      <section id="emi" className="sec dk">
        <div className="head">
          <h2>Work out your EMI</h2>
          <p>Move the sliders or start from one of our homes. We compare offers from four or more banks before you apply.</p>
        </div>
        <Emi />
      </section>

      <section id="faqs" className="sec">
        <div className="faqs">
          <div>
            <h2>Common questions</h2>
            <p className="mt-5 text-[17px]">Something else on your mind? Call <a href={tel} className="ask">{site.phone}</a></p>
          </div>
          <div className="faq">{faqs.map(([q, a], i) => <details key={q} name="faq" open={i === 0}><summary>{q}<i /></summary><p>{a}</p></details>)}</div>
        </div>
      </section>

      <section id="contact" className="sec dk night">
        <div className="contact">
          <div>
            <h2>Tell us what you are looking for</h2>
            <p className="mt-6 max-w-[460px] text-[18px]">Buying, renting, selling or building. Leave your number and the right person calls you back, usually the same day.</p>
            <address className="reach">
              <a href={tel}><Icon name="phone" size={22} weight={3.5} />{site.phone}</a>
              <a href={`mailto:${site.email}`}><Icon name="send" size={22} weight={3.5} />{site.email}</a>
              <div><Icon name="pin" size={22} weight={3.5} /><p>{site.office}<br />{site.hours}</p></div>
            </address>
          </div>
          <Enquiry />
        </div>
      </section>
    </>
  );
}
