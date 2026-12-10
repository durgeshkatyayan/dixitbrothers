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
    <div role="status" className="grid min-h-[45vh] place-items-center text-sm text-navy/65">
      <span className="inline-flex items-center gap-3">
        <span aria-hidden="true" className="h-2 w-2 animate-pulse rounded-full bg-solar" />
        Opening page…
      </span>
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
        <AnimatePresence>{!initialReady && <InitialLoadingScreen key="initial-loader" />}</AnimatePresence>
      </div>
    </MotionConfig>
  );
}
