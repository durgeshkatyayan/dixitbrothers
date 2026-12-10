import { ArrowDown, ArrowRight, ArrowUpRight, Check, Sparkles, Sun, ShieldCheck, Zap, Leaf } from 'lucide-react';
import { motion, useReducedMotion } from "framer-motion";
import { Reveal, RevealItem, StaggerReveal } from '../components/RevealMotion.jsx';
import SolarCalculator from '../components/SolarCalculator.jsx';

import { Link } from 'react-router-dom';
import { brands, photos, services } from '../data.js';
import { BrandCard, FAQSection, ImageGallery, SectionHeading, ServiceCard } from '../components/ContentUI.jsx';
import { PageShell } from '../components/SiteLayout.jsx';

const advantages = [
    ['Professional Installation', 'Careful planning and skilled installation for your property.'],
    ['Quality Solar Products', 'A considered selection from our solar brand partners.'],
    ['Expert Consultation', 'Practical guidance to help you choose a suitable system.'],
    ['Reliable After-Sales Support', 'Support and maintenance beyond installation day.'],
    ['Energy Saving Solutions', 'Solar options designed around your energy goals.'],
    ['Residential & Commercial Expertise', 'Solutions for homes, workplaces and business sites.'],
];

const highlights = [
    { icon: Sun, title: "Clean Energy", detail: "100% renewable solar power for your home and business." },
    { icon: ShieldCheck, title: "15-Year Warranty", detail: "Industry-leading protection on panels and installation." },
    { icon: Zap, title: "Fast Install", detail: "From consultation to activation in as little as 4 weeks." },
    { icon: Leaf, title: "Zero Emissions", detail: "Reduce your carbon footprint by up to 8 tons per year." },
];

const faqItems = [
    { question: 'How much subsidy is available for 1 KW?', answer: 'According to the company brochure, a 1 KW system may show ₹30,000 central subsidy and ₹15,000 state subsidy, totaling ₹45,000. Actual eligibility and approval depend on current government and DISCOM rules.' },
    { question: 'How much subsidy is available for 2 KW?', answer: 'According to the company brochure, a 2 KW system may show ₹60,000 central subsidy and ₹30,000 state subsidy, totaling ₹90,000. Final eligibility is subject to official approval.' },
    { question: 'What is the subsidy for 3 KW and above?', answer: 'The brochure lists ₹78,000 central subsidy and ₹30,000 state subsidy, totaling ₹1,08,000. This subsidy is shown as capped for 3 KW and above, subject to current schemes and eligibility.' },
    { question: 'What is the estimated cost of a 3 KW solar system?', answer: 'Using the brochure rate of ₹60,000 per KW, an estimated 3 KW installation cost is ₹1,80,000 before subsidy. The final quotation may change based on site and system requirements.' },
    { question: 'How much can I save monthly?', answer: 'The brochure illustration is ₹1,000 per KW per month. For example, a 5 KW system indicates ₹5,000 monthly and ₹60,000 annually, subject to actual generation and usage.' },
    { question: 'How much rooftop space is required?', answer: 'The brochure illustration uses 70 sq. ft. per KW. A 5 KW system therefore indicates approximately 350 sq. ft.; the final requirement depends on module type and layout.' },
    { question: 'Is government subsidy guaranteed?', answer: 'No. Subsidy availability, amount and eligibility change with current government schemes, state policy and DISCOM approval. The calculator uses brochure-listed figures for estimation only.' },
    { question: 'How can I get a quotation?', answer: 'Use the contact buttons or call/WhatsApp Engineer Solar Vala. Our team can review your site, electricity needs and current system options before preparing a final quotation.' },
    { question: 'What solar system options are available?', answer: 'We provide on-grid, off-grid and hybrid system options. The suitable type depends on your property, grid connection, energy needs and whether backup storage is required.' },
    { question: 'How do I know what system size I need?', answer: 'System planning starts with your electricity usage and a review of your roof or installation site. Our team can discuss those details during a consultation.' },
    { question: 'Can solar be installed at my home or business?', answer: 'We support both residential and commercial solar requirements. Site conditions and project needs are reviewed before recommending a system.' },
    { question: 'Which solar brands do you work with?', answer: 'Our brand directory lists 13 brands from our company material. Product availability and suitability can vary, so contact us to discuss options for your project.' },
    { question: 'Do you provide maintenance after installation?', answer: 'Yes. Solar maintenance and service are among our listed services. Contact our team to discuss the support your system needs.' },
    { question: 'How can I request a consultation?', answer: 'Call or message us using the contact buttons, or send an enquiry through the Contact page with a few details about your project.' },
];

export default function HomePage() {
    const reduceMotion = useReducedMotion();

    return <PageShell>
        <main className="print:hidden">
            <section className="relative flex min-h-[600px] items-center overflow-hidden bg-navy text-white lg:min-h-[650px]">
                <div className="absolute inset-0"><img src={photos.hero} alt="Solar panels in a clean energy landscape" fetchPriority="high" className="h-full w-full object-cover object-center opacity-30" /></div>
                <div className="absolute inset-0 bg-gradient-to-r from-navy/95 via-navy/85 to-navy/60" />

                <div className="relative z-10 mx-auto grid w-[min(1160px,calc(100%-36px))] items-center gap-10 py-14 sm:py-16 lg:grid-cols-[1.09fr_.97fr] lg:gap-16">

                    <div className="max-w-2xl">
                        <span className="mb-5 flex items-center gap-3 text-[10px] font-extrabold tracking-[.16em]">
                            <span className="h-2 w-2 rounded-full bg-solar ring-4 ring-solar/20" />ENGINEERED FOR YOUR ENERGY NEEDS</span>
                        <h1 className="font-display text-[2.2rem] font-bold leading-[1.05] tracking-tight sm:text-5xl lg:text-7xl">Power Your Home with <em className="not-italic text-solar">Smart Solar</em> Energy</h1>
                        <p className="mt-5 max-w-xl text-sm leading-7 text-white/85 sm:text-base">Smart Engineer Solar Wala provides reliable solar installation, consultancy, and maintenance services to help homes and businesses save electricity and embrace clean energy.</p>

                        <div className="mt-4 flex flex-wrap gap-3">
                            <Link to="/solar-brands" className="inline-flex items-center gap-2 rounded-lg border border-solar bg-solar px-5 py-3.5 text-sm font-bold text-white transition hover:-translate-y-0.5 hover:border-navy hover:bg-navy">Explore Solar Brands <ArrowRight size={18} /></Link>
                            <Link to="/contact" className="inline-flex items-center gap-2 rounded-lg border border-white/70 bg-white/5 px-5 py-3.5 text-sm font-bold text-white transition hover:bg-white hover:text-navy">Contact Our Team <ArrowUpRight size={18} /></Link>
                        </div>

                        <div className="mt-4 flex items-center gap-2 text-xs text-white/80"><span className="grid h-6 w-6 place-items-center rounded-full bg-solar"><Check size={15} />
                        </span>Thoughtful guidance. Dependable solar solutions.</div>
                    </div>

                    <motion.div initial={reduceMotion ? false : { opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.65, delay: 0.2, ease: 'easeOut' }} className="relative mx-auto w-full max-w-lg pb-7 pr-3 lg:justify-self-end">
                        <div className="relative h-[300px] overflow-hidden rounded-2xl border-[6px] border-white/15 shadow-2xl sm:h-[370px] lg:h-[420px] lg:rounded-tr-[5rem]">
                            <img src="/images/homeroof.jpg" alt="Solar panels installed on a home rooftop" fetchPriority="high" className="h-full w-full object-cover" />
                            <span className="absolute bottom-4 left-4 inline-flex items-center gap-3 rounded-md bg-white px-3 py-2.5 text-[11px] font-bold text-navy"><span className="h-2 w-2 rounded-full bg-solar" />Clean energy, built around you</span></div>
                        <div className="absolute -bottom-1 right-0 flex min-w-[230px] items-center gap-3 rounded-xl bg-white p-3.5 text-navy shadow-xl sm:p-4">
                            <span className="grid h-10 w-10 place-items-center rounded-lg bg-yellow/10 text-yellow-400">
                                <Sun size={21} />
                            </span><span><strong className="block font-display text-sm">Power your future</strong><small className="mt-1 block text-[11px] text-navy/65">One smart step at a time</small>
                            </span><ArrowUpRight size={18} className="ml-auto text-solar" /></div>
                    </motion.div>
                </div>

                <a href="#highlights" aria-label="Scroll to company highlights" className="absolute bottom-5 left-5 z-10 inline-flex items-center gap-2 text-[9px] font-bold tracking-widest text-white/75 sm:left-[max(calc((100vw-1160px)/2),24px)]">SCROLL TO EXPLORE <ArrowDown size={16} className="text-solar" /></a>
            </section>

            <section id="highlights" className="relative z-10 mt-5 bg-white">
                <div className="mx-auto gap-2 grid w-[min(1160px,calc(100%-36px))] grid-cols-1  border-b border-navy/10 py-4 sm:grid-cols-2 lg:grid-cols-4">
                    {highlights.map(({ icon: Icon, title, detail }, i) => (
                        <motion.article
                            key={title}
                            initial={reduceMotion ? false : { opacity: 0, y: 20 }}
                            whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
                            viewport={{ once: true, margin: "-40px" }}
                            transition={{ duration: 0.45, delay: i * 0.08, ease: "easeOut" }}
                            className="group relative rounded-lg flex   items-center gap-3  -border-b-5 border-t-2 border-blue/10 px-2 py-4 last:border-0 sm:px-4 lg:border-b-0 lg:border-r shadow-md shadow-slate-600 lg:px-5 lg:last:border-0"
                        >
                            {/* Hover accent line */}
                            <span className="absolute left-0 top-1/2 h-0 w-[2px] -translate-y-1/2 bg-solar transition-all duration-300 group-hover:h-10" />

                            {/* Icon badge */}
                            <motion.span
                                whileHover={{ rotate: 6, scale: 1.08 }}
                                transition={{ type: "spring", stiffness: 300, damping: 15 }}
                                className="relative grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-blue-200/20 transition-colors duration-300 group-hover:bg-solar group-hover:text-white"
                            >
                                {/* Soft pulse ring */}
                                <span className="pointer-events-none absolute inset-0 rounded-xl ring-2 ring-solar/0 transition-all duration-500 group-hover:ring-solar/30" />
                                <Icon size={21} strokeWidth={2.2} />
                            </motion.span>

                            <span>
                                <strong className="block font-display md:text-lg text-[14px] font-bold text-navy transition-colors duration-300 group-hover:text-navy">
                                    {title}
                                </strong>
                                <span className="mt-1 block md:text-md text-[12px] leading-4 text-navy/65">
                                    {detail}
                                </span>
                            </span>
                        </motion.article>
                    ))}
                </div>
            </section>

            <section className="py-16 sm:py-20 lg:py-24">
                <div className="mx-auto grid w-[min(1160px,calc(100%-36px))] items-center gap-10 lg:grid-cols-[.94fr_1.06fr] lg:gap-20">
                    <Reveal className="relative min-h-[330px] pb-7 pr-6 sm:min-h-[430px] sm:pr-9">
                        <img src={photos.rooftop} alt="Rooftop solar installation" loading="lazy" className="h-[320px] w-full rounded-xl object-cover sm:h-[410px] sm:rounded-tr-[4.5rem]" />
                        <div className="absolute bottom-2 shadow-blue-200 right-0 flex items-center gap-3 rounded-xl bg-white p-3.5 font-display text-xs font-extrabold leading-5 text-navy shadow-xl sm:p-4">
                            <span className="grid h-10 w-10 place-items-center rounded-full bg-yellow-200/10 text-yellow-400"><Sun size={23} />
                            </span>Smart engineering<br />for a brighter future
                        </div>
                        <span className="absolute bottom-3 left-0 text-[9px] font-extrabold tracking-widest text-red-900 [text-shadow:0_1px_5px_#0B1F4D]">01 / SOLAR MADE PRACTICAL</span></Reveal>
                    <div>
                        <RevealItem delay={0}><span className="text-xs font-extrabold uppercase tracking-[.16em] text-solar">Why Smart Engineer Solar Wala</span></RevealItem>
                        <RevealItem delay={0.08}><h2 className="mt-3 font-display text-3xl font-bold leading-tight tracking-tight text-navy sm:text-4xl lg:text-5xl">A smarter way to make the sun work for you.</h2></RevealItem>
                        <RevealItem delay={0.16}><p className="mt-4 text-sm leading-7 text-navy/70 sm:text-base">Good solar starts with good engineering. We help you navigate products, system choices and installation with clear, dependable support from the first conversation.</p></RevealItem>
                        <StaggerReveal className="my-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
                            {advantages.map(([title, detail], index) => <RevealItem key={title} delay={index * 0.08}>
                                <div className="flex gap-3">
                                    <span className="mt-0.5 font-display text-[14px] font-extrabold text-solar">0{index + 1}</span>
                                    <div className='border-l-2 pl-3 rounded-l-lg border-blue-500 py-.5'>
                                        <h3 className="text-[15px] font-extrabold text-navy">{title}</h3>
                                        <p className="mt-.5 text-[12px] leading-5 text-navy/65">{detail}</p>
                                    </div>
                                </div>
                            </RevealItem>)}
                        </StaggerReveal>
                        <RevealItem delay={0.24}><Link to="/about" className="inline-flex items-center gap-2 text-md font-extrabold text-navy transition hover:gap-3 hover:text-solar">Get to know us <ArrowRight size={17} className="text-solar" /></Link></RevealItem>
                    </div>
                </div>
            </section>

            <section className="bg-navy/[.035] py-8 sm:py-20 lg:py-4">
                <div className="mx-auto w-[min(1160px,calc(100%-36px))]">
                    <SectionHeading eyebrow="Our brand partners" title="Trusted names. Thoughtful choices." text="Explore some of the solar brands we work with to find the right fit for your home or business." />
                    <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">{brands.slice(0, 4).map((brand, index) =>
                        <BrandCard key={brand.slug} brand={brand} index={index} />)}</div>
                    <Reveal className="mt-8 flex justify-center"><Link to="/solar-brands" className="inline-flex items-center gap-2 rounded-lg border border-navy bg-navy px-5 py-3.5 text-sm font-bold text-white transition hover:border-solar hover:bg-solar">Explore all 13 brands <ArrowRight size={17} /></Link></Reveal></div>
            </section>

            <section className="relative overflow-hidden bg-gradient-to-b from-white via-solar/[.05] to-white py-14 sm:py-20 lg:py-5">
                <span aria-hidden className="absolute -left-24 top-24 h-72 w-72 rounded-full bg-solar/10 blur-3xl" />
                <div className="relative mx-auto w-[min(1160px,calc(100%-36px))]">
                    <SectionHeading eyebrow="What we do" title="Solar solutions, from first question to final connection." text="From an initial consultation to ongoing care, we bring the essential pieces of your solar journey together." />
                    <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">{services.slice(0, 4).map((s, i) => 
                        <ServiceCard key={s.title} service={s} index={i} />)}</div>
                    <Reveal className="mt-10 flex flex-col items-center justify-between gap-4 rounded-2xl bg-navy p-6 text-center text-white shadow-xl shadow-navy/20 sm:flex-row sm:text-left">
                        <div className="flex items-center gap-3">
                            <Sparkles className="shrink-0 text-yellow-400" size={26} />
                            <p className="font-display text-lg font-bold leading-snug">Every rooftop can be a power plant. Start yours today.</p></div>
                        <Link to="/services" className="inline-flex shrink-0 items-center gap-2 rounded-lg bg-white px-5 py-3 text-sm font-extrabold text-navy transition hover:gap-3 hover:bg-solar hover:text-white">Explore all services <ArrowRight size={17} /></Link>
                    </Reveal>
                </div>
            </section>;

            <section className="py-8 sm:py-8">
                <div className="mx-auto w-[min(1160px,calc(100%-36px))]">
                    <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
                        <SectionHeading eyebrow="A look at solar" title="A brighter view of what’s possible." text="Explore solar installation inspiration for homes and businesses." />
                        <Link to="/gallery" className="mb-8 inline-flex shrink-0 items-center gap-2 text-sm font-extrabold text-navy transition hover:gap-3 hover:text-solar">View gallery 
                        <ArrowRight size={17} className="text-solar" /></Link></div>
                    <ImageGallery limit={3} />
                    <Reveal delay={0.24}>
                        <p className="mt-4 text-[10px] leading-5 text-navy/60">Illustrative royalty-free solar photography. Images are not presented as completed company projects.</p></Reveal></div>
            </section>

            <SolarCalculator />

            <FAQSection items={faqItems} />

            <section className="py-12 sm:py-6">
                <Reveal className="relative mx-auto w-[min(1160px,calc(100%-36px))] overflow-hidden rounded-2xl bg-navy px-6 py-10 text-white sm:px-12 sm:py-14">
                    <Sun size={210} strokeWidth={0.65} className="absolute -right-10 top-1/2 -translate-y-1/2 text-solar/15" />
                    {/* <img src='../images/homeroof.jpg' alt="Solar panels installed on a home rooftop" className="h-full opacity-.5" /> */}

                    <div className="relative z-10 max-w-2xl"><RevealItem delay={0}><span className="text-xs font-extrabold uppercase tracking-[.16em] text-solar">Your next step starts here</span></RevealItem>
                        <RevealItem delay={0.08}><h2 className="mt-3 font-display text-3xl font-bold leading-tight sm:text-5xl">Start Your Solar Journey Today</h2></RevealItem>
                        <RevealItem delay={0.16}><p className="mt-3 max-w-xl text-sm leading-7 text-white/80">Contact Smart Engineer Solar Wala for professional solar consultancy and installation services.</p></RevealItem>
                        <RevealItem delay={0.24}><Link to="/contact" className="mt-5 inline-flex items-center gap-2 rounded-lg bg-white px-5 py-3.5 text-sm font-bold text-navy transition hover:bg-solar hover:text-white">Contact Us <ArrowRight size={18} /></Link></RevealItem></div>
                    <motion.div initial={reduceMotion ? false : { opacity: 0, y: 12 }} whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }} viewport={{ once: true, margin: '-40px' }} transition={{ duration: 0.5, delay: 0.24, ease: 'easeOut' }} className="absolute bottom-5 right-6 hidden items-center gap-2 text-xs leading-5 text-white/75 sm:flex">
                        <Sparkles size={18} className="text-solar" />Let’s make clean energy<br />work for you.</motion.div></Reveal>
            </section>
        </main>
    </PageShell>;
}
