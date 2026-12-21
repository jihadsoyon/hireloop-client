'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';

const navLinks = [
  { label: 'Browse Jobs', href: '/jobs' },
  { label: 'Company', href: '/company' },
  { label: 'Pricing', href: '/pricing' },
];

const HIDE_AFTER = 80; // ei pixel er pore scroll korle navbar hide hobe
const SCROLL_THRESHOLD = 5; // chhoto jitter ignore korar jonno

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [isHidden, setIsHidden] = useState(false);
  const lastScrollY = useRef(0);

  useEffect(() => {
    lastScrollY.current = window.scrollY;
    let ticking = false;

    const updateNavbar = () => {
      const currentY = window.scrollY;
      const diff = currentY - lastScrollY.current;

      setIsScrolled(currentY > 10);

      if (currentY < HIDE_AFTER) {
        // Page er ekdom uporer dike thakle navbar sobsomoy dekhabe
        setIsHidden(false);
      } else if (Math.abs(diff) > SCROLL_THRESHOLD) {
        // Niche scroll korle hide, uporer dike scroll korle show
        setIsHidden(diff > 0);
        lastScrollY.current = currentY;
      }

      ticking = false;
    };

    const handleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(updateNavbar);
        ticking = true;
      }
    };

    updateNavbar();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const closeMenu = () => setIsOpen(false);

  // Mobile menu khola thakle navbar hide hobe na
  const shouldHide = isHidden && !isOpen;

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 px-4 py-4 transition-transform duration-300 ease-out sm:px-6 ${
        shouldHide ? '-translate-y-full' : 'translate-y-0'
      }`}
    >
      <nav
        className={`mx-auto flex max-w-6xl items-center justify-between rounded-2xl border px-5 py-3 transition-all duration-300 ${
          isScrolled
            ? 'border-white/10 bg-black/70 shadow-lg shadow-indigo-500/10 backdrop-blur-xl'
            : 'border-white/5 bg-black/40 backdrop-blur-md'
        }`}
      >
        {/* Logo */}
            <Link href="/" className="text-xl font-bold tracking-tight text-white">
            <Image src={'/images/logo.png'} width={100} height={200} alt='hireloop logo'/>
            </Link>

        {/* Desktop links */}
        <div className="hidden items-center gap-8 md:flex">
          <ul className="flex items-center gap-6">
            {navLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="text-sm text-zinc-300 transition-colors hover:text-white"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>

          <div className="h-5 w-px bg-white/10" />

          <Link
            href="/signin"
            className="text-sm font-medium text-indigo-400 transition-colors hover:text-indigo-300"
          >
            Sign In
          </Link>

          <Link
            href="/get-started"
            className="rounded-lg bg-indigo-600 px-4 py-2 text-sm font-medium text-white shadow-md shadow-indigo-600/30 transition-all hover:bg-indigo-500 hover:shadow-indigo-500/40"
          >
            Get Started
          </Link>
        </div>

        {/* Mobile menu button */}
        <button
          type="button"
          onClick={() => setIsOpen((prev) => !prev)}
          aria-label="Toggle menu"
          aria-expanded={isOpen}
          className="flex h-9 w-9 items-center justify-center rounded-lg text-white transition-colors hover:bg-white/10 md:hidden"
        >
          {isOpen ? (
            <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
            </svg>
          ) : (
            <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          )}
        </button>
      </nav>

      {/* Mobile dropdown */}
      {isOpen && (
        <div className="mx-auto mt-2 max-w-6xl rounded-2xl border border-white/10 bg-black/90 p-5 backdrop-blur-xl md:hidden">
          <ul className="flex flex-col gap-4">
            {navLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  onClick={closeMenu}
                  className="block text-zinc-300 transition-colors hover:text-white"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>

          <div className="my-4 h-px bg-white/10" />

          <div className="flex flex-col gap-3">
            <Link
              href="/signin"
              onClick={closeMenu}
              className="text-center text-sm font-medium text-indigo-400"
            >
              Sign In
            </Link>
            <Link
              href="/get-started"
              onClick={closeMenu}
              className="rounded-lg bg-indigo-600 py-2 text-center text-sm font-medium text-white hover:bg-indigo-500"
            >
              Get Started
            </Link>
          </div>
        </div>
      )}
    </header>
  );
};

export default Navbar;