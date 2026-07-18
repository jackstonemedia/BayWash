import React from 'react';
import type { Metadata } from 'next';
import BlogHero from '../../../components/Sections/BlogHero';
import FaqAccordion from '../../../components/Sections/FaqAccordion';
import RelatedGuides from '../../../components/Sections/RelatedGuides';
import QuoteForm from '../../../components/Sections/QuoteForm';

export const metadata: Metadata = {
  title: 'Fence Cleaning: Wood, Vinyl, Composite & Metal | BayWash Exterior',
  description: 'Professional fence cleaning in San Jose for all fence types. Wood, vinyl, composite, and metal fence washing guide — methods, frequency, and costs.',
};

const FENCE_TYPES = [
  {
    type: 'Wood Fences (Cedar, Pine, Redwood)',
    icon: '🪵',
    desc: 'Wood fences are porous and trap organic material, making them highly susceptible to mold, mildew, and gray weathering. Over time, untreated wood darkens and can develop surface rot.',
    method: 'Low-pressure washing (under 800 PSI) with a mildewcidal cleaning solution. The wood is typically brightened afterward to restore natural color and open the grain — especially important before applying sealant or stain.',
    caution: 'High pressure damages wood grain and causes splintering. Never use a rotating turbo nozzle on wood fencing.',
  },
  {
    type: 'Vinyl Fences',
    icon: '⬜',
    desc: 'Vinyl fencing is durable and relatively low-maintenance, but it is not self-cleaning. Algae, mold, and mineral deposits from irrigation water create a green or chalky film that doesn\'t rinse away with rain.',
    method: 'Soft washing with a mild sodium hypochlorite solution removes biological growth completely. The low pressure prevents warping or cracking of PVC panels and posts.',
    caution: 'Avoid high-pressure washing on vinyl — even consumer-grade washers can crack, warp, or discolor white vinyl panels.',
  },
  {
    type: 'Composite Fences',
    icon: '🏗️',
    desc: 'Composite materials (recycled wood/plastic) resist rot but accumulate surface mold and staining. The surface texture can trap dirt and organic debris.',
    method: 'Similar to composite decking — moderate pressure (1,000–1,500 PSI) with a fan tip and mild detergent. Chemical solutions must be pH-safe for composite materials.',
    caution: 'Check manufacturer specs before cleaning — some composite fence products have coating warranties that may be voided by certain chemicals.',
  },
  {
    type: 'Metal Fences (Wrought Iron, Aluminum, Steel)',
    icon: '⚙️',
    desc: 'Metal fences collect dust, air pollution, and surface oxidation. Wrought iron in older Bay Area neighborhoods is particularly susceptible to rust.',
    method: 'Medium-pressure washing (1,500–2,000 PSI) with rust-inhibiting detergents. Rust stains on surrounding concrete are treated with oxalic acid. Bare metal should be sealed or painted promptly after cleaning to prevent rapid re-oxidation.',
    caution: 'Avoid concentrated acids on aluminum — they can etch and pit the surface permanently.',
  },
];

const FAQS = [
  { question: 'Will fence washing restore the original color?', answer: 'For wood fences, professional cleaning combined with a wood brightener will restore much of the original color by removing gray weathering and biological staining. Results depend on the age and condition of the wood — very weathered fences may require staining rather than cleaning alone.' },
  { question: 'How often should I have my fence cleaned?', answer: 'Most Bay Area fences benefit from cleaning every 2–3 years. Wood fences in shaded areas may need annual cleaning to prevent mold and mildew from accelerating rot.' },
  { question: 'Can you clean stained or painted fences?', answer: 'Yes, with care. Painted surfaces require soft washing to avoid stripping paint. Stained wood fences can generally be cleaned at low pressure. We assess the paint or stain condition before proceeding.' },
];

const RELATED = [
  { title: 'Deck Cleaning Guide', href: '/blog/deck-cleaning', description: 'Wood, composite, and hardwood deck washing and restoration.' },
  { title: 'House Washing Guide', href: '/blog/house-washing-san-jose', description: 'Complete exterior house washing including siding and trim.' },
  { title: 'Before & After Showcase', href: '/blog/before-after-showcase', description: 'See real fence and deck cleaning results from across the Bay Area.' },
];

const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: FAQS.map((f) => ({ '@type': 'Question', name: f.question, acceptedAnswer: { '@type': 'Answer', text: f.answer } })),
};

export default function FenceCleaningGuide() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <div className="min-h-screen bg-white">
        <BlogHero
          badge="Fence Cleaning Guide"
          title="Fence Cleaning: Wood, Vinyl, Composite & Metal"
          subtitle="Each fence material requires a different cleaning method, pressure, and chemistry. Using the wrong approach can warp, crack, or discolor your fence."
          imageUrl="https://res.cloudinary.com/dbdrkehcp/image/upload/v1783653249/image2_1_dblgrn.jpg"
          imageAlt="Wood fence being professionally cleaned and restored in San Jose"
        />

        <section className="px-6 py-20 bg-white">
          <div className="max-w-4xl mx-auto">
            <h2>
              Cleaning by <span className="text-blue-600">Fence Material</span>
            </h2>
            <div className="space-y-6">
              {FENCE_TYPES.map((f, i) => (
                <div>
                  <div className="flex items-center gap-3 mb-4">
                    <span className="text-3xl">{f.icon}</span>
                    <h3 className="font-black text-slate-900 text-xl">{f.type}</h3>
                  </div>
                  <p className="text-slate-600 font-medium text-sm leading-relaxed mb-3">{f.desc}</p>
                  <p className="text-slate-600 font-medium text-sm leading-relaxed mb-3"><strong className="text-blue-700">Method:</strong> {f.method}</p>
                  <p className="text-amber-700 font-semibold text-sm bg-amber-50 border border-amber-200 rounded-xl p-3">⚠️ {f.caution}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="px-6 py-20 bg-white border-t border-slate-200">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl font-black text-slate-900 uppercase tracking-tight mb-8 text-center">Fence Cleaning FAQ</h2>
            <FaqAccordion items={FAQS} />
          </div>
        </section>

        <RelatedGuides guides={RELATED} />
        <QuoteForm />
      </div>
    </>
  );
}
