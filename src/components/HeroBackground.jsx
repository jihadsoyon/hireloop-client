'use client';

import { motion, useMotionValue, useReducedMotion, useSpring } from 'framer-motion';
import { useEffect, useRef } from 'react';

const microEvents = [
  {
    title: 'Application Shortlisted',
    meta: 'Senior React Dev • Remote',
    tone: 'bg-emerald-400',
    position: 'left-[6%] top-[20%] w-64',
    blur: 'blur-[1.5px]',
    scale: 0.92,
    duration: 8,
    delay: 0,
  },
  {
    title: 'Interview Scheduled',
    meta: 'Product Designer • Hybrid',
    tone: 'bg-cyan-400',
    position: 'right-[7%] top-[32%] w-72',
    blur: 'blur-[2.5px]',
    scale: 1.04,
    duration: 9.5,
    delay: 1.2,
  },
  {
    title: 'Offer Accepted',
    meta: 'AI Engineer • Berlin',
    tone: 'bg-indigo-400',
    position: 'left-[18%] bottom-[14%] w-60',
    blur: 'blur-[1px]',
    scale: 0.98,
    duration: 11,
    delay: 2.4,
  },
];

const MicroCard = ({ item, reduce }) => (
  <motion.div
    initial={{ opacity: 0, y: 24 }}
    animate={{ opacity: 0.45, y: reduce ? 0 : [0, -16, 0] }}
    transition={{
      opacity: { duration: 1.4, delay: item.delay },
      y: reduce
        ? undefined
        : { duration: item.duration, repeat: Infinity, ease: 'easeInOut', delay: item.delay },
    }}
    style={{ scale: item.scale }}
    className={`absolute hidden md:block ${item.position} ${item.blur}`}
  >
    <div className="rounded-2xl border border-white/10 bg-white/[0.06] p-4 shadow-2xl shadow-black/40 backdrop-blur-xl">
      <div className="flex items-center gap-2">
        <span className={`h-2 w-2 rounded-full ${item.tone}`} />
        <span className="text-[11px] uppercase tracking-[0.18em] text-slate-400">Live event</span>
      </div>
      <p className="mt-3 text-sm font-medium text-slate-100">{item.title}</p>
      <p className="mt-1 text-xs text-slate-400">{item.meta}</p>
    </div>
  </motion.div>
);

const HeroBackground = () => {
  const ref = useRef(null);
  const reduce = useReducedMotion();

  // Raw cursor position, then spring diye smooth kora
  const mx = useMotionValue(-1000);
  const my = useMotionValue(-1000);
  const x = useSpring(mx, { stiffness: 90, damping: 22, mass: 0.6 });
  const y = useSpring(my, { stiffness: 90, damping: 22, mass: 0.6 });

  useEffect(() => {
    const hero = ref.current?.parentElement;
    if (!hero || reduce) return;

    const handleMove = (e) => {
      const rect = hero.getBoundingClientRect();
      mx.set(e.clientX - rect.left);
      my.set(e.clientY - rect.top);
    };

    hero.addEventListener('pointermove', handleMove, { passive: true });
    return () => hero.removeEventListener('pointermove', handleMove);
  }, [mx, my, reduce]);

  return (
    <div
      ref={ref}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 -z-10 overflow-hidden bg-slate-950"
    >
      {/* Dot grid, edge e fade hoye jay */}
      <div
        className="absolute inset-0 bg-[radial-gradient(circle_at_1px_1px,rgba(148,163,184,0.22)_1px,transparent_0)] [background-size:28px_28px] [mask-image:radial-gradient(ellipse_at_center,black_35%,transparent_80%)]"
      />

      {/* Cursor spotlight: indigo-500/15 + cyan-500/10 */}
      <motion.div
        style={{ x, y, left: -300, top: -300 }}
        className="absolute h-[600px] w-[600px] rounded-full bg-[radial-gradient(circle,rgba(99,102,241,0.15)_0%,rgba(6,182,212,0.10)_40%,transparent_70%)] blur-2xl"
      />

      {/* Floating micro-event cards */}
      {microEvents.map((item) => (
        <MicroCard key={item.title} item={item} reduce={reduce} />
      ))}

      {/* Bottom fade, content er niche readable rakhe */}
      <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-slate-950 to-transparent" />
    </div>
  );
};

export default HeroBackground;