import { BadgeCheck, ChevronRight } from 'lucide-react';
import { Link, useParams } from 'react-router-dom';
import { brands, photos } from '../data.js';
import { BrandCard, PageHero } from '../components/ContentUI.jsx';
import { PageShell } from '../components/SiteLayout.jsx';

export function SolarBrandsPage() {
  return <PageShell><main>
    <PageHero eyebrow="Our solar brand partners" title="The right brands for your solar plans." text="Discover all 13 brands mentioned in our company material. We help you compare product options and choose what suits your system." />
    <section className="py-16 sm:py-20"><div className="mx-auto w-[min(1160px,calc(100%-36px))]">
      <div className="mb-7 flex items-center gap-4 rounded-xl border border-navy/10 bg-navy/[.025] p-4 sm:p-5"><span className="shrink-0 font-display text-2xl font-extrabold leading-none text-solar">13<span className="mt-1 block font-sans text-[9px] tracking-widest text-navy">BRANDS</span></span><p className="max-w-2xl text-xs leading-6 text-navy/70">Each project is different. Our team can help you understand which products are appropriate for your site and requirements.</p></div>
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">{brands.map((brand, index) => <BrandCard key={brand.slug} brand={brand} index={index} />)}</div>
      <div className="mt-8 flex flex-wrap items-center gap-3 rounded-xl bg-solar/10 p-4 sm:p-5"><BadgeCheck size={22} className="shrink-0 text-solar" /><p className="flex-1 text-xs leading-6 text-navy/75">Product availability and suitability depend on your project requirements. Speak with our team for current options and guidance.</p><Link to="/contact" className="text-xs font-extrabold text-navy hover:text-solar">Ask us about brands <span aria-hidden="true">→</span></Link></div>
    </div></section>
  </main></PageShell>;
}

export function BrandDetailPage() {
  const { slug } = useParams();
  const brand = brands.find((item) => item.slug === slug);

  if (!brand) return <PageShell><main className="mx-auto flex min-h-[60vh] w-[min(1160px,calc(100%-36px))] flex-col items-start justify-center py-16"><span className="text-xs font-extrabold uppercase tracking-[.16em] text-solar">Brand not found</span><h1 className="my-4 font-display text-4xl font-bold text-navy sm:text-6xl">We couldn’t find that brand.</h1><Link to="/solar-brands" className="rounded-lg bg-solar px-5 py-3 text-sm font-bold text-white">Back to all brands</Link></main></PageShell>;

  return <PageShell><main>
    <div className="mx-auto flex w-[min(1160px,calc(100%-36px))] items-center gap-2 pt-6 text-xs text-navy/60"><Link to="/" className="hover:text-solar">Home</Link><ChevronRight size={15} className="text-solar" /><Link to="/solar-brands" className="hover:text-solar">Solar Brands</Link><ChevronRight size={15} className="text-solar" /><span className="font-bold text-navy">{brand.name}</span></div>
    <section className="mx-auto grid w-[min(1160px,calc(100%-36px))] gap-8 py-10 sm:gap-12 sm:py-14 lg:grid-cols-2 lg:items-center lg:gap-16 lg:pb-24"><div className="relative h-[270px] overflow-hidden rounded-xl rounded-tr-[4rem] bg-navy sm:h-[400px]"><img src={photos.rooftop} alt="Solar panels for a home installation" className="h-full w-full object-cover" /><span className="absolute left-3 top-3 rounded bg-white px-2 py-1.5 text-[10px] font-bold text-navy">Illustrative product photography</span></div><div><span className="text-xs font-extrabold uppercase tracking-[.16em] text-solar">Solar brand</span><h1 className="mt-3 font-display text-5xl font-extrabold leading-none tracking-tight text-navy sm:text-7xl">{brand.name}</h1><span className="mt-4 inline-block rounded bg-solar/10 px-3 py-2 text-[10px] font-bold text-navy">{brand.category}</span><p className="mt-5 text-sm leading-7 text-navy/70">{brand.description}</p><p className="mt-3 text-xs leading-6 text-navy/70">Our team can help assess this brand’s available products against your project, system type and site requirements. Availability and compatibility are confirmed during consultation.</p><div className="mt-6 flex flex-wrap items-center gap-5"><Link to="/contact" className="inline-flex items-center gap-2 rounded-lg bg-solar px-5 py-3.5 text-sm font-bold text-white transition hover:bg-navy">Ask about {brand.name} <span aria-hidden="true">→</span></Link><Link to="/solar-brands" className="text-sm font-bold text-navy hover:text-solar">All solar brands</Link></div></div></section>
  </main></PageShell>;
}
