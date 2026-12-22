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
  const [isScrolled, setIsScrolled] = useState(false);
  const [isHidden, setIsHidden] = useState(false);
  const lastScrollY = useRef(0);

  // Scroll down hole hide, scroll up hole show
  useEffect(() => {
    lastScrollY.current = window.scrollY;
    let ticking = false;

    const update = () => {
      const currentY = window.scrollY;
      const diff = currentY - lastScrollY.current;

      setIsScrolled(currentY > 10);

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

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const closeMenu = () => setIsOpen(false);
  const shouldHide = isHidden && !isOpen;

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 px-4 py-4 transition-transform duration-300 ease-out sm:px-6 ${
        shouldHide ? '-translate-y-full' : 'translate-y-0'
      }`}
    >
      <nav
        className={`mx-auto flex max-w-6xl items-center justify-between rounded-xl border px-4 py-2.5 transition-all duration-300 ${
          isScrolled
            ? 'border-white/10 bg-slate-950/80 shadow-lg shadow-black/40 backdrop-blur-xl'
            : 'border-transparent bg-transparent'
        }`}
      >
        {/* Logo */}
        <Link href="/" className="flex items-center">
          <Image src="/images/logo.png" width={96} height={32} alt="HireLoop logo" priority />
        </Link>

        {/* Desktop links */}
        <ul className="hidden items-center gap-7 md:flex">
          {navLinks.map((link) => (
            <li key={link.href}>
              <Link
                href={link.href}
                className="text-sm text-slate-400 transition-colors hover:text-slate-50"
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>

        {/* Desktop actions */}
        <div className="hidden items-center gap-2 md:flex">
          <Link
            href="/signin"
            className="rounded-lg border border-white/10 bg-white/[0.03] px-3.5 py-1.5 text-sm text-slate-300 transition-colors hover:border-indigo-500/40 hover:text-slate-50"
          >
            Sign In
          </Link>
          <Link
            href="/post-job"
            className="rounded-lg bg-indigo-600 px-3.5 py-1.5 text-sm font-medium text-white shadow-md shadow-indigo-600/20 transition-colors hover:bg-indigo-500"
          >
            Post a Job
          </Link>
        </div>

        {/* Mobile toggle */}
        <button
          type="button"
          onClick={() => setIsOpen((prev) => !prev)}
          aria-label="Toggle menu"
          aria-expanded={isOpen}
          className="flex h-9 w-9 items-center justify-center rounded-lg text-slate-300 transition-colors hover:bg-white/5 md:hidden"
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
        <div className="mx-auto mt-2 max-w-6xl rounded-xl border border-white/10 bg-slate-950/95 p-5 backdrop-blur-xl md:hidden">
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

          <div className="my-4 h-px bg-white/10" />

          <div className="flex flex-col gap-2">
            <Link
              href="/signin"
              onClick={closeMenu}
              className="rounded-lg border border-white/10 py-2 text-center text-sm text-slate-300"
            >
              Sign In
            </Link>
            <Link
              href="/post-job"
              onClick={closeMenu}
              className="rounded-lg bg-indigo-600 py-2 text-center text-sm font-medium text-white"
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