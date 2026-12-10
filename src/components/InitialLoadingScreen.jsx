import { motion, useReducedMotion } from 'framer-motion';

export default function InitialLoadingScreen() {
  const reduceMotion = useReducedMotion();

  return (
    <motion.div
      role="status"
      aria-label="Loading Engineer Solar Vala"
      className="fixed inset-0 z-[2000] grid min-h-[100svh] place-items-center overflow-hidden bg-[radial-gradient(ellipse_at_50%_42%,#18376c_0%,#0b1f4d_58%,#071735_100%)] px-5 text-white"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: reduceMotion ? 0 : 0.35, ease: 'easeOut' }}
    >
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_42%,rgba(57,181,74,0.12),transparent_40%)]" />

      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-[42%] h-[min(88vw,440px)] w-[min(88vw,440px)] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-25"
        style={{ background: 'repeating-conic-gradient(from 0deg, transparent 0deg 8deg, rgba(255, 205, 91, 0.16) 9deg 10deg, transparent 11deg 18deg)' }}
        animate={reduceMotion ? undefined : { rotate: 360 }}
        transition={{ duration: 54, repeat: Infinity, ease: 'linear' }}
      />

      <div className="relative z-10 flex w-full max-w-sm flex-col items-center text-center">
        <motion.div
          aria-hidden="true"
          className="absolute top-0 h-40 w-40 rounded-full bg-amber-300/20 blur-3xl sm:h-48 sm:w-48"
          animate={reduceMotion ? undefined : { scale: [0.92, 1.08, 0.92], opacity: [0.45, 0.8, 0.45] }}
          transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
        />

        <div className="relative grid h-48 w-48 place-items-center">
          <svg aria-hidden="true" viewBox="0 0 120 120" className="absolute inset-0 h-full w-full -rotate-90">
            <circle cx="60" cy="60" r="53" fill="none" stroke="rgba(255,255,255,0.16)" strokeWidth="1.5" />
            <motion.circle
              cx="60"
              cy="60"
              r="53"
              fill="none"
              stroke="#70d878"
              strokeLinecap="round"
              strokeWidth="2"
              animate={reduceMotion ? { pathLength: 0.62 } : { pathLength: [0.12, 0.78, 0.12] }}
              transition={{ duration: 2.4, repeat: Infinity, ease: 'easeInOut' }}
            />
          </svg>
          <motion.div
            className="grid h-32 w-32 place-items-center rounded-[1.65rem] bg-white p-2.5 shadow-[0_0_55px_rgba(255,205,91,0.2)] sm:h-36 sm:w-36"
            initial={reduceMotion ? false : { opacity: 0, scale: 0.82 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: reduceMotion ? 0 : 0.65, ease: 'easeOut' }}
          >
            <img src="/images/smart.jpeg" alt="Engineer Solar Vala logo" className="h-full w-full rounded-xl object-contain" />
          </motion.div>
        </div>

        <motion.p
          className="mt-7 font-display text-[11px] font-extrabold tracking-[0.2em] text-white sm:text-xs sm:tracking-[0.24em]"
          initial={reduceMotion ? false : { opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: reduceMotion ? 0 : 0.18, duration: reduceMotion ? 0 : 0.45 }}
        >
          ENGINEER SOLAR VALA
        </motion.p>
        <motion.p
          className="mt-2 text-sm text-white/70 sm:text-base"
          initial={reduceMotion ? false : { opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: reduceMotion ? 0 : 0.3, duration: reduceMotion ? 0 : 0.45 }}
        >
          Powering a Brighter, Greener Tomorrow.
        </motion.p>
        <div className="mt-8 flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.18em] text-white/55">
          <motion.span
            aria-hidden="true"
            className="h-1.5 w-1.5 rounded-full bg-solar"
            animate={reduceMotion ? undefined : { opacity: [0.35, 1, 0.35] }}
            transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
          />
          Preparing your solar experience
        </div>
      </div>
    </motion.div>
  );
}
