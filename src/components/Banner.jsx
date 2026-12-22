'use client';

import { motion } from 'framer-motion';
import { useState } from 'react';
import HeroBackground from '@/components/HeroBackground';

const categories = ['Category', 'Engineering', 'Design', 'Product', 'Marketing', 'Data & AI'];
const trustedTeams = ['circle', 'triangle', 'letter', 'github', 'gear'];

const fadeUp = {
  hidden: { opacity: 0, y: 16 },
  show: (i) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, delay: i * 0.1, ease: 'easeOut' },
  }),
};

const Banner = () => {
  const [query, setQuery] = useState('');
  const [location, setLocation] = useState('');
  const [category, setCategory] = useState(categories[0]);

  const handleSearch = (e) => {
    e.preventDefault();
    // TODO: /jobs?query=...&location=...&category=... e redirect koro
  };

  return (
    <section className="relative isolate flex min-h-[calc(100vh-6rem)] w-full items-center overflow-hidden bg-slate-950 text-slate-50">
      <HeroBackground />

      <div className="mx-auto flex w-full max-w-4xl flex-col items-center px-6 pb-20 pt-10 text-center">
        {/* Badge */}
        <motion.span
          custom={0}
          initial="hidden"
          animate="show"
          variants={fadeUp}
          className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-3.5 py-1 text-xs text-slate-300 backdrop-blur-md"
        >
          <svg className="h-3 w-3 text-indigo-300" fill="currentColor" viewBox="0 0 24 24">
            <path d="M12 2l2.4 6.6L21 11l-6.6 2.4L12 20l-2.4-6.6L3 11l6.6-2.4z" />
          </svg>
          Powered by Smart Recruitment
        </motion.span>

        {/* Heading */}
        <motion.h1
          custom={1}
          initial="hidden"
          animate="show"
          variants={fadeUp}
          className="mt-6 text-5xl font-semibold leading-[1.05] tracking-tight md:text-7xl"
        >
          Find Your Next
          <span className="block bg-gradient-to-r from-indigo-300 via-blue-300 to-cyan-200 bg-clip-text pb-1 text-transparent">
            Career Move
          </span>
        </motion.h1>

        <motion.p
          custom={2}
          initial="hidden"
          animate="show"
          variants={fadeUp}
          className="mt-5 max-w-xl text-base leading-relaxed text-slate-400"
        >
          HireLoop connects top talent with fast-growing companies. Discover jobs, track
          applications, and accelerate your hiring journey.
        </motion.p>

        {/* Search */}
        <motion.form
          custom={3}
          initial="hidden"
          animate="show"
          variants={fadeUp}
          onSubmit={handleSearch}
          className="mt-10 w-full rounded-2xl border border-white/10 bg-white/[0.03] p-1.5 shadow-2xl shadow-black/40 backdrop-blur-md"
        >
          <div className="flex flex-col gap-1.5 md:flex-row">
            <div className="relative flex-1">
              <SearchIcon className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Job title, keywords..."
                className="h-11 w-full rounded-xl border border-white/10 bg-white/[0.04] pl-9 pr-3 text-sm text-slate-50 placeholder:text-slate-500 transition-colors focus:border-indigo-500/60 focus:outline-none"
              />
            </div>

            <div className="relative flex-1">
              <PinIcon className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500" />
              <input
                type="text"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                placeholder="Remote / City, Country..."
                className="h-11 w-full rounded-xl border border-white/10 bg-white/[0.04] pl-9 pr-3 text-sm text-slate-50 placeholder:text-slate-500 transition-colors focus:border-indigo-500/60 focus:outline-none"
              />
            </div>

            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="h-11 rounded-xl border border-white/10 bg-white/[0.04] px-3 text-sm text-slate-300 focus:border-indigo-500/60 focus:outline-none md:w-40"
            >
              {categories.map((c) => (
                <option key={c} value={c} className="bg-slate-950">
                  {c}
                </option>
              ))}
            </select>

            <button
              type="submit"
              className="h-11 shrink-0 rounded-xl bg-slate-50 px-5 text-sm font-medium text-slate-950 transition-colors hover:bg-white"
            >
              Search Jobs →
            </button>
          </div>
        </motion.form>

        {/* Trust row */}
        <motion.div
          custom={4}
          initial="hidden"
          animate="show"
          variants={fadeUp}
          className="mt-10 flex flex-col items-center gap-4"
        >
          <p className="text-xs text-slate-500">
            Trusted by <span className="font-mono text-slate-300">5,000+</span> top teams
          </p>
          <div className="flex items-center gap-7 text-slate-500">
            {trustedTeams.map((name) => (
              <TrustIcon key={name} name={name} />
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

const TrustIcon = ({ name }) => {
  const common = 'h-5 w-5 fill-current';
  if (name === 'circle')
    return (
      <svg className={common} viewBox="0 0 24 24">
        <path d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zm0 3a7 7 0 1 1 0 14 7 7 0 0 1 0-14z" />
      </svg>
    );
  if (name === 'triangle')
    return (
      <svg className={common} viewBox="0 0 24 24">
        <path d="M12 4l9 16H3z" />
      </svg>
    );
  if (name === 'letter')
    return (
      <svg className={common} viewBox="0 0 24 24">
        <path d="M17 6c-.6-1.2-2-2-4-2-2.8 0-4.5 1.4-4.5 3.4 0 4.6 9 2.6 9 7.4 0 2.2-2 3.6-4.7 3.6-2.2 0-3.8-.9-4.5-2.3l1.7-1c.5.9 1.6 1.5 2.9 1.5 1.5 0 2.6-.6 2.6-1.7 0-2.6-9-.8-9-7.2C5.5 4.6 7.5 3 10.5 3c2.1 0 3.6.8 4.4 2.1z" />
      </svg>
    );
  if (name === 'github')
    return (
      <svg className={common} viewBox="0 0 24 24">
        <path d="M12 2a10 10 0 0 0-3.16 19.49c.5.09.68-.22.68-.48v-1.7c-2.78.6-3.37-1.34-3.37-1.34-.45-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.61.07-.61 1 .07 1.53 1.03 1.53 1.03.89 1.53 2.34 1.09 2.91.83.09-.65.35-1.09.63-1.34-2.22-.25-4.55-1.11-4.55-4.94 0-1.09.39-1.98 1.03-2.68-.1-.25-.45-1.27.1-2.64 0 0 .84-.27 2.75 1.02a9.56 9.56 0 0 1 5 0c1.91-1.29 2.75-1.02 2.75-1.02.55 1.37.2 2.39.1 2.64.64.7 1.03 1.59 1.03 2.68 0 3.84-2.34 4.68-4.57 4.93.36.31.68.92.68 1.85v2.74c0 .27.18.58.69.48A10 10 0 0 0 12 2z" />
      </svg>
    );
  return (
    <svg className={common} viewBox="0 0 24 24">
      <path d="M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8zm9 4l-2.2-.5-.8-1.9 1.4-1.8-1.9-1.9-1.8 1.4-1.9-.8L14 3h-4l-.5 2.2-1.9.8-1.8-1.4-1.9 1.9 1.4 1.8-.8 1.9L3 12v4l2.2.5.8 1.9-1.4 1.8 1.9 1.9 1.8-1.4 1.9.8L10 21h4l.5-2.2 1.9-.8 1.8 1.4 1.9-1.9-1.4-1.8.8-1.9L21 16z" />
    </svg>
  );
};

const SearchIcon = ({ className }) => (
  <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-4.35-4.35M11 18a7 7 0 1 1 0-14 7 7 0 0 1 0 14z" />
  </svg>
);

const PinIcon = ({ className }) => (
  <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M17.66 16.66L12 22l-5.66-5.34a8 8 0 1 1 11.32 0zM12 13a3 3 0 1 0 0-6 3 3 0 0 0 0 6z" />
  </svg>
);

export default Banner;