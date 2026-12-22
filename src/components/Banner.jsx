'use client';

import { motion } from 'framer-motion';
import { useState } from 'react';
import HeroBackground from '@/components/HeroBackground';

const categories = ['All categories', 'Engineering', 'Design', 'Product', 'Marketing', 'Data & AI'];
const trustedTeams = ['Northwind', 'Lumen', 'Acme', 'Vertex', 'Orbit'];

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
    <section className="relative isolate w-full overflow-hidden bg-slate-950 text-slate-50">
      <HeroBackground />

      <div className="mx-auto flex max-w-4xl flex-col items-center px-6 pb-24 pt-20 text-center">
        {/* Badge */}
        <motion.span
          custom={0}
          initial="hidden"
          animate="show"
          variants={fadeUp}
          className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-3 py-1 text-xs text-slate-400 backdrop-blur-md"
        >
          <span className="text-cyan-400">✦</span>
          Powered by smart recruitment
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
          <span className="block bg-gradient-to-r from-indigo-400 via-indigo-300 to-cyan-300 bg-clip-text text-transparent">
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
          className="mt-10 w-full rounded-2xl border border-white/10 bg-white/[0.03] p-2 shadow-2xl shadow-black/40 backdrop-blur-md transition-colors hover:border-indigo-500/40"
        >
          <div className="flex flex-col gap-2 md:flex-row">
            <div className="relative flex-1">
              <SearchIcon className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Job title, keywords..."
                className="h-11 w-full rounded-xl border border-white/10 bg-slate-900/50 pl-9 pr-3 text-sm text-slate-50 placeholder:text-slate-500 focus:border-indigo-500/60 focus:outline-none"
              />
            </div>

            <div className="relative flex-1">
              <PinIcon className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500" />
              <input
                type="text"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                placeholder="Remote / City, Country..."
                className="h-11 w-full rounded-xl border border-white/10 bg-slate-900/50 pl-9 pr-3 text-sm text-slate-50 placeholder:text-slate-500 focus:border-indigo-500/60 focus:outline-none"
              />
            </div>

            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="h-11 rounded-xl border border-white/10 bg-slate-900/50 px-3 text-sm text-slate-300 focus:border-indigo-500/60 focus:outline-none md:w-44"
            >
              {categories.map((c) => (
                <option key={c} value={c} className="bg-slate-950">
                  {c}
                </option>
              ))}
            </select>

            <button
              type="submit"
              className="h-11 shrink-0 rounded-xl bg-indigo-600 px-5 text-sm font-medium text-white shadow-md shadow-indigo-600/25 transition-colors hover:bg-indigo-500"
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
          className="mt-12 flex flex-col items-center gap-4"
        >
          <p className="text-xs text-slate-500">
            Trusted by <span className="font-mono text-slate-300">5,000+</span> top teams
          </p>
          <div className="flex flex-wrap items-center justify-center gap-x-8 gap-y-2">
            {trustedTeams.map((team) => (
              <span key={team} className="text-sm font-semibold tracking-tight text-slate-600">
                {team}
              </span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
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