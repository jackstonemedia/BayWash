import React from 'react';
import type { Metadata } from 'next';
import { CheckCircle } from 'lucide-react';
import CityHero from '../../components/Sections/CityHero';
import FaqAccordion from '../../components/Sections/FaqAccordion';
import RelatedGuides from '../../components/Sections/RelatedGuides';
import CitiesGrid from '../../components/Sections/CitiesGrid';
import QuoteForm from '../../components/Sections/QuoteForm';

export const metadata: Metadata = {
  title: 'Pressure Washing Milpitas CA | House & Exterior Cleaning | BayWash',
  description: "Professional pressure washing in Milpitas, CA. House washing, roof cleaning, and driveway cleaning near the Milpitas BART corridor. Free quotes from BayWash.",
};

const SERVICES = [
  { name: 'House Soft Washing', href: '/blog/house-washing-san-jose', desc: 'Low-pressure exterior washing for all siding types in Milpitas.' },
  { name: 'Roof Cleaning', href: '/blog/roof-cleaning', desc: 'Safe soft wash removal of algae and black streaks.' },
  { name: 'Driveway Cleaning', href: '/blog/driveway-cleaning', desc: 'Oil stains, rust, and concrete restoration.' },
  { name: 'Deck & Fence', href: '/blog/deck-cleaning', desc: 'Wood and composite deck and fence washing.' },
  { name: 'Gutter Brightening', href: '/blog/gutter-brightening', desc: 'Tiger stripe and exterior gutter whitening.' },
  { name: 'Concrete Cleaning', href: '/blog/concrete-cleaning', desc: 'Patio, sidewalk, and walkway cleaning.' },
];

const FAQS = [
  {
    question: "Do you serve Milpitas neighborhoods near the Bay?",
    answer: "Yes. We serve all of Milpitas including neighborhoods near Alviso, Calaveras Reservoir, the Great Mall corridor, and the BART station area. Homes near the Bay often require more frequent cleaning due to elevated humidity."
  },
  {
    question: "Why are Milpitas homes near the Bay especially prone to algae?",
    answer: "The proximity to the Bay creates higher sustained humidity year-round compared to inland cities. This prevents exterior surfaces from fully drying between fog events, creating persistent conditions for algae and mildew growth."
  },
  {
    question: "Do you provide commercial washing near the Milpitas BART station?",
    answer: "Yes. The mixed-use development near the Milpitas BART station includes retail, office, and residential properties. We serve commercial clients throughout this corridor."
  }
];

const RELATED = [
  { title: "House Washing Guide", href: "/blog/house-washing-san-jose", description: "Complete exterior soft washing guide for Bay Area homeowners." },
  { title: "Soft Washing Explained", href: "/blog/soft-washing-explained", description: "Why soft washing outperforms pressure washing for siding and roofs." },
  { title: "Seasonal Cleaning Guide", href: "/blog/seasonal-cleaning-guide", description: "Bay Area seasonal exterior cleaning schedule." },
];

const localSchema = {
  '@context': 'https://schema.org',
  '@type': 'Service',
  name: 'Pressure Washing Milpitas',
  provider: { '@type': 'LocalBusiness', name: 'BayWash Exterior', url: 'https://baywashexterior.com' },
  areaServed: { '@type': 'City', name: 'Milpitas', addressRegion: 'CA' },
};

const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: FAQS.map((f) => ({ '@type': 'Question', name: f.question, acceptedAnswer: { '@type': 'Answer', text: f.answer } })),
};

export default function MilpitasPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(localSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <div className="min-h-screen bg-white">
        <CityHero
          city="Milpitas"
          service="Pressure Washing"
          intro="Milpitas sits at the northeastern edge of Silicon Valley, bordering the Bay and the Diablo Range foothills. This geographic position — with Bay moisture to the west and hillside canopy to the east — creates year-round conditions for algae and mildew growth on home exteriors. BayWash provides professional soft washing and pressure washing throughout Milpitas."
          imageUrl="https://res.cloudinary.com/dbdrkehcp/image/upload/v1783653244/image0_1_zwfdtf.jpg"
          imageAlt="Pressure washing in Milpitas California - professional exterior cleaning service"
        />

        <section className="px-6 py-20 bg-white">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-black text-slate-900 uppercase tracking-tight mb-6">
              Exterior Cleaning in <span className="text-blue-600">Milpitas</span>
            </h2>
            <div className="space-y-4 text-slate-600 font-medium leading-relaxed">
              <p>Milpitas' location near the Alviso sloughs and the southern edge of the Bay means homes in the western neighborhoods experience some of the highest ambient humidity in the South Bay. This translates to faster algae and mildew cycles than cities further inland.</p>
              <p>The city's rapid residential growth over the past two decades means Milpitas has a wide range of housing types — from older ranch-style homes near the city center to new mixed-use developments near the BART station. Each housing type requires a tailored approach to exterior cleaning.</p>
              <p>Homes near the foothills in the eastern Milpitas neighborhoods — backing up to Ed Levin County Park — face heavy tree pollen accumulation and increased biological growth pressure from the surrounding eucalyptus and oak canopy.</p>
            </div>
          </div>
        </section>

        <section className="px-6 py-20 bg-slate-900">
          <div className="max-w-5xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-black text-white uppercase tracking-tight mb-8 text-center">
              Services in Milpitas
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
              Milpitas FAQ
            </h2>
            <FaqAccordion items={FAQS} />
          </div>
        </section>

        <RelatedGuides guides={RELATED} heading="Milpitas Cleaning Guides" />
        <CitiesGrid heading="Other Areas We Serve" excludeHref="/pressure-washing-milpitas" />
        <QuoteForm />
      </div>
    </>
  );
}
