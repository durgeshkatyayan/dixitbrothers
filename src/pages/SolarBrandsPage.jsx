import { BadgeCheck, ChevronRight } from 'lucide-react';
import { Link, useParams } from 'react-router-dom';
import { brands, photos } from '../data.js';
import { BrandCard, PageHero } from '../components/ContentUI.jsx';
import { PageShell } from '../components/SiteLayout.jsx';
import NotFoundPage from './NotFoundPage.jsx';

export function SolarBrandsPage() {
  return <PageShell><main>
    <PageHero eyebrow="Our solar brand partners" title="The right brands for your solar plans." text="Discover all 13 brands mentioned in our company material. We help you compare product options and choose what suits your system." />
    <section className="py-16 sm:py-20"><div className="mx-auto w-[min(1160px,calc(100%-36px))]">
      <div className="mb-7 flex items-center gap-4 rounded-xl border border-navy/10 bg-navy/[.025] p-4 sm:p-5"><span className="shrink-0 font-display text-2xl font-extrabold leading-none text-solar">13<span className="mt-1 block font-sans text-[9px] tracking-widest text-navy">BRANDS</span></span><p className="max-w-2xl text-xs leading-6 text-navy/70">Each project is different. Our team can help you understand which products are appropriate for your site and requirements.</p></div>
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">{brands.map((brand, index) => <BrandCard key={brand.slug} brand={brand} index={index} />)}</div>
      <div className="mt-8 flex flex-wrap items-center gap-3 rounded-xl bg-solar/10 p-4 sm:p-5"><BadgeCheck size={22} className="shrink-0 text-solar" /><p className="flex-1 text-xs leading-6 text-navy/75">Product availability and suitability depend on your project requirements. Speak with our team for current options and guidance.</p><Link to="/contact" className="text-xs font-extrabold text-navy hover:text-solar">Ask us about brands <span aria-hidden="true">→</span></Link></div>
    </div></section>
  </main></PageShell>;
}

import { useState } from "react";

import {  ExternalLink } from "lucide-react";
// Adjust these imports to match your project:
// import { brands } from "../data/brands";
// import { photos } from "../data/photos";
// import { PageShell, NotFoundPage } from "../components";
import { brandContent } from "./brandContent";

const wrap = "mx-auto w-[min(1160px,calc(100%-36px))]";

function resolveGallery(content, brand) {
  const raw = content?.gallery?.length
    ? content.gallery
    : [{ photo: "rooftop", alt: `${brand.name} solar installation` }];
  return raw
    .map((g) => ({ ...g, src: g.src || photos[g.photo] }))
    .filter((g) => g.src);
}

function Gallery({ images, brandName }) {
  const [active, setActive] = useState(0);
  const current = images[active] ?? images[0];
  if (!current) return null;

  return (
    <div>
      <figure className="relative h-[270px] overflow-hidden rounded-xl rounded-tr-[4rem] bg-navy sm:h-[400px]">
        <img
          src={current.src}
          alt={current.alt || `${brandName} photo`}
          className="h-full w-full object-cover"
        />
        <span className="absolute left-3 top-3 rounded bg-white px-2 py-1.5 text-[10px] font-bold text-navy">
          Illustrative product photography
        </span>
        {current.caption && (
          <figcaption className="absolute bottom-3 left-3 rounded bg-navy/80 px-2.5 py-1.5 text-xs font-semibold text-white">
            {current.caption}
          </figcaption>
        )}
      </figure>

      {images.length > 1 && (
        <ul className="mt-3 grid grid-cols-4 gap-2 sm:gap-3" aria-label={`${brandName} photos`}>
          {images.map((img, i) => (
            <li key={img.src + i}>
              <button
                type="button"
                onClick={() => setActive(i)}
                aria-label={img.caption || img.alt || `Photo ${i + 1}`}
                aria-current={i === active}
                className={`block h-16 w-full overflow-hidden rounded-lg border-2 transition sm:h-20 ${
                  i === active ? "border-solar" : "border-transparent opacity-70 hover:opacity-100"
                }`}
              >
                <img src={img.src} alt="" className="h-full w-full object-cover" />
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

function FactList({ facts }) {
  if (!facts?.length) return null;
  return (
    <dl className="divide-y divide-navy/10 rounded-xl border border-navy/10 bg-white">
      {facts.map((f) => (
        <div key={f.label} className="grid grid-cols-[110px_1fr] gap-3 px-4 py-3 text-sm sm:grid-cols-[130px_1fr]">
          <dt className="text-xs font-bold text-navy/60">{f.label}</dt>
          <dd className="font-semibold text-navy">{f.value}</dd>
        </div>
      ))}
    </dl>
  );
}

function Section({ title, body = [], items = [] }) {
  return (
    <section>
      <h2 className="font-display text-2xl font-extrabold tracking-tight text-navy sm:text-3xl">{title}</h2>
      {body.map((p, i) => (
        <p key={i} className="mt-3 max-w-[68ch] text-sm leading-7 text-navy/75">{p}</p>
      ))}
      {items.length > 0 && (
        <ul className="mt-4 space-y-2.5">
          {items.map((item) => (
            <li key={item} className="flex gap-3 text-sm leading-6 text-navy/80">
              <span aria-hidden="true" className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-solar" />
              {item}
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}

export function BrandDetailPage() {
  const { slug } = useParams();
  const brand = brands.find((item) => item.slug === slug);

  if (!brand) return <NotFoundPage />;

  const content = brandContent[brand.slug];
  const images = resolveGallery(content, brand);
  const sections = content?.sections ?? [];
  const sources = content?.sources ?? [];

  return (
    <PageShell>
      <main>
        {/* Breadcrumb */}
        <nav aria-label="Breadcrumb" className={`${wrap} flex items-center gap-2 pt-6 text-xs text-navy/60`}>
          <Link to="/" className="hover:text-solar">Home</Link>
          <ChevronRight size={15} className="text-solar" />
          <Link to="/solar-brands" className="hover:text-solar">Solar Brands</Link>
          <ChevronRight size={15} className="text-solar" />
          <span className="font-bold text-navy">{brand.name}</span>
        </nav>

        {/* Hero: gallery + intro */}
        <section className={`${wrap} grid gap-8 py-10 sm:gap-12 sm:py-14 lg:grid-cols-2 lg:items-center lg:gap-16`}>
          <Gallery images={images} brandName={brand.name} />

          <div>
            <span className="text-xs font-extrabold tracking-[.12em] text-solar">Solar brand</span>
            <h1 className="mt-3 font-display text-5xl font-extrabold leading-none tracking-tight text-navy sm:text-7xl">
              {brand.name}
            </h1>
            <span className="mt-4 inline-block rounded bg-solar/10 px-3 py-2 text-[10px] font-bold text-navy">
              {brand.category}
            </span>
            {content?.tagline && (
              <p className="mt-5 text-base font-semibold leading-7 text-navy">{content.tagline}</p>
            )}
            <p className="mt-3 text-sm leading-7 text-navy/70">{brand.description}</p>
            <p className="mt-3 text-xs leading-6 text-navy/70">
              Our team can help assess this brand’s available products against your project, system type and site
              requirements. Availability and compatibility are confirmed during consultation.
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-5">
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 rounded-lg bg-solar px-5 py-3.5 text-sm font-bold text-white transition hover:bg-navy"
              >
                Ask about {brand.name} <span aria-hidden="true">→</span>
              </Link>
              <Link to="/solar-brands" className="text-sm font-bold text-navy hover:text-solar">
                All solar brands
              </Link>
            </div>
          </div>
        </section>

        {/* Brand-specific content: sections on the left, facts on the right */}
        {(sections.length > 0 || content?.facts?.length > 0) && (
          <section className="border-t border-navy/10 bg-navy/[.03]">
            <div className={`${wrap} grid gap-10 py-12 sm:py-16 lg:grid-cols-[1fr_340px] lg:gap-16`}>
              <div className="space-y-10">
                {sections.map((s) => (
                  <Section key={s.title} {...s} />
                ))}
              </div>

              <aside className="lg:sticky lg:top-24 lg:self-start">
                <h2 className="mb-3 text-sm font-extrabold text-navy">At a glance</h2>
                <FactList facts={content?.facts} />

                {sources.length > 0 && (
                  <div className="mt-6">
                    <h3 className="mb-2 text-xs font-bold text-navy/60">Sources</h3>
                    <ul className="space-y-1.5">
                      {sources.map((s) => (
                        <li key={s.url}>
                          <a
                            href={s.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 text-xs font-semibold text-navy hover:text-solar"
                          >
                            {s.label} <ExternalLink size={12} aria-hidden="true" />
                          </a>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </aside>
            </div>
          </section>
        )}
      </main>
    </PageShell>
  );
}
