import { useState } from 'react';
import { Mail, MapPin, MessageCircle, Phone, CheckCircle2, Loader2, ArrowRight } from 'lucide-react';
import { contactInfo } from '../data.js';
import BrandMark from '../components/BrandMark.jsx';
import { ContactActions } from '../components/ContactUI.jsx';
import { PageHero } from '../components/ContentUI.jsx';
import { PageShell } from '../components/SiteLayout.jsx';
import { Reveal, RevealItem } from '../components/RevealMotion.jsx';

export default function ContactPage() {
  const [status, setStatus] = useState('idle'); // idle | sending | sent

  async function handleSubmit(event) {
    event.preventDefault();
    setStatus('sending');
    // Simulate API call — replace with real endpoint later
    await new Promise((r) => setTimeout(r, 1200));
    setStatus('sent');
  }

  return (
    <PageShell>
      <main>
        <PageHero
          eyebrow="Contact our team"
          title="Let's talk about your solar plans."
          text="Share a few details about your project and we'll help you understand a suitable next step."
        />

        <section className="py-16 sm:py-20 lg:py-24">
          <div className="mx-auto grid w-[min(1160px,calc(100%-36px))] items-start gap-10 lg:grid-cols-[.9fr_1.1fr] lg:gap-16">

            {/* ===== LEFT COLUMN ===== */}
            <Reveal>
              {/* Brand card with side-line accent image */}
              <RevealItem delay={0}>
                <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-navy/[.06] to-solar/[.08] p-6 shadow-md ring-1 ring-navy/5">
                  {/* Decorative solar side-line image (SVG / GIF / photo) */}
                  <img
                    src="/assets/solar-side-accent.gif"
                    alt=""
                    aria-hidden="true"
                    className="pointer-events-none absolute -right-6 -top-6 h-32 w-32 opacity-40 blur-[1px]"
                  />
                  <BrandMark />
                  <p className="mt-4 font-display text-base font-extrabold text-navy">
                    Smart Engineer Solar Wala
                  </p>
                  <span className="mt-1 block text-[11px] font-medium text-navy/65">
                    Solar consultancy · Installation · Service
                  </span>
                </div>
              </RevealItem>

              <h2 className="mt-8 font-display text-3xl font-bold leading-tight tracking-tight text-navy sm:text-4xl">
                A clear answer is a great place to start.
              </h2>
              <p className="mt-4 max-w-md text-sm leading-7 text-navy/70">
                Whether you're exploring solar for a home or planning a commercial system,
                tell us what you have in mind.
              </p>

              {/* Contact rows with hover + shadow */}
              <div className="my-7 flex flex-col gap-3">
                {[
                  { icon: Phone, title: 'Call us', sub: contactInfo.displayNumber },
                  { icon: MessageCircle, title: 'WhatsApp', sub: 'Chat with our solar team' },
                  { icon: MapPin, title: 'Residential & commercial', sub: "We'll discuss your site and requirements." },
                  { icon: Mail, title: 'Have a question?', sub: 'Use the enquiry form and let us know how we can help.' },
                ].map(({ icon: Icon, title, sub }, i) => (
                  <div
                    key={title}
                    className="group flex items-center gap-3 rounded-xl p-2 transition-all duration-300 hover:bg-white hover:shadow-md hover:ring-1 hover:ring-navy/5"
                  >
                    <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-solar/10 text-solar shadow-sm ring-1 ring-solar/15 transition group-hover:bg-solar group-hover:text-white group-hover:shadow-md">
                      <Icon size={18} />
                    </span>
                    <span>
                      <strong className="block text-xs font-bold text-navy">{title}</strong>
                      <small className="mt-1 block text-[10px] leading-4 text-navy/65">{sub}</small>
                    </span>
                  </div>
                ))}
              </div>

              <RevealItem delay={0.32}>
                <ContactActions />
              </RevealItem>

              {/* Optional: animated solar GIF banner */}
              <div className="mt-8 overflow-hidden rounded-2xl shadow-lg ring-1 ring-navy/5">
                <img
                  src="/assets/solar-panel-animation.gif"
                  alt="Solar panels illustration"
                  className="h-40 w-full object-cover"
                  loading="lazy"
                />
              </div>
            </Reveal>

            {/* ===== RIGHT COLUMN — FORM ===== */}
            <Reveal delay={0.16}>
              <form
                onSubmit={handleSubmit}
                className="relative rounded-2xl border border-navy/10 bg-white p-6 shadow-xl shadow-navy/[.06] ring-1 ring-navy/[.03] sm:p-8"
              >
                {/* top accent line */}
                <div className="absolute inset-x-0 top-0 h-1 rounded-t-2xl bg-gradient-to-r from-solar via-solar/70 to-navy/20" />

                <span className="text-xs font-extrabold uppercase tracking-[.16em] text-solar">
                  Send an enquiry
                </span>
                <h2 className="mb-6 mt-2 font-display text-3xl font-bold text-navy">
                  How can we help?
                </h2>

                <label className="mb-4 block text-xs font-bold text-navy">
                  Your name
                  <input
                    name="name"
                    autoComplete="name"
                    placeholder="Name"
                    required
                    className="mt-2 w-full rounded-lg border border-navy/15 bg-navy/[.015] px-3 py-3 text-sm font-normal outline-none transition placeholder:text-navy/40 focus:border-solar focus:bg-white focus:ring-2 focus:ring-solar/15"
                  />
                </label>

                <div className="grid gap-4 sm:grid-cols-2">
                  <label className="mb-4 block text-xs font-bold text-navy">
                    Phone number
                    <input
                      name="phone"
                      type="tel"
                      autoComplete="tel"
                      placeholder="Your number"
                      required
                      className="mt-2 w-full rounded-lg border border-navy/15 bg-navy/[.015] px-3 py-3 text-sm font-normal outline-none transition placeholder:text-navy/40 focus:border-solar focus:bg-white focus:ring-2 focus:ring-solar/15"
                    />
                  </label>
                  <label className="mb-4 block text-xs font-bold text-navy">
                    I'm interested in
                    <select
                      name="interest"
                      defaultValue=""
                      className="mt-2 w-full rounded-lg border border-navy/15 bg-navy/[.015] px-3 py-3 text-sm font-normal outline-none transition focus:border-solar focus:bg-white focus:ring-2 focus:ring-solar/15"
                    >
                      <option value="" disabled>Select a service</option>
                      <option>Home solar</option>
                      <option>Commercial solar</option>
                      <option>Solar consultancy</option>
                      <option>Maintenance &amp; service</option>
                      <option>Other</option>
                    </select>
                  </label>
                </div>

                <label className="mb-4 block text-xs font-bold text-navy">
                  Tell us about your project
                  <textarea
                    name="message"
                    rows="4"
                    placeholder="A few details about your property or question"
                    className="mt-2 w-full resize-y rounded-lg border border-navy/15 bg-navy/[.015] px-3 py-3 text-sm font-normal outline-none transition placeholder:text-navy/40 focus:border-solar focus:bg-white focus:ring-2 focus:ring-solar/15"
                  />
                </label>

                <button
                  type="submit"
                  disabled={status !== 'idle'}
                  className="inline-flex items-center gap-2 rounded-lg bg-solar px-5 py-3.5 text-sm font-bold text-white shadow-md shadow-solar/25 transition-all duration-300 hover:-translate-y-0.5 hover:bg-navy hover:shadow-lg disabled:cursor-not-allowed disabled:opacity-70"
                >
                  {status === 'sending' && <Loader2 size={17} className="animate-spin" />}
                  {status === 'sent' && <CheckCircle2 size={17} />}
                  {status === 'idle' && 'Send enquiry'}
                  {status === 'sending' && 'Sending…'}
                  {status === 'sent' && 'Enquiry received'}
                  {status === 'idle' && <ArrowRight size={17} />}
                </button>

                {status === 'sent' && (
                  <p
                    role="status"
                    className="mt-4 animate-[fadeIn_.3s_ease] rounded-lg bg-solar/10 p-3 text-xs leading-5 text-navy ring-1 ring-solar/20"
                  >
                    Thanks for your interest. This demo form is frontend-only and has not sent
                    your details. Please connect a contact service to receive enquiries.
                  </p>
                )}

                <p className="mt-3 text-[10px] leading-5 text-navy/55">
                  Your information stays in this browser demo; no backend is connected.
                </p>
              </form>
            </Reveal>
          </div>
        </section>
      </main>
    </PageShell>
  );
}