import React from 'react';
import type { Metadata } from 'next';
import { CheckCircle } from 'lucide-react';
import BlogHero from '../../../components/Sections/BlogHero';
import FaqAccordion from '../../../components/Sections/FaqAccordion';
import RelatedGuides from '../../../components/Sections/RelatedGuides';
import CitiesGrid from '../../../components/Sections/CitiesGrid';
import QuoteForm from '../../../components/Sections/QuoteForm';

export const metadata: Metadata = {
  title: 'Concrete & Sidewalk Cleaning Services San Jose | BayWash',
  description: 'Professional concrete cleaning for patios, sidewalks, and walkways in San Jose. Remove mold, oil, rust, gum, and organic stains safely and effectively.',
};

const STAINS = [
  { type: 'Mold & Mildew', desc: 'Thrives in shaded, damp areas. Black or dark green in appearance. Requires biocide treatment — not just pressure washing — to prevent rapid regrowth.', icon: '🖤' },
  { type: 'Oil & Grease', desc: 'From vehicles, BBQ grills, and machinery. Hot-water extraction with degreasers removes most staining. Deep oxidized stains may leave slight shadowing.', icon: '🔧' },
  { type: 'Rust', desc: 'Orange staining from metal furniture, planters, irrigation systems, or fertilizer. Requires oxalic acid treatment. Not removable with standard pressure alone.', icon: '🟤' },
  { type: 'Chewing Gum', desc: 'High-pressure steam or focused pressure at the correct angle shears gum from concrete. Chemical softeners may be used for heavy accumulations.', icon: '⚫' },
  { type: 'Organic (Leaves, Berries, Algae)', desc: 'Tannin staining from organic matter is common in Bay Area courtyards and patios. Alkaline cleaners and surface washing restore most concrete fully.', icon: '🍂' },
  { type: 'Efflorescence', desc: 'White, chalky mineral deposits that bleed from within concrete. Requires acid washing to dissolve the mineral salts. Common on new concrete and retaining walls.', icon: '⬜' },
];

const FAQS = [
  { question: 'Can you clean stamped or decorative concrete?', answer: 'Yes, with care. Decorative and stamped concrete uses a lower PSI setting and sometimes soft washing to avoid stripping the protective sealant. We always assess before starting.' },
  { question: 'How is sidewalk cleaning different from driveway cleaning?', answer: 'Sidewalks typically accumulate more foot traffic stains (gum, organics, general dirt) while driveways have more automotive stains. The techniques and chemistry differ accordingly.' },
  { question: 'How often should concrete patios be cleaned?', answer: 'Most Bay Area patios benefit from annual or biennial cleaning depending on surrounding trees, shade, and use. Pool areas near water may benefit from twice-yearly cleaning.' },
];

const RELATED = [
  { title: 'Driveway Cleaning Guide', href: '/blog/driveway-cleaning', description: 'Oil stains, tire marks, and rust — comprehensive driveway pressure washing guide.' },
  { title: 'Deck Cleaning Guide', href: '/blog/deck-cleaning', description: 'Safely clean wood and composite deck surfaces without causing damage.' },
  { title: 'Commercial Pressure Washing', href: '/blog/commercial-pressure-washing', description: 'Sidewalk and parking lot cleaning for businesses and commercial properties.' },
];

const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: FAQS.map((f) => ({ '@type': 'Question', name: f.question, acceptedAnswer: { '@type': 'Answer', text: f.answer } })),
};

export default function ConcreteCleaningGuide() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <div className="min-h-screen bg-white">
        <BlogHero
          badge="Concrete Cleaning Guide"
          title="Concrete & Sidewalk Cleaning Services in San Jose"
          subtitle="Patios, sidewalks, walkways, and pool decks — how to remove mold, oil, rust, gum, and organic stains from concrete surfaces safely and effectively."
          imageUrl="https://res.cloudinary.com/dbdrkehcp/image/upload/v1783653249/image2_1_dblgrn.jpg"
          imageAlt="Concrete patio being pressure washed in San Jose, California"
        />

        <section className="px-6 py-20 bg-white">
          <div className="max-w-4xl mx-auto">
            <h2>
              Common Concrete Stains & <span className="text-blue-600">How We Remove Them</span>
            </h2>
            <p className="text-slate-600 font-medium leading-relaxed mb-10">Concrete is porous, which means different contaminants penetrate to different depths and require different treatments. Using the wrong approach — or just water pressure — often produces disappointing results.</p>
            <div className="grid sm:grid-cols-2 gap-5">
              {STAINS.map((s, i) => (
                <div>
                  <div className="flex items-center gap-3 mb-3">
                    <span className="text-2xl">{s.icon}</span>
                    <h3 className="font-bold text-slate-900">{s.type}</h3>
                  </div>
                  <p className="text-slate-500 text-sm font-medium leading-relaxed">{s.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="px-6 py-20 bg-slate-900">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-black text-white uppercase tracking-tight mb-8 text-center">Surfaces We Clean</h2>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {['Patios & Courtyards', 'Sidewalks & Walkways', 'Pool Decks', 'Entry Steps', 'Retaining Walls', 'Parking Pads', 'Breezeway Floors', 'Garage Floors', 'Decorative Concrete'].map((s, i) => (
                <div key={i} className="flex items-center gap-3 bg-slate-800/60 border border-slate-700 rounded-xl p-4">
                  <CheckCircle className="w-4 h-4 text-blue-400 shrink-0" />
                  <span className="text-white font-semibold text-sm">{s}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="px-6 py-20 bg-white">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl font-black text-slate-900 uppercase tracking-tight mb-8 text-center">Concrete Cleaning FAQ</h2>
            <FaqAccordion items={FAQS} />
          </div>
        </section>

        <RelatedGuides guides={RELATED} />
        <CitiesGrid heading="Concrete Cleaning Near You" />
        <QuoteForm />
      </div>
    </>
  );
}
