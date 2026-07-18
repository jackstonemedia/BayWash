import React from 'react';
import type { Metadata } from 'next';
import { CheckCircle } from 'lucide-react';
import CityHero from '../../components/Sections/CityHero';
import FaqAccordion from '../../components/Sections/FaqAccordion';
import RelatedGuides from '../../components/Sections/RelatedGuides';
import CitiesGrid from '../../components/Sections/CitiesGrid';
import QuoteForm from '../../components/Sections/QuoteForm';

export const metadata: Metadata = {
  title: 'Pressure Washing Los Gatos CA | House & Roof Cleaning | BayWash',
  description: "Professional pressure washing in Los Gatos, CA. Expert soft washing for luxury homes, wood siding, and tile roofs in the Los Gatos foothills. Free quotes.",
};

const SERVICES = [
  { name: 'House Soft Washing', href: '/blog/house-washing-san-jose', desc: 'Low-pressure exterior washing for all siding types in Los Gatos.' },
  { name: 'Roof Cleaning', href: '/blog/roof-cleaning', desc: 'Safe soft wash removal of algae and black streaks.' },
  { name: 'Driveway Cleaning', href: '/blog/driveway-cleaning', desc: 'Oil stains, rust, and concrete restoration.' },
  { name: 'Deck & Fence', href: '/blog/deck-cleaning', desc: 'Wood and composite deck and fence washing.' },
  { name: 'Gutter Brightening', href: '/blog/gutter-brightening', desc: 'Tiger stripe and exterior gutter whitening.' },
  { name: 'Concrete Cleaning', href: '/blog/concrete-cleaning', desc: 'Patio, sidewalk, and walkway cleaning.' },
];

const FAQS = [
  {
    question: "Do you soft wash homes in the Los Gatos foothills?",
    answer: "Yes. We regularly service homes in the Los Gatos hills and mountain communities including Belgatos, Bella Vista, and hillside properties near Lexington Reservoir. These homes typically need annual or biennial soft washing due to the heavy canopy and moisture."
  },
  {
    question: "Are your cleaning methods safe for natural wood siding?",
    answer: "Yes. Natural wood siding requires low-pressure cleaning (under 800 PSI) with appropriate cleaning solutions. We never use high-pressure washing on wood — it raises the grain and causes irreversible surface damage. Our approach preserves the wood while removing biological growth effectively."
  },
  {
    question: "Can you handle large estate properties in Los Gatos?",
    answer: "Yes. We work on properties of all sizes, including large estates with multiple structures, extensive hardscaping, pool decks, and complex site access. We conduct a site visit for larger properties to provide accurate quotes."
  }
];

const RELATED = [
  { title: "House Washing Guide", href: "/blog/house-washing-san-jose", description: "Soft washing for vinyl, stucco, wood, and stone siding." },
  { title: "Roof Cleaning Guide", href: "/blog/roof-cleaning", description: "Tile and asphalt roof soft washing — safe algae removal." },
  { title: "Deck Cleaning Guide", href: "/blog/deck-cleaning", description: "Natural wood and composite deck washing and restoration." },
];

const localSchema = {
  '@context': 'https://schema.org',
  '@type': 'Service',
  name: 'Pressure Washing Los Gatos',
  provider: { '@type': 'LocalBusiness', name: 'BayWash Exterior', url: 'https://baywashexterior.com' },
  areaServed: { '@type': 'City', name: 'Los Gatos', addressRegion: 'CA' },
};

const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: FAQS.map((f) => ({ '@type': 'Question', name: f.question, acceptedAnswer: { '@type': 'Answer', text: f.answer } })),
};

export default function LosGatosPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(localSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <div className="min-h-screen bg-white">
        <CityHero
          city="Los Gatos"
          service="Pressure Washing"
          intro="Los Gatos is surrounded by heavily forested foothills and sits at the edge of the Santa Cruz Mountains — creating one of the most biologically aggressive exterior cleaning environments in the South Bay. Dense oak and redwood canopy, heavy winter moisture, and persistent shade combine to make professional house washing a near-annual necessity for Los Gatos homes."
          imageUrl="https://res.cloudinary.com/dbdrkehcp/image/upload/v1783653244/image0_1_zwfdtf.jpg"
          imageAlt="Pressure washing in Los Gatos California - professional exterior cleaning service"
        />

        <section className="px-6 py-20 bg-white">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-black text-slate-900 uppercase tracking-tight mb-6">
              Exterior Cleaning in <span className="text-blue-600">Los Gatos</span>
            </h2>
            <div className="space-y-4 text-slate-600 font-medium leading-relaxed">
              <p>The Los Gatos foothills retain moisture far longer than flatland cities. After a winter rain, shaded north-facing walls in neighborhoods like Belgatos, Bella Vista, and the hills above Highway 17 may remain damp for days — long enough for algae spores to establish and begin colonizing siding.</p>
              <p>Los Gatos has a significant inventory of premium homes with mixed exterior materials — natural wood siding, stucco, stone veneer, and standing-seam metal roofing. Each material requires a different approach. High pressure is never appropriate for wood siding or stone; soft washing is the correct method.</p>
              <p>Tile roofs are common throughout Los Gatos, and the valley and ridge areas of aging concrete tile roofs accumulate significant moss and algae growth — particularly on the north-facing slopes. Professional soft washing restores these roofs without the brittleness risk of high-pressure cleaning.</p>
            </div>
          </div>
        </section>

        <section className="px-6 py-20 bg-slate-900">
          <div className="max-w-5xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-black text-white uppercase tracking-tight mb-8 text-center">
              Services in Los Gatos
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
              Los Gatos FAQ
            </h2>
            <FaqAccordion items={FAQS} />
          </div>
        </section>

        <RelatedGuides guides={RELATED} heading="Los Gatos Cleaning Guides" />
        <CitiesGrid heading="Other Areas We Serve" excludeHref="/pressure-washing-los-gatos" />
        <QuoteForm />
      </div>
    </>
  );
}
