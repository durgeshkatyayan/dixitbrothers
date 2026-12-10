import { useState } from 'react';
import { Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import { contactInfo } from '../data.js';
import BrandMark from '../components/BrandMark.jsx';
import { ContactActions } from '../components/ContactUI.jsx';
import { PageHero } from '../components/ContentUI.jsx';
import { PageShell } from '../components/SiteLayout.jsx';
import { Reveal, RevealItem } from '../components/RevealMotion.jsx';

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(event) {
    event.preventDefault();
    setSubmitted(true);
  }

  return <PageShell><main>
    <PageHero eyebrow="Contact our team" title="Let’s talk about your solar plans." text="Share a few details about your project and we’ll help you understand a suitable next step." />
    <section className="py-16 sm:py-20 lg:py-24"><div className="mx-auto grid w-[min(1160px,calc(100%-36px))] items-start gap-10 lg:grid-cols-[.85fr_1.15fr] lg:gap-16">
      <Reveal>
        <RevealItem delay={0}><div className="flex flex-col items-start rounded-xl bg-navy/[.04] p-5"><BrandMark /><p className="mt-4 font-display text-base font-extrabold text-navy">Smart Engineer Solar Wala</p><span className="mt-1 text-[10px] text-navy/65">Solar consultancy · Installation · Service</span></div></RevealItem>
        <h2 className="mt-7 font-display text-3xl font-bold leading-tight tracking-tight text-navy sm:text-4xl">A clear answer is a great place to start.</h2>
        <p className="mt-4 text-sm leading-7 text-navy/70">Whether you’re exploring solar for a home or planning a commercial system, tell us what you have in mind.</p>
        <div className="my-6 flex flex-col gap-4">
          <div className="flex items-center gap-3"><span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-solar/10 text-solar"><Phone size={18} /></span><span><strong className="block text-xs text-navy">Call us</strong><small className="mt-1 block text-[10px] text-navy/65">{contactInfo.displayNumber}</small></span></div>
          <div className="flex items-center gap-3"><span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-solar/10 text-solar"><MessageCircle size={18} /></span><span><strong className="block text-xs text-navy">WhatsApp</strong><small className="mt-1 block text-[10px] text-navy/65">Chat with our solar team</small></span></div>
          <div className="flex items-center gap-3"><span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-solar/10 text-solar"><MapPin size={18} /></span><span><strong className="block text-xs text-navy">Residential &amp; commercial</strong><small className="mt-1 block text-[10px] text-navy/65">We’ll discuss your site and requirements.</small></span></div>
          <div className="flex items-center gap-3"><span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-solar/10 text-solar"><Mail size={18} /></span><span><strong className="block text-xs text-navy">Have a question?</strong><small className="mt-1 block text-[10px] text-navy/65">Use the enquiry form and let us know how we can help.</small></span></div>
        </div>
        <RevealItem delay={0.32}><ContactActions /></RevealItem>
      </Reveal>
      <Reveal delay={0.16}>
        <form onSubmit={handleSubmit} className="rounded-xl border border-navy/10 bg-white p-5 shadow-lg sm:p-8">
          <span className="text-xs font-extrabold uppercase tracking-[.16em] text-solar">Send an enquiry</span>
          <h2 className="mb-6 mt-2 font-display text-3xl font-bold text-navy">How can we help?</h2>
          <label className="mb-4 block text-xs font-bold text-navy">Your name<input name="name" autoComplete="name" placeholder="Name" required className="mt-2 w-full rounded-md border border-navy/15 px-3 py-3 text-sm font-normal outline-none transition placeholder:text-navy/40 focus:border-solar focus:ring-2 focus:ring-solar/15" /></label>
          <div className="grid gap-4 sm:grid-cols-2">
            <label className="mb-4 block text-xs font-bold text-navy">Phone number<input name="phone" type="tel" autoComplete="tel" placeholder="Your number" required className="mt-2 w-full rounded-md border border-navy/15 px-3 py-3 text-sm font-normal outline-none transition placeholder:text-navy/40 focus:border-solar focus:ring-2 focus:ring-solar/15" /></label>
            <label className="mb-4 block text-xs font-bold text-navy">I’m interested in<select name="interest" defaultValue="" className="mt-2 w-full rounded-md border border-navy/15 bg-white px-3 py-3 text-sm font-normal outline-none transition focus:border-solar focus:ring-2 focus:ring-solar/15"><option value="" disabled>Select a service</option><option>Home solar</option><option>Commercial solar</option><option>Solar consultancy</option><option>Maintenance &amp; service</option><option>Other</option></select></label>
          </div>
          <label className="mb-4 block text-xs font-bold text-navy">Tell us about your project<textarea name="message" rows="4" placeholder="A few details about your property or question" className="mt-2 w-full resize-y rounded-md border border-navy/15 px-3 py-3 text-sm font-normal outline-none transition placeholder:text-navy/40 focus:border-solar focus:ring-2 focus:ring-solar/15" /></label>
          <button type="submit" className="inline-flex items-center gap-2 rounded-lg bg-solar px-5 py-3.5 text-sm font-bold text-white transition hover:bg-navy">Send enquiry <Mail size={17} /></button>
          {submitted && <p role="status" className="mt-4 rounded-md bg-solar/10 p-3 text-xs leading-5 text-navy">Thanks for your interest. This demo form is frontend-only and has not sent your details. Please connect a contact service to receive enquiries.</p>}
          <p className="mt-3 text-[10px] leading-5 text-navy/55">Your information stays in this browser demo; no backend is connected.</p>
        </form>
      </Reveal>
    </div></section>
  </main></PageShell>;
}
