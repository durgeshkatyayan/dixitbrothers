import { ArrowRight, Sun } from 'lucide-react';
import { Link } from 'react-router-dom';
import { services } from '../data.js';
import { PageHero, ServiceCard } from '../components/ContentUI.jsx';
import { PageShell } from '../components/SiteLayout.jsx';

export default function ServicesPage() {
  return (
    <PageShell>
      <main>
        <PageHero eyebrow="Our services" title="Your solar journey, supported end to end." text="Explore practical solar services for residential and commercial properties, backed by clear consultancy and professional installation." />
        <section className="py-16 sm:py-20">
          <div className="mx-auto grid w-[min(1160px,calc(100%-36px))] gap-5 sm:grid-cols-2 lg:grid-cols-3">{services.map((service) =>
            <ServiceCard key={service.title} service={service} />)}
          </div>
        </section>
        <section className="pb-12 sm:pb-16">
          <div className="relative mx-auto w-[min(1160px,calc(100%-36px))] overflow-hidden rounded-2xl bg-navy px-6 py-10 text-white sm:px-12 sm:py-14">
            <Sun size={190} strokeWidth={0.65} className="absolute -right-8 top-1/2 -translate-y-1/2 text-solar/15" />
            <div className="relative z-10 max-w-2xl ">
              <span className="text-xs font-extrabold uppercase tracking-[.16em] text-solar">Have a project in mind?</span>
              <h2 className="mt-3 font-display text-3xl font-bold sm:text-5xl">Let’s plan your solar setup.</h2>
              <p className="mt-3 text-sm leading-7 text-white/80">Tell us what you’re looking for and our team can help with the next step.</p>
              <Link to="/contact" className="mt-5 inline-flex items-center gap-2 rounded-lg bg-white px-5 py-3.5 text-sm font-bold text-navy transition hover:bg-solar hover:text-white">Get a consultation <ArrowRight size={17} />
              </Link>
            </div>
          </div>
        </section>
      </main>
    </PageShell>
  )
}
