import { motion, useReducedMotion } from 'framer-motion';

// Looping animation helper (disabled for prefers-reduced-motion)
const L = (rm, animate, t) => (rm ? {} : { animate, transition: { repeat: Infinity, ease: 'easeInOut', ...t } });

const Svg = ({ children }) => (
    <svg viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="h-full w-full" aria-hidden="true">{children}</svg>
);

// Spinning sun with rays (solar colour)
const Sun = ({ rm, cx, cy, r = 5 }) => (
    <motion.g className="text-yellow-400" {...L(rm, { rotate: 360 }, { duration: 14, ease: 'linear' })}>
        <circle cx={cx} cy={cy} r={r} fill="currentColor" stroke="none" />
        {Array.from({ length: 16 }, (_, i) => { const a = (i * Math.PI) / 4; return <line key={i} x1={cx + (r + 3) * Math.cos(a)} y1={cy + (r + 3) * Math.sin(a)} x2={cx + (r + 7) * Math.cos(a)} y2={cy + (r + 7) * Math.sin(a)} stroke="currentColor" strokeWidth="2.2" />; })}
    </motion.g>
);

const Battery = ({ rm, x, y, w, h }) => (
    <g>
        <rect x={x} y={y} width={w} height={h} rx="4" />
        <rect x={x + w} y={y + h / 2 - 4} width="4" height="8" rx="1.5" />
        {[0, 1, 2].map((i) => <motion.rect key={i} x={x + 4 + i * ((w - 8) / 3)} y={y + 4} width={(w - 8) / 3 - 2.5} height={h - 8} rx="1.5" fill="currentColor" stroke="none" className="text-blue-900/40" initial={{ opacity: rm ? 1 : 0.15 }} {...L(rm, { opacity: [0.15, 1, 1, 0.15] }, { duration: 2.6, delay: i * 0.45 })} />)}
    </g>
);

const Residential = ({ rm }) => <Svg><Sun rm={rm} cx={50} cy={14} /><path d="M8 36 L28 20 L48 36" /><path d="M13 32 V52 H43 V32" /><path d="M24 52 V41 H32 V52" /><path d="M6 52 H58" /></Svg>;

const Commercial = ({ rm }) => <Svg><rect x="16" y="8" width="28" height="44" rx="2" /><rect x="44" y="28" width="10" height="24" rx="1.5" /><rect x="27" y="44" width="6" height="8" /><path d="M10 52 H58" />
    {[[21, 14], [34, 14], [21, 24], [34, 24], [21, 34], [34, 34]].map(([x, y], i) => <motion.rect key={i} x={x} y={y} width="6" height="5" rx="1" fill="currentColor" stroke="none" className="text-solar" initial={{ opacity: rm ? 1 : 0.25 }} {...L(rm, { opacity: [0.25, 1, 0.25] }, { duration: 2.4, delay: i * 0.3 })} />)}</Svg>;

const Industrial = ({ rm }) => <Svg><path d="M6 52 H60" /><path d="M8 52 V30 L21 38 V30 L34 38 V30 L47 38 V52" /><path d="M51 52 V20 H58 V52" />
    {[0, 1, 2].map((i) => <motion.circle key={i} cx="54.5" cy="13" r="3" strokeWidth="2" initial={{ opacity: 0 }} {...L(rm, { y: [0, -11], opacity: [0.8, 0], scale: [0.6, 1.4] }, { duration: 2.4, delay: i * 0.8, ease: 'easeOut' })} />)}
    {[14, 26].map((x, i) => <motion.rect key={x} x={x} y="44" width="6" height="5" rx="1" fill="currentColor" stroke="none" className="text-solar" {...L(rm, { opacity: [0.3, 1, 0.3] }, { duration: 2.2, delay: i * 0.5 })} />)}</Svg>;

const OnGrid = ({ rm }) => <Svg><path d="M32 8 L23 52 M32 8 L41 52 M20 52 H44 M18 16 H46 M24 27 H40 M26 38 H38" />
    {['M2 16 H18', 'M46 16 H62'].map((d) => <motion.path key={d} d={d} strokeDasharray="3 4" className="text-solar" {...L(rm, { strokeDashoffset: [0, -14] }, { duration: 1.2, ease: 'linear' })} />)}
    <motion.circle cx="32" cy="8" r="3" fill="currentColor" stroke="none" className="text-solar" {...L(rm, { scale: [1, 1.6, 1], opacity: [1, 0.5, 1] }, { duration: 1.8 })} /></Svg>;

const OffGrid = ({ rm }) => <Svg><Sun rm={rm} cx={50} cy={14} r={4} /><Battery rm={rm} x={8} y={28} w={36} h={22} /><path d="M6 56 H58" /></Svg>;

const Hybrid = ({ rm }) => <Svg><Sun rm={rm} cx={16} cy={16} r={5} /><Battery rm={rm} x={6} y={36} w={32} h={16} />
    <motion.path d="M52 16 L44 33 H53 L46 52" className="text-solar" {...L(rm, { opacity: [0.4, 1, 0.4] }, { duration: 1.6 })} />
    <motion.path d="M24 22 L36 30" strokeDasharray="3 4" className="text-solar" {...L(rm, { strokeDashoffset: [0, -14] }, { duration: 1.2, ease: 'linear' })} /></Svg>;

const Generic = ({ rm }) => <Svg><Sun rm={rm} cx={32} cy={32} r={10} /></Svg>;

const map = [['resident', Residential], ['home', Residential], ['commercial', Commercial], ['industr', Industrial], ['on-grid', OnGrid], ['on grid', OnGrid], ['ongrid', OnGrid], ['off-grid', OffGrid], ['off grid', OffGrid], ['offgrid', OffGrid], ['hybrid', Hybrid]];

// Picks an animated icon from the service title; falls back to a spinning sun
export default function ServiceIcon({ title = '' }) {
    const rm = useReducedMotion(); const t = title.toLowerCase();
    const Icon = map.find(([k]) => t.includes(k))?.[1] ?? Generic;
    return <Icon rm={rm} />;
}