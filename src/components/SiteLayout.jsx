import { useState } from 'react';
import { ArrowRight, ArrowUp, Mail, MapPin, Menu, Phone, X } from 'lucide-react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { contactInfo } from '../data.js';
import BrandMark from './BrandMark.jsx';
import { QuickContact } from './ContactUI.jsx';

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
    const location = useLocation();

    return (
        <header className="sticky top-0 z-50 border-b border-navy/10 bg-white">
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

function FooterLink({ to, children }) {
    return <Link to={to} className="text-sm leading-6 text-white/80 transition hover:text-solar">{children}</Link>;
}

function FooterColumn({ title, children }) {
    return <div>
        <h2 className="mb-4 font-display text-base font-extrabold text-white  underline leading-3  sm:mb-5 sm:text-lg">{title}</h2>
        <div className="flex flex-col items-start gap-3">{children}</div>
    </div>;
}

export function Footer() {
    const phone = contactInfo.phoneNumber.replace(/\D/g, '');
    return (
        <footer className="bg-navy text-white">
            <div className="mx-auto grid w-[min(1160px,calc(100%-36px))] grid-cols-2 gap-x-5 gap-y-8 py-10 sm:grid-cols-3 sm:gap-x-7 sm:py-12 lg:grid-cols-[1.6fr_1.25fr_.72fr_.9fr_.9fr] lg:gap-8 lg:py-14">
                <div className="col-span-2 sm:col-span-3 lg:col-span-1">
                    <BrandMark light />
                    <p className="my-4 max-w-sm text-sm leading-7 text-white/80">Smart Engineer Solar Wala helps homes and businesses move to clean energy through professional solar consultancy, installation and service.</p>
                    <span className="text-xs font-bold text-solar">A brighter tomorrow, powered thoughtfully.</span>
                </div>
                <FooterColumn title="Contact Us">
                    <FooterLink to="/contact"><span className="flex items-center gap-3"><span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-white text-navy"><MapPin size={17} /></span>Residential &amp; commercial solar support</span></FooterLink>
                    {phone ? <a href={`tel:+${phone}`} className="flex items-center gap-3 text-sm text-white/80 transition hover:text-solar"><span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-white text-navy"><Phone size={17} /></span>{contactInfo.displayNumber}</a> : <FooterLink to="/contact"><span className="flex items-center gap-3"><span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-white text-navy"><Phone size={17} /></span>Request a call back</span></FooterLink>}
                    <FooterLink to="/contact"><span className="flex items-center gap-3"><span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-white text-navy"><Mail size={17} /></span>Send an enquiry</span></FooterLink>
                </FooterColumn>
                <FooterColumn title="Quick Links"><FooterLink to="/">Home</FooterLink><FooterLink to="/about">About Us</FooterLink><FooterLink to="/solar-brands">Solar Brands</FooterLink><FooterLink to="/gallery">Gallery</FooterLink></FooterColumn>
                <FooterColumn title="Support"><FooterLink to="/contact">Customer Support</FooterLink><FooterLink to="/services">Installation Services</FooterLink><FooterLink to="/services">Maintenance</FooterLink><FooterLink to="/contact">Contact Our Team</FooterLink></FooterColumn>
                <FooterColumn title="Our Solutions"><FooterLink to="/services">Rooftop Solar</FooterLink><FooterLink to="/services">Residential Solar</FooterLink><FooterLink to="/services">Commercial Solar</FooterLink><FooterLink to="/services">Solar Consultancy</FooterLink></FooterColumn>
            </div>
            <div className="border-t border-white/15">
                <div className="relative mx-auto flex min-h-16 w-[min(1160px,calc(100%-36px))] flex-col justify-center gap-2 py-4 pl-12 text-[10px] text-white/75 sm:flex-row sm:items-center sm:justify-between sm:text-xs">
                    <span>Copyright © {new Date().getFullYear()} <strong className="text-white">Smart Engineer Solar Wala</strong>. All rights reserved.</span>
                    <span>Professional solar solutions · Residential &amp; commercial</span>
                    <button type="button" aria-label="Back to top" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} className="absolute left-0 top-1/2 grid h-9 w-9 -translate-y-1/2 place-items-center rounded-full border border-solar bg-transparent text-solar transition hover:-translate-y-[calc(50%+2px)] hover:bg-solar hover:text-white"><ArrowUp size={19} /></button>
                </div>
            </div>
        </footer>
    );
}

export function PageShell({ children }) {
    return <><Header />{children}<QuickContact /><Footer /></>;
}
