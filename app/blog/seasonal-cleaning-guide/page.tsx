import React from 'react';
import type { Metadata } from 'next';
import { CheckCircle, Sun, Leaf, Snowflake } from 'lucide-react';
import BlogHero from '../../../components/Sections/BlogHero';
import RelatedGuides from '../../../components/Sections/RelatedGuides';
import CitiesGrid from '../../../components/Sections/CitiesGrid';
import QuoteForm from '../../../components/Sections/QuoteForm';

export const metadata: Metadata = {
  title: 'Seasonal Exterior Cleaning Guide for Bay Area Homes | BayWash',
  description: 'When to schedule exterior cleaning each season in the Bay Area. Spring, summer, fall, and winter maintenance schedule for San Jose homeowners.',
};

const SEASONS = [
  {
    season: 'Spring (March–May)',
    icon: '🌸',
    color: 'from-green-900 to-slate-900',
    accent: 'text-green-400',
    why: 'After the rainy season ends, homes reveal the full extent of winter\'s biological growth — mold, algae, moss, and pollen accumulation. Spring is ideal for house washing before the hot, dry summer.',
    tasks: [
      'Full house soft wash — removes winter mold and spring pollen',
      'Roof inspection and cleaning if algae or moss is present',
      'Gutter cleaning — clear debris from winter storms',
      'Driveway and concrete cleaning',
      'Deck cleaning and staining preparation',
      'Fence washing and sealant application',
    ],
    priority: 'Highest — most impactful cleaning window of the year',
  },
  {
    season: 'Summer (June–August)',
    icon: '☀️',
    color: 'from-amber-900 to-slate-900',
    accent: 'text-amber-400',
    why: 'Bay Area summers are dry. Biological growth slows significantly. However, dust, pollen, and air pollution accumulate on surfaces. This is also the best window for deck and fence staining (dry, warm weather aids curing).',
    tasks: [
      'Touch-up washing for high-visibility areas before events',
      'Deck staining — ideal curing conditions',
      'Commercial property maintenance (lower biological growth = easier cleaning)',
      'Driveway degreasing if oil stains are present',
    ],
    priority: 'Lower — primarily maintenance and stain/seal work',
  },
  {
    season: 'Fall (September–November)',
    icon: '🍂',
    color: 'from-orange-900 to-slate-900',
    accent: 'text-orange-400',
    why: 'Falling leaves deposit tannins on concrete, patios, and wood surfaces. As fog and moisture return, algae growth begins on north-facing walls. Fall cleaning prepares your home for the wet season.',
    tasks: [
      'Gutter cleaning — critical before rainy season begins',
      'Driveway and patio cleaning — removes leaf staining before winter moisture sets it',
      'House washing if spring clean was 12+ months ago',
      'Pre-rain roof inspection — any moss should be treated before winter',
      'Concrete sealing if not done in spring — protects through rainy season',
    ],
    priority: 'Medium-High — gutter cleaning is critical',
  },
  {
    season: 'Winter (December–February)',
    icon: '🌧️',
    color: 'from-blue-900 to-slate-900',
    accent: 'text-blue-400',
    why: 'Bay Area winters are mild but rainy. While full exterior cleaning is generally deferred due to rain (surfaces re-contaminate quickly), there are specific situations where winter service is appropriate.',
    tasks: [
      'Post-storm gutter flushing if downspouts are blocked',
      'Commercial property ongoing maintenance (businesses can\'t defer cleaning seasonally)',
      'Emergency cleaning after storm damage or flooding events',
    ],
    priority: 'Low for residential — high for active commercial properties',
  },
];

const SCHEDULE_TABLE = [
  { task: 'House Soft Wash', spring: '✓ Primary', summer: '—', fall: '✓ If needed', winter: '—' },
  { task: 'Roof Cleaning', spring: '✓ If needed', summer: '—', fall: '✓ Inspect', winter: '—' },
  { task: 'Gutter Cleaning', spring: '✓ Primary', summer: '—', fall: '✓ Critical', winter: '✓ If blocked' },
  { task: 'Driveway / Concrete', spring: '✓ Primary', summer: '✓ If needed', fall: '✓ Leaf staining', winter: '—' },
  { task: 'Deck Cleaning', spring: '✓ Primary', summer: '✓ Staining', fall: '—', winter: '—' },
  { task: 'Fence Washing', spring: '✓ Primary', summer: '✓ Sealing', fall: '—', winter: '—' },
  { task: 'Commercial Lots', spring: '✓', summer: '✓', fall: '✓', winter: '✓' },
];

const RELATED = [
  { title: 'House Washing Guide', href: '/blog/house-washing-san-jose', description: 'Complete spring house washing guide for Bay Area homeowners.' },
  { title: 'Roof Cleaning Guide', href: '/blog/roof-cleaning', description: 'Fall roof inspection — what to look for before rainy season.' },
  { title: 'Gutter Brightening', href: '/blog/gutter-brightening', description: 'Spring and fall gutter cleaning and brightening explained.' },
];

export default function SeasonalCleaningGuide() {
  return (
    <div className="min-h-screen bg-white">
      <BlogHero
        badge="Seasonal Guide"
        title="Seasonal Exterior Cleaning Guide for Bay Area Homes"
        subtitle="When to schedule each service throughout the year — and why the Bay Area's climate makes spring cleaning the most impactful window for homeowners."
        imageUrl="https://res.cloudinary.com/dbdrkehcp/image/upload/v1768542539/When-Is-the-Best-Time-to-Pressure-Wash-Your-House-1024x683_skl9ir.png"
        imageAlt="San Jose home exterior being cleaned in spring, the optimal seasonal window for pressure washing"
      />

      <section className="px-6 py-20 bg-white">
        <div className="max-w-4xl mx-auto">
          <div className="space-y-6">
            {SEASONS.map((s, i) => (
              <div>
                <div className={`bg-gradient-to-r ${s.color} px-7 py-5 flex items-center gap-4`}>
                  <span className="text-4xl">{s.icon}</span>
                  <div>
                    <h2 className="font-black text-white text-2xl">{s.season}</h2>
                    <p className={`text-sm font-bold ${s.accent}`}>{s.priority}</p>
                  </div>
                </div>
                <div className="p-7">
                  <p className="text-slate-600 font-medium leading-relaxed mb-6">{s.why}</p>
                  <h3 className="font-bold text-slate-900 mb-3 text-sm uppercase tracking-wide">Recommended Tasks</h3>
                  <ul className="space-y-2">
                    {s.tasks.map((t, j) => (
                      <li key={j} className="flex items-start gap-3">
                        <CheckCircle className="w-4 h-4 text-blue-600 shrink-0 mt-0.5" />
                        <span className="text-slate-600 font-medium text-sm">{t}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Schedule Table */}
      <section className="px-6 py-20 bg-slate-900">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-black text-white uppercase tracking-tight mb-8 text-center">Annual Maintenance Schedule</h2>
          <div className="overflow-x-auto rounded-2xl border border-slate-700">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-slate-800">
                  <th className="text-left p-4 font-bold text-white">Service</th>
                  {['Spring', 'Summer', 'Fall', 'Winter'].map((s) => (
                    <th key={s} className="text-center p-4 font-bold text-white">{s}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {SCHEDULE_TABLE.map((row, i) => (
                  <tr key={i} className={i % 2 === 0 ? 'bg-slate-900/60' : 'bg-slate-800/40'}>
                    <td className="p-4 font-semibold text-white border-b border-slate-700">{row.task}</td>
                    {[row.spring, row.summer, row.fall, row.winter].map((val, j) => (
                      <td key={j} className={`p-4 text-center text-xs font-bold border-b border-slate-700 ${val.startsWith('✓') ? 'text-green-400' : 'text-slate-600'}`}>{val}</td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <RelatedGuides guides={RELATED} />
      <CitiesGrid />
      <QuoteForm />
    </div>
  );
}
