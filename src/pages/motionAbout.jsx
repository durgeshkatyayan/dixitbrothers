import { motion, useInView, animate } from 'framer-motion';
import { useEffect, useRef, useState } from 'react';

// Reusable variants (match homepage Highlights: opacity 0 / y 20 -> 1 / 0, easeOut)
export const fadeUp = { hidden: { opacity: 0, y: 20 }, show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: 'easeOut' } } };
export const stagger = (gap = 0.1) => ({ hidden: {}, show: { transition: { staggerChildren: gap } } });
export const viewport = { once: true, margin: '-40px' };

// Single element reveal
export const Reveal = ({ as = 'div', delay = 0, ...p }) => {
  const Tag = motion[as];
  return <Tag variants={fadeUp} initial="hidden" whileInView="show" viewport={viewport} transition={delay ? { delay, duration: 0.5, ease: 'easeOut' } : undefined} {...p} />;
};
// Staggered container + its children
export const Stagger = ({ gap = 0.1, ...p }) => 
<motion.div variants={stagger(gap)} initial="hidden" whileInView="show" viewport={viewport} {...p} />;
export const Item = ({ as = 'div', ...p }) => { const Tag = motion[as]; return <Tag variants={fadeUp} {...p} />; };

// Icon with subtle hover scale + rotation
export const IconBox = ({ icon: Icon, size = 22, className = 'h-11 w-11 rounded-xl bg-solar/10 text-solar' }) => (
  <motion.span whileHover={{ scale: 1.1, rotate: 6 }} transition={{ duration: 0.2 }} className={`grid place-items-center ${className}`}><Icon size={size} aria-hidden /></motion.span>
);

// Counts up when scrolled into view
export const Counter = ({ value, suffix = '' }) => {
  const ref = useRef(null); const inView = useInView(ref, viewport); const [n, setN] = useState(0);
  useEffect(() => { if (!inView) return; const c = animate(0, value, { duration: 1.4, ease: 'easeOut', onUpdate: (v) => setN(Math.round(v)) }); return () => c.stop(); }, [inView, value]);
  return <span ref={ref}>{n.toLocaleString('en-IN')}{suffix}</span>;
};