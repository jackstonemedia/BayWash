import React from 'react';
import type { Metadata } from 'next';
import { CheckCircle, AlertTriangle, Droplets } from 'lucide-react';
import BlogHero from '../../../components/Sections/BlogHero';
import FaqAccordion from '../../../components/Sections/FaqAccordion';
import RelatedGuides from '../../../components/Sections/RelatedGuides';
import QuoteForm from '../../../components/Sections/QuoteForm';

export const metadata: Metadata = {
  title: 'What Is Soft Washing? Low-Pressure House Cleaning Explained | BayWash',
  description: 'Soft washing uses low pressure and biodegradable cleaners to safely remove algae, mold, and mildew from siding and roofs. Complete explanation with chemicals, equipment, and safety info.',
};

const CHEMICALS = [
  { name: 'Sodium Hypochlorite (SH)', role: 'Biocide', desc: 'The active ingredient that kills algae, mold, mildew, and bacteria at the cellular level. Concentration varies by surface — roofs get a stronger solution than siding. Breaks down into water and table salt after application.' },
  { name: 'Surfactants', role: 'Cleaning Agent', desc: 'Reduces water\'s surface tension, allowing the cleaning solution to penetrate organic growth more effectively. Also acts as a "soap" to help lift dirt and grime from the surface.' },
  { name: 'Neutralizer / Rinsing Agent', role: 'Safety & Rinsing', desc: 'Neutralizes the cleaning solution before and after application to protect landscaping. We pre-wet and post-rinse all plant beds when working near vegetation.' },
  { name: 'Mold & Mildew Inhibitors', role: 'Longevity', desc: 'Optional additives that slow the return of biological growth after treatment. Used on surfaces that are highly susceptible to rapid recolonization (heavy shade, high humidity areas).' },
];

const WHEN_NOT_TO = [
  { surface: 'Driveways & Parking Lots', reason: 'Hard concrete surfaces require mechanical pressure (1,500–4,000 PSI) to remove embedded oil and tire marks. Chemistry alone is insufficient for these stains.' },
  { surface: 'Heavily Stained Concrete', reason: 'Rust, paint, and deep oil stains require high-pressure rotary surface cleaners combined with specific chemistry. Soft washing pressure cannot mechanically extract these.' },
  { surface: 'Chewing Gum Removal', reason: 'Gum requires focused high pressure to shear from concrete surfaces. No chemical solution dissolves bonded gum effectively.' },
  { surface: 'New Concrete', reason: 'Freshly poured concrete (under 30 days old) should not be pressure washed at all — neither high nor low pressure — until it has fully cured.' },
];

const FAQS = [
  { question: 'Is soft washing the same as power washing?', answer: 'No. Power washing and pressure washing use high-pressure water (1,500–4,000 PSI) to remove surface contaminants mechanically. Soft washing uses very low pressure (under 100 PSI) and relies on chemical solutions to remove organic growth. They are appropriate for entirely different surfaces.' },
  { question: 'Are soft wash chemicals safe for my plants?', answer: 'When applied by trained professionals using proper dilution ratios and pre/post-rinsing of landscaping, the impact on plants is minimal. We thoroughly wet plant beds before application and rinse them again afterward. Most professional cleaning solutions break down rapidly in soil.' },
  { question: 'How long do soft washing results last?', answer: 'Soft washing kills algae, mold, and mildew at the root level rather than just washing the surface. This means results last significantly longer than pressure washing — typically 2–5 years on siding and 3–5 years on roofs depending on environmental conditions.' },
  { question: 'What pressure is used in soft washing?', answer: 'Soft washing equipment operates at under 100 PSI at the nozzle — comparable to a garden hose. Compare this to a consumer pressure washer (1,500–2,000 PSI) or commercial pressure washing equipment (2,500–4,000 PSI).' },
  { question: 'Can I do soft washing myself?', answer: 'The chemicals used in professional soft washing (particularly sodium hypochlorite at proper concentrations) require training to handle safely and dilute correctly. Consumer roof cleaning products are less effective and often lack the surfactants needed for lasting results. Professional soft washing also uses specialized low-pressure equipment not readily available to consumers.' },
];

const RELATED = [
  { title: 'House Washing Guide', href: '/blog/house-washing-san-jose', description: 'When is soft washing used vs. pressure washing for home exteriors?' },
  { title: 'Roof Cleaning Guide', href: '/blog/roof-cleaning', description: 'Soft washing is the only safe method for asphalt shingles — here\'s why.' },
  { title: 'Deck Cleaning Guide', href: '/blog/deck-cleaning', description: 'Wood and composite decks require low-pressure washing to avoid surface damage.' },
];

const articleSchema = {
  '@context': 'https://schema.org',
  '@type': 'Article',
  headline: 'What Is Soft Washing? Low-Pressure House Cleaning Explained',
  author: { '@type': 'Organization', name: 'BayWash Exterior' },
  publisher: { '@type': 'Organization', name: 'BayWash Exterior', url: 'https://baywashexterior.com' },
};

const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: FAQS.map((f) => ({ '@type': 'Question', name: f.question, acceptedAnswer: { '@type': 'Answer', text: f.answer } })),
};

export default function SoftWashingExplained() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <div className="min-h-screen bg-white">
        <BlogHero
          badge="Soft Washing Explained"
          title="What Is Soft Washing? Low-Pressure Cleaning Explained"
          subtitle="The chemistry, equipment, and safety principles behind soft washing — and the surfaces where high pressure should never be used."
          imageUrl="https://res.cloudinary.com/dbdrkehcp/image/upload/v1783653244/image0_1_zwfdtf.jpg"
          imageAlt="Soft washing equipment and low-pressure cleaning solution being applied to house siding"
        />

        {/* What Is Soft Washing */}
        <section className="px-6 py-20 bg-white">
          <div className="max-w-4xl mx-auto">
            <h2>
              Soft Washing vs. <span className="text-blue-600">Pressure Washing</span>
            </h2>
            <p className="text-slate-600 font-medium leading-relaxed mb-5">Soft washing is a low-pressure exterior cleaning method that uses specialized biodegradable chemical solutions to kill and remove organic growth — including algae, mold, mildew, lichen, and bacteria — from surfaces that would be damaged by high-pressure water.</p>
            <p className="text-slate-600 font-medium leading-relaxed mb-8">The key distinction: <strong className="text-slate-900">pressure washing removes contaminants with force</strong>. Soft washing removes them <strong className="text-slate-900">with chemistry</strong>. This makes soft washing far safer for delicate surfaces like vinyl siding, wood, roofing, stucco, and painted surfaces — and produces longer-lasting results because the organisms are killed rather than merely displaced.</p>
            <div className="overflow-x-auto">
              <table className="w-full text-sm border-collapse">
                <thead>
                  <tr className="bg-slate-900 text-white">
                    <th className="text-left p-4 font-bold rounded-tl-xl">Factor</th>
                    <th className="text-left p-4 font-bold">Soft Washing</th>
                    <th className="text-left p-4 font-bold rounded-tr-xl">Pressure Washing</th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    ['Pressure', 'Under 100 PSI', '1,500–4,000 PSI'],
                    ['Primary method', 'Chemistry', 'Mechanical force'],
                    ['Kills algae/mold?', '✓ Yes — at root level', '✗ Surface only'],
                    ['Result duration', '2–5 years', '3–12 months'],
                    ['Safe for siding?', '✓ Yes', '⚠ Depends on technique'],
                    ['Safe for roofs?', '✓ Yes (required)', '✗ Voids shingle warranty'],
                    ['Safe for concrete?', '⚠ Less effective', '✓ Ideal'],
                  ].map((row, i) => (
                    <tr key={i} className={i % 2 === 0 ? 'bg-white' : 'bg-slate-50'}>
                      <td className="p-4 font-semibold text-slate-900 border-b border-slate-100">{row[0]}</td>
                      <td className="p-4 text-slate-700 font-medium border-b border-slate-100">{row[1]}</td>
                      <td className="p-4 text-slate-700 font-medium border-b border-slate-100">{row[2]}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>

        {/* Chemicals */}
        <section className="px-6 py-20 bg-slate-900">
          <div className="max-w-4xl mx-auto">
            <h2>
              The Chemicals Used in Soft Washing
            </h2>
            <div className="grid sm:grid-cols-2 gap-5">
              {CHEMICALS.map((c, i) => (
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <h3 className="font-black text-white">{c.name}</h3>
                    <span className="text-xs font-bold text-blue-400 bg-blue-400/10 border border-blue-400/20 px-2 py-0.5 rounded-full">{c.role}</span>
                  </div>
                  <p className="text-slate-400 text-sm font-medium leading-relaxed">{c.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* When NOT to use soft wash */}
        <section className="px-6 py-20 bg-white">
          <div className="max-w-4xl mx-auto">
            <h2>
              When <span className="text-red-600">NOT</span> to Soft Wash
            </h2>
            <p className="text-slate-600 font-medium leading-relaxed mb-8">Soft washing is not the right tool for every job. For these surfaces and stain types, high-pressure washing is the more appropriate choice:</p>
            <div className="space-y-4">
              {WHEN_NOT_TO.map((w, i) => (
                <div key={i} className="flex gap-4 bg-red-50 border border-red-200 rounded-2xl p-5">
                  <AlertTriangle className="w-5 h-5 text-red-500 shrink-0 mt-0.5" />
                  <div>
                    <h3 className="font-bold text-slate-900 mb-1">{w.surface}</h3>
                    <p className="text-slate-600 text-sm font-medium leading-relaxed">{w.reason}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section className="px-6 py-20 bg-slate-50 border-t border-slate-200">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl font-black text-slate-900 uppercase tracking-tight mb-8 text-center">Soft Washing FAQ</h2>
            <FaqAccordion items={FAQS} />
          </div>
        </section>

        <RelatedGuides guides={RELATED} />
        <QuoteForm />
      </div>
    </>
  );
}
