import Hero from '@/components/Hero';
import Icon, { type IconName } from '@/components/Icons';
import Listings from '@/components/Listings';
import PlanViewer from '@/components/Plan';
import SitePlan from '@/components/SitePlan';
import Villas from '@/components/Villas';
import { Emi, Enquiry, Steps, Worth } from '@/components/Widgets';
import { faqs, services } from '@/lib/content';
import { site, tel, wa } from '@/lib/site';

const head = 'max-w-[18em] max-lg:mx-auto max-lg:text-center';

export default function Home() {
  return (
    <div className="landing">
      <Hero />

      <section id="properties" className="sec">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-4 max-lg:flex-col max-lg:items-center max-lg:text-center">
          <h2 className={head}>On our books this week</h2>
          <p className="max-w-[440px]">Every home here has been visited by our team and its papers checked. Prices are the owner&apos;s asking price.</p>
        </div>
        <Listings />
      </section>

      <section id="villas" className="sec tint">
        <h2 className={`${head} mb-10`}>Villas we design and build</h2>
        <Villas />
      </section>

      <section id="plans" className="sec">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-4 max-lg:flex-col max-lg:items-center max-lg:text-center">
          <h2 className={head}>Walk through the floor plans</h2>
          <p className="max-w-[440px]">Point at a room to see its size. Furniture is drawn to scale, so you can judge the space.</p>
        </div>
        <PlanViewer />
      </section>

      <section id="services" className="sec benefits">
        <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          <div className="max-lg:text-center">
            <h2>One team from search to keys</h2>
            <p className="mt-5 max-w-[420px] text-[19px] max-lg:mx-auto">Agents, lawyers, a loan desk and a site team under one roof. You deal with one person from the first call to the handover.</p>
            <div className="mt-8 flex flex-wrap gap-3 max-lg:justify-center"><a href="#contact" className="button">Talk to us</a><a href={wa} className="button plain" target="_blank" rel="noopener noreferrer">WhatsApp</a></div>
          </div>
          <ul className="grid gap-x-10 sm:grid-cols-2">
            {services.map((s) => (
              <li key={s.title} className="flex gap-4 max-lg:flex-col max-lg:items-center max-lg:gap-3 max-lg:text-center">
                <Icon name={s.icon as IconName} size={36} weight={3.5} className="mt-1 shrink-0 text-sun max-lg:mt-0" />
                <div><h3>{s.title}</h3><p>{s.text}</p></div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section id="how-it-works" className="sec tint works-sec">
        <h2 className="max-w-[9em] max-lg:mx-auto max-lg:text-center">Buying with us, in six steps</h2>
        <Steps />
      </section>

      <section id="site-plan" className="sec">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-4 max-lg:flex-col max-lg:items-center max-lg:text-center">
          <h2 className={head}>Pick a plot at Neem Court</h2>
          <p className="max-w-[440px]">Our own gated layout of 32 villas on 4.2 acres, planned around nine old neem trees. Point at a plot to see its size and facing.</p>
        </div>
        <SitePlan />
      </section>

      <section id="sell" className="sec tint">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-4 max-lg:flex-col max-lg:items-center max-lg:text-center">
          <h2 className={head}>Selling? See what it could fetch</h2>
          <p className="max-w-[440px]">Pick the type, area and size. We work out a price range from what similar places are asking on our books right now.</p>
        </div>
        <Worth />
      </section>

      <section id="emi" className="sec benefits">
        <h2 className="mb-10 max-w-[14em] max-lg:mx-auto max-lg:text-center">Work out your EMI</h2>
        <Emi />
      </section>

      <section id="faqs" className="sec faqs">
        <div className="grid gap-8 lg:grid-cols-[0.6fr_1fr] lg:gap-20">
          <h2 className="max-lg:text-center">Common questions</h2>
          <div>{faqs.map(([q, a], i) => <details key={q} name="faq" open={i === 0}><summary>{q}<i /></summary><p>{a}</p></details>)}</div>
        </div>
      </section>

      <section id="contact" className="sec support">
        <div className="grid items-center gap-10 lg:grid-cols-[0.8fr_1fr] lg:gap-20">
          <div className="max-lg:text-center">
            <h2>Tell us what you are looking for</h2>
            <p className="mx-auto mt-5 max-w-[520px] text-[19px] text-[#c5d8cf] max-sm:text-[17px] lg:mx-0">Buying, renting, selling or building. Leave your number and the right person calls you back, usually the same day.</p>
            <address className="mt-8 grid justify-items-start gap-1.5 text-[20px] font-semibold max-lg:mx-auto max-lg:mt-7 max-lg:max-w-[420px] max-lg:gap-2 max-lg:text-[17px]">
              <a href={tel} className="max-lg:flex max-lg:h-[52px] max-lg:w-full max-lg:items-center max-lg:justify-center max-lg:gap-2.5 max-lg:rounded-full max-lg:bg-white/10"><Icon name="phone" size={20} weight={4} className="hidden max-lg:block" />{site.phone}</a>
              <a href={`mailto:${site.email}`} className="max-lg:flex max-lg:h-[52px] max-lg:w-full max-lg:items-center max-lg:justify-center max-lg:gap-2.5 max-lg:rounded-full max-lg:bg-white/10"><Icon name="send" size={20} weight={4} className="hidden max-lg:block" />{site.email}</a>
              <span className="mt-2 text-[16px] font-normal text-[#c5d8cf] max-lg:mt-3 max-lg:text-[15px]">{site.office}<br />{site.hours}</span>
            </address>
          </div>
          <Enquiry />
        </div>
      </section>
    </div>
  );
}
