import { useEffect } from 'react';
import { ArrowRight, MessageCircle, Phone, PhoneCall, Sun, X } from 'lucide-react';
import { contactInfo } from '../data.js';
import BrandMark from './BrandMark.jsx';
import { Reveal, RevealItem } from './RevealMotion.jsx';

export function ContactActions({ compact = false }) {
    const phone = contactInfo.phoneNumber.replace(/\D/g, '');
    const whatsapp = (contactInfo.whatsappNumber || contactInfo.phoneNumber).replace(/\D/g, '');

    return (
        <div className={`flex items-center justify-between md:px-5  gap-3 ${compact ? 'mt-0' : 'mt-5'}`}>
            {phone ? (
                <a href={`tel:+${phone}`} className={`inline-flex min-w-[132px] items-center justify-center gap-2 rounded-lg border border-solar bg-solar font-bold text-white transition hover:-translate-y-0.5 hover:border-navy hover:bg-navy ${compact ? 'px-4 py-3 text-xs' : 'px-5 py-3.5 text-sm'}`}>
                    <PhoneCall size={18} /> Call us
                </a>
            ) : (
                <button type="button" disabled title="Set the official number in src/data.js" className={`inline-flex min-w-[132px] cursor-not-allowed items-center justify-center gap-2 rounded-lg border border-navy bg-navy font-bold text-white opacity-60 ${compact ? 'px-4 py-3 text-xs' : 'px-5 py-3.5 text-sm'}`}>
                    <PhoneCall size={18} /> Call us
                </button>
            )}
            {whatsapp ? (
                <a href={`https://wa.me/${whatsapp}`} target="_blank" rel="noreferrer" className={`inline-flex min-w-[132px] items-center justify-center gap-2 rounded-lg border border-navy bg-navy font-bold text-white transition hover:-translate-y-0.5 hover:border-solar hover:bg-solar ${compact ? 'px-4 py-3 text-xs' : 'px-5 py-3.5 text-sm'}`}>
                    <MessageCircle size={18} /> WhatsApp
                </a>
            ) : (
                <button type="button" disabled title="Set the official WhatsApp number in src/data.js" className={`inline-flex min-w-[132px] cursor-not-allowed items-center justify-center gap-2 rounded-lg border border-navy bg-navy font-bold text-white opacity-60 ${compact ? 'px-4 py-3 text-xs' : 'px-5 py-3.5 text-sm'}`}>
                    <MessageCircle size={18} /> WhatsApp
                </button>
            )}
        </div>
    );
}

export function QuickContact() {
    return (
        <section className="border-t border-navy/10 bg-solar/10 py-8 sm:py-10 print:hidden">
            <div className="mx-auto flex w-[min(1160px,calc(100%-36px))] flex-col items-start justify-between gap-5 sm:flex-row sm:items-center sm:gap-7">
                <Reveal>
                    <RevealItem delay={0}><span className="text-xs font-extrabold uppercase tracking-[.16em] text-solar">Talk to our team</span></RevealItem>
                    <RevealItem delay={0.08}><h2 className="mt-2 font-display text-2xl font-bold tracking-tight text-navy">Ready to explore solar?</h2></RevealItem>
                    <RevealItem delay={0.16}><p className="mt-1 text-xs text-navy/70">{contactInfo.displayNumber}</p></RevealItem>
                </Reveal>
                <Reveal delay={0.24}><ContactActions compact /></Reveal>
            </div>
        </section>
    );
}

export function WelcomeContactPopup({ onClose }) {
    useEffect(() => {
        const previousOverflow = document.body.style.overflow;
        document.body.style.overflow = 'hidden';
        const handleKeyDown = (event) => {
            if (event.key === 'Escape') onClose();
        };
        window.addEventListener('keydown', handleKeyDown);
        return () => {
            document.body.style.overflow = previousOverflow;
            window.removeEventListener('keydown', handleKeyDown);
        };
    }, [onClose]);

    return (
        <div
            className="fixed inset-0 z-[1000] grid place-items-center overflow-y-auto bg-navy/75 py-4 px-2 backdrop-blur-sm print:hidden"
            onMouseDown={(event) => event.target === event.currentTarget && onClose()}
        >
            <section role="dialog" aria-modal="true" aria-labelledby="welcome-title" className="relative max-h-[calc(100vh-2rem)] w-full max-w-[425px] overflow-y-auto rounded-2xl bg-white px-4 pb-5 pt-10 text-center text-navy shadow-2xl sm:px-6 sm:pt-8">

                <button type="button" aria-label="Close contact popup" onClick={onClose} className="absolute right-4 top-4 grid h-9 w-9 place-items-center rounded-full border border-navy/15 bg-white text-navy transition hover:bg-navy hover:text-white">
                    <X size={20} />
                </button>

                <span className="absolute left-5 top-5 grid h-9 w-9 place-items-center rounded-full text-yellow-400"><Sun size={24} /></span>
                <BrandMark />
                
                <span className=" block text-xs font-extrabold uppercase tracking-[.18em] text-solar">Let’s talk solar</span>
                <h2 id="welcome-title" className="mx-auto mt-1 max-w-sm font-display text-[1.6rem] md:text-3xl font-extrabold  tracking-tight text-navy">Power your next step with a conversation.</h2>
                <p className="mx-auto mt-2 max-w-sm text-sm  text-navy/50">Connect with Smart Engineer Solar Wala for solar consultancy, installation and service.</p>
                <div className="my-4 flex items-center justify-center text-sm font-bold text-navy">
                    <Phone size={17} className="text-solar" />{contactInfo.displayNumber}</div>
                <ContactActions compact />

                <button type="button" onClick={onClose} className="mx-auto mt-4 inline-flex items-center gap-2 p-2 text-xs font-bold text-navy/70 transition hover:text-solar">Continue to website <ArrowRight size={15} /></button>
            </section>
        </div>
    );
}
