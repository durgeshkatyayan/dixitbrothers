import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, MotionConfig, motion } from 'framer-motion';
import { ArrowRight, Award, Building2, Calendar, ClipboardCheck, Compass, Download, DraftingCompass, Eye, FileText, HardHat, House, Mail, MapPin, Minus, PackageCheck, Phone, Plus, Quote, Search, ShieldCheck, Star, Sun, Target, Upload, Users, Wrench, X, ChevronLeft, ChevronRight, Layers, ThumbsUp, Headset, Lightbulb } from 'lucide-react';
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


const CardGrid = ({ items, cols = 'lg:grid-cols-3' }) =>
  <Stagger className={`grid gap-4 sm:grid-cols-2 ${cols}`}>{items.map(([Icon, t, d]) =>
    <Item as="article" key={t} className={card}><IconBox icon={Icon} />
      <h3 className="mt-4 font-display text-base font-bold text-navy">{t}</h3>
      <p className="mt-2 text-xs leading-6 text-navy/70">{d}</p></Item>)}
  </Stagger>;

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

function Certificates() {
  const [cat, setCat] = useState('All'); const [open, setOpen] = useState(null);
  const list = cat === 'All' ? certificates : certificates.filter((c) => c.category === cat);
  const close = () => setOpen(null);
  useEffect(() => { if (!open) return; const k = (e) => e.key === 'Escape' && close(); window.addEventListener('keydown', k); return () => window.removeEventListener('keydown', k); }, [open]);
  return <Section>
    <Heading eyebrow="Certifications & documents" title="Registrations and credentials." text="Verified documents for your confidence." />
    {certificates.length > 0 &&
      <div className="mb-6 flex flex-wrap gap-2" role="tablist">{['All', ...certCategories].map((c) => <button key={c} role="tab" aria-selected={cat === c} onClick={() => setCat(c)} className={`rounded-full border px-4 py-2 text-xs font-bold transition ${cat === c ? 'border-navy bg-navy text-white' : 'border-navy/15 text-navy hover:border-solar'}`}>{c}</button>)}</div>}
    <Stagger key={cat} gap={0.08} className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {certificates.length === 0 ? certCategories.map((c) =>
        <Item as="article" key={c} className="rounded-xl border border-dashed border-navy/25 bg-white p-5 text-center">
          <IconBox icon={Award} className="mx-auto h-12 w-12 rounded-xl bg-solar/10 text-solar" /><h3 className="mt-4 font-display text-base font-bold text-navy">{c}</h3>
          <p className="mt-2 text-xs leading-6 text-navy/60">Document coming soon. Ask our team for current details.</p>
          {business.adminCertificatesPath && <Link to={business.adminCertificatesPath} className="mt-4 inline-flex items-center gap-2 text-xs font-extrabold text-solar"><Upload size={15} />Upload Certificate</Link>}</Item>)
        : list.map((c) =>
          <Item as="article" key={c.title}><button onClick={() => setOpen(c)} className={`${card} group w-full overflow-hidden p-0 text-left`} aria-label={`Preview ${c.title}`}>
            <div className="aspect-[4/3] overflow-hidden bg-navy/[.035]">{c.image ? <img src={c.image} alt={c.title} loading="lazy" className="h-full w-full object-cover transition duration-500 group-hover:scale-105" /> : <FileText className="m-auto mt-16 text-navy/30" size={40} />}</div>
            <div className="p-4"><h3 className="font-display text-sm font-bold text-navy">{c.title}</h3>{c.issuer && <p className="mt-1 text-xs text-navy/65">{c.issuer}</p>}{c.date && <p className="mt-1 flex items-center gap-1 text-[11px] text-navy/55"><Calendar size={12} />{c.date}</p>}</div></button></Item>)}
    </Stagger>
    <AnimatePresence>{open &&
      <motion.div className="fixed inset-0 z-50 grid place-items-center bg-navy/80 p-4" role="dialog" aria-modal="true" aria-label={open.title} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={close}>
        <motion.div initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: 20, opacity: 0 }} transition={{ duration: 0.3, ease: 'easeOut' }} className="relative max-h-[90vh] w-full max-w-3xl overflow-auto rounded-2xl bg-white p-4" onClick={(e) => e.stopPropagation()}>
          <button autoFocus onClick={close} aria-label="Close preview" className="absolute right-3 top-3 grid h-9 w-9 place-items-center rounded-full bg-navy text-white"><X size={18} /></button>
          {open.image && <img src={open.image} alt={open.title} className="mx-auto max-h-[70vh] rounded-lg object-contain" />}
          <h3 className="mt-3 font-display text-lg font-bold text-navy">{open.title}</h3>
          <p className="text-xs text-navy/65">{[open.issuer, open.date].filter(Boolean).join(' · ')}</p>
          {open.file && <a href={open.file} download className={`${btnDark} mt-3`}><Download size={16} />Download</a>}
        </motion.div></motion.div>}</AnimatePresence></Section>;
}

function Process() {
  return <Section alt><Heading eyebrow="Our work process" title="From first conversation to ongoing care." />
    <div className="relative"><motion.div aria-hidden initial={{ scaleX: 0 }} whileInView={{ scaleX: 1 }} viewport={{ once: true, margin: '-40px' }} transition={{ duration: 1.2, ease: 'easeOut' }} className="absolute left-[8%] right-[8%] top-7 hidden h-0.5 origin-left bg-solar/40 lg:block" />
      <Stagger gap={0.12}><ol className="grid gap-6 sm:grid-cols-2 lg:grid-cols-6">{steps.map(([Icon, t], i) => <Item as="li" key={t} className="relative text-center">
        <IconBox icon={Icon} className="relative z-10 mx-auto h-14 w-14 rounded-full border-2 border-solar bg-white text-solar" /><span className="mt-3 block font-display text-xs font-extrabold text-solar">0{i + 1}</span><h3 className="mt-1 font-display text-sm font-bold text-navy">{t}</h3></Item>)}</ol></Stagger></div></Section>;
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
        <Certificates /><Process />
        <Section>
          <Heading eyebrow="Why choose us" title="Why Choose Engineer Solar Vala?" /><CardGrid items={why} /></Section>
        {/* <Achievements /> */}
        <Testimonials /><FAQ />
        <Office /><FinalCTA />
      </main>
    </MotionConfig>
  </PageShell>;
}