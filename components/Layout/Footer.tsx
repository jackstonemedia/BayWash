"use client";
import React from 'react';
import Link from 'next/link';
import { Droplets, Facebook, Instagram, Twitter } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-slate-900 pt-16 pb-8 border-t border-slate-800 relative z-10">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">

          {/* Brand */}
          <div className="col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <div className="bg-blue-600 p-1.5 rounded-lg">
                <Droplets className="w-5 h-5 text-white" />
              </div>
              <span className="text-xl font-black tracking-tighter text-white">
                BAYWASH<span className="text-blue-400">EXTERIOR</span>
              </span>
            </div>
            <p className="text-slate-400 max-w-xs mb-6 font-medium text-sm leading-relaxed">
              Professional exterior cleaning for homes and businesses across the South Bay. Licensed, insured, eco-friendly.
            </p>
            <div className="flex gap-4 mb-5">
              <a href="#" aria-label="Facebook" className="text-slate-400 hover:text-white transition-colors"><Facebook className="w-5 h-5" /></a>
              <a href="#" aria-label="Instagram" className="text-slate-400 hover:text-white transition-colors"><Instagram className="w-5 h-5" /></a>
              <a href="#" aria-label="Twitter" className="text-slate-400 hover:text-white transition-colors"><Twitter className="w-5 h-5" /></a>
            </div>
            <a href="tel:+14084556504" className="text-white font-bold text-sm hover:text-blue-400 transition-colors">
              (408) 455-6504
            </a>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-white font-bold mb-4 uppercase tracking-wide text-sm">Services</h4>
            <ul className="space-y-2.5 text-sm font-medium">
              <li><Link href="/blog/house-washing-san-jose" className="text-slate-400 hover:text-white transition-colors">House Washing</Link></li>
              <li><Link href="/blog/roof-cleaning" className="text-slate-400 hover:text-white transition-colors">Roof Cleaning</Link></li>
              <li><Link href="/blog/driveway-cleaning" className="text-slate-400 hover:text-white transition-colors">Driveway & Concrete</Link></li>
              <li><Link href="/blog/commercial-pressure-washing" className="text-slate-400 hover:text-white transition-colors">Commercial Washing</Link></li>
              <li><Link href="/blog/soft-washing-explained" className="text-slate-400 hover:text-white transition-colors">Soft Washing</Link></li>
              <li><Link href="/blog/deck-cleaning" className="text-slate-400 hover:text-white transition-colors">Deck & Fence</Link></li>
              <li><Link href="/blog/gutter-brightening" className="text-slate-400 hover:text-white transition-colors">Gutter Brightening</Link></li>
            </ul>
          </div>

          {/* Locations */}
          <div>
            <h4 className="text-white font-bold mb-4 uppercase tracking-wide text-sm">Locations</h4>
            <ul className="space-y-2.5 text-sm font-medium">
              <li><Link href="/house-washing-san-jose" className="text-slate-400 hover:text-white transition-colors">San Jose</Link></li>
              <li><Link href="/pressure-washing-santa-clara" className="text-slate-400 hover:text-white transition-colors">Santa Clara</Link></li>
              <li><Link href="/roof-cleaning-sunnyvale" className="text-slate-400 hover:text-white transition-colors">Sunnyvale</Link></li>
              <li><Link href="/house-washing-cupertino" className="text-slate-400 hover:text-white transition-colors">Cupertino</Link></li>
              <li><Link href="/pressure-washing-campbell" className="text-slate-400 hover:text-white transition-colors">Campbell</Link></li>
              <li><Link href="/pressure-washing-los-gatos" className="text-slate-400 hover:text-white transition-colors">Los Gatos</Link></li>
              <li><Link href="/pressure-washing-mountain-view" className="text-slate-400 hover:text-white transition-colors">Mountain View</Link></li>
              <li><Link href="/pressure-washing-palo-alto" className="text-slate-400 hover:text-white transition-colors">Palo Alto</Link></li>
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h4 className="text-white font-bold mb-4 uppercase tracking-wide text-sm">Resources</h4>
            <ul className="space-y-2.5 text-sm font-medium">
              <li><Link href="/blog" className="text-slate-400 hover:text-white transition-colors">All Guides</Link></li>
              <li><Link href="/faq" className="text-slate-400 hover:text-white transition-colors">FAQ</Link></li>
              <li><Link href="/blog/before-after-showcase" className="text-slate-400 hover:text-white transition-colors">Before & After</Link></li>
              <li><Link href="/blog/seasonal-cleaning-guide" className="text-slate-400 hover:text-white transition-colors">Seasonal Guide</Link></li>
              <li><Link href="/blog/commercial-property-maintenance" className="text-slate-400 hover:text-white transition-colors">HOA & Property Mgrs</Link></li>
              <li><Link href="/residential" className="text-slate-400 hover:text-white transition-colors">Residential Services</Link></li>
              <li><Link href="/commercial" className="text-slate-400 hover:text-white transition-colors">Commercial Services</Link></li>
            </ul>
          </div>

        </div>

        <div className="border-t border-slate-800 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-slate-500 text-sm font-medium">
          <p>&copy; {new Date().getFullYear()} BayWash Exterior. All rights reserved.</p>
          <p className="text-slate-600">Licensed & Insured · San Jose, CA</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
