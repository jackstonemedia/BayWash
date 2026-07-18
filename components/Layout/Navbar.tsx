"use client";
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Link from 'next/link';
import { Menu, X } from 'lucide-react';

const navLinks = [
  { href: '/', label: 'Home' },
  { href: '/portfolio', label: 'Portfolio' },
  { href: '/residential', label: 'Residential' },
  { href: '/commercial', label: 'Commercial' },
  { href: '/faq', label: 'FAQ' },
  { href: '/blog', label: 'Blog' },
];

const Navbar: React.FC = () => {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-sm shadow-sm border-b border-slate-200"
    >
      {/* ── Main bar ─────────────────────────────────────────── */}
      <div className="w-full px-6 h-16 flex items-center justify-between">

        {/* Logo — left edge */}
        <Link href="/" className="flex items-center h-full py-2 shrink-0">
          <img
            src="https://res.cloudinary.com/dbdrkehcp/image/upload/v1783603884/image1_boldb2.png"
            alt="BayWash Logo"
            className="h-full w-auto object-contain"
          />
        </Link>

        {/* Desktop nav — right edge */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map(({ href, label }) => (
            <Link
              key={href}
              href={href}
              className="text-sm font-bold text-slate-700 hover:text-blue-600 transition-colors uppercase tracking-wide"
            >
              {label}
            </Link>
          ))}
          <a
            href="tel:+14084556504"
            className="text-sm font-bold text-white bg-slate-900 px-5 py-2.5 rounded-md hover:bg-slate-800 transition-colors uppercase tracking-wide"
          >
            Call Us
          </a>
        </div>

        {/* Mobile hamburger — right edge */}
        <button
          onClick={() => setMobileOpen((o) => !o)}
          className="md:hidden p-2 rounded-md text-slate-700 hover:bg-slate-100 transition-colors"
          aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
        >
          {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* ── Mobile dropdown ───────────────────────────────────── */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2, ease: 'easeInOut' }}
            className="md:hidden overflow-hidden border-t border-slate-200 bg-white"
          >
            <div className="flex flex-col px-6 py-4 gap-1">
              {navLinks.map(({ href, label }) => (
                <Link
                  key={href}
                  href={href}
                  onClick={() => setMobileOpen(false)}
                  className="text-sm font-bold text-slate-700 hover:text-blue-600 py-3 border-b border-slate-100 last:border-none uppercase tracking-wide transition-colors"
                >
                  {label}
                </Link>
              ))}
              <a
                href="tel:+14084556504"
                onClick={() => setMobileOpen(false)}
                className="mt-3 text-center text-sm font-bold text-white bg-slate-900 px-5 py-3 rounded-md hover:bg-slate-800 transition-colors uppercase tracking-wide"
              >
                Call Us — (408) 455-6504
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
};

export default Navbar;
