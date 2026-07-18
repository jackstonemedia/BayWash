"use client";
import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Link from 'next/link';
import { Menu, X, ChevronDown } from 'lucide-react';

const GUIDES = [
  { label: 'House Washing Guide', href: '/blog/house-washing-san-jose' },
  { label: 'Roof Cleaning Guide', href: '/blog/roof-cleaning' },
  { label: 'Driveway Cleaning', href: '/blog/driveway-cleaning' },
  { label: 'Commercial Washing', href: '/blog/commercial-pressure-washing' },
  { label: 'Soft Washing Explained', href: '/blog/soft-washing-explained' },
  { label: 'Concrete Cleaning', href: '/blog/concrete-cleaning' },
  { label: 'Deck Cleaning', href: '/blog/deck-cleaning' },
  { label: 'Fence Cleaning', href: '/blog/fence-cleaning' },
  { label: 'Gutter Brightening', href: '/blog/gutter-brightening' },
  { label: 'Seasonal Guide', href: '/blog/seasonal-cleaning-guide' },
];

const LOCATIONS = [
  { label: 'San Jose', href: '/house-washing-san-jose' },
  { label: 'Santa Clara', href: '/pressure-washing-santa-clara' },
  { label: 'Sunnyvale', href: '/roof-cleaning-sunnyvale' },
  { label: 'Cupertino', href: '/house-washing-cupertino' },
  { label: 'Campbell', href: '/pressure-washing-campbell' },
  { label: 'Milpitas', href: '/pressure-washing-milpitas' },
  { label: 'Los Gatos', href: '/pressure-washing-los-gatos' },
  { label: 'Saratoga', href: '/pressure-washing-saratoga' },
  { label: 'Mountain View', href: '/pressure-washing-mountain-view' },
  { label: 'Palo Alto', href: '/pressure-washing-palo-alto' },
  { label: 'Fremont', href: '/pressure-washing-fremont' },
  { label: 'Los Altos', href: '/pressure-washing-los-altos' },
];

const NAV_TOP = [
  { href: '/', label: 'Home' },
  { href: '/residential', label: 'Residential' },
  { href: '/commercial', label: 'Commercial' },
  { href: '/portfolio', label: 'Portfolio' },
  { href: '/faq', label: 'FAQ' },
];

function DropdownMenu({
  label,
  items,
}: {
  label: string;
  items: { label: string; href: string }[];
}) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, []);

  return (
    <div ref={ref} className="relative">
      <button
        onClick={() => setOpen((o) => !o)}
        className="flex items-center gap-1 text-sm font-bold text-slate-700 hover:text-blue-600 transition-colors uppercase tracking-wide"
      >
        {label}
        <motion.span animate={{ rotate: open ? 180 : 0 }} transition={{ duration: 0.18 }}>
          <ChevronDown className="w-3.5 h-3.5" />
        </motion.span>
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 6 }}
            transition={{ duration: 0.15 }}
            className="absolute top-full left-0 mt-2 bg-white border border-slate-200 shadow-xl rounded-2xl py-2 min-w-[200px] z-50 overflow-hidden"
          >
            {items.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="block px-4 py-2.5 text-sm font-semibold text-slate-700 hover:bg-blue-50 hover:text-blue-700 transition-colors"
              >
                {item.label}
              </Link>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

const Navbar: React.FC = () => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileSection, setMobileSection] = useState<'guides' | 'locations' | null>(null);

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-sm shadow-sm border-b border-slate-200"
    >
      {/* Main bar */}
      <div className="w-full px-6 h-16 flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex items-center h-full py-2 shrink-0">
          <img
            src="https://res.cloudinary.com/dbdrkehcp/image/upload/v1783603884/image1_boldb2.png"
            alt="BayWash Exterior Logo"
            className="h-full w-auto object-contain"
          />
        </Link>

        {/* Desktop nav */}
        <div className="hidden md:flex items-center gap-6">
          {NAV_TOP.map(({ href, label }) => (
            <Link
              key={href}
              href={href}
              className="text-sm font-bold text-slate-700 hover:text-blue-600 transition-colors uppercase tracking-wide"
            >
              {label}
            </Link>
          ))}
          <DropdownMenu label="Guides" items={GUIDES} />
          <DropdownMenu label="Locations" items={LOCATIONS} />
          <a
            href="tel:+14084556504"
            className="text-sm font-bold text-white bg-slate-900 px-5 py-2.5 rounded-md hover:bg-blue-700 transition-colors uppercase tracking-wide"
          >
            Call Us
          </a>
        </div>

        {/* Mobile hamburger */}
        <button
          onClick={() => setMobileOpen((o) => !o)}
          className="md:hidden p-2 rounded-md text-slate-700 hover:bg-slate-100 transition-colors"
          aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
        >
          {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile dropdown */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2, ease: 'easeInOut' }}
            className="md:hidden overflow-hidden border-t border-slate-200 bg-white max-h-[80vh] overflow-y-auto"
          >
            <div className="flex flex-col px-6 py-4 gap-1">
              {NAV_TOP.map(({ href, label }) => (
                <Link
                  key={href}
                  href={href}
                  onClick={() => setMobileOpen(false)}
                  className="text-sm font-bold text-slate-700 hover:text-blue-600 py-3 border-b border-slate-100 last:border-none uppercase tracking-wide transition-colors"
                >
                  {label}
                </Link>
              ))}

              {/* Guides section */}
              <button
                onClick={() => setMobileSection(mobileSection === 'guides' ? null : 'guides')}
                className="flex items-center justify-between text-sm font-bold text-slate-700 py-3 border-b border-slate-100 uppercase tracking-wide"
              >
                Guides
                <motion.span animate={{ rotate: mobileSection === 'guides' ? 180 : 0 }}>
                  <ChevronDown className="w-4 h-4" />
                </motion.span>
              </button>
              <AnimatePresence>
                {mobileSection === 'guides' && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    className="overflow-hidden"
                  >
                    {GUIDES.map((item) => (
                      <Link
                        key={item.href}
                        href={item.href}
                        onClick={() => setMobileOpen(false)}
                        className="block pl-4 py-2.5 text-sm font-semibold text-slate-600 hover:text-blue-600 border-b border-slate-50"
                      >
                        {item.label}
                      </Link>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Locations section */}
              <button
                onClick={() => setMobileSection(mobileSection === 'locations' ? null : 'locations')}
                className="flex items-center justify-between text-sm font-bold text-slate-700 py-3 border-b border-slate-100 uppercase tracking-wide"
              >
                Locations
                <motion.span animate={{ rotate: mobileSection === 'locations' ? 180 : 0 }}>
                  <ChevronDown className="w-4 h-4" />
                </motion.span>
              </button>
              <AnimatePresence>
                {mobileSection === 'locations' && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    className="overflow-hidden"
                  >
                    {LOCATIONS.map((item) => (
                      <Link
                        key={item.href}
                        href={item.href}
                        onClick={() => setMobileOpen(false)}
                        className="block pl-4 py-2.5 text-sm font-semibold text-slate-600 hover:text-blue-600 border-b border-slate-50"
                      >
                        {item.label}
                      </Link>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>

              <a
                href="tel:+14084556504"
                onClick={() => setMobileOpen(false)}
                className="mt-3 text-center text-sm font-bold text-white bg-slate-900 px-5 py-3 rounded-md hover:bg-blue-700 transition-colors uppercase tracking-wide"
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
