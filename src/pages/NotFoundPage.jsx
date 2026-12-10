import { ArrowRight, Home, Sun, Zap } from 'lucide-react';
import { motion, useReducedMotion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { PageShell } from '../components/SiteLayout.jsx';

export default function NotFoundPage() {
  const reduceMotion = useReducedMotion();

  return (
    <PageShell>
      <main className="relative isolate flex min-h-[68vh] items-center overflow-hidden bg-gradient-to-b from-white to-solar/[0.06] py-16">
        <div aria-hidden="true" className="absolute -right-20 top-0 -z-10 h-80 w-80 rounded-full bg-solar/10 blur-3xl" />
        <div className="mx-auto grid w-[min(1160px,calc(100%-36px))] items-center gap-10 lg:grid-cols-[0.8fr_1.2fr]">
          <motion.div
            aria-hidden="true"
            className="relative mx-auto grid h-64 w-64 place-items-center sm:h-72 sm:w-72"
            initial={reduceMotion ? false : { opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: reduceMotion ? 0 : 0.55, ease: 'easeOut' }}
          >
            <span className="absolute inset-4 rounded-full border border-solar/20" />
            <span className="absolute inset-10 rounded-full border border-dashed border-solar/40" />
            <span className="grid h-36 w-36 place-items-center rounded-full bg-navy text-solar shadow-[0_0_70px_rgba(57,181,74,0.2)] sm:h-40 sm:w-40">
              <Sun size={76} strokeWidth={1.2} />
            </span>
            <span className="absolute bottom-8 right-7 grid h-12 w-12 place-items-center rounded-full bg-white text-solar shadow-lg">
              <Zap size={24} />
            </span>
          </motion.div>

          <motion.div
            initial={reduceMotion ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: reduceMotion ? 0 : 0.5, delay: reduceMotion ? 0 : 0.1 }}
            className="text-center lg:text-left"
          >
            <span className="text-xs font-extrabold uppercase tracking-[0.18em] text-solar">404 · Page not found</span>
            <h1 className="mt-3 font-display text-4xl font-extrabold tracking-tight text-navy sm:text-5xl">
              Oops! Page Not Found.
            </h1>
            <p className="mx-auto mt-4 max-w-xl text-sm leading-7 text-navy/70 lg:mx-0">
              The page you&apos;re looking for may have moved or doesn&apos;t exist.
            </p>
            <div className="mt-7 flex flex-wrap justify-center gap-3 lg:justify-start">
              <Link to="/" className="inline-flex items-center gap-2 rounded-lg bg-navy px-5 py-3.5 text-sm font-bold text-white transition hover:bg-solar">
                <Home size={17} /> Back to Home
              </Link>
              <Link to="/services" className="inline-flex items-center gap-2 rounded-lg border border-solar bg-white px-5 py-3.5 text-sm font-bold text-navy transition hover:bg-solar hover:text-white">
                Explore Our Solar Solutions <ArrowRight size={17} />
              </Link>
            </div>
          </motion.div>
        </div>
      </main>
    </PageShell>
  );
}
