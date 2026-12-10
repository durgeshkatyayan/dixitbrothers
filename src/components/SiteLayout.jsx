import { useState } from 'react';
import { ArrowRight, ArrowUp, Mail, MapPin, Menu, Phone, X } from 'lucide-react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { contactInfo } from '../data.js';
import BrandMark from './BrandMark.jsx';
import { QuickContact } from './ContactUI.jsx';
import { Reveal, RevealItem, StaggerReveal } from './RevealMotion.jsx';

const navigation = [
    ['Home', '/'],
    ['About Us', '/about'],
    ['Solar Brands', '/solar-brands'],
    ['Our Services', '/services'],
    ['Gallery', '/gallery'],
    ['Contact', '/contact'],
];

export function Header() {
    const [menuOpen, setMenuOpen] = useState(false);
    const [logoFailed, setLogoFailed] = useState(false);
    const location = useLocation();

    return (
        <header className="sticky top-0 z-50 border-b border-navy/10 bg-white print:hidden">
            <div className="mx-auto flex h-[68px] w-[min(1160px,calc(100%-36px))] items-center justify-between gap-5 sm:h-[74px] lg:h-[82px]">
                <div className=''>
                    <img
                        src="/images/smart.jpeg"
                        alt="Smart Engineer Solar Wala logo"
                        onError={() => setLogoFailed(true)}
                        className="md:h-24 md:w-28 w-14 h-14 object-contain "
                    />
                </div>

                <nav className={`${menuOpen ? 'flex' : 'hidden'} absolute left-0 right-0 top-[68px] flex-col gap-0 border-b border-navy/10 bg-white px-[24px] pb-5 shadow-lg sm:top-[74px] sm:px-6 lg:static lg:flex lg:flex-row lg:items-center lg:gap-6 lg:border-0 lg:bg-transparent lg:p-0 lg:shadow-none`} aria-label="Main navigation">
                    {navigation.map(([label, path]) => (
                        <NavLink key={path} to={path} end={path === '/'} onClick={() => setMenuOpen(false)} className={({ isActive }) => `relative py-3 text-[17px] font-semibold text-navy transition hover:text-solar sm:py-7 lg:after:absolute lg:after:bottom-5 lg:after:left-0 lg:after:h-0.5 lg:after:w-full lg:after:origin-left lg:after:bg-solar lg:after:transition-transform ${(isActive || (path === '/solar-brands' && location.pathname.startsWith('/solar-brands'))) ? 'text-solar lg:after:scale-x-100' : 'lg:after:scale-x-0'}`}>{label}</NavLink>
                    ))}
                    <Link to="/contact" onClick={() => setMenuOpen(false)} className="mt-2 inline-flex items-center justify-center gap-2 rounded-lg border border-solar bg-solar px-4 py-3 text-sm font-bold text-white transition hover:-translate-y-0.5 hover:border-navy hover:bg-navy lg:hidden">Get Solar Consultation <ArrowRight size={16} /></Link>
                </nav>

                <Link to="/contact" className="hidden items-center justify-center gap-2 rounded-lg border border-solar bg-solar px-4 py-2 text-[14px] font-bold text-white transition hover:-translate-y-0.5 hover:border-navy hover:bg-navy lg:inline-flex">Get Solar Consultation <ArrowRight size={16} /></Link>
                <button type="button" aria-label={menuOpen ? 'Close menu' : 'Open menu'} aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)} className="grid h-10 w-10 place-items-center rounded-lg border border-navy/15 bg-white text-navy lg:hidden">
                    {menuOpen ? <X size={22} /> : <Menu size={22} />}
                </button>

            </div>
        </header>
    );
}

// function FooterLink({ to, children }) {
//     return <Link to={to} className="text-sm leading-6 text-white/80 transition hover:text-solar">{children}</Link>;
// }

// function FooterColumn({ title, children }) {
//     return <RevealItem>
//         <h2 className="mb-4 font-display text-base font-extrabold text-white underline leading-3 sm:mb-5 sm:text-lg">{title}</h2>
//         <div className="flex flex-col items-start gap-3">{children}</div>
//     </RevealItem>;
// }

import { Star } from 'lucide-react';


const iconCircle = 'grid h-9 w-9 shrink-0 place-items-center rounded-full bg-white text-navy transition duration-300 group-hover:bg-solar group-hover:text-white';
// Hover: content slides slightly right and turns solar
const hoverMove = 'group transition duration-300 hover:translate-x-1.5 hover:text-solar motion-reduce:transition-none motion-reduce:hover:translate-x-0';

function FooterColumn({ title, className = '', children }) {
    return (
        <div className={`group/col min-w-0 ${className}`}>
            <h3 className="font-display text-base font-bold text-white transition duration-300 group-hover/col:translate-x-1 motion-reduce:transform-none">{title}</h3>
            {/* Underline: solar line + star; line grows when the column is hovered */}
            <span aria-hidden className="mb-5 mt-2 flex items-center gap-1.5">
                <span className="h-0.5 w-8 rounded-full bg-solar transition-all duration-300 group-hover/col:w-14" />
                <Star size={11} className="fill-solar text-solar transition duration-300 group-hover/col:rotate-[72deg] motion-reduce:transform-none" />
                <span className="h-0.5 w-2 rounded-full bg-solar/40" />
            </span>
            <div className="flex flex-col gap-3 text-sm text-white/80">{children}</div>
        </div>
    );
}

function FooterLink({ to, children }) {
    return <Link to={to} className={`${hoverMove} inline-flex w-fit items-center`}>{children}</Link>;
}

function ContactRow({ icon: Icon, to, href, children }) {
    const inner = <><span className={iconCircle}><Icon size={17} /></span><span className="min-w-0 break-words">{children}</span></>;
    const cls = `${hoverMove} flex items-center gap-3 text-sm text-white/80`;
    return href ? <a href={href} className={cls}>{inner}</a> : <Link to={to} className={cls}>{inner}</Link>;
}

export function Footer() {
    const phone = contactInfo.phoneNumber.replace(/\D/g, '');
    return (
        <footer className="bg-navy text-white print:hidden">
            <StaggerReveal className="mx-auto grid w-[min(1160px,calc(100%-36px))] grid-cols-2 gap-x-5 gap-y-9 py-10 sm:grid-cols-3 sm:gap-x-7 sm:py-12 lg:grid-cols-[1.6fr_1.25fr_.72fr_.9fr_.9fr] lg:gap-8 lg:py-14">
                {/* Brand */}
                <div className="col-span-2 sm:col-span-3 lg:col-span-1">
                    <BrandMark light />
                    <p className="my-4 max-w-sm text-sm leading-7 text-white/80">Smart Engineer Solar Wala helps homes and businesses move to clean energy through professional solar consultancy, installation and service.</p>
                    <span className="inline-flex items-center gap-2 text-xs font-bold text-solar"><Star size={12} className="fill-solar" aria-hidden />A brighter tomorrow, powered thoughtfully.</span>
                </div>

                <FooterColumn title="Contact Us" className="col-span-2 sm:col-span-3 lg:col-span-1">
                    <ContactRow icon={MapPin} to="/contact">Residential &amp; commercial solar support</ContactRow>
                    {phone
                        ? <ContactRow icon={Phone} href={`tel:+${phone}`}>{contactInfo.displayNumber}</ContactRow>
                        : <ContactRow icon={Phone} to="/contact">Request a call back</ContactRow>}
                    <ContactRow icon={Mail} to="/contact">Send an enquiry</ContactRow>
                </FooterColumn>

                <FooterColumn title="Quick Links">
                    <FooterLink to="/">Home</FooterLink>
                    <FooterLink to="/about">About Us</FooterLink>
                    <FooterLink to="/solar-brands">Solar Brands</FooterLink>
                    <FooterLink to="/gallery">Gallery</FooterLink>
                </FooterColumn>

                <FooterColumn title="Support">
                    <FooterLink to="/contact">Customer Support</FooterLink>
                    <FooterLink to="/services">Installation Services</FooterLink>
                    <FooterLink to="/services">Maintenance</FooterLink>
                    <FooterLink to="/contact">Contact Our Team</FooterLink>
                </FooterColumn>

                <FooterColumn title="Our Solutions" className="col-span-2 sm:col-span-1">
                    <FooterLink to="/services">Rooftop Solar</FooterLink>
                    <FooterLink to="/services">Residential Solar</FooterLink>
                    <FooterLink to="/services">Commercial Solar</FooterLink>
                    <FooterLink to="/services">Solar Consultancy</FooterLink>
                </FooterColumn>
            </StaggerReveal>

            <div className="border-t border-white/15">
                <Reveal className="mx-auto flex w-[min(1160px,calc(100%-36px))] flex-col items-center gap-3 py-5 text-center text-[11px] text-white/75 sm:flex-row sm:justify-between sm:text-left sm:text-xs">
                    <span>Copyright © {new Date().getFullYear()} <strong className="text-white">Smart Engineer Solar Wala</strong>. All rights reserved.</span>
                    <span className="hidden md:inline">Professional solar solutions · Residential &amp; commercial</span>
                    <button type="button" aria-label="Back to top" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} className="grid h-9 w-9 shrink-0 place-items-center rounded-full border border-solar text-solar transition duration-300 hover:-translate-y-1 hover:bg-solar hover:text-white motion-reduce:transition-none motion-reduce:hover:translate-y-0"><ArrowUp size={19} /></button>
                </Reveal>
            </div>
        </footer>
    );
}

export function PageShell({ children }) {
    return <><Header />{children}<QuickContact /><Footer /></>;
}
