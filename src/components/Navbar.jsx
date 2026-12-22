'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';

const navLinks = [
  { label: 'Browse Jobs', href: '/jobs' },
  { label: 'Companies', href: '/companies' },
  { label: 'Pricing', href: '/pricing' },
  { label: 'Resources', href: '/resources' },
];

const HIDE_AFTER = 80;
const SCROLL_THRESHOLD = 5;

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isHidden, setIsHidden] = useState(false);
  const lastScrollY = useRef(0);

  // Niche scroll korle hide, uporer dike scroll korle show
  useEffect(() => {
    let ticking = false;

    const update = () => {
      const currentY = window.scrollY;
      const diff = currentY - lastScrollY.current;

      if (currentY < HIDE_AFTER) {
        setIsHidden(false);
      } else if (Math.abs(diff) > SCROLL_THRESHOLD) {
        setIsHidden(diff > 0);
        lastScrollY.current = currentY;
      }
      ticking = false;
    };

    const onScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(update);
        ticking = true;
      }
    };

    lastScrollY.current = window.scrollY;
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const closeMenu = () => setIsOpen(false);

  // Mobile menu khola thakle navbar hide hobe na
  const shouldHide = isHidden && !isOpen;

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 border-b border-white/10 bg-slate-950/80 backdrop-blur-xl transition-transform duration-300 ease-out ${
        shouldHide ? '-translate-y-full' : 'translate-y-0'
      }`}
    >
      <nav className="mx-auto grid h-16 max-w-6xl grid-cols-[1fr_auto] items-center px-6 md:grid-cols-[1fr_auto_1fr]">
        {/* Logo */}
        <Link href="/" className="flex items-center justify-self-start">
          <Image src="/images/logo.png" width={96} height={32} alt="HireLoop logo" priority />
        </Link>

        {/* Center links */}
        <ul className="hidden items-center gap-8 md:flex">
          {navLinks.map((link) => (
            <li key={link.href}>
              <Link href={link.href} className="text-sm text-slate-400 transition-colors hover:text-slate-50">
                {link.label}
              </Link>
            </li>
          ))}
        </ul>

        {/* Right actions */}
        <div className="hidden items-center gap-2 justify-self-end md:flex">
          <Link
            href="/signin"
            className="rounded-lg border border-white/10 bg-white/[0.03] px-3.5 py-1.5 text-sm text-slate-200 transition-colors hover:border-indigo-500/40 hover:text-white"
          >
            Sign In
          </Link>
          <Link
            href="/post-job"
            className="rounded-lg bg-slate-50 px-3.5 py-1.5 text-sm font-medium text-slate-950 transition-colors hover:bg-white"
          >
            Post a Job
          </Link>
        </div>

        {/* Mobile toggle */}
        <button
          type="button"
          onClick={() => setIsOpen((prev) => !prev)}
          aria-label={isOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={isOpen}
          className="flex h-9 w-9 items-center justify-center justify-self-end rounded-lg text-slate-300 transition-colors hover:bg-white/5 md:hidden"
        >
          <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d={isOpen ? 'M6 18L18 6M6 6l12 12' : 'M4 6h16M4 12h16M4 18h16'}
            />
          </svg>
        </button>
      </nav>

      {/* Mobile dropdown */}
      {isOpen && (
        <div className="mx-auto max-w-6xl border-t border-white/10 px-6 pb-6 pt-5 md:hidden">
          <ul className="flex flex-col gap-4">
            {navLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  onClick={closeMenu}
                  className="block text-sm text-slate-400 transition-colors hover:text-slate-50"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
          <div className="mt-5 flex flex-col gap-2">
            <Link
              href="/signin"
              onClick={closeMenu}
              className="rounded-lg border border-white/10 py-2 text-center text-sm text-slate-200"
            >
              Sign In
            </Link>
            <Link
              href="/post-job"
              onClick={closeMenu}
              className="rounded-lg bg-slate-50 py-2 text-center text-sm font-medium text-slate-950"
            >
              Post a Job
            </Link>
          </div>
        </div>
      )}
    </header>
  );
};

export default Navbar;