import { PageHero, ImageGallery } from '../components/ContentUI.jsx';
import { PageShell } from '../components/SiteLayout.jsx';

export default function GalleryPage() {
  return <PageShell><main>
    <PageHero eyebrow="Solar gallery" title="Clean energy, in a new light." text="A collection of solar installation and renewable energy inspiration for residential and commercial spaces." />
    <section className="py-16 sm:py-20"><div className="mx-auto w-[min(1160px,calc(100%-36px))]"><ImageGallery /><p className="mt-5 text-[11px] leading-5 text-navy/60">These are illustrative stock photographs, not a record of completed Smart Engineer Solar Wala projects.</p></div></section>
  </main></PageShell>;
}
