import { Component, lazy, Suspense, useEffect, useState } from 'react';
import { AnimatePresence, motion, MotionConfig, useReducedMotion } from 'framer-motion';
import { Navigate, Route, Routes, useLocation } from 'react-router-dom';
import { WelcomeContactPopup } from './components/ContactUI.jsx';
import InitialLoadingScreen from './components/InitialLoadingScreen.jsx';

const loadHomePage = () => import('./pages/HomePage.jsx');
const loadAboutPage = () => import('./pages/AboutPage.jsx');
const loadBrandsPage = () => import('./pages/SolarBrandsPage.jsx');
const loadServicesPage = () => import('./pages/ServicesPage.jsx');
const loadGalleryPage = () => import('./pages/GalleryPage.jsx');
const loadContactPage = () => import('./pages/ContactPage.jsx');
const loadNotFoundPage = () => import('./pages/NotFoundPage.jsx');

const HomePage = lazy(loadHomePage);
const AboutPage = lazy(loadAboutPage);
const SolarBrandsPage = lazy(() => loadBrandsPage().then(({ SolarBrandsPage }) => ({ default: SolarBrandsPage })));
const BrandDetailPage = lazy(() => loadBrandsPage().then(({ BrandDetailPage }) => ({ default: BrandDetailPage })));
const ServicesPage = lazy(loadServicesPage);
const GalleryPage = lazy(loadGalleryPage);
const ContactPage = lazy(loadContactPage);
const NotFoundPage = lazy(loadNotFoundPage);

class RouteErrorBoundary extends Component {
  state = { hasError: false };

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch(error) {
    console.error('Page failed to load:', error);
  }

  render() {
    if (this.state.hasError) {
      return (
        <main role="alert" className="grid min-h-screen place-items-center bg-white px-6 text-center text-navy">
          <div>
            <h1 className="font-display text-2xl font-bold">This page couldn’t be loaded.</h1>
            <p className="mt-2 text-sm text-navy/70">Please try again. If the problem continues, refresh the website.</p>
            <button type="button" onClick={() => window.location.reload()} className="mt-5 rounded-lg bg-solar px-5 py-3 text-sm font-bold text-white">
              Reload page
            </button>
          </div>
        </main>
      );
    }

    return this.props.children;
  }
}

function loadInitialRoute(pathname) {
  const path = pathname.replace(/\/+$/, '') || '/';
  if (path === '/') return loadHomePage();
  if (path === '/about') return loadAboutPage();
  if (path === '/solar-brands' || /^\/solar-brands\/[^/]+$/.test(path)) return loadBrandsPage();
  if (path === '/services' || path === '/solutions') return loadServicesPage();
  if (path === '/gallery') return loadGalleryPage();
  if (path === '/contact') return loadContactPage();
  return loadNotFoundPage();
}

function RouteLoadingFallback() {
  return (
    <div role="status" aria-busy="true" aria-label="Loading page" className="min-h-screen bg-white">
      <header aria-hidden="true" className="border-b border-navy/10">
        <div className="mx-auto flex h-[68px] w-[min(1160px,calc(100%-36px))] items-center justify-between sm:h-[74px] lg:h-[82px]">
          <img src="/images/smart.jpeg" alt="" className="h-12 w-14 object-contain sm:h-14 sm:w-16" />
          <div className="hidden items-center gap-6 lg:flex">
            {[48, 72, 82, 54, 48, 54].map((width, index) => (
              <span key={index} className="h-2 animate-pulse rounded-full bg-navy/10 motion-reduce:animate-none" style={{ width }} />
            ))}
          </div>
          <span className="h-9 w-10 animate-pulse rounded-lg bg-navy/10 motion-reduce:animate-none lg:hidden" />
        </div>
      </header>

      <main className="mx-auto w-[min(1160px,calc(100%-36px))] py-8 sm:py-12" aria-hidden="true">
        <div className="mb-5 flex items-center gap-3 text-sm font-semibold text-navy/65">
          <span className="h-5 w-5 animate-spin rounded-full border-2 border-navy/15 border-t-solar motion-reduce:animate-none" />
          Loading your page
        </div>
        <section className="grid min-h-[340px] items-center gap-8 overflow-hidden rounded-2xl bg-navy p-6 sm:min-h-[400px] sm:p-10 lg:grid-cols-2 lg:p-14">
          <div className="space-y-5">
            <div className="h-3 w-36 animate-pulse rounded-full bg-solar/60 motion-reduce:animate-none" />
            <div className="space-y-3">
              <div className="h-8 w-full max-w-lg animate-pulse rounded-lg bg-white/15 motion-reduce:animate-none sm:h-10" />
              <div className="h-8 w-4/5 max-w-md animate-pulse rounded-lg bg-white/15 motion-reduce:animate-none sm:h-10" />
            </div>
            <div className="space-y-2 pt-2">
              <div className="h-3 w-full max-w-lg animate-pulse rounded-full bg-white/10 motion-reduce:animate-none" />
              <div className="h-3 w-5/6 max-w-md animate-pulse rounded-full bg-white/10 motion-reduce:animate-none" />
              <div className="h-3 w-2/3 max-w-sm animate-pulse rounded-full bg-white/10 motion-reduce:animate-none" />
            </div>
            <div className="h-11 w-36 animate-pulse rounded-lg bg-solar/70 motion-reduce:animate-none" />
          </div>
          <div className="hidden aspect-[4/3] animate-pulse rounded-xl bg-white/10 motion-reduce:animate-none sm:block" />
        </section>
        <section className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {[0, 1, 2].map((item) => (
            <div key={item} className="space-y-4 rounded-xl border border-navy/10 p-5">
              <div className="h-10 w-10 animate-pulse rounded-lg bg-solar/20 motion-reduce:animate-none" />
              <div className="h-4 w-2/3 animate-pulse rounded-full bg-navy/10 motion-reduce:animate-none" />
              <div className="h-3 w-full animate-pulse rounded-full bg-navy/10 motion-reduce:animate-none" />
              <div className="h-3 w-4/5 animate-pulse rounded-full bg-navy/10 motion-reduce:animate-none" />
            </div>
          ))}
        </section>
      </main>
    </div>
  );
}

export default function App() {
  const [welcomeOpen, setWelcomeOpen] = useState(true);
  const [initialReady, setInitialReady] = useState(false);
  const location = useLocation();
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    let active = true;
    const logo = new Image();
    logo.src = '/images/smart.jpeg';

    Promise.all([
      document.fonts?.ready ?? Promise.resolve(),
      logo.decode(),
      loadInitialRoute(window.location.pathname),
    ])
      .then(() => {
        if (active) setInitialReady(true);
      })
      .catch((error) => {
        console.error('Initial application resources failed to load:', error);
        if (active) setInitialReady(true);
      });

    return () => {
      active = false;
    };
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen min-w-[320px] bg-white font-sans text-navy antialiased">
        <RouteErrorBoundary key={location.pathname}>
          <motion.div
            initial={reduceMotion ? false : { opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: reduceMotion ? 0 : 0.28, ease: 'easeOut' }}
          >
            <Suspense fallback={<RouteLoadingFallback />}>
              <Routes location={location}>
                <Route path="/" element={<HomePage />} />
                <Route path="/about" element={<AboutPage />} />
                <Route path="/solar-brands" element={<SolarBrandsPage />} />
                <Route path="/solar-brands/:slug" element={<BrandDetailPage />} />
                <Route path="/services" element={<ServicesPage />} />
                <Route path="/solutions" element={<Navigate to="/services" replace />} />
                <Route path="/gallery" element={<GalleryPage />} />
                <Route path="/contact" element={<ContactPage />} />
                <Route path="*" element={<NotFoundPage />} />
              </Routes>
            </Suspense>
          </motion.div>
        </RouteErrorBoundary>
        {welcomeOpen && <WelcomeContactPopup onClose={() => setWelcomeOpen(false)} />}
        <AnimatePresence>{!initialReady && <InitialLoadingScreen key="initial-loader" />}
        </AnimatePresence>
      </div>
    </MotionConfig>
  );
}
