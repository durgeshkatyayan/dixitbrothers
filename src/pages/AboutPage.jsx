import { Check, Sun } from 'lucide-react';
import { Link } from 'react-router-dom';
import { photos } from '../data.js';
import BrandMark from '../components/BrandMark.jsx';
import { PageHero, SectionHeading } from '../components/ContentUI.jsx';
import { PageShell } from '../components/SiteLayout.jsx';

const approach = [
  ['Listen first', 'We learn what matters to you and your property.'],
  ['Recommend thoughtfully', 'We discuss suitable brands and system options clearly.'],
  ['Install professionally', 'We work toward a safe, well-planned installation.'],
  ['Stay connected', 'We remain available for service and support.'],
];

export default function AboutPage() {
  return <PageShell><main>
    <PageHero eyebrow="About Smart Engineer Solar Wala" title="Energy expertise with a personal touch." text="We help homes and businesses take a confident step toward solar with practical advice, carefully planned installations and dependable service." />
    <section className="py-16 sm:py-20 lg:py-24"><div className="mx-auto grid w-[min(1160px,calc(100%-36px))] items-center gap-10 lg:grid-cols-2 lg:gap-16">
      <div className="relative min-h-[390px] overflow-hidden rounded-2xl bg-navy p-6 text-white sm:min-h-[500px] sm:p-8"><BrandMark light /><div className="relative z-10 mt-12 max-w-xs"><span className="text-xs font-extrabold uppercase tracking-[.16em] text-solar">Our approach</span><h2 className="mt-3 font-display text-3xl font-bold leading-tight">Thoughtfully engineered. Reliably delivered.</h2></div><img src={photos.commercial} alt="Solar energy installation" loading="lazy" className="absolute bottom-0 right-0 h-1/2 w-4/5 rounded-tl-[5rem] object-cover opacity-75" /></div>
      <div><span className="text-xs font-extrabold uppercase tracking-[.16em] text-solar">Solar, made clear</span><h2 className="mt-3 font-display text-3xl font-bold leading-tight tracking-tight text-navy sm:text-4xl">A partner for your move to clean energy.</h2><p className="mt-4 text-sm leading-7 text-navy/70">Choosing solar can feel complex. Our role is to make the process easier to understand, from exploring system types and brands to planning installation and after-sales care.</p><p className="mt-3 text-sm leading-7 text-navy/70">Smart Engineer Solar Wala supports residential and commercial requirements with a focus on professional engineering, quality products and honest, useful consultation.</p><div className="my-6 flex flex-wrap gap-2">{['Professional installation', 'Residential & commercial', 'Consultancy to service'].map((item) => <span key={item} className="inline-flex items-center gap-2 rounded border border-navy/10 px-3 py-2 text-[11px] font-bold text-navy"><Check size={15} className="text-solar" />{item}</span>)}</div><Link to="/contact" className="inline-flex items-center gap-2 rounded-lg bg-navy px-5 py-3.5 text-sm font-bold text-white transition hover:bg-solar">Talk with our team <Sun size={17} /></Link></div>
    </div></section>
    <section className="bg-navy/[.035] py-16 sm:py-20"><div className="mx-auto w-[min(1160px,calc(100%-36px))]"><SectionHeading eyebrow="What you can expect" title="Good service at every stage." /><div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">{approach.map(([title, description], index) => <article key={title} className="rounded-xl border border-navy/10 bg-white p-5"><span className="font-display text-xs font-extrabold text-solar">0{index + 1}</span><h3 className="mt-4 font-display text-base font-bold text-navy">{title}</h3><p className="mt-2 text-xs leading-6 text-navy/70">{description}</p></article>)}</div></div></section>
  </main></PageShell>;
}
