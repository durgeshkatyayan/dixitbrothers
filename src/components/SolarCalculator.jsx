import { useMemo, useState } from 'react';
import { createPortal } from 'react-dom';
import { motion, useReducedMotion } from 'framer-motion';
import {
    ArrowRight,
    BatteryCharging,
    Building2,
    Download,
    IndianRupee,
    Info,
    Landmark,
    MessageCircle,
    PhoneCall,
    RotateCcw,
    Ruler,
    Sun,
    TrendingUp,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { calculateSolarEstimate, contactInfo, solarCalculatorConfig } from '../data.js';
import { Reveal, RevealItem, StaggerReveal } from './RevealMotion.jsx';

const capacityOptions = Array.from({ length: 10 }, (_, index) => index + 1);

const formatCurrency = (value) => new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
}).format(value);

export default function SolarCalculator() {
    const reduceMotion = useReducedMotion();
    const [capacity, setCapacity] = useState(3);
    const [costPerKw, setCostPerKw] = useState(solarCalculatorConfig.costPerKw);
    const [monthlyBill, setMonthlyBill] = useState('');
    const [printEstimate, setPrintEstimate] = useState(false);

    const estimate = useMemo(
        () => calculateSolarEstimate(capacity, costPerKw),
        [capacity, costPerKw],
    );

    const billValue = Math.max(0, Number(monthlyBill) || 0);
    const billCoverage = billValue > 0
        ? Math.min(Math.round((estimate.monthlySavings / billValue) * 100), 100)
        : null;
    const comparisonMax = Math.max(estimate.installationCost, 1);
    const subsidyWidth = Math.min((estimate.totalSubsidy / comparisonMax) * 100, 100);
    const contributionWidth = Math.min((estimate.netCost / comparisonMax) * 100, 100);

    const resetCalculator = () => {
        setCapacity(3);
        setCostPerKw(solarCalculatorConfig.costPerKw);
        setMonthlyBill('');
    };

    const updateCost = (event) => {
        const value = event.target.value;
        setCostPerKw(value === '' ? '' : Math.min(200000, Math.max(0, Number(value))));
    };

    const updateMonthlyBill = (event) => {
        const value = event.target.value;
        setMonthlyBill(value === '' ? '' : Math.min(1000000, Math.max(0, Number(value))));
    };

    const printEstimateForCustomer = () => {
        setPrintEstimate(true);
        requestAnimationFrame(() => {
            requestAnimationFrame(() => {
                window.print();
                setPrintEstimate(false);
            });
        });
    };

    const phone = contactInfo.phoneNumber.replace(/\D/g, '');
    const whatsapp = (contactInfo.whatsappNumber || contactInfo.phoneNumber).replace(/\D/g, '');
    const generatedDate = new Intl.DateTimeFormat('en-IN', { day: '2-digit', month: 'short', year: 'numeric' }).format(new Date());

    return (
        <>
            <section id="solar-calculator" className="py-6">
                <div className="mx-auto w-[min(1160px,calc(100%-36px))]">
                    <Reveal>
                        <RevealItem delay={0}>
                            <span className="inline-flex items-center gap-2 rounded-full border border-solar/30 bg-solar/10 px-3 py-1.5 text-[10px] font-extrabold tracking-[.16em] text-navy">
                                <Sun size={14} className="text-yellow-400" /> SMART SOLAR CALCULATOR
                            </span>
                        </RevealItem>
                        <RevealItem delay={0.08}>
                            <h2 className="mt-4 max-w-3xl font-display text-3xl font-bold leading-tight tracking-tight text-navy sm:text-4xl lg:text-5xl">Calculate Your Solar Savings</h2>
                        </RevealItem>
                        <RevealItem delay={0.16}>
                            <p className="mt-2  max-w-3xl text-sm leading-2 text-navy/70 sm:text-base">Discover your estimated solar installation cost, government subsidy, monthly savings and required rooftop space.</p>
                        </RevealItem>
                    </Reveal>

                    <div className="mt-5 grid items-start gap-5 lg:grid-cols-[.92fr_1.08fr] lg:gap-6">
                        <Reveal className="rounded-2xl border border-navy/10 bg-white p-5 shadow-lg sm:p-7">
                            <div className="mb-0 sm:mb-5 flex items-start justify-between gap-4">
                                <div>
                                    <span className="text-xs font-extrabold uppercase tracking-[.14em] text-solar">Your solar plan</span>
                                    <h3 className="mt-2 font-display text-xl font-bold text-navy">Choose system capacity</h3>
                                </div>
                                <BatteryCharging size={28} className="text-solar" />
                            </div>

                            <RevealItem delay={0.08}>
                                <div className="mb-5">
                                    <div className="mb-2 flex items-end justify-between">
                                        <label htmlFor="solar-capacity" className="text-xs font-bold text-navy">Solar capacity</label>
                                        <span className="font-display text-3xl font-bold text-solar">{capacity} <small className="text-sm text-navy">KW</small></span>
                                    </div>
                                    <input
                                        id="solar-capacity"
                                        type="range"
                                        min="1"
                                        max="10"
                                        step="1"
                                        value={capacity}
                                        onChange={(event) => setCapacity(Number(event.target.value))}
                                        className="h-2 w-full cursor-pointer accent-solar"
                                        aria-label="Solar capacity in kilowatts"
                                    />
                                    <div className="mt-2 flex justify-between text-[10px] font-bold text-navy/50"><span>1 KW</span><span>10 KW</span></div>
                                </div>

                                <div className="grid grid-cols-5 gap-1.5">
                                    {capacityOptions.map((option) => (
                                        <motion.button
                                            key={option}
                                            type="button"
                                            onClick={() => setCapacity(option)}
                                            whileHover={reduceMotion ? undefined : { y: -2 }}
                                            transition={{ duration: 0.2, ease: 'easeOut' }}
                                            className={`min-h-12 shadow-xl border-b-1 border-gray-400/50 shadow-slate-200  rounded-lg border px-1 py-2 text-xs font-extrabold transition ${capacity === option ? 'border-solar bg-solar text-white shadow-md' : 'border-navy/10 bg-white text-navy hover:border-solar/60 hover:bg-solar/5'}`}
                                            aria-pressed={capacity === option}
                                        >
                                            {option} KW
                                        </motion.button>
                                    ))}
                                </div>
                            </RevealItem>

                            <StaggerReveal className="sm:mt-7 mt-3 grid gap-4 sm:grid-cols-2">
                                <RevealItem delay={0.16}>
                                    <label htmlFor="cost-per-kw" className="block text-xs font-bold text-navy">Cost per KW <span className="font-normal text-navy/50">(editable)</span></label>
                                    <div className="mt-2 flex items-center rounded-lg border border-navy/15 bg-white px-3 focus-within:border-solar focus-within:ring-2 focus-within:ring-solar/15">
                                        <IndianRupee size={16} className="shrink-0 text-solar" />
                                        <input
                                            id="cost-per-kw"
                                            type="number"
                                            min="10000"
                                            max="200000"
                                            step="1000"
                                            value={costPerKw}
                                            onChange={updateCost}
                                            onBlur={() => {
                                                if (!costPerKw) setCostPerKw(solarCalculatorConfig.costPerKw);
                                                else setCostPerKw(Math.min(200000, Math.max(10000, Number(costPerKw))));
                                            }}
                                            className="min-w-0 flex-1 border-0 bg-transparent px-2 py-3 text-sm font-bold text-navy outline-none"
                                        />
                                    </div>
                                </RevealItem>

                                <RevealItem delay={0.24}>
                                    <label htmlFor="monthly-bill" className="block text-xs font-bold text-navy">Monthly electricity bill <span className="font-normal text-navy/50">(optional)</span></label>
                                    <div className="mt-2 flex items-center rounded-lg border border-navy/15 bg-white px-3 focus-within:border-solar focus-within:ring-2 focus-within:ring-solar/15">
                                        <IndianRupee size={16} className="shrink-0 text-solar" />
                                        <input
                                            id="monthly-bill"
                                            type="number"
                                            min="0"
                                            max="1000000"
                                            step="500"
                                            value={monthlyBill}
                                            onChange={updateMonthlyBill}
                                            placeholder="Enter bill amount"
                                            className="min-w-0 flex-1 border-0 bg-transparent px-2 py-3 text-sm font-bold text-navy outline-none placeholder:text-navy/35"
                                        />
                                    </div>
                                </RevealItem>
                            </StaggerReveal>

                            <div className="sm:mt-6 mt-4 flex justify-end">
                                <button type="button" onClick={resetCalculator} className="inline-flex items-center gap-2 rounded-lg border border-navy/15 px-4 py-2.5 text-xs font-bold text-navy transition hover:border-blue-600 hover:text-blue/90 hover:shadow-md">
                                    <RotateCcw size={15} /> Reset calculator
                                </button>
                            </div>
                        </Reveal>

                        <Reveal className="rounded-2xl border border-navy/10 bg-navy p-3 text-white shadow-xl sm:px-7 sm:py-4">
                            <div className="mb-5 flex items-center justify-between gap-4">
                                <div>
                                    <span className="text-xs font-extrabold uppercase tracking-[.14em] text-solar">Live estimate</span>
                                    <h3 className="mt-2 font-display text-xl font-bold">{estimate.capacity} KW Solar System</h3>
                                </div>
                                <Sun size={32} className="text-yellow-400" />
                            </div>

                            <div className="grid grid-cols-2 gap-2 sm:gap-3" aria-live="polite">
                                <div className="rounded-xl bg-white p-3 sm:p-4 text-navy">
                                    <span className="text-[10px] sm:text-ellipsis sm:text-[12px] font-bold uppercase sm:tracking-wide text-navy/55">Installation cost</span>
                                    <strong className="mt-1 block font-display text-lg sm:text-xl text-ellipsis text-navy">{formatCurrency(estimate.installationCost)}</strong>
                                    {estimate.provisional && <span className="mt-1 block text-[9px] font-bold text-solar">PROVISIONAL ESTIMATE</span>}
                                </div>

                                <div className="rounded-xl bg-solar p-3 sm:p-4 text-white">
                                    <span className="text-[10px] sm:text-ellipsis sm:text-[12px] font-bold uppercase sm:tracking-wide text-white/75">Net estimated cost</span>
                                    <strong className="sm:mt-2 block font-display text-lg sm:text-xl text-ellipsis">{formatCurrency(estimate.netCost)}</strong>
                                    {estimate.provisional && <span className="mt-1 block text-[9px] font-bold text-white/75">PROVISIONAL ESTIMATE</span>}
                                </div>

                                <div className="rounded-xl border border-white/15 p-3 sm:p-4">
                                    <span className="text-[10px] sm:text-ellipsis sm:text-[12px] font-bold uppercase sm:tracking-wide text-white/60">Monthly savings</span>
                                    <strong className="mt-2 block font-display text-lg sm:text-xl text-ellipsis text-solar">{formatCurrency(estimate.monthlySavings)}</strong>
                                </div>

                                <div className="rounded-xl border border-white/15 p-3 sm:p-4">
                                    <span className="text-[10px] sm:text-ellipsis sm:text-[12px] font-bold uppercase sm:tracking-wide text-white/60">Annual savings</span>
                                    <strong className="mt-2 block font-display text-lg sm:text-xl text-ellipsis text-solar">{formatCurrency(estimate.annualSavings)}</strong>
                                </div>

                            </div>

                            <div className="mt-3  rounded-xl border border-white/15 p-4">
                                <div className="flex items-center justify-between gap-3">
                                    <span className="text-[13px] font-bold">Indicative subsidy breakdown</span>
                                    <Landmark size={18} className="text-solar" />
                                </div>
                                <div className="mt-2  grid grid-cols-2 gap-3">
                                    <div><span className="text-[12px] text-white/60">Central subsidy</span><strong className="mt-1 block text-sm">{formatCurrency(estimate.centralSubsidy)}</strong></div>
                                    <div><span className="text-[12px] text-white/60">State subsidy</span><strong className="mt-1 block text-sm">{formatCurrency(estimate.stateSubsidy)}</strong></div>
                                </div>
                                <div className="mt-2  border-t border-white/15 pt-2">
                                    <span className="text-[12px] text-white/60">Total indicative subsidy</span>
                                    <strong className="mt-1 block font-display text-lg sm:text-2xl text-solar">{formatCurrency(estimate.totalSubsidy)}</strong>
                                </div>
                            </div>

                            <div className=" mt-3 rounded-xl border border-white/15 p-4">
                                <div className="mb-4 flex items-center gap-2">
                                    <Building2 size={18} className="text-solar" /><span className="text-xs font-bold">Cost comparison</span></div>
                                <div className="space-y-3">
                                    <div><div className="mb-1 flex justify-between text-[10px] text-white/70"><span>Installation cost</span><span>{formatCurrency(estimate.installationCost)}</span></div><div className="h-2 overflow-hidden rounded-full bg-white/15"><motion.div initial={reduceMotion ? false : { width: 0 }} animate={{ width: '100%' }} transition={{ duration: 0.55, ease: 'easeOut' }} className="h-full rounded-full bg-white" /></div></div>
                                    <div><div className="mb-1 flex justify-between text-[10px] text-white/70"><span>Subsidy</span><span>{formatCurrency(estimate.totalSubsidy)}</span></div><div className="h-2 overflow-hidden rounded-full bg-white/15"><motion.div initial={reduceMotion ? false : { width: 0 }} animate={{ width: `${subsidyWidth}%` }} transition={{ duration: 0.55, ease: 'easeOut' }} className="h-full rounded-full bg-solar" /></div></div>
                                    <div><div className="mb-1 flex justify-between text-[10px] text-white/70"><span>Customer contribution</span><span>{formatCurrency(estimate.netCost)}</span></div><div className="h-2 overflow-hidden rounded-full bg-white/15"><motion.div initial={reduceMotion ? false : { width: 0 }} animate={{ width: `${contributionWidth}%` }} transition={{ duration: 0.55, ease: 'easeOut' }} className="h-full rounded-full bg-white/70" /></div></div>
                                </div>
                            </div>

                            <div className="sm:mt-5 text-center sm:text-left mt-3 grid grid-cols-2 gap-3">
                                {/* Rooftop area — animated ruler, sky color */}
                                <div className="rounded-xl bg-white p-2 sm:p-4 text-navy">
                                    <svg
                                        width={22}
                                        height={22}
                                        viewBox="0 0 24 24"
                                        fill="none"
                                        stroke="currentColor"
                                        strokeWidth={2}
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        className="text-sky-500 drop-shadow-[0_0_6px_rgba(14,165,233,0.6)] animate-ruler"
                                    >
                                                                            <style>{`
                                            @keyframes rulerSlide {
                                            0%, 100% { transform: rotate(0deg); }
                                            50% { transform: rotate(-18deg); }
                                            }
                                            .animate-ruler { animation: rulerSlide 2.4s ease-in-out infinite; transform-origin: 2px 22px; }
                                        `}</style>
                                        <path d="M21.3 15.3a2.4 2.4 0 0 1 0 3.4l-2.6 2.6a2.4 2.4 0 0 1-3.4 0L2.7 8.7a2.41 2.41 0 0 1 0-3.4l2.6-2.6a2.41 2.41 0 0 1 3.4 0Z" />
                                        <path d="m14.5 12.5 2-2" />
                                        <path d="m11.5 9.5 2-2" />
                                        <path d="m8.5 6.5 2-2" />
                                        <path d="m17.5 15.5 2-2" />
                                    </svg>
                                    <span className="mt-2 block text-[12px] font-bold  text-navy/55">Rooftop area</span>
                                    <strong className="mt-1  font-display text-lg">{estimate.roofArea} sq. ft.</strong>
                                </div>

                                {/* 25-year estimate — animated trending up, emerald color */}
                                <div className="rounded-xl border border-solar/40 p-2 sm:p-4">
                                    <svg
                                        width={22}
                                        height={22}
                                        viewBox="0 0 24 24"
                                        fill="none"
                                        stroke="currentColor"
                                        strokeWidth={2}
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        className="text-emerald-400 drop-shadow-[0_0_6px_rgba(52,211,153,0.6)] animate-trend"
                                    >
                                        <style>{`
                                                @keyframes trendGrow {
                                                0% { transform: scale(1) translateY(0); }
                                                50% { transform: scale(1.15) translateY(-2px); }
                                                100% { transform: scale(1) translateY(0); }
                                                }
                                                @keyframes arrowPulse {
                                                0%, 100% { opacity: 0.7; }
                                                50% { opacity: 1; }
                                                }
                                                .animate-trend { animation: trendGrow 2s ease-in-out infinite; transform-origin: center; }
                                                .animate-trend polyline { animation: arrowPulse 1.6s ease-in-out infinite; }
                                                `}</style>
                                        <polyline points="22 7 13.5 15.5 8.5 10.5 2 17" />
                                        <polyline points="16 7 22 7 22 13" />
                                    </svg>
                                    <span className="mt-2 block text-[12px] font-bold      text-white/60">25-year estimate</span>
                                    <strong className="mt-1  font-display text-lg text-solar">{formatCurrency(estimate.twentyFiveYearSavings)}</strong>
                                </div>
                            </div>

                            {billCoverage !== null && (
                                <div className="mt-4 rounded-xl border border-white/15 p-3 text-[11px] text-white/75">Estimated savings may cover about <strong className="text-solar">{billCoverage}%</strong> of the entered monthly bill.</div>
                            )}

                            <div className="mt-5 flex flex-wrap gap-3">
                                <button type="button" onClick={printEstimateForCustomer} className="inline-flex flex-1 items-center justify-center gap-2 rounded-lg bg-solar px-4 py-3 text-xs font-bold text-white transition hover:bg-white hover:text-navy">
                                    <Download size={17} /> Download My Solar Estimate
                                </button>
                            </div>
                        </Reveal>
                    </div>

                    <Reveal className="mt-4  sm:mt-6 rounded-xl border-l-[3px] border-blue-500/60 bg-white p-4 text-xs leading-2 text-navy/65">
                        <div className="flex gap-3"><Info size={18} className="mt-0.5 shrink-0 text-yellow-600" />
                        <p className='text-justify sm:text-[12.2px]'>Subsidy figures are
                            based on the information provided in Engineer Solar Vala&apos;s brochure.
                            Actual subsidy eligibility, amount and availability are subject to current government
                            scheme guidelines, applicable state policies, DISCOM requirements and official approval.
                            These figures are not a guarantee of subsidy. Contact Engineer Solar Vala for updated
                            information and a final quotation.</p>
                        </div>
                    </Reveal>

                    <Reveal className="mt-5 rounded-2xl bg-navy px-4 py-5 sm:py-8 text-center text-white sm:px-8">
                        <span className="text-xs font-extrabold uppercase tracking-[.16em] text-solar">Expert solar guidance</span>
                        <h3 className="mt-2 sm:mt-3 font-display text-2xl font-bold sm:text-3xl">Ready to Install Your Solar System?</h3>
                        <p className="mx-auto sm:mt-3 mt-2 max-w-2xl text-sm leading-2 text-white/75">Contact Engineer Solar Vala and get expert guidance for your solar installation.</p>
                        <StaggerReveal className="sm:mt-6 mt-3 flex flex-wrap justify-center gap-3">
                            <RevealItem>
                                <Link to="/contact" className="inline-flex items-center gap-2 rounded-lg bg-solar px-5 py-3 text-sm font-bold text-white transition hover:bg-white hover:text-navy">Get Free Consultation <ArrowRight size={17} /></Link></RevealItem>
                            {phone && 
                            <RevealItem><a href={`tel:+${phone}`} className="inline-flex items-center gap-2 rounded-lg border border-white/30 px-5 py-3 text-sm font-bold text-white transition hover:border-solar hover:text-solar">
                                <PhoneCall size={17} /> Call Now</a></RevealItem>}
                            {whatsapp &&
                                <RevealItem><a href={`https://wa.me/${whatsapp}`} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-lg border border-white/30 px-5 py-3 text-sm font-bold text-white transition hover:border-solar hover:text-solar">
                                    <MessageCircle size={17} /> WhatsApp Us</a>
                                </RevealItem>}
                        </StaggerReveal>
                    </Reveal>
                </div>
            </section>

            {printEstimate && createPortal(
                <div className="hidden print:block print:fixed print:inset-0 print:h-screen print:w-screen print:overflow-hidden print:bg-white print:p-10 print:text-navy">
                    <div className="flex items-center justify-between border-b border-navy/15 pb-5">
                        <div><img src="/images/smart.jpeg" alt="Engineer Solar Vala" className="h-16 w-auto object-contain" /><p className="mt-2 text-xs text-navy/65">Professional Solar Consultancy &amp; Installation</p></div>
                        <div className="text-right"><p className="text-xs font-bold text-navy/55">Estimate date</p><p className="mt-1 text-sm font-bold text-navy">{generatedDate}</p></div>
                    </div>
                    <h1 className="mt-8 font-display text-3xl font-bold text-navy">My Solar Estimate</h1>
                    <p className="mt-2 text-sm text-navy/65">Engineer Solar Vala · {capacity} KW Solar System</p>

                    <div className="mt-8 grid grid-cols-2 gap-4">
                        <div className="rounded-lg border border-navy/15 p-4"><span className="text-xs text-navy/55">Selected capacity</span><strong className="mt-2 block text-xl">{estimate.capacity} KW</strong></div>
                        <div className="rounded-lg border border-navy/15 p-4"><span className="text-xs text-navy/55">Rooftop area required</span><strong className="mt-2 block text-xl">{estimate.roofArea} sq. ft.</strong></div>
                        <div className="rounded-lg border border-navy/15 p-4"><span className="text-xs text-navy/55">Estimated installation cost</span><strong className="mt-2 block text-xl">{formatCurrency(estimate.installationCost)}</strong>{estimate.provisional && <span className="text-xs font-bold text-solar">Provisional estimate</span>}</div>
                        <div className="rounded-lg border border-navy/15 p-4"><span className="text-xs text-navy/55">Net estimated cost</span><strong className="mt-2 block text-xl">{formatCurrency(estimate.netCost)}</strong>{estimate.provisional && <span className="text-xs font-bold text-solar">Provisional estimate</span>}</div>
                    </div>

                    <div className="mt-5 grid grid-cols-3 gap-4">
                        <div className="rounded-lg border border-navy/15 p-4"><span className="text-xs text-navy/55">Central subsidy</span><strong className="mt-2 block text-lg">{formatCurrency(estimate.centralSubsidy)}</strong></div>
                        <div className="rounded-lg border border-navy/15 p-4"><span className="text-xs text-navy/55">State subsidy</span><strong className="mt-2 block text-lg">{formatCurrency(estimate.stateSubsidy)}</strong></div>
                        <div className="rounded-lg bg-navy p-4 text-white"><span className="text-xs text-white/65">Total indicative subsidy</span><strong className="mt-2 block text-lg text-solar">{formatCurrency(estimate.totalSubsidy)}</strong></div>
                    </div>

                    <div className="mt-5 grid grid-cols-3 gap-4">
                        <div className="rounded-lg border border-navy/15 p-4"><span className="text-xs text-navy/55">Monthly savings</span><strong className="mt-2 block text-lg">{formatCurrency(estimate.monthlySavings)}</strong></div>
                        <div className="rounded-lg border border-navy/15 p-4"><span className="text-xs text-navy/55">Annual savings</span><strong className="mt-2 block text-lg">{formatCurrency(estimate.annualSavings)}</strong></div>
                        <div className="rounded-lg border border-navy/15 p-4"><span className="text-xs text-navy/55">25-year illustrative savings</span><strong className="mt-2 block text-lg">{formatCurrency(estimate.twentyFiveYearSavings)}</strong></div>
                    </div>

                    <p className="mt-8 border-t border-navy/15 pt-5 text-[11px] leading-5 text-navy/65">Subsidy figures are based on the information provided in Engineer Solar Vala&apos;s brochure. Actual subsidy eligibility, amount and availability are subject to current government scheme guidelines, applicable state policies, DISCOM requirements and official approval. These figures are not a guarantee of subsidy. Contact Engineer Solar Vala for updated information and a final quotation.</p>
                    <p className="mt-4 text-sm font-bold text-navy">Call: {contactInfo.displayNumber}</p>
                </div>,
                document.body,
            )}
        </>
    );
}
