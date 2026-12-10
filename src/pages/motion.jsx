import { useEffect, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';

export const revealViewport = { once: true, margin: '-40px' };

export function Reveal({ children, className = '', delay = 0, duration = 0.55, ...props }) {
  const reduceMotion = useReducedMotion();
  return (
    <motion.div
      {...props}
      className={className}
      initial={reduceMotion ? false : { opacity: 0, y: 20 }}
      whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
      viewport={revealViewport}
      transition={{ duration, delay, ease: 'easeOut' }}
    >
      {children}
    </motion.div>
  );
}

export function Stagger({ children, className = '', gap = 0.1 }) {
  const reduceMotion = useReducedMotion();
  return (
    <motion.div
      className={className}
      initial={reduceMotion ? false : 'hidden'}
      whileInView={reduceMotion ? undefined : 'visible'}
      viewport={revealViewport}
      variants={{ hidden: {}, visible: { transition: { staggerChildren: gap } } }}
    >
      {children}
    </motion.div>
  );
}

export function Item({ as = 'div', children, className = '', delay = 0, duration = 0.5, ...props }) {
  const reduceMotion = useReducedMotion();
  const Component = motion[as] ?? motion.div;
  return (
    <Component
      {...props}
      className={className}
      initial={reduceMotion ? false : { opacity: 0, y: 20 }}
      whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
      viewport={revealViewport}
      transition={{ duration, delay, ease: 'easeOut' }}
    >
      {children}
    </Component>
  );
}

export function IconBox({ icon: Icon, className = '', size = 20 }) {
  return (
    <motion.span
      whileHover={{ rotate: 6, scale: 1.05 }}
      transition={{ type: 'spring', stiffness: 300, damping: 18 }}
      className={`grid h-11 w-11 place-items-center rounded-xl bg-solar/10 text-solar ${className}`}
    >
      <Icon size={size} />
    </motion.span>
  );
}

export function Counter({ value, suffix = '' }) {
  const [display, setDisplay] = useState(0);
  useEffect(() => {
    if (!value) {
      setDisplay(0);
      return;
    }
    let frame;
    const started = performance.now();
    const duration = 900;
    const update = (now) => {
      const progress = Math.min((now - started) / duration, 1);
      setDisplay(Math.round(value * (1 - Math.pow(1 - progress, 3))));
      if (progress < 1) frame = requestAnimationFrame(update);
    };
    frame = requestAnimationFrame(update);
    return () => cancelAnimationFrame(frame);
  }, [value]);
  return <>{display}{suffix}</>;
}
