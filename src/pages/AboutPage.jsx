import { ArrowRight, Award, BatteryCharging, Building2, Check, ClipboardCheck, Factory, House, Network, Sun, Wrench } from 'lucide-react';
import { Link } from 'react-router-dom';
import { photos } from '../data.js';
import BrandMark from '../components/BrandMark.jsx';
import { PageHero, SectionHeading } from '../components/ContentUI.jsx';
import { PageShell } from '../components/SiteLayout.jsx';

const services = [
  { icon: House, title: 'Residential solar', description: 'Rooftop solar options planned around your home, energy use and site.' },
  { icon: Building2, title: 'Commercial solar', description: 'Solar solutions for shops, offices and commercial properties.' },
  { icon: Factory, title: 'Industrial solar', description: 'System planning for factories and larger energy requirements.' },
  { icon: Network, title: 'On-grid systems', description: 'Grid-connected solar options for properties with a utility connection.' },
  { icon: BatteryCharging, title: 'Off-grid systems', description: 'Solar and storage options for sites that need independent power.' },
  { icon: Sun, title: 'Hybrid systems', description: 'A considered mix of solar, battery storage and grid electricity.' },
];

const strengths = [
  ['Trusted product options', 'Explore solar products from recognized brands and discuss what suits your project.'],
  ['Thoughtful cost planning', 'Compare system options based on your needs, site and budget.'],
  ['Professional installation', 'Plan installation and system setup around your property requirements.'],
  ['Support after installation', 'Get guidance on maintenance and ongoing system care.'],
];

const process = [
  ['Free consultation', 'Discuss your electricity needs, goals and questions with our team.'],
  ['Site inspection', 'Review the rooftop or installation site and practical requirements.'],
  ['System selection', 'Compare suitable system types, products and project options.'],
  ['Installation', 'Coordinate installation and system setup for your property.'],
  ['After-sales support', 'Get maintenance guidance and support after installation.'],
];

export default function AboutPage() {
  return <PageShell><main>
    <PageHero eyebrow="About Smart Engineer Solar Wala" title="Powering your future with practical solar energy." text="We help homes and businesses explore reliable solar solutions with clear guidance, carefully planned installations and support throughout the process." />

    <section className="py-16 sm:py-20 lg:py-24"><div className="mx-auto grid w-[min(1160px,calc(100%-36px))] items-center gap-10 lg:grid-cols-2 lg:gap-16">
      <div className="relative min-h-[390px] overflow-hidden rounded-2xl bg-navy p-6 text-white sm:min-h-[500px] sm:p-8"><BrandMark light /><div className="relative z-10 mt-12 max-w-xs"><span className="text-xs font-extrabold uppercase tracking-[.16em] text-solar">Who we are</span><h2 className="mt-3 font-display text-3xl font-bold leading-tight">A personal, practical approach to solar.</h2></div><img src={photos.commercial} alt="Solar panels at a commercial property" loading="lazy" className="absolute bottom-0 right-0 h-1/2 w-4/5 rounded-tl-[5rem] object-cover opacity-75" /></div>
      <div><span className="text-xs font-extrabold uppercase tracking-[.16em] text-solar">Solar, made clear</span><h2 className="mt-3 font-display text-3xl font-bold leading-tight tracking-tight text-navy sm:text-4xl">A partner for your move to clean energy.</h2>
      <p className="mt-4 text-sm leading-7 text-navy/70">Choosing solar can feel complex. We help make the process easier to understand, from comparing system types and products to planning installation and after-sales care.</p><p className="mt-3 text-sm leading-7 text-navy/70">Smart Engineer Solar Wala supports residential, commercial and industrial requirements. We work with you to explore a system that fits your energy needs, property and budget.</p><div className="my-6 flex flex-wrap gap-2">{['Residential & commercial', 'On-grid, off-grid & hybrid', 'Consultancy to service'].map((item) => <span key={item} className="inline-flex items-center gap-2 rounded border border-navy/10 px-3 py-2 text-[11px] font-bold text-navy"><Check size={15} className="text-solar" />{item}</span>)}</div><Link to="/contact" className="inline-flex items-center gap-2 rounded-lg bg-navy px-5 py-3.5 text-sm font-bold text-white transition hover:bg-solar">Talk with our team <ArrowRight size={17} /></Link></div>
    </div></section>

    <section className="bg-navy/[.035] py-16 sm:py-20 lg:py-24"><div className="mx-auto w-[min(1160px,calc(100%-36px))]"><SectionHeading eyebrow="What we do" title="Solar options for different needs." text="Explore the service types we can help you plan for your property or business." /><div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{services.map(({ icon: Icon, title, description }) => <article key={title} className="rounded-xl border border-navy/10 bg-white p-5"><span className="grid h-11 w-11 place-items-center rounded-xl bg-solar/10 text-solar"><Icon size={22} /></span><h3 className="mt-4 font-display text-base font-bold text-navy">{title}</h3><p className="mt-2 text-xs leading-6 text-navy/70">{description}</p></article>)}</div></div></section>

    <section className="py-16 sm:py-20 lg:py-24"><div className="mx-auto w-[min(1160px,calc(100%-36px))]"><SectionHeading eyebrow="Why choose us" title="Good service at every stage." /><div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">{strengths.map(([title, description]) => <article key={title} className="rounded-xl border border-navy/10 bg-white p-5"><span className="grid h-10 w-10 place-items-center rounded-lg bg-solar/10 text-solar"><Check size={20} /></span><h3 className="mt-4 font-display text-base font-bold text-navy">{title}</h3><p className="mt-2 text-xs leading-6 text-navy/70">{description}</p></article>)}</div></div></section>

    <section className="bg-navy/[.035] py-16 sm:py-20 lg:py-24"><div className="mx-auto w-[min(1160px,calc(100%-36px))]"><SectionHeading eyebrow="Our working process" title="From first conversation to ongoing care." text="A clear process helps you understand the choices and next steps at every stage." /><div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">{process.map(([title, description], index) => <article key={title} className="rounded-xl border border-navy/10 bg-white p-5"><span className="font-display text-xs font-extrabold text-solar">0{index + 1}</span><h3 className="mt-4 font-display text-base font-bold text-navy">{title}</h3><p className="mt-2 text-xs leading-6 text-navy/70">{description}</p></article>)}</div></div></section>

    <section className="py-16 sm:py-20 lg:py-24"><div className="mx-auto grid w-[min(1160px,calc(100%-36px))] gap-5 lg:grid-cols-2">
      <article className="rounded-2xl bg-navy p-6 text-white sm:p-8"><span className="grid h-12 w-12 place-items-center rounded-xl bg-solar/15 text-solar"><Sun size={24} /></span><h2 className="mt-5 font-display text-2xl font-bold">Our mission</h2><p className="mt-3 text-sm leading-7 text-white/75">To make clean, affordable solar energy easier to understand and access for homes and businesses, supporting a greener and more sustainable India.</p></article>
      <article className="rounded-2xl border border-navy/10 bg-white p-6 sm:p-8"><span className="grid h-12 w-12 place-items-center rounded-xl bg-solar/10 text-solar"><ClipboardCheck size={24} /></span><h2 className="mt-5 font-display text-2xl font-bold text-navy">Experience &amp; vendor credentials</h2><p className="mt-3 text-sm leading-7 text-navy/70">Every project has different requirements. Contact our team to discuss experience relevant to your installation and ask about vendor registration or certificates applicable to your project.</p><div className="mt-5 grid gap-3 sm:grid-cols-2"><div className="flex items-start gap-3 rounded-lg bg-navy/[.035] p-4"><Wrench size={19} className="mt-0.5 shrink-0 text-solar" /><div><h3 className="text-xs font-extrabold text-navy">Project experience</h3><p className="mt-1 text-[11px] leading-5 text-navy/65">Discuss experience with residential, commercial or industrial solar.</p></div></div><div className="flex items-start gap-3 rounded-lg bg-navy/[.035] p-4"><Award size={19} className="mt-0.5 shrink-0 text-solar" /><div><h3 className="text-xs font-extrabold text-navy">Vendor certificates</h3><p className="mt-1 text-[11px] leading-5 text-navy/65">Request details of current registrations and supporting documents.</p></div></div></div><Link to="/contact" className="mt-5 inline-flex items-center gap-2 text-sm font-extrabold text-navy transition hover:gap-3 hover:text-solar">Ask our team <ArrowRight size={17} className="text-solar" /></Link></article>
    </div></section>

    <section className="pb-16 sm:pb-20"><div className="mx-auto w-[min(1160px,calc(100%-36px))]"><div className="relative overflow-hidden rounded-2xl bg-navy px-6 py-10 text-white sm:px-10 sm:py-12"><Award size={150} strokeWidth={0.7} className="absolute -right-5 top-1/2 -translate-y-1/2 text-solar/15" /><div className="relative z-10 max-w-2xl"><span className="text-xs font-extrabold uppercase tracking-[.16em] text-solar">Take the next step</span><h2 className="mt-3 font-display text-3xl font-bold leading-tight sm:text-4xl">Let’s make your property solar powered.</h2><p className="mt-3 text-sm leading-7 text-white/75">Tell us about your energy needs and we’ll help you explore the right next step.</p><Link to="/contact" className="mt-5 inline-flex items-center gap-2 rounded-lg bg-white px-5 py-3.5 text-sm font-bold text-navy transition hover:bg-solar hover:text-white">Contact our team <ArrowRight size={17} /></Link></div></div></div></section>
  </main></PageShell>;
}
