import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { PageShell } from '../components/SiteLayout.jsx';

export default function NotFoundPage() {
  return <PageShell><main className="mx-auto flex min-h-[60vh] w-[min(1160px,calc(100%-36px))] flex-col items-start justify-center py-16"><span className="text-xs font-extrabold uppercase tracking-[.16em] text-solar">404 · Page not found</span><h1 className="my-4 max-w-3xl font-display text-4xl font-bold tracking-tight text-navy sm:text-6xl">Looks like this page took a different route.</h1><Link to="/" className="inline-flex items-center gap-2 rounded-lg bg-solar px-5 py-3.5 text-sm font-bold text-white transition hover:bg-navy">Back to home <ArrowRight size={17} /></Link></main></PageShell>;
}
