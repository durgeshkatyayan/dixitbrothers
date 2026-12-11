import { ArrowRight, ArrowUpRight, BatteryCharging, Building2, Check, ChevronDown, Lightbulb, Network, Sun, Wrench, Zap, Star } from 'lucide-react';
import { Link } from 'react-router-dom';
import { galleryItems, photos } from '../data.js';
import { Reveal, RevealItem, StaggerReveal } from './RevealMotion.jsx';
import ServiceIcon from './ServiceIcon.jsx';
import { motion } from 'framer-motion';
const serviceIcons = { Panels: Sun, Network, Sun, BatteryCharging, Lightbulb, Wrench, Zap, Building2 };

export function SectionHeading({ eyebrow, title, text, centered = false }) {
  return <Reveal className={`mb-10 max-w-3xl sm:mb-12 ${centered ? 'mx-auto text-center' : ''}`}>
    <RevealItem delay={0}><span className="inline-flex items-center gap-2 rounded-full border border-solar/30 bg-solar/10 px-3.5 py-1.5 text-[11px] font-extrabold uppercase tracking-[.16em] text-solar"><span className="h-1.5 w-1.5 animate-pulse rounded-full bg-solar" />{eyebrow}</span></RevealItem>
    <RevealItem delay={0.08}>
      <h2 className="mt-4 font-display text-3xl font-bold leading-tight tracking-tight text-navy sm:text-4xl lg:text-5xl">{title}</h2>
      </RevealItem>
    <RevealItem delay={0.12}><span aria-hidden className={`mt-4 flex items-center gap-1.5 ${centered ? 'justify-center' : ''}`}>
      <span className="h-0.5 w-10 rounded-full bg-solar" />
      <Star size={12} className="fill-solar text-solar" />
      <span className="h-0.5 w-3 rounded-full bg-solar/40" /></span>
      </RevealItem>
    {text && <RevealItem delay={0.16}><p className="mt-4 max-w-2xl text-sm leading-7 text-navy/70 sm:text-base">{text}</p></RevealItem>}
  </Reveal>;
}

export function FAQSection({ items }) {
  return <section className="bg-navy/[.035] py-8 sm:py-20 ">
    <div className="mx-auto grid w-[min(1160px,calc(100%-36px))] gap-8 lg:grid-cols-[.8fr_1.2fr] lg:items-start lg:gap-16">
      
      <Reveal className="lg:sticky lg:top-24">
        <RevealItem delay={0}>
          <span className="text-xs font-extrabold uppercase tracking-[.16em] text-solar">Good to know</span>
        </RevealItem>
        <RevealItem delay={0.08}>
          <h2 className="mt-3 font-display text-3xl font-bold leading-tight text-navy sm:text-4xl">Solar questions, answered clearly.</h2>
        </RevealItem>
        <RevealItem delay={0.16}>
          <p className="mt-2 text-sm leading-6 text-navy/70">A few helpful answers to common questions. For guidance specific to your property, contact our team.</p>
        </RevealItem>
        <RevealItem delay={0.24}>
          <Link to="/contact" className="mt-5 inline-flex items-center gap-2 text-sm font-extrabold text-navy transition hover:gap-3 hover:text-solar">Ask us a question
            <ArrowRight size={17} className="text-blue-500" />
          </Link>
        </RevealItem>

       
        <RevealItem delay={0.32}>
          <div className="mt-8 grid grid-cols-2 gap-3 sm:gap-4">
            <div className="group overflow-hidden rounded-2xl shadow-lg shadow-navy/15 ring-1 ring-navy/10">
              <img
                src="/images/shop.webp"
                alt="Engineer Solar Vala shop"
                width="480" height="600" loading="lazy" decoding="async"
                className="aspect-[4/5] w-full object-cover transition duration-500 group-hover:scale-105 motion-reduce:transform-none"
              />
            </div>
            <div className="group mt-8 overflow-hidden rounded-2xl shadow-lg shadow-navy/15 ring-1 ring-navy/10 sm:mt-10">
              <img
                src="/images/shopp.webp"
                alt="Solar products at our shop"
                width="480" height="600" loading="lazy" decoding="async"
                className="aspect-[4/5] w-full object-cover transition duration-500 group-hover:scale-105 motion-reduce:transform-none"
              />
            </div>
          </div>
        </RevealItem>
      </Reveal>

      <StaggerReveal className="space-y-3">
        {items.map(({ question, answer }, index) => <RevealItem key={question} delay={index * 0.08}>
          <details className="group rounded-xl border border-navy/10 bg-white p-4 shadow-md open:border-solar/40 sm:p-5">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-display text-sm font-bold text-navy marker:hidden sm:text-base">
              {question}
              <ChevronDown size={20} className="shrink-0 text-blue-950 transition group-open:rotate-180" />
            </summary>
            <p className="mt-3 rounded-lg border-l-2 border-blue-900 bg-blue-100/40 py-1 pl-3 pr-7 text-xs leading-6 text-navy/70 sm:text-sm">{answer}</p>
          </details>
        </RevealItem>)}
      </StaggerReveal>
    </div>
  </section>;
}

export function PageHero({ eyebrow, title, text }) {
  return (
    <section className="relative overflow-hidden bg-navy pt-14 pb-24 text-white sm:pt-16 sm:pb-28 lg:pt-20 lg:pb-32">
      {/* Subtle top-right radial solar glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-28 right-0 h-80 w-80 rounded-full bg-yellow-400/10 blur-3xl"
      />

      {/* Main Hero Content */}
      <div className="relative z-10 mx-auto flex w-[min(1160px,calc(100%-36px))] items-center justify-between gap-5">
        <Reveal>
          <RevealItem delay={0}>
            <span className="text-xs font-extrabold uppercase tracking-[.16em] text-yellow-400">
              {eyebrow}
            </span>
          </RevealItem>
          <RevealItem delay={0.08}>
            <h1 className="mt-3 max-w-4xl font-display text-4xl font-bold leading-tight tracking-tight sm:text-5xl lg:text-6xl">
              {title}
            </h1>
          </RevealItem>
          <RevealItem delay={0.16}>
            <p className="mt-4 max-w-2xl text-sm leading-7 text-white/75 sm:text-base">
              {text}
            </p>
          </RevealItem>
        </Reveal>

        <RevealItem delay={0.24} className="hidden shrink-0 md:block">
          <span className="flex h-36 w-36 items-center justify-center rounded-full border border-solar/40 bg-white/[0.03] text-yellow-400 shadow-[0_0_40px_rgba(250,204,21,0.12)]">
            <Sun size={75} strokeWidth={0.8} />
          </span>
        </RevealItem>
      </div>

      {/* Flowing Solar Panel & Energy Wave at Bottom */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 z-0 overflow-hidden"
      >
        <svg
          viewBox="0 0 1440 220"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="h-28 w-full min-w-[900px] sm:h-36 lg:h-44"
          preserveAspectRatio="none"
        >
          <defs>
            {/* Flowing wave fill matching deep navy */}
            <linearGradient id="solarFlowWave" x1="0" y1="0" x2="1440" y2="220" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#09152b" stopOpacity="0.45" />
              <stop offset="55%" stopColor="#0f2347" stopOpacity="0.75" />
              <stop offset="100%" stopColor="#060e1f" stopOpacity="0.95" />
            </linearGradient>

            {/* Solar cell surface gradient */}
            <linearGradient id="panelSurface" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#1e3a8a" stopOpacity="0.85" />
              <stop offset="100%" stopColor="#0f172a" stopOpacity="0.95" />
            </linearGradient>

            {/* Solar yellow/amber beam gradient */}
            <linearGradient id="solarBeam" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#facc15" stopOpacity="0" />
              <stop offset="50%" stopColor="#facc15" stopOpacity="0.85" />
              <stop offset="100%" stopColor="#f59e0b" stopOpacity="0" />
            </linearGradient>
          </defs>

          {/* Back flowing wave contour */}
          <path
            d="M0 95C260 35 520 155 820 105C1080 62 1270 15 1440 55V220H0V95Z"
            fill="url(#solarFlowWave)"
          />

          {/* Flowing energy stream line */}
          <path
            d="M0 112C290 56 540 168 840 116C1100 71 1280 34 1440 72"
            stroke="url(#solarBeam)"
            strokeWidth="2.5"
          />

          {/* Tilted Solar Panel Array flowing along the right-bottom curve */}
          <g transform="translate(880, 58) skewX(-24) rotate(-6)">
            {/* Outer aluminum/solar frame */}
            <rect
              x="0"
              y="0"
              width="430"
              height="92"
              rx="8"
              fill="url(#panelSurface)"
              stroke="#facc15"
              strokeOpacity="0.55"
              strokeWidth="1.5"
            />

            {/* Photovoltaic cell grid (6 columns x 3 rows) */}
            <g stroke="#93c5fd" strokeOpacity="0.28" strokeWidth="1">
              <line x1="71.6" y1="0" x2="71.6" y2="92" />
              <line x1="143.3" y1="0" x2="143.3" y2="92" />
              <line x1="215" y1="0" x2="215" y2="92" />
              <line x1="286.6" y1="0" x2="286.6" y2="92" />
              <line x1="358.3" y1="0" x2="358.3" y2="92" />

              <line x1="0" y1="30.6" x2="430" y2="30.6" />
              <line x1="0" y1="61.3" x2="430" y2="61.3" />
            </g>

            {/* Subtle yellow busbar highlights on select cells */}
            <line x1="18" y1="15" x2="54" y2="15" stroke="#facc15" strokeOpacity="0.45" strokeWidth="1.5" strokeLinecap="round" />
            <line x1="160" y1="46" x2="198" y2="46" stroke="#facc15" strokeOpacity="0.45" strokeWidth="1.5" strokeLinecap="round" />
            <line x1="304" y1="76" x2="342" y2="76" stroke="#facc15" strokeOpacity="0.45" strokeWidth="1.5" strokeLinecap="round" />
          </g>

          {/* Front bottom wave to anchor cleanly into the next section */}
          <path
            d="M0 148C320 192 640 118 980 162C1190 189 1330 174 1440 142V220H0V148Z"
            fill="#060e1f"
            fillOpacity="0.88"
          />
        </svg>
      </div>
    </section>
  );
}

export function ServiceCard({ service, index }) {
  return <motion.article initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-40px' }} transition={{ duration: 0.5, ease: 'easeOut', delay: index * 0.1 }}
    className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-navy/10 bg-white p-6 shadow-lg shadow-navy/10 transition duration-300 hover:-translate-y-2 hover:border-solar/40 hover:shadow-2xl hover:shadow-solar/25 motion-reduce:transform-none">
    <span aria-hidden className="absolute inset-x-0 top-0 h-1 origin-left scale-x-0 bg-gradient-to-r from-blue-900 to-solar/30 transition duration-500 group-hover:scale-x-100" />
    <span aria-hidden className="absolute -right-10 -top-10 h-32 w-32 rounded-full bg-solar/10 blur-2xl transition duration-500 group-hover:bg-green/25" />
    <span aria-hidden className="absolute right-5 top-4 font-display text-5xl font-extrabold text-navy/[.05] transition group-hover:text-solar/20">0{index + 1}</span>
    <span className="relative grid h-16 w-16 place-items-center rounded-2xl bg-gradient-to-br from-white shadow-lg shadow-gray-400 to-solar/5 p-3 text-navy ring-1 ring-solar/20 transition duration-300 group-hover:scale-110 group-hover:-rotate-3 motion-reduce:transform-none">
      <ServiceIcon title={service.title} /></span>
    <h3 className="relative mt-5 font-display text-lg font-bold text-navy">{service.title}</h3>
    <p className="relative mt-2 flex-1 text-sm leading-6 text-navy/70">{service.description}</p>
    <Link to={service.to ?? '/services'} className="relative mt-5 inline-flex w-fit items-center gap-2 text-sm font-extrabold text-navy transition-all group-hover:gap-3 group-hover:text-solar">Learn more <ArrowRight size={16} className="text-solar" /></Link>
  </motion.article>;
}

export function BrandCard({ brand, index = 0 }) {
  const images = [photos.rooftop, photos.panels, photos.residential, photos.commercial];
  return <RevealItem delay={index * 0.1}>
    <article className="overflow-hidden rounded-xl border border-navy/10 bg-white transition duration-300 hover:-translate-y-1 hover:border-solar/60 hover:shadow-xl">
      <Link to={`/solar-brands/${brand.slug}`} aria-label={`View ${brand.name} details`} className="group relative block h-44 overflow-hidden bg-navy sm:h-48">
        <img src={images[index % images.length]} alt="Solar panels and rooftop installation" loading="lazy" className="h-full w-full object-cover transition duration-500 group-hover:scale-105" />
        <span className="absolute left-3 top-3 rounded bg-white px-2 py-1.5 text-[10px] font-bold text-navy">{brand.category}</span>
        <span className="absolute bottom-3 right-3 grid h-8 w-8 place-items-center rounded-full bg-solar text-white transition group-hover:rotate-45">
          <ArrowUpRight size={18} /></span>
      </Link>
      <div className="p-5 shadow-md border-b-2 shadow-zinc-500">
        <div className="flex items-center justify-between gap-2"><h3 className="font-display text-base font-extrabold tracking-wide text-navy">{brand.name}</h3>
        <span className="grid h-6 w-6 place-items-center rounded-full bg-solar/10 text-solar"><Check size={14} /></span></div>
        <p className=" text-[14px] text-justify mt-1 text-navy/70">{brand.description}</p>
        <Link to={`/solar-brands/${brand.slug}`} className="inline-flex items-center gap-2 text-xs bg-amber-200 px-3 py-1.5 rounded-lg mt-3 font-extrabold text-navy transition hover:gap-3 hover:text-solar">View Details 
        <ArrowRight size={16} className="text-solar" /></Link>
      </div>
    </article>
  </RevealItem>;
}

export function ImageGallery({ limit }) {
  const images = limit ? galleryItems.slice(0, limit) : galleryItems;
  return <div className="grid auto-rows-[190px] grid-cols-2 gap-3 sm:auto-rows-[220px] sm:gap-4 lg:grid-cols-3 lg:auto-rows-[250px]">
    {images.map((item, index) => <RevealItem key={item.title} delay={index * 0.1} className={`group relative h-full overflow-hidden rounded-xl bg-navy ${index === 0 && !limit ? 'row-span-2' : ''} ${index === 3 && !limit ? 'sm:col-span-2' : ''}`}>
      <article className="h-full">
        <img src={item.image} alt={item.title} loading="lazy" className="h-full w-full object-cover transition duration-500 group-hover:scale-[1.03]" />
        <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-navy/90 to-transparent p-4 pt-12 text-white sm:p-5 sm:pt-16"><RevealItem delay={0.12}><span className="text-[9px] font-bold uppercase tracking-widest">Illustrative solar photography</span><h3 className="mt-1 font-display text-sm font-bold sm:text-lg">{item.title}</h3></RevealItem></div>
      </article>
    </RevealItem>)}
  </div>;
}
