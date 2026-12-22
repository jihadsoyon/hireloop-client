'use client';

import { motion, useMotionValue, useReducedMotion, useSpring } from 'framer-motion';
import { useEffect, useRef } from 'react';

const microEvents = [
  {
    title: 'Application Shortlisted',
    meta: 'Product Designer',
    position: 'left-[9%] top-[24%] w-60',
    duration: 9,
    delay: 0,
    icon: 'check',
  },
  {
    title: 'Senior React Dev',
    meta: 'Remote · $120k - $160k',
    position: 'right-[9%] top-[36%] w-64',
    duration: 10,
    delay: 0.8,
    icon: 'spark',
  },
  {
    title: 'Offer Accepted',
    meta: 'Software Eng',
    position: 'right-[11%] bottom-[16%] w-56',
    duration: 11,
    delay: 1.6,
    icon: 'spark',
  },
];

const MicroCard = ({ item, reduce }) => (
  <motion.div
    initial={{ opacity: 0, y: 16 }}
    animate={{ opacity: 1, y: reduce ? 0 : [0, -10, 0] }}
    transition={{
      opacity: { duration: 1, delay: item.delay },
      y: reduce
        ? undefined
        : { duration: item.duration, repeat: Infinity, ease: 'easeInOut', delay: item.delay },
    }}
    className={`absolute hidden md:block ${item.position}`}
  >
    <div className="flex items-center gap-3 rounded-xl border border-white/10 bg-slate-900/70 px-3.5 py-2.5 shadow-2xl shadow-black/40 backdrop-blur-md">
      <span className="flex h-7 w-7 items-center justify-center rounded-md border border-white/10 bg-white/[0.04] text-cyan-300">
        {item.icon === 'check' ? (
          <svg className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.4}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
          </svg>
        ) : (
          <svg className="h-3.5 w-3.5" fill="currentColor" viewBox="0 0 24 24">
            <path d="M12 2l2.4 6.6L21 11l-6.6 2.4L12 20l-2.4-6.6L3 11l6.6-2.4z" />
          </svg>
        )}
      </span>
      <div>
        <p className="text-xs font-medium text-slate-100">{item.title}</p>
        <p className="mt-0.5 text-[11px] text-slate-400">{item.meta}</p>
      </div>
    </div>
  </motion.div>
);

const HeroBackground = () => {
  const ref = useRef(null);
  const reduce = useReducedMotion();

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
    <div ref={ref} aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 overflow-hidden bg-slate-950">
      {/* Dot grid, edge e fade */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_1px_1px,rgba(148,163,184,0.18)_1px,transparent_0)] [background-size:24px_24px] [mask-image:radial-gradient(ellipse_at_center,black_40%,transparent_80%)]" />

      {/* Ambient glows: left indigo, right cyan */}
      <div className="absolute left-[8%] top-[30%] h-96 w-96 rounded-full bg-indigo-600/20 blur-[120px]" />
      <div className="absolute right-[10%] top-[45%] h-96 w-96 rounded-full bg-cyan-500/10 blur-[120px]" />

      {/* Cursor spotlight */}
      <motion.div
        style={{ x, y, left: -300, top: -300 }}
        className="absolute h-[600px] w-[600px] rounded-full bg-[radial-gradient(circle,rgba(99,102,241,0.15)_0%,rgba(6,182,212,0.10)_40%,transparent_70%)] blur-2xl"
      />

      {microEvents.map((item) => (
        <MicroCard key={item.title} item={item} reduce={reduce} />
      ))}

      {/* Bottom fade */}
      <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-slate-950 to-transparent" />
    </div>
  );
};

export default HeroBackground;