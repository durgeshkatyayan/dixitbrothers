import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, MotionConfig, motion } from 'framer-motion';
import {
  ArrowRight, Award, Building2, Calendar, ClipboardCheck, Sparkles, Compass, Download, DraftingCompass, Eye, FileText, HardHat, House, Mail, MapPin, Minus, PackageCheck, Phone, Plus, Quote, Search, ShieldCheck, Star, Sun, Target,
  Upload, Users, Wrench, X, ChevronLeft, ChevronRight, Layers, ThumbsUp, Headset, Lightbulb
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { photos } from '../data.js';
import BrandMark from '../components/BrandMark.jsx';
import { SectionHeading } from '../components/ContentUI.jsx';
import { PageShell } from '../components/SiteLayout.jsx';
import { Counter, IconBox, Item, Reveal, Stagger } from './motionAbout.jsx';
import { brandPath, brands, business, certCategories, certificates, faqs, stats, testimonials } from './aboutData.js';

const wrap = 'mx-auto w-[min(1160px,calc(100%-36px))]';
const Section = ({ alt, id, children }) => <section id={id}
  className={`py-8 sm:py-20 lg:py-12 ${alt ? 'bg-navy/[.035]' : ''}`}>
  <div className={wrap}>{children}</div>
</section>;
const Heading = (p) => <Reveal><SectionHeading {...p} /></Reveal>;
const Eyebrow = ({ children }) => <span className="text-xs font-extrabold uppercase tracking-[.16em] text-solar">{children}</span>;
const card = 'rounded-xl border border-navy/10 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-lg';
const btnDark = 'inline-flex items-center gap-2 rounded-lg bg-navy px-2 py-1 text-sm font-bold text-white transition hover:bg-solar';
const btnLight = 'inline-flex items-center gap-2 rounded-lg bg-white px-5 py-3.5 text-sm font-bold text-navy transition hover:bg-solar hover:text-white';
const tel = business.phone && `tel:${business.phone.replace(/[^+\d]/g, '')}`;
const heroImg = photos.residential ?? photos.commercial;

const services = [
  [House, 'Residential Solar Solutions', 'Rooftop solar options planned around your home, energy use and site.'],
  [Building2, 'Commercial Solar Solutions', 'Solar solutions for shops, offices and commercial properties.'],
  [Sun, 'Rooftop Solar Installation', 'Careful installation and system setup for your rooftop.'],
  [Lightbulb, 'Solar Consultation', 'Clear guidance on system types, products and next steps.'],
  [DraftingCompass, 'Solar System Design', 'System layouts planned around your needs, space and budget.'],
  [Wrench, 'Maintenance & Support', 'Guidance and support to keep your system running well.'],
];
const why = [
  [Layers, 'Multiple Solar Brand Options', 'Compare products from different brands for your project.'],
  [Building2, 'Residential & Commercial Solutions', 'Support for homes as well as commercial properties.'],
  [HardHat, 'Professional Installation', 'Installation planned around your property requirements.'],
  [ShieldCheck, 'Quality-Focused Products', 'Explore products from recognized solar brands.'],
  [ThumbsUp, 'Customer-Oriented Service', 'Clear guidance and straightforward communication.'],
  [Headset, 'Installation & Maintenance Support', 'Help during installation and after it.'],
];
const steps = [
  [Users, 'Customer Consultation'], [Search, 'Site Inspection'], [DraftingCompass, 'Solar System Design'],
  [PackageCheck, 'Product Selection'], [HardHat, 'Professional Installation'], [ClipboardCheck, 'Testing & After-Sales Support'],
];

// Decorative solar light: a rising sun with rays, sitting behind a soft wave that blends into the next section
function SolarLightSvg() {
  const rays = Array.from({ length: 11 }, (_, i) => {
    const a = ((i + 1) * 15 * Math.PI) / 180; // 15° … 165°
    const [r1, r2] = i % 2 ? [78, 130] : [78, 160];
    return { x1: 200 + r1 * Math.cos(a), y1: 200 - r1 * Math.sin(a), x2: 200 + r2 * Math.cos(a), y2: 200 - r2 * Math.sin(a) };
  });
  return (
    <div aria-hidden className="pointer-events-none absolute inset-x-0 bottom-0 z-0">
      {/* Sun + rays */}
      <svg viewBox="0 0 400 200" className="absolute bottom-0 left-1/2 w-[min(520px,92%)] -translate-x-1/2">
        <defs>
          <radialGradient id="sunGlow" cx="50%" cy="100%" r="100%">
            <stop offset="0%" stopColor="currentColor" stopOpacity="0.55" />
            <stop offset="100%" stopColor="currentColor" stopOpacity="0" />
          </radialGradient>
        </defs>
        <g className="text-yellow-400">
          <circle cx="200" cy="200" r="150" fill="url(#sunGlow)" />
          {rays.map((r, i) => <line key={i} {...r} stroke="currentColor" strokeWidth="4" strokeLinecap="round" opacity="0.7" />)}
          <circle cx="200" cy="200" r="58" fill="currentColor" />
          <circle cx="200" cy="200" r="58" fill="none" stroke="#fff" strokeOpacity="0.35" strokeWidth="3" />
        </g>
      </svg>
      {/* Wave divider (fill matches the page background below the hero) */}
      <svg viewBox="0 0 1440 160" preserveAspectRatio="none" className="relative block h-14 w-full sm:h-20 lg:h-24">
        <path d="M0 100 C240 150 480 150 720 112 C960 74 1200 60 1440 100 L1440 160 L0 160 Z" className="fill-solar/30" transform="translate(0 -10)" />
        <path d="M0 110 C240 160 480 160 720 122 C960 84 1200 70 1440 110 L1440 160 L0 160 Z" className="fill-white" />
      </svg>
    </div>
  );
}

function Hero() {
  return <section className="relative overflow-hidden bg-navy text-white">
    <SolarLightSvg />
    <div className={`${wrap} relative z-10 grid items-center gap-10 pb-28 pt-14 sm:pb-36 sm:pt-20 lg:grid-cols-2 lg:gap-14 lg:pb-40`}>
      <Stagger gap={0.1}>
        <Item as="nav"><ol className="flex items-center gap-2 text-xs text-white/70" aria-label="Breadcrumb"><li><Link to="/" className="hover:text-solar">Home</Link></li><li aria-hidden>/</li><li aria-current="page" className="text-white">About Us</li></ol></Item>
        <Item as="p" className="mt-6"><Eyebrow>About Engineer Solar Vala</Eyebrow></Item>
        <Item as="h1" className="mt-3 font-display text-4xl font-bold leading-tight sm:text-5xl">Powering a Brighter Future with Solar Energy</Item>
        <Item as="p" className="mt-4 max-w-xl text-sm leading-7 text-white/75">Engineer Solar Vala is a solar vendor and solutions provider in Bithoor, Uttar Pradesh. We work with multiple solar brands and help homes and businesses with products, consultation, installation and support.</Item>
        <Item className="mt-7"><Link to="/solutions" className={btnLight}>Explore Our Solutions <ArrowRight size={17} /></Link></Item>
      </Stagger>
      <Reveal delay={0.15} className="relative"><img src={heroImg} alt="Solar panels installed on a rooftop" className="aspect-[4/3] w-full rounded-2xl object-cover shadow-2xl" /></Reveal>
    </div>
  </section>;
}

function Who() {
  return <Section><div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
    <Reveal className="relative">
      <img src={photos.commercial} alt="Solar installation at a commercial property" loading="lazy"
        className="aspect-[5/5] w-full rounded-2xl object-cover" />
      <div className="absolute -bottom-5 left-4 rounded-xl  p-4 ">
        <BrandMark light />
      </div>
    </Reveal>
    <Stagger><Item as="p">
      <Eyebrow>Who we are</Eyebrow></Item>
      <Item as="h2" className="mt-3 font-display text-3xl font-bold leading-tight text-navy sm:text-4xl">A trusted partner for your move to clean energy.</Item>
      <Item as="p" className="mt-4 text-sm leading-7 text-navy/70">Engineer Solar Vala provides residential and commercial solar solutions, from comparing products and system types to planning installation and after-sales care.</Item>
      <Item as="p" className="mt-3 text-sm leading-7 text-navy/70">We are committed to quality, customer satisfaction and clean energy. Our team is based in Bithoor, Uttar Pradesh, and we work with you to find a system that fits your property and budget.</Item>
      <Item className="my-6 flex flex-wrap gap-2">{['Quality', 'Customer satisfaction', 'Clean energy'].map((t) => <span key={t} className="inline-flex items-center gap-2 rounded border border-navy/10 px-3 py-2 text-[11px] font-bold text-navy">
        <ShieldCheck size={15} className="text-solar" />{t}</span>)}</Item>
      <Item className="flex items-center gap-2 text-sm font-semibold text-navy">
        <MapPin size={17} className="text-solar" />Bithoor, Uttar Pradesh</Item>
    </Stagger></div></Section>;
}



function MissionVision() {
  const items = [
    {
      Icon: Target,
      title: 'Our Mission',
      image: '/images/solar-mission.webp',
      description:
        'At Engineer Solar Vala, our mission is to make clean and renewable solar energy accessible, affordable, and reliable for every home and business. We help customers reduce electricity expenses through quality solar panels, expert installation, and dependable support.',
      dark: true,
    },
    {
      Icon: Eye,
      title: 'Our Vision',
      image: '/images/solar-vision.webp',
      description:
        'Our vision is to build a brighter and greener future powered by renewable energy. Engineer Solar Vala aims to promote sustainable living, energy independence, advanced solar technology, and long-term customer satisfaction.',
      dark: false,
    },
  ];

  return (
    <Section alt>
      <Stagger className="grid gap-6 lg:grid-cols-2">
        {items.map(({ Icon, title, image, description, dark }) => (
          <Item
            as="article"
            key={title}
            className={`group overflow-hidden rounded-2xl p-4 sm:p-7 transition-all duration-500 hover:-translate-y-2 ${dark
              ? 'bg-navy text-white shadow-xl shadow-navy/25'
              : 'border border-navy/10 bg-white text-navy shadow-xl shadow-slate-400/30'
              }`}
          >
            {/* Solar Image */}
            <div className="overflow-hidden rounded-xl shadow-lg shadow-black/20">
              <img
                src={image}
                alt={`${title} - Engineer Solar Vala`}
                loading="lazy"
                className="h-52 w-full object-cover transition-transform duration-700 group-hover:scale-105 sm:h-64"
              />
            </div>

            {/* Icon */}
            <IconBox
              icon={Icon}
              size={24}
              className={`mt-5 h-12 w-12 rounded-xl ${dark ? 'bg-solar/15' : 'bg-solar/10'
                } text-solar`}
            />

            {/* Content */}
            <h2 className="mt-5 font-display text-2xl font-bold">
              {title}
            </h2>

            <p
              className={`mt-3 text-sm leading-7 ${dark ? 'text-white/75' : 'text-navy/70'
                }`}
            >
              {description}
            </p>
          </Item>
        ))}
      </Stagger>
    </Section>
  );
}


/* ---------------------------------------------------------------
   CardGrid.jsx  (redesigned)
   Same API as before:  <CardGrid items={[[Icon, 'Title', 'Description'], ...]} cols="lg:grid-cols-3" />
   Uses: Stagger, Item (your existing components).
   Ab `card` class ya IconBox ki zaroorat nahi, sab andar hi hai.
---------------------------------------------------------------- */

const cardGridStyles = `
@keyframes cgGradient { 0%{background-position:0% 50%} 50%{background-position:100% 50%} 100%{background-position:0% 50%} }
@keyframes cgShine    { 0%{transform:translateX(-130%) skewX(-20deg)} 100%{transform:translateX(380%) skewX(-20deg)} }

.cg-border { position:relative; height:100%; border-radius:1.1rem; padding:1.5px; background:linear-gradient(135deg,rgba(11,31,58,.12),rgba(245,158,11,.35),rgba(11,31,58,.12)); background-size:300% 300%; box-shadow:0 12px 28px -18px rgba(11,31,58,.4); transition:transform .4s ease, box-shadow .4s ease; }
.cg-border:hover, .cg-border:focus-within { transform:translateY(-6px); background-image:linear-gradient(120deg,#1d4f91,#f59e0b,#ff7a18,#1d4f91); animation:cgGradient 4s ease infinite; box-shadow:0 26px 48px -18px rgba(245,158,11,.55), 0 12px 24px -12px rgba(11,31,58,.45); }
.cg-inner  { position:relative; height:100%; overflow:hidden; border-radius:calc(1.1rem - 1.5px); background:linear-gradient(160deg,#ffffff 0%,#fffaf0 100%); }
.cg-inner::after { content:''; position:absolute; inset:0; width:30%; background:linear-gradient(90deg,transparent,rgba(255,255,255,.7),transparent); transform:translateX(-130%) skewX(-20deg); pointer-events:none; }
.cg-border:hover .cg-inner::after { animation:cgShine 1.1s ease; }
.cg-icon { background:linear-gradient(135deg,#0b1f3a,#1d4f91 55%,#f59e0b); background-size:200% 200%; transition:transform .4s ease, box-shadow .4s ease; box-shadow:0 14px 26px -10px rgba(11,31,58,.65); }
.cg-border:hover .cg-icon { animation:cgGradient 3s ease infinite; transform:rotate(-6deg) scale(1.08); box-shadow:0 16px 30px -8px rgba(245,158,11,.8); }
.cg-bar { height:3px; width:2.5rem; border-radius:9999px; background:linear-gradient(90deg,#f59e0b,#ff7a18); transition:width .5s ease; }
.cg-border:hover .cg-bar { width:100%; }
@media (prefers-reduced-motion: reduce){
  .cg-border,.cg-border:hover,.cg-icon,.cg-border:hover .cg-icon{animation:none!important;transform:none!important}
  .cg-border:hover .cg-inner::after{animation:none!important}
}
`;

const CardGrid = ({ items, cols = 'lg:grid-cols-3' }) => (
  <>
    <style>{cardGridStyles}</style>
    <Stagger className={`grid gap-2 sm:grid-cols-2 sm:gap-6 ${cols}`}>
      {items.map(([Icon, t, d]) => (
        <Item as="article" key={t} className="h-full">
          <div className="cg-border group">
            <div className="cg-inner flex h-full flex-col p-3 sm:p-6">
              {/* decorative corner glow */}
              <span aria-hidden className="pointer-events-none absolute -right-10 -top-10 h-32 w-32 rounded-full
               bg-solar/15 blur-2xl transition duration-500 group-hover:bg-solar/30" />

              <span className="cg-icon relative grid h-10 md:w-12 md:h-12 w-10 place-items-center rounded-2xl text-white">
                <Icon size={26} strokeWidth={2} />
              </span>

              <h3 className="relative mt-3 font-display text-base font-bold leading-snug text-navy sm:text-lg">{t}</h3>
              <p className="relative mt-1 flex-1 text-xs leading-2 text-ellipsis text-justify text-navy/70 sm:text-sm sm:leading-7">{d}</p>

              {/* animated underline bar */}
              <span aria-hidden className="cg-bar relative mt-5 block" />
            </div>
          </div>
        </Item>
      ))}
    </Stagger>
  </>
);

function BrandLogo({ brand }) {
  const [failed, setFailed] = useState(false);
  if (!brand.logo || failed)
    return <span className="px-2 text-center font-display text-base font-bold text-navy">{brand.name}</span>;
  return <img src={brand.logo} alt={brand.name} width="160" height="64" loading="lazy" decoding="async" onError={() => setFailed(true)}
    className="h-14 w-full max-w-[150px] object-contain transition duration-300 group-hover:scale-110 motion-reduce:transform-none" />;
}

function Brands() {
  if (!brands.length) return null;
  return <Section alt>
    <Heading eyebrow="Brand partners" title="Solar brands we work with." text="Select a brand to see its details." />
    <Stagger gap={0.08} className="grid grid-cols-2 gap-4 sm:grid-cols-3 sm:gap-5 lg:grid-cols-4">
      {brands.map((b) => <Item key={b.slug ?? b.name} className="h-full">
        <Link to={brandPath(b)} aria-label={`View ${b.name}`}
          className="group relative flex h-34 flex-col items-center justify-center gap-3 overflow-hidden rounded-2xl border border-navy/10 bg-white p-4  shadow-lg shadow-navy/10 transition duration-300 hover:-translate-y-1.5 hover:border-solar/40 hover:shadow-2xl hover:shadow-solar/25 focus-visible:outline focus-visible:outline-2 focus-visible:outline-solar motion-reduce:transform-none sm:h-40">
          <span aria-hidden className="absolute inset-x-0 top-0 h-1 origin-left scale-x-0 bg-gradient-to-r from-solar to-solar/30 transition duration-500 group-hover:scale-x-100" />
          <BrandLogo brand={b} />
        </Link>
      </Item>)}
    </Stagger>
  </Section>;
}


const certStyles = `
@keyframes certGradient { 0%{background-position:0% 50%} 50%{background-position:100% 50%} 100%{background-position:0% 50%} }
@keyframes certFloat    { 0%,100%{transform:translateY(0)} 50%{transform:translateY(-6px)} }
@keyframes certShine    { 0%{transform:translateX(-120%) skewX(-20deg)} 100%{transform:translateX(320%) skewX(-20deg)} }
@keyframes certPulse    { 0%,100%{box-shadow:0 0 0 0 rgba(255,170,0,.45)} 70%{box-shadow:0 0 0 14px rgba(255,170,0,0)} }

.cert-grad-bg   { background:linear-gradient(120deg,#0b1f3a,#143a6b,#f59e0b,#ff7a18,#143a6b,#0b1f3a); background-size:300% 300%; animation:certGradient 14s ease infinite; }
.cert-grad-text { background:linear-gradient(90deg,#0b1f3a,#f59e0b,#ff7a18,#0b1f3a); background-size:250% auto; -webkit-background-clip:text; background-clip:text; color:transparent; animation:certGradient 8s linear infinite; }
.cert-grad-border { position:relative; border-radius:1rem; padding:2px; background:linear-gradient(120deg,rgba(11,31,58,.12),rgba(245,158,11,.9),rgba(255,122,24,.9),rgba(11,31,58,.12)); background-size:300% 300%; background-position:0% 50%; transition:box-shadow .4s, transform .4s; box-shadow:0 10px 30px -12px rgba(11,31,58,.25); }
.cert-grad-border:hover, .cert-grad-border:focus-within { animation:certGradient 4s ease infinite; transform:translateY(-6px); box-shadow:0 24px 50px -16px rgba(245,158,11,.55), 0 10px 24px -10px rgba(11,31,58,.45); }
.cert-shine::after { content:''; position:absolute; inset:0; width:35%; background:linear-gradient(90deg,transparent,rgba(255,255,255,.55),transparent); transform:translateX(-120%) skewX(-20deg); pointer-events:none; }
.cert-grad-border:hover .cert-shine::after { animation:certShine 1.1s ease; }
.cert-logo-float { animation:certFloat 5s ease-in-out infinite; }
.cert-logo-pulse { animation:certPulse 2.6s infinite; }
.cert-tab-active { background:linear-gradient(120deg,#0b1f3a,#143a6b,#f59e0b); background-size:200% 200%; animation:certGradient 6s ease infinite; box-shadow:0 8px 20px -8px rgba(245,158,11,.7); }
@media (prefers-reduced-motion: reduce){
  .cert-grad-bg,.cert-grad-text,.cert-grad-border,.cert-logo-float,.cert-logo-pulse,.cert-tab-active{animation:none!important}
  .cert-grad-border:hover{transform:none}
}
`;


function LogoMark({ size = 'md', className = '' }) {
  const dims = { sm: 'h-9 w-9 p-1.5', md: 'h-12 w-12 p-2', lg: 'h-20 w-20 sm:h-24 sm:w-24 p-3' }[size];
  return (
    <span
      className={`grid place-items-center rounded-2xl bg-white ring-1 ring-navy/10 shadow-[0_12px_30px_-8px_rgba(11,31,58,.45)] ${dims} ${className}`}
    >
      {business?.logo
        ? <img src={business.logo} alt={`${business.name || 'Company'} logo`} className="h-full w-full object-contain" />
        : <ShieldCheck className="h-full w-full text-solar" />}
    </span>
  );
}

function Certificates() {
  const [cat, setCat] = useState('All');
  const [open, setOpen] = useState(null);
  const list = cat === 'All' ? certificates : certificates.filter((c) => c.category === cat);
  const close = () => setOpen(null);

  useEffect(() => {
    if (!open) return;
    const k = (e) => e.key === 'Escape' && close();
    window.addEventListener('keydown', k);
    document.body.style.overflow = 'hidden';
    return () => { window.removeEventListener('keydown', k); document.body.style.overflow = ''; };
  }, [open]);

  return (
    <Section>
      <style>{certStyles}</style>

      {/* ================= HEADER BANNER ================= */}
      <div className="cert-grad-bg relative mb-4 overflow-hidden rounded-3xl p-6 shadow-[0_30px_60px_-25px_rgba(11,31,58,.6)] sm:p-10">
        {/* soft decorative glows */}
        <span className="pointer-events-none absolute -left-10 -top-10 h-40 w-40 rounded-full bg-white/10 blur-2xl" />
        <span className="pointer-events-none absolute -bottom-12 right-1/3 h-44 w-44 rounded-full bg-solar/30 blur-3xl" />

        <div className="relative flex flex-col-reverse items-start gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="max-w-xl text-white">
            <span className="inline-flex items-center gap-2 rounded-full bg-white/15 px-3 py-1 text-[11px] font-bold backdrop-blur">
              <Sparkles size={13} /> Certifications & documents
            </span>
            <h2 className="mt-3 font-display md:text-3xl text-2xl font-extrabold leading-tight sm:text-4xl">Registrations and credentials.</h2>
            <p className="mt-2 text-sm leading-2 text-white/80">Verified documents for your confidence.</p>
          </div>

          {/* LOGO PLACEMENT #1: top-right of header, floating + glowing */}
          <div className="relative self-end sm:self-auto hidden md:block">
            <span className="absolute inset-0 -z-0 rounded-3xl bg-solar/50 blur-2xl" />
            <LogoMark size="lg" className="cert-logo-float cert-logo-pulse relative" />
          </div>
        </div>
      </div>

      {/* ================= CATEGORY TABS ================= */}
      {certificates.length > 0 && (
        <div className="-mx-1 mb-4 flex gap-2 overflow-x-auto px-1 pb-2 sm:flex-wrap sm:overflow-visible" role="tablist">
          {['All', ...certCategories].map((c) => (
            <button
              key={c}
              role="tab"
              aria-selected={cat === c}
              onClick={() => setCat(c)}
              className={`shrink-0 rounded-full px-5 py-2.5 text-xs font-bold transition duration-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-solar ${cat === c
                ? 'cert-tab-active text-white'
                : 'bg-white text-navy shadow-sm ring-1 ring-navy/10 hover:-translate-y-0.5 hover:shadow-lg hover:ring-solar'
                }`}
            >
              {c}
            </button>
          ))}
        </div>
      )}

      {/* ================= GRID ================= */}
      <Stagger key={cat} gap={0.08} className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {certificates.length === 0
          ? certCategories.map((c) => (
            <Item as="article" key={c} className="rounded-2xl border-2 border-dashed border-solar/40 bg-gradient-to-br from-white to-solar/[.07] p-6 text-center shadow-[0_14px_34px_-18px_rgba(11,31,58,.35)]">
              <IconBox icon={Award} className="cert-logo-float mx-auto h-14 w-14 rounded-2xl bg-solar/15 text-solar shadow-lg" />
              <h3 className="mt-2 font-display text-base font-bold text-navy">{c}</h3>
              <p className="mt-1 text-xs leading-2 text-navy/60">Document coming soon. Ask our team for current details.</p>
              {business.adminCertificatesPath && (
                <Link to={business.adminCertificatesPath} className="mt-4 inline-flex items-center gap-2 rounded-full bg-navy px-4 py-2 text-xs font-extrabold text-white shadow-md transition hover:bg-solar hover:shadow-xl">
                  <Upload size={15} /> Upload Certificate
                </Link>
              )}
            </Item>
          ))
          : list.map((c) => (
            <Item as="article" key={c.title}>
              <div className="cert-grad-border group">
                <button
                  onClick={() => setOpen(c)}
                  aria-label={`Preview ${c.title}`}
                  className="block w-full overflow-hidden rounded-[0.9rem] bg-white p-0 text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-solar"
                >
                  <div className="cert-shine relative aspect-[4/3] overflow-hidden bg-gradient-to-br from-navy/[.06] to-solar/10">
                    {c.image
                      ? <img src={c.image} alt={c.title} loading="lazy" className="h-full w-full object-cover transition duration-700 group-hover:scale-110" />
                      : <FileText className="m-auto mt-16 text-navy/30" size={44} />}

                    {/* gradient overlay for depth */}
                    <span className="pointer-events-none absolute inset-0 bg-gradient-to-t from-navy/50 via-transparent to-transparent opacity-0 transition duration-500 group-hover:opacity-100" />

                    {/* LOGO PLACEMENT #2: small badge, top-left of each card */}
                    <LogoMark size="sm" className="absolute left-3 top-3" />

                    {c.category && (
                      <span className="absolute right-3 top-3 rounded-full bg-white/90 px-3 py-1 text-[10px] font-bold text-navy shadow-md backdrop-blur">
                        {c.category}
                      </span>
                    )}

                    <span className="absolute bottom-3 right-3 grid h-9 w-9 translate-y-3 place-items-center rounded-full bg-solar text-white opacity-0 shadow-lg transition duration-300 group-hover:translate-y-0 group-hover:opacity-100">
                      <Eye size={16} />
                    </span>
                  </div>

                  <div className="p-4 sm:p-5">
                    <h3 className="font-display text-sm font-bold text-navy sm:text-base">{c.title}</h3>
                    {c.issuer && <p className="mt-1 text-xs text-navy/65">{c.issuer}</p>}
                    {c.date && (
                      <p className="mt-2 inline-flex items-center gap-1 rounded-full bg-navy/[.05] px-2.5 py-1 text-[11px] text-navy/65">
                        <Calendar size={12} /> {c.date}
                      </p>
                    )}
                  </div>
                </button>
              </div>
            </Item>
          ))}
      </Stagger>

      {/* ================= PREVIEW MODAL ================= */}
      <AnimatePresence>
        {open && (
          <motion.div
            className="fixed inset-0 z-50 grid place-items-center bg-navy/80 p-3 backdrop-blur-sm sm:p-6"
            role="dialog"
            aria-modal="true"
            aria-label={open.title}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={close}
          >
            <motion.div
              initial={{ y: 30, opacity: 0, scale: 0.96 }}
              animate={{ y: 0, opacity: 1, scale: 1 }}
              exit={{ y: 30, opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.3, ease: 'easeOut' }}
              className="cert-grad-border relative max-h-[92vh] w-full max-w-3xl !rounded-3xl !p-[3px] shadow-[0_40px_90px_-20px_rgba(0,0,0,.7)]"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="max-h-[calc(92vh-6px)] overflow-auto rounded-[1.35rem] bg-white p-4 sm:p-6">
                <button
                  autoFocus
                  onClick={close}
                  aria-label="Close preview"
                  className="absolute right-4 top-4 z-10 grid h-10 w-10 place-items-center rounded-full bg-navy text-white shadow-xl transition hover:rotate-90 hover:bg-solar"
                >
                  <X size={18} />
                </button>

                {open.image && (
                  <img src={open.image} alt={open.title} className="mx-auto max-h-[60vh] w-full rounded-xl object-contain shadow-[0_20px_40px_-20px_rgba(11,31,58,.5)]" />
                )}

                <div className="mt-5 flex items-center gap-4">
                  {/* LOGO PLACEMENT #3: "verified by" stamp beside the title */}
                  <LogoMark size="md" className="shrink-0" />
                  <div className="min-w-0">
                    <h3 className="cert-grad-text font-display text-lg font-extrabold sm:text-2xl">{open.title}</h3>
                    <p className="text-xs text-navy/65">{[open.issuer, open.date].filter(Boolean).join(' · ')}</p>
                  </div>
                </div>

                {open.file && (
                  <a href={open.file} download className={`${btnDark} mt-5 w-full justify-center shadow-lg sm:w-auto`}>
                    <Download size={16} /> Download
                  </a>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </Section>
  );
}



const processStyles = `
@keyframes procGradient { 0%{background-position:0% 50%} 50%{background-position:100% 50%} 100%{background-position:0% 50%} }
@keyframes procRing     { 0%{transform:scale(1);opacity:.55} 100%{transform:scale(1.7);opacity:0} }
@keyframes procFlow     { 0%{background-position:0 0} 100%{background-position:40px 0} }

.proc-grad      { background:linear-gradient(135deg,#0b1f3a 0%,#1d4f91 45%,#f59e0b 100%); background-size:200% 200%; animation:procGradient 8s ease infinite; }
.proc-grad-soft { background:linear-gradient(135deg,#ffffff,#fff7e6); }
.proc-line-fill { background:linear-gradient(90deg,#1d4f91,#f59e0b,#ff7a18); background-size:200% 100%; animation:procGradient 6s linear infinite; }
.proc-line-fill-v { background:linear-gradient(180deg,#1d4f91,#f59e0b,#ff7a18); background-size:100% 200%; animation:procGradient 6s linear infinite; }
.proc-ring::before { content:''; position:absolute; inset:0; border-radius:9999px; border:2px solid #f59e0b; animation:procRing 2s ease-out infinite; }
.proc-dash { background-image:repeating-linear-gradient(90deg,rgba(11,31,58,.18) 0 10px,transparent 10px 20px); }
.proc-dash-v { background-image:repeating-linear-gradient(180deg,rgba(11,31,58,.18) 0 10px,transparent 10px 20px); }
@media (prefers-reduced-motion: reduce){
  .proc-grad,.proc-line-fill,.proc-line-fill-v{animation:none!important}
  .proc-ring::before{animation:none!important;display:none}
}
`;

function Process() {
  const [active, setActive] = useState(0);
  const last = steps.length - 1;
  const progress = last > 0 ? (active / last) * 100 : 100; // % of line filled

  return (
    <Section alt>
      <style>{processStyles}</style>

      {/* soft background glows */}
      <div className="relative">
        <span aria-hidden className="pointer-events-none absolute -left-24 top-10 h-64 w-64 rounded-full bg-solar/15 blur-3xl" />
        <span aria-hidden className="pointer-events-none absolute -right-24 bottom-0 h-72 w-72 rounded-full bg-navy/10 blur-3xl" />

        <Heading eyebrow="Our work process" title="From first conversation to ongoing care." />

        <div className="relative mt-12">
          {/* ---------- DESKTOP horizontal line (base + animated fill) ---------- */}
          <div aria-hidden className="absolute left-[8.333%] right-[8.333%] top-8 hidden h-1 rounded-full lg:block">
            <div className="proc-dash absolute inset-0 rounded-full" />
            <motion.div
              className="proc-line-fill absolute inset-y-0 left-0 rounded-full shadow-[0_0_14px_rgba(245,158,11,.7)]"
              initial={{ width: '0%' }}
              whileInView={{ width: `${progress}%` }}
              animate={{ width: `${progress}%` }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.8, ease: 'easeOut' }}
            />
          </div>

          {/* ---------- MOBILE vertical line (base + animated fill) ---------- */}
          <div aria-hidden className="absolute bottom-8 left-8 top-8 w-1 -translate-x-1/2 rounded-full lg:hidden">
            <div className="proc-dash-v absolute inset-0 rounded-full" />
            <motion.div
              className="proc-line-fill-v absolute inset-x-0 top-0 rounded-full shadow-[0_0_14px_rgba(245,158,11,.7)]"
              animate={{ height: `${progress}%` }}
              initial={{ height: '0%' }}
              transition={{ duration: 0.8, ease: 'easeOut' }}
            />
          </div>

          <Stagger gap={0.12}>
            <ol className="grid gap-5 sm:gap-6 lg:grid-cols-6 lg:gap-4">
              {steps.map(([Icon, t, desc], i) => {
                const done = i < active;
                const current = i === active;
                return (
                  <Item as="li" key={t} className="relative">
                    <button
                      type="button"
                      onClick={() => setActive(i)}
                      onMouseEnter={() => setActive(i)}
                      onFocus={() => setActive(i)}
                      aria-current={current ? 'step' : undefined}
                      aria-label={`Step ${i + 1}: ${t}`}
                      className="group flex w-full items-start gap-4 rounded-2xl p-0 text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-solar lg:flex-col lg:items-center lg:text-center"
                    >
                      {/* ---------- ICON CIRCLE ---------- */}
                      <span className="relative z-10 shrink-0">
                        <span
                          className={`relative grid h-16 w-16 place-items-center rounded-full transition duration-500 ${current
                              ? 'proc-grad proc-ring scale-110 text-white shadow-[0_18px_36px_-10px_rgba(245,158,11,.85)]'
                              : done
                                ? 'bg-gradient-to-br from-navy to-[#1d4f91] text-white shadow-[0_12px_26px_-10px_rgba(11,31,58,.7)]'
                                : 'bg-white text-solar shadow-[0_10px_24px_-12px_rgba(11,31,58,.45)] ring-2 ring-solar/40 group-hover:ring-solar'
                            }`}
                        >
                          <Icon size={26} strokeWidth={2} />
                        </span>

                        {/* number badge */}
                        <span
                          className={`absolute -right-1 -top-1 grid h-6 w-6 place-items-center rounded-full text-[11px] font-extrabold shadow-md ring-2 ring-white transition duration-300 ${current || done ? 'bg-solar text-white' : 'bg-navy text-white'
                            }`}
                        >
                          {i + 1}
                        </span>
                      </span>

                      {/* ---------- TEXT CARD ---------- */}
                      <span
                        className={`block flex-1 rounded-2xl border p-4 transition duration-500 lg:mt-5 lg:w-full lg:flex-none ${current
                            ? 'proc-grad-soft -translate-y-1 border-solar/60 shadow-[0_22px_40px_-20px_rgba(245,158,11,.75),0_10px_20px_-12px_rgba(11,31,58,.35)]'
                            : 'border-navy/10 bg-white/80 shadow-[0_8px_20px_-14px_rgba(11,31,58,.35)] group-hover:border-solar/40'
                          }`}
                      >
                        <span className={`block font-display text-xs font-extrabold transition-colors ${current ? 'text-solar' : 'text-navy/45'}`}>
                          Step 0{i + 1}
                        </span>
                        <h3 className="mt-1 font-display text-sm font-bold leading-snug text-navy sm:text-base lg:text-sm">{t}</h3>
                        {desc && <p className="mt-2 text-xs leading-5 text-navy/65">{desc}</p>}
                      </span>
                    </button>
                  </Item>
                );
              })}
            </ol>
          </Stagger>

          {/* ---------- progress summary bar ---------- */}
          <div className="mx-auto mt-10 max-w-md">
            <div className="flex items-center justify-between text-[11px] font-bold text-navy/60">
              <span>Step {active + 1} of {steps.length}</span>
              <span className="text-solar">{steps[active][1]}</span>
            </div>
            <div className="mt-2 h-2 overflow-hidden rounded-full bg-navy/10 shadow-inner">
              <motion.div
                className="proc-line-fill h-full rounded-full"
                animate={{ width: `${((active + 1) / steps.length) * 100}%` }}
                transition={{ duration: 0.6, ease: 'easeOut' }}
              />
            </div>
          </div>
        </div>
      </div>
    </Section>
  );
}

function Achievements() {
  const shown = stats.filter((s) => s.value);
  if (!shown.length) return null;
  return <section className="bg-navy py-16 text-white"><div className={wrap}><Heading eyebrow="Our achievements" title="Our journey in numbers." />
    <Stagger className="grid grid-cols-2 gap-6 lg:grid-cols-4">{shown.map((s) => <Item key={s.label} className="text-center"><div className="font-display text-4xl font-bold text-solar"><Counter value={s.value} suffix={s.suffix} /></div><p className="mt-1 text-xs text-white/75">{s.label}</p></Item>)}</Stagger></div></section>;
}

function Testimonials() {
  const [i, setI] = useState(0);
  if (!testimonials.length) return null;
  const t = testimonials[i]; const go = (d) => setI((i + d + testimonials.length) % testimonials.length);
  return <Section><Heading eyebrow="Testimonials" title="What our customers say." />
    <Reveal className="mx-auto max-w-2xl rounded-2xl border border-navy/10 bg-white p-6 text-center sm:p-8" aria-live="polite">
      <Quote className="mx-auto text-solar" size={28} />
      <AnimatePresence mode="wait"><motion.div key={i} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.4, ease: 'easeOut' }}>
        <div className="mt-3 flex justify-center gap-1" aria-label={`${t.rating} out of 5 stars`}>{[1, 2, 3, 4, 5].map((n) => <Star key={n} size={16} className={n <= t.rating ? 'fill-solar text-solar' : 'text-navy/20'} />)}</div>
        <p className="mt-4 text-sm leading-7 text-navy/75">{t.text}</p><p className="mt-4 font-display font-bold text-navy">{t.name}</p><p className="text-xs text-navy/60">{t.location}</p></motion.div></AnimatePresence>
      {testimonials.length > 1 && <div className="mt-5 flex justify-center gap-3"><button onClick={() => go(-1)} aria-label="Previous testimonial" className="grid h-10 w-10 place-items-center rounded-full border border-navy/15 hover:bg-solar hover:text-white"><ChevronLeft size={18} /></button><button onClick={() => go(1)} aria-label="Next testimonial" className="grid h-10 w-10 place-items-center rounded-full border border-navy/15 hover:bg-solar hover:text-white"><ChevronRight size={18} /></button></div>}
    </Reveal></Section>;
}

function FAQ() {
  const [open, setOpen] = useState(0);
  return (
    <Section alt>
      <Heading eyebrow="FAQ" title="Questions, answered." />
      <Stagger gap={0.08} className="mx-auto max-w-3xl space-y-3 px-1 sm:space-y-4 sm:px-0">
        {faqs.map(([q, a], i) => {
          const on = open === i;
          return (
            <Item
              key={q}
              className={`relative overflow-hidden rounded-2xl border bg-white transition-all duration-300 ${on
                ? 'border-solar/40 shadow-[0_8px_30px_-12px_rgba(245,158,11,0.35)]'
                : 'border-navy/10 shadow-sm active:scale-[0.99]'
                }`}
            >
              {/* Accent bar */}
              <span
                aria-hidden="true"
                className={`absolute inset-y-0 left-0 w-1 bg-solar transition-opacity duration-300 ${on ? 'opacity-100' : 'opacity-0'
                  }`}
              />

              <h3>
                <button
                  id={`faq-b${i}`}
                  aria-expanded={on}
                  aria-controls={`faq-p${i}`}
                  onClick={() => setOpen(on ? -1 : i)}
                  className="flex min-h-[64px] w-full items-center gap-3 py-4 pl-4 pr-3 text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-solar/60 focus-visible:ring-inset sm:gap-4 sm:px-6"
                >
                  {/* Number badge */}
                  <span
                    className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-xs font-extrabold transition-colors duration-300 ${on ? 'bg-solar text-white' : 'bg-navy/5 text-navy/60'
                      }`}
                  >
                    {String(i + 1).padStart(2, '0')}
                  </span>

                  <span
                    className={`flex-1 text-[15px] font-bold leading-snug transition-colors sm:text-base ${on ? 'text-navy' : 'text-navy/90'
                      }`}
                  >
                    {q}
                  </span>

                  {/* Icon button */}
                  <span
                    className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full transition-all duration-300 ${on ? 'rotate-180 bg-solar/15 text-solar' : 'rotate-0 bg-navy/5 text-navy/60'
                      }`}
                  >
                    {on ? <Minus size={18} /> : <Plus size={18} />}
                  </span>
                </button>
              </h3>

              <AnimatePresence initial={false}>
                {on && (
                  <motion.div
                    id={`faq-p${i}`}
                    role="region"
                    aria-labelledby={`faq-b${i}`}
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.35, ease: 'easeOut' }}
                    className="overflow-hidden"
                  >
                    <div className="mx-4 border-t border-dashed border-navy/10 pb-5 pt-4 sm:mx-6 sm:pl-12">
                      <p className="text-sm leading-7 text-navy/70 sm:text-[15px]">{a}</p>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </Item>
          );
        })}
      </Stagger>
    </Section>
  );
}

function Office() {
  const dir = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${business.name} ${business.address}`)}`;
  const rows = [
    [MapPin, 'Address', business.address, dir],
    business.phone && [Phone, 'Phone', business.phone, tel],
    business.email && [Mail, 'Email', business.email, `mailto:${business.email}`],
  ].filter(Boolean);

  return (
    <Section>
      <Heading eyebrow="Visit our office" title={business.name} />
      <div className="grid gap-5 sm:gap-6 lg:grid-cols-2">
        {/* Info card */}
        <Stagger className="relative overflow-hidden rounded-3xl border border-navy/10 bg-gradient-to-br from-white via-white to-solar/[0.07] p-1 shadow-[0_20px_50px_-20px_rgba(15,23,42,0.25),0_4px_12px_-4px_rgba(15,23,42,0.08)] sm:p-7">
          {/* Decorative glow */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute -right-16 -top-16 h-44 w-44 rounded-full bg-solar/20 blur-3xl"
          />

          <div className="relative space-y-2">
            {rows.map(([Icon, label, text, href]) => (
              <Item key={text}>
                <a
                  href={href}
                  target={href === dir ? '_blank' : undefined}
                  rel={href === dir ? 'noreferrer' : undefined}
                  className="group flex items-center gap-3.5 pb-1 rounded-2xl border border-navy/[0.07] bg-white/80 p-3.5 shadow-sm backdrop-blur transition-all duration-300 hover:border-solar/40 hover:shadow-[0_10px_25px_-12px_rgba(245,158,11,0.45)] active:scale-[0.98] focus:outline-none focus-visible:ring-2 focus-visible:ring-solar/60"
                >
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-solar/15 text-solar transition-colors duration-300 group-hover:bg-solar group-hover:text-white">
                    <Icon size={20} />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block text-[11px] font-bold uppercase tracking-wider text-navy/45">
                      {label}
                    </span>
                    <span className="block break-words text-sm font-semibold leading-snug text-navy">
                      {text}
                    </span>
                  </span>
                  <ChevronRight
                    size={18}
                    className="shrink-0 text-navy/30 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:text-solar"
                  />
                </a>
              </Item>
            ))}
          </div>

          <Item className="relative mt-3 sm:mt-5 grid grid-cols-2 gap-3 sm:flex sm:flex-wrap">
            {tel && (
              <a
                href={tel}
                className={`${btnDark} justify-center shadow-[0_10px_25px_-10px_rgba(15,23,42,0.5)] active:scale-[0.97]`}
              >
                <Phone size={16} />
                Call Now
              </a>
            )}
            <a
              href={dir}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-lg border border-navy/15 bg-white px-2 py-1 text-sm font-bold text-navy shadow-sm transition-all duration-300 hover:border-solar hover:shadow-[0_10px_25px_-12px_rgba(245,158,11,0.5)] active:scale-[0.97]"
            >
              <Compass size={16} />
              Get Directions
            </a>
          </Item>
        </Stagger>

        {/* Map card */}
        <Reveal className="relative min-h-[300px] overflow-hidden rounded-3xl border border-navy/10 bg-navy/[.035] shadow-[0_20px_50px_-20px_rgba(15,23,42,0.3),0_4px_12px_-4px_rgba(15,23,42,0.08)] sm:min-h-[340px]">
          {business.mapEmbedUrl ? (
            <>
              <iframe
                title="Smart Engineer Solar Wala Bithoor Kanpur Nagar"
                src={business.mapEmbedUrl}
                loading="lazy"
                className="absolute inset-0 h-full w-full border-0"
              />
              {/* Floating chip */}
              <a
                href={dir}
                target="_blank"
                rel="noreferrer"
                className="absolute bottom-3 left-3 inline-flex items-center gap-2 rounded-full bg-white/95 px-4 py-2.5 text-xs font-bold text-navy shadow-[0_8px_20px_-6px_rgba(15,23,42,0.4)] backdrop-blur transition-all duration-300 hover:text-solar active:scale-95"
              >
                <MapPin size={14} className="text-solar" />
                Open in Maps
              </a>
            </>
          ) : (
            <div className="grid h-full min-h-[300px] place-items-center p-6 text-center">
              <div className="flex flex-col items-center gap-3">
                <span className="flex h-12 w-12 items-center justify-center rounded-full bg-solar/15 text-solar">
                  <MapPin size={22} />
                </span>
                <p className="max-w-[220px] text-xs leading-5 text-navy/60">
                  Map available once the exact office location is added.
                </p>
              </div>
            </div>
          )}
        </Reveal>
      </div>
    </Section>
  );
}

function FinalCTA() {
  return <section className="pb-8 sm:pb-12"><div className={wrap}>
    <Reveal className="relative overflow-hidden rounded-2xl bg-navy px-6 py-10 text-white sm:px-10">
      <Sun size={150} strokeWidth={0.7} aria-hidden className="absolute -right-5 top-1/2 -translate-y-1/2 text-solar/15" />
      <div className="relative z-10 max-w-2xl"><h2 className="font-display text-3xl font-bold leading-tight sm:text-4xl">Ready to Switch to Solar Energy?</h2><p className="mt-3 text-sm leading-7 text-white/75">Let’s find the right solar solution for your home or business.</p>
        <div className="mt-5 flex flex-wrap gap-3">{tel ? <a href={tel} className={btnLight}>
          <Phone size={16} />Call Us Today</a> :
          <Link to="/contact" className={btnLight}><Phone size={16} />Call Us Today</Link>}<Link to="/solutions" className="inline-flex items-center gap-2 rounded-lg border border-white/30 px-5 py-3.5 text-sm font-bold hover:bg-solar">Explore Solar Solutions <ArrowRight size={17} /></Link></div></div></Reveal></div></section>;
}

export default function AboutPage() {
  return <PageShell>
    <MotionConfig reducedMotion="user">
      <main>
        <Hero />
        <Who />
        <MissionVision />
        <Section>
          <Heading eyebrow="Our services" title="Solar solutions for every need." />
          <CardGrid items={services} />
        </Section>
        <Brands />
        <Certificates />
        <Process />
        <Section>
          {/* <Heading eyebrow="Why choose us" title="Why Choose Engineer Solar Vala?" /> */}
          <CardGrid items={why} />
        </Section>
        {/* <Achievements /> */}
        {/* <Testimonials /> */}
        <FAQ />
        <Office />
        <FinalCTA />
      </main>
    </MotionConfig>
  </PageShell>;
}