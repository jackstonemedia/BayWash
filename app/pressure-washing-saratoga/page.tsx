import React from 'react';
import type { Metadata } from 'next';
import { CheckCircle } from 'lucide-react';
import CityHero from '../../components/Sections/CityHero';
import FaqAccordion from '../../components/Sections/FaqAccordion';
import RelatedGuides from '../../components/Sections/RelatedGuides';
import CitiesGrid from '../../components/Sections/CitiesGrid';
import QuoteForm from '../../components/Sections/QuoteForm';

export const metadata: Metadata = {
  title: 'Pressure Washing Saratoga CA | Luxury Home Exterior Cleaning | BayWash',
  description: "Professional exterior cleaning for Saratoga luxury homes. Soft washing for wood siding, tile roofs, and natural stone. Expert service for estate-sized properties.",
};

const SERVICES = [
  { name: 'House Soft Washing', href: '/blog/house-washing-san-jose', desc: 'Low-pressure exterior washing for all siding types in Saratoga.' },
  { name: 'Roof Cleaning', href: '/blog/roof-cleaning', desc: 'Safe soft wash removal of algae and black streaks.' },
  { name: 'Driveway Cleaning', href: '/blog/driveway-cleaning', desc: 'Oil stains, rust, and concrete restoration.' },
  { name: 'Deck & Fence', href: '/blog/deck-cleaning', desc: 'Wood and composite deck and fence washing.' },
  { name: 'Gutter Brightening', href: '/blog/gutter-brightening', desc: 'Tiger stripe and exterior gutter whitening.' },
  { name: 'Concrete Cleaning', href: '/blog/concrete-cleaning', desc: 'Patio, sidewalk, and walkway cleaning.' },
];

const FAQS = [
  {
    question: "Do you work on luxury estate properties in Saratoga?",
    answer: "Yes. Many of our Saratoga clients have estate-sized properties with multiple structures, complex landscaping, pools, and premium exterior materials. We conduct site visits for all large properties and tailor our approach to each home's specific materials and layout."
  },
  {
    question: "Are your cleaning methods safe for clay tile roofs in Saratoga?",
    answer: "Yes. Clay tile is one of the most delicate roofing materials for cleaning. We use ground-based soft washing with specialized low-volume application — never walking on aged clay tile, which is brittle and can be cracked under foot traffic."
  },
  {
    question: "Can you clean natural stone and flagstone around pool areas?",
    answer: "Yes. Natural stone and flagstone require pH-neutral cleaning solutions to avoid etching or discoloring the surface. We use appropriate chemistry and low-to-moderate pressure depending on the stone type."
  }
];

const RELATED = [
  { title: "Roof Cleaning Guide", href: "/blog/roof-cleaning", description: "Clay tile and asphalt roof soft washing — the only safe method." },
  { title: "Deck Cleaning Guide", href: "/blog/deck-cleaning", description: "Natural wood and Ipe hardwood deck cleaning and restoration." },
  { title: "Concrete Cleaning Guide", href: "/blog/concrete-cleaning", description: "Flagstone, stone, and decorative concrete cleaning around pools and patios." },
];

const localSchema = {
  '@context': 'https://schema.org',
  '@type': 'Service',
  name: 'Pressure Washing Saratoga',
  provider: { '@type': 'LocalBusiness', name: 'BayWash Exterior', url: 'https://baywashexterior.com' },
  areaServed: { '@type': 'City', name: 'Saratoga', addressRegion: 'CA' },
};

const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: FAQS.map((f) => ({ '@type': 'Question', name: f.question, acceptedAnswer: { '@type': 'Answer', text: f.answer } })),
};

export default function SaratogaPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(localSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <div className="min-h-screen bg-white">
        <CityHero
          city="Saratoga"
          service="Pressure Washing"
          intro="Saratoga's elegant hillside estates, mature oak groves, and proximity to the Santa Cruz Mountains create both a stunning setting and a significant exterior cleaning challenge. Heavy canopy, persistent winter moisture, and premium exterior finishes require expert soft washing — not consumer pressure washers — to maintain without risk of damage."
          imageUrl="https://res.cloudinary.com/dbdrkehcp/image/upload/v1783653244/image0_1_zwfdtf.jpg"
          imageAlt="Pressure washing in Saratoga California - professional exterior cleaning service"
        />

        <section className="px-6 py-20 bg-white">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-black text-slate-900 uppercase tracking-tight mb-6">
              Exterior Cleaning in <span className="text-blue-600">Saratoga</span>
            </h2>
            <div className="space-y-4 text-slate-600 font-medium leading-relaxed">
              <p>Saratoga has one of the wealthiest residential markets in the Bay Area, with a housing stock that includes many estate-sized properties featuring natural wood siding, stone cladding, clay tile roofing, and high-end stucco finishes. These materials require specialist cleaning that preserves finish quality rather than simply blasting away surface contamination.</p>
              <p>The mature oak and bay laurel canopy throughout Saratoga's neighborhoods — particularly in the foothill areas near Villa Montalvo and the Saratoga Hills — creates near-constant biological growth pressure on exterior surfaces. Many Saratoga homeowners are on annual washing schedules.</p>
              <p>Saratoga's older estate homes, some dating to the 1920s and 30s, often have original or early-replacement stucco and wood that is both valuable and fragile. We have extensive experience cleaning heritage-era finishes without causing damage or stripping original paint.</p>
            </div>
          </div>
        </section>

        <section className="px-6 py-20 bg-slate-900">
          <div className="max-w-5xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-black text-white uppercase tracking-tight mb-8 text-center">
              Services in Saratoga
            </h2>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {SERVICES.map((s, i) => (
                <a key={i} href={s.href}
                  className="bg-slate-800/60 border border-slate-700 rounded-2xl p-6 hover:bg-slate-800 hover:border-blue-600 transition-all group">
                  <CheckCircle className="w-6 h-6 text-blue-400 mb-3" />
                  <h3 className="font-bold text-white mb-2 group-hover:text-blue-400 transition-colors">{s.name}</h3>
                  <p className="text-slate-400 text-sm font-medium leading-relaxed">{s.desc}</p>
                </a>
              ))}
            </div>
          </div>
        </section>

        <section className="px-6 py-20 bg-white">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl font-black text-slate-900 uppercase tracking-tight mb-8 text-center">
              Saratoga FAQ
            </h2>
            <FaqAccordion items={FAQS} />
          </div>
        </section>

        <RelatedGuides guides={RELATED} heading="Saratoga Cleaning Guides" />
        <CitiesGrid heading="Other Areas We Serve" excludeHref="/pressure-washing-saratoga" />
        <QuoteForm />
      </div>
    </>
  );
}
