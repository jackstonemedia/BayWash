import React from 'react';
import type { Metadata } from 'next';
import { CheckCircle } from 'lucide-react';
import BlogHero from '../../../components/Sections/BlogHero';
import FaqAccordion from '../../../components/Sections/FaqAccordion';
import RelatedGuides from '../../../components/Sections/RelatedGuides';
import QuoteForm from '../../../components/Sections/QuoteForm';

export const metadata: Metadata = {
  title: 'Gutter Brightening & Tiger Stripe Removal San Jose | BayWash',
  description: 'Understand the difference between gutter cleaning, brightening, and whitening. How tiger stripe removal works and when you need each service.',
};

const SERVICES = [
  {
    title: 'Gutter Cleaning (Interior)',
    desc: 'Removes debris (leaves, twigs, sediment) from inside the gutter trough and downspouts. Prevents water overflow, foundation damage, and roof rot. This is a separate service from exterior brightening — we use a wet/dry vacuum, scoops, and a final flush.',
    icon: '🌿',
    frequency: 'Twice per year — fall after leaf drop and spring after pollen season.',
  },
  {
    title: 'Gutter Brightening (Tiger Stripe Removal)',
    desc: 'Removes the black or dark streaks (called "tiger stripes") that run vertically down the exterior face of gutters. These are caused by oxidized asphalt from the roof washing down and bonding to the aluminum or vinyl surface. Standard pressure washing cannot remove them — they require a chemical dissolving agent applied by hand or soft wash.',
    icon: '✨',
    frequency: 'Every 2–3 years, or whenever tiger stripes become visible from the ground.',
  },
  {
    title: 'Gutter Whitening',
    desc: 'Restores faded, chalky, or discolored white gutters to a bright, clean appearance. Oxidation naturally causes white gutters to turn chalky or cream-colored over years of sun exposure. A specialized cleaning compound removes the oxidized layer, revealing the original white finish.',
    icon: '⬜',
    frequency: 'Every 3–5 years depending on sun exposure and gutter color.',
  },
];

const FAQS = [
  { question: 'What causes tiger stripes on gutters?', answer: 'Tiger stripes are caused by a combination of oxidized asphalt from shingles (washed down by rain), tannins from leaves, mold, and air pollution that bond to the exterior face of aluminum or vinyl gutters. They are electrostically bonded to the surface and cannot be removed by pressure washing alone.' },
  { question: 'Can tiger stripes be removed from any gutter color?', answer: 'Tiger stripe removal is most effective on white and light-colored gutters. Brown or dark gutters may have less visible striping, but brightening is still effective. We assess before quoting to ensure realistic expectations.' },
  { question: 'Is gutter brightening the same as house washing?', answer: 'No. House washing addresses the siding, fascia, and roof areas. Gutter brightening specifically treats the exterior face of gutter troughs to remove oxidized staining. Both services are often performed together for a comprehensive result.' },
  { question: 'Do you also clean inside the gutters?', answer: 'Yes — we offer interior gutter cleaning as a separate service. We recommend combining exterior brightening with interior cleaning for a complete gutter service.' },
];

const RELATED = [
  { title: 'House Washing Guide', href: '/blog/house-washing-san-jose', description: 'Fascia, soffits, and gutters are included in a complete house wash.' },
  { title: 'Roof Cleaning Guide', href: '/blog/roof-cleaning', description: 'Roof algae is the primary cause of tiger stripe migration to gutters.' },
  { title: 'Seasonal Cleaning Guide', href: '/blog/seasonal-cleaning-guide', description: 'When to schedule gutter cleaning throughout the Bay Area year.' },
];

const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: FAQS.map((f) => ({ '@type': 'Question', name: f.question, acceptedAnswer: { '@type': 'Answer', text: f.answer } })),
};

export default function GutterBrighteningGuide() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <div className="min-h-screen bg-white">
        <BlogHero
          badge="Gutter Services Guide"
          title="Gutter Brightening & Tiger Stripe Removal"
          subtitle="The difference between gutter cleaning, brightening, and whitening — and how to remove those dark vertical streaks that pressure washing alone can't touch."
          imageUrl="https://res.cloudinary.com/dbdrkehcp/image/upload/v1768542539/When-Is-the-Best-Time-to-Pressure-Wash-Your-House-1024x683_skl9ir.png"
          imageAlt="Gutters before and after tiger stripe brightening treatment in San Jose"
        />

        <section className="px-6 py-20 bg-white">
          <div className="max-w-4xl mx-auto">
            <h2>
              Three Different <span className="text-blue-600">Gutter Services</span> — Explained
            </h2>
            <div className="space-y-6">
              {SERVICES.map((s, i) => (
                <div>
                  <div className="flex items-center gap-3 mb-4">
                    <span className="text-3xl">{s.icon}</span>
                    <h3 className="font-black text-slate-900 text-xl">{s.title}</h3>
                  </div>
                  <p className="text-slate-600 font-medium text-sm leading-relaxed mb-3">{s.desc}</p>
                  <p className="text-blue-700 font-bold text-sm bg-blue-50 border border-blue-200 rounded-xl px-4 py-2">Frequency: {s.frequency}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="px-6 py-20 bg-slate-900">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-black text-white uppercase tracking-tight mb-8 text-center">How Tiger Stripe Removal Works</h2>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {[
                { n: '01', t: 'Identify', d: 'Assess severity and type of gutter staining — tiger stripes, oxidation, or mineral deposits.' },
                { n: '02', t: 'Apply Dissolving Agent', d: 'A concentrated brightening compound is applied to the gutter face with a soft brush or low-pressure sprayer.' },
                { n: '03', t: 'Agitate', d: 'The compound is gently agitated to break the electrostatic bond between the stain and the gutter surface.' },
                { n: '04', t: 'Rinse', d: 'Thoroughly rinsed to reveal a clean, bright gutter face. No pressure washing needed on the gutter itself.' },
              ].map((s, i) => (
                <div>
                  <p className="text-blue-500 font-black text-2xl mb-2">{s.n}</p>
                  <h3 className="font-bold text-white mb-2 text-sm">{s.t}</h3>
                  <p className="text-slate-400 text-xs font-medium leading-relaxed">{s.d}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="px-6 py-20 bg-white">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl font-black text-slate-900 uppercase tracking-tight mb-8 text-center">Gutter FAQ</h2>
            <FaqAccordion items={FAQS} />
          </div>
        </section>

        <RelatedGuides guides={RELATED} />
        <QuoteForm />
      </div>
    </>
  );
}
