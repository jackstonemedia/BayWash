import React from 'react';
import type { Metadata } from 'next';
import { CheckCircle, AlertTriangle } from 'lucide-react';
import BlogHero from '../../../components/Sections/BlogHero';
import FaqAccordion from '../../../components/Sections/FaqAccordion';
import RelatedGuides from '../../../components/Sections/RelatedGuides';
import QuoteForm from '../../../components/Sections/QuoteForm';

export const metadata: Metadata = {
  title: 'Deck Washing & Restoration: Cedar, Redwood & Composite | BayWash',
  description: 'How to safely clean wood and composite decks in San Jose. Cedar, redwood, and composite deck washing guide including staining prep and restoration tips.',
};

const DECK_TYPES = [
  {
    type: 'Cedar & Redwood',
    props: 'Naturally rot-resistant but highly absorbent. Grays and weathers over time as UV breaks down the natural oils. Can splinter when dried out.',
    method: 'Low-pressure washing (500–800 PSI) with a wood-safe cleaning solution removes gray weathering, mildew, and algae. The soft wash approach prevents fiber raising and splintering. After cleaning, the wood is typically sealed or stained within 48 hours.',
    frequency: 'Annual cleaning recommended; every 2–3 years for decks with good coverage.',
    icon: '🪵',
  },
  {
    type: 'Composite Decking (Trex, TimberTech, etc.)',
    props: 'Low maintenance but not maintenance-free. Surface mold, pollen buildup, and organic staining are common. The surface coating can be scratched by high pressure.',
    method: 'Manufacturer recommendations vary, but most composites are safely cleaned at 1,200–1,500 PSI with a fan tip, using a mild detergent. Never use a rotating turbo nozzle on composite — it will leave visible marks.',
    frequency: 'Biennial cleaning is typical for most composites; annual for decks under heavy tree canopy.',
    icon: '🏗️',
  },
  {
    type: 'Pressure-Treated Pine',
    props: 'The most common budget deck material. Prone to cracking, splinting, and mildew staining. Pressure treating slows rot but not biological growth.',
    method: 'Standard soft washing or low-pressure cleaning with a mildewcide solution. Surface is typically ready for re-staining within 24–48 hours of cleaning and drying.',
    frequency: 'Annual cleaning is ideal, especially in shaded yards.',
    icon: '🌲',
  },
  {
    type: 'Ipe & Exotic Hardwoods',
    props: 'Dense, heavy tropical hardwoods used in high-end decking. Extremely durable but can crack if washed incorrectly. Very sensitive to harsh chemicals.',
    method: 'Gentle low-pressure washing only. pH-neutral cleaners specifically formulated for dense hardwoods. No sodium hypochlorite — it can accelerate surface oxidation on tropical species.',
    frequency: 'Biennial cleaning; annual oiling recommended to prevent checking (cracking).',
    icon: '🏆',
  },
];

const FAQS = [
  { question: 'Can pressure washing damage my deck?', answer: 'Yes — if done incorrectly. Too much pressure raises wood grain, causes splintering, and can permanently damage composite surfaces. The correct pressure varies by material: cedar and redwood require under 800 PSI; composites require 1,200–1,500 PSI maximum with a fan tip.' },
  { question: 'Should I clean my deck before staining?', answer: 'Yes — absolutely. Stain and sealant applied to a dirty or mildew-contaminated deck will not penetrate or bond properly, leading to peeling within a year. Professional deck cleaning and brightening before staining is the most important step for stain longevity.' },
  { question: 'What is deck brightening?', answer: 'After cleaning, a wood brightener (typically an oxalic acid solution) is applied to restore the wood\'s natural pH and open the grain for better stain absorption. It also removes any gray discoloration that cleaning alone doesn\'t address.' },
  { question: 'How long after deck washing can I stain?', answer: 'Most decks need 24–48 hours to fully dry before staining. In humid conditions or during the Bay Area\'s foggy summer mornings, 48–72 hours is safer. The wood should read below 15% moisture content before applying oil-based stains.' },
];

const RELATED = [
  { title: 'Fence Cleaning Guide', href: '/blog/fence-cleaning', description: 'Wood, vinyl, composite, and metal fence cleaning methods.' },
  { title: 'House Washing Guide', href: '/blog/house-washing-san-jose', description: 'Complete guide to exterior house washing including siding and trim.' },
  { title: 'Soft Washing Explained', href: '/blog/soft-washing-explained', description: 'Why low-pressure washing is the right approach for wood and composite surfaces.' },
];

const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: FAQS.map((f) => ({ '@type': 'Question', name: f.question, acceptedAnswer: { '@type': 'Answer', text: f.answer } })),
};

export default function DeckCleaningGuide() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <div className="min-h-screen bg-white">
        <BlogHero
          badge="Deck Cleaning Guide"
          title="Deck Washing & Restoration: Cedar, Redwood & Composite"
          subtitle="Each deck material requires a different cleaning approach. The wrong pressure or chemicals can permanently damage wood grain or composite coatings."
          imageUrl="https://res.cloudinary.com/dbdrkehcp/image/upload/v1783653244/image0_1_zwfdtf.jpg"
          imageAlt="Wood deck being professionally washed and restored in San Jose California"
        />

        <section className="px-6 py-20 bg-white">
          <div className="max-w-4xl mx-auto">
            <h2>
              By Deck Material
            </h2>
            <div className="space-y-6">
              {DECK_TYPES.map((d, i) => (
                <div>
                  <div className="flex items-center gap-3 mb-4">
                    <span className="text-3xl">{d.icon}</span>
                    <h3 className="font-black text-slate-900 text-xl">{d.type}</h3>
                  </div>
                  <div className="grid md:grid-cols-3 gap-4 text-sm">
                    <div><p className="font-bold text-slate-700 mb-1">Characteristics</p><p className="text-slate-500 font-medium leading-relaxed">{d.props}</p></div>
                    <div><p className="font-bold text-slate-700 mb-1">Cleaning Method</p><p className="text-slate-500 font-medium leading-relaxed">{d.method}</p></div>
                    <div><p className="font-bold text-slate-700 mb-1">Frequency</p><p className="text-slate-500 font-medium leading-relaxed">{d.frequency}</p></div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="px-6 py-20 bg-slate-900">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-black text-white uppercase tracking-tight mb-8 text-center">Staining Prep: Why Cleaning First Matters</h2>
            <p className="text-slate-400 font-medium text-center mb-8 max-w-2xl mx-auto">Applying stain to a contaminated deck is the most common reason deck stain peels prematurely. Professional cleaning is the most important step in any deck restoration project.</p>
            <div className="grid sm:grid-cols-2 gap-4">
              {[
                'Removes existing mildew that causes stain blistering and peeling',
                'Opens the wood grain for deeper, more even stain penetration',
                'pH-neutral brightener restores optimal surface chemistry for stain adhesion',
                'Removes old gray oxidation that prevents fresh stain from bonding',
                'Identifies any rot, cracking, or damage that should be repaired before staining',
                'Results in 2–3x longer stain life compared to staining dirty wood',
              ].map((b, i) => (
                <div key={i} className="flex items-start gap-3 bg-slate-800/60 border border-slate-700 rounded-xl p-4">
                  <CheckCircle className="w-5 h-5 text-blue-400 shrink-0 mt-0.5" />
                  <span className="text-slate-300 font-medium text-sm">{b}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="px-6 py-20 bg-white">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl font-black text-slate-900 uppercase tracking-tight mb-8 text-center">Deck Cleaning FAQ</h2>
            <FaqAccordion items={FAQS} />
          </div>
        </section>

        <RelatedGuides guides={RELATED} />
        <QuoteForm />
      </div>
    </>
  );
}
