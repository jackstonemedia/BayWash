import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight, BookOpen } from 'lucide-react';
import CitiesGrid from '../../components/Sections/CitiesGrid';
import QuoteForm from '../../components/Sections/QuoteForm';

export const metadata: Metadata = {
  title: 'Exterior Cleaning Resources & Guides | BayWash Exterior',
  description: 'Expert guides on house washing, roof cleaning, driveway pressure washing, soft washing, and more for Bay Area homeowners and property managers.',
};

const GUIDES = [
  {
    href: '/blog/house-washing-san-jose',
    title: 'The Complete Guide to House Washing in San Jose',
    description: 'Everything you need to know about safely cleaning your home\'s exterior — soft washing, frequency, what\'s included, and DIY vs. professional.',
    badge: 'Most Popular',
    badgeColor: 'bg-blue-600',
  },
  {
    href: '/blog/roof-cleaning',
    title: 'Roof Cleaning Guide: Algae, Moss & Black Streaks',
    description: 'Understand Gloeocapsa Magma, the soft wash process, and how to safely clean asphalt shingles, tile, and metal roofs.',
    badge: 'Top Guide',
    badgeColor: 'bg-emerald-600',
  },
  {
    href: '/blog/driveway-cleaning',
    title: 'Driveway & Concrete Pressure Washing Guide',
    description: 'Oil stains, tire marks, rust, moss — how professionals remove every type of stain from concrete driveways and surfaces.',
    badge: null,
    badgeColor: '',
  },
  {
    href: '/blog/commercial-pressure-washing',
    title: 'Commercial Pressure Washing: Complete Guide',
    description: 'Storefronts, parking lots, HOA communities, restaurants, and office buildings — what commercial exterior cleaning involves.',
    badge: null,
    badgeColor: '',
  },
  {
    href: '/blog/soft-washing-explained',
    title: 'What Is Soft Washing? Low-Pressure Cleaning Explained',
    description: 'The chemicals, equipment, and technique behind soft washing — and when NOT to use high-pressure on your home.',
    badge: null,
    badgeColor: '',
  },
  {
    href: '/blog/concrete-cleaning',
    title: 'Concrete & Sidewalk Cleaning Services Guide',
    description: 'Mold, oil, rust, gum, and organic stains — how to restore patios, walkways, and sidewalks to like-new condition.',
    badge: null,
    badgeColor: '',
  },
  {
    href: '/blog/deck-cleaning',
    title: 'Deck Washing & Restoration: Cedar, Redwood & Composite',
    description: 'How to safely clean different deck materials, prep for staining, and extend the life of your outdoor living space.',
    badge: null,
    badgeColor: '',
  },
  {
    href: '/blog/fence-cleaning',
    title: 'Fence Cleaning: Wood, Vinyl, Composite & Metal',
    description: 'Each fence material requires a different approach. Learn what works and what could damage your fence.',
    badge: null,
    badgeColor: '',
  },
  {
    href: '/blog/gutter-brightening',
    title: 'Gutter Brightening & Tiger Stripe Removal',
    description: 'The difference between gutter cleaning, whitening, and brightening — and how tiger stripe removal works.',
    badge: null,
    badgeColor: '',
  },
  {
    href: '/blog/commercial-property-maintenance',
    title: 'Commercial Property Maintenance Washing Plans',
    description: 'Monthly washing programs for HOAs, property managers, retail centers, schools, medical offices, and more.',
    badge: null,
    badgeColor: '',
  },
  {
    href: '/blog/before-after-showcase',
    title: 'Before & After Pressure Washing Showcase',
    description: 'Real project results — the problem, the process, and the transformation on homes and businesses across the South Bay.',
    badge: null,
    badgeColor: '',
  },
  {
    href: '/blog/seasonal-cleaning-guide',
    title: 'Seasonal Exterior Cleaning Guide for Bay Area Homes',
    description: 'What to clean each season and a recommended maintenance schedule for San Jose and South Bay homeowners.',
    badge: null,
    badgeColor: '',
  },
];

export default function BlogHub() {
  return (
    <div className="min-h-screen bg-white">
      {/* Hero */}
      <section className="bg-slate-900 pt-32 pb-20 px-6 text-center relative overflow-hidden">
        <div
          className="absolute inset-0 opacity-15 bg-cover bg-center"
          style={{ backgroundImage: 'url(https://res.cloudinary.com/dbdrkehcp/image/upload/v1783653249/image2_1_dblgrn.jpg)' }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-slate-900/90 to-slate-900" />
        <div className="relative z-10 max-w-3xl mx-auto">
          <div>
            <BookOpen className="w-3.5 h-3.5" />
            Expert Guides & Resources
          </div>
          <h1>
            Exterior Cleaning Guides
          </h1>
          <p>
            In-depth guides for Bay Area homeowners and property managers — covering every exterior surface, cleaning method, and seasonal maintenance strategy.
          </p>
        </div>
      </section>

      {/* Guide Cards */}
      <section className="px-6 py-20 max-w-7xl mx-auto">
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-7">
          {GUIDES.map((guide, i) => (
            <div>
              <Link
                href={guide.href}
                className="group flex flex-col h-full bg-white border border-slate-200 rounded-2xl p-7 hover:shadow-xl hover:border-blue-200 transition-all"
              >
                <div className="flex items-start justify-between mb-4">
                  <div className="w-12 h-12 bg-blue-50 rounded-2xl flex items-center justify-center group-hover:bg-blue-100 transition-colors">
                    <BookOpen className="w-6 h-6 text-blue-600" />
                  </div>
                  {guide.badge && (
                    <span className={`${guide.badgeColor} text-white text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wide`}>
                      {guide.badge}
                    </span>
                  )}
                </div>
                <h2 className="font-black text-slate-900 text-lg mb-3 group-hover:text-blue-700 transition-colors leading-snug">
                  {guide.title}
                </h2>
                <p className="text-slate-500 text-sm font-medium leading-relaxed flex-1 mb-5">
                  {guide.description}
                </p>
                <span className="flex items-center gap-1.5 text-blue-600 text-sm font-bold group-hover:gap-3 transition-all">
                  Read Guide <ArrowRight className="w-4 h-4" />
                </span>
              </Link>
            </div>
          ))}
        </div>
      </section>

      {/* Cities */}
      <CitiesGrid />

      {/* CTA */}
      <QuoteForm />
    </div>
  );
}
