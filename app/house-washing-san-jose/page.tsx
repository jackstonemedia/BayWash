import React from 'react';
import type { Metadata } from 'next';
import { CheckCircle, MapPin } from 'lucide-react';
import CityHero from '../../components/Sections/CityHero';
import FaqAccordion from '../../components/Sections/FaqAccordion';
import RelatedGuides from '../../components/Sections/RelatedGuides';
import CitiesGrid from '../../components/Sections/CitiesGrid';
import QuoteForm from '../../components/Sections/QuoteForm';

export const metadata: Metadata = {
  title: 'House Washing San Jose CA | Professional Exterior Cleaning | BayWash',
  description: 'Professional house washing in San Jose, CA. Soft washing for vinyl, stucco & wood siding. Remove algae, mold & mildew. Licensed, insured. Free quotes.',
};

const SERVICES = [
  { name: 'House Soft Washing', href: '/blog/house-washing-san-jose', desc: 'Low-pressure soft washing for vinyl, stucco, and wood siding.' },
  { name: 'Roof Cleaning', href: '/blog/roof-cleaning', desc: 'Safe removal of algae, moss, and black streaks from all roof types.' },
  { name: 'Driveway Cleaning', href: '/blog/driveway-cleaning', desc: 'Oil stains, rust, tire marks, and concrete restoration.' },
  { name: 'Deck & Fence Washing', href: '/blog/deck-cleaning', desc: 'Cedar, redwood, composite, and vinyl cleaning and restoration.' },
  { name: 'Gutter Brightening', href: '/blog/gutter-brightening', desc: 'Tiger stripe removal and gutter exterior whitening.' },
  { name: 'Concrete Cleaning', href: '/blog/concrete-cleaning', desc: 'Patios, sidewalks, and walkway cleaning and mold removal.' },
];

const FAQS = [
  { question: 'Do you offer house washing in San Jose?', answer: 'Yes. BayWash serves all of San Jose — from Willow Glen and Almaden Valley to Berryessa and Evergreen. We provide soft washing, roof cleaning, driveway pressure washing, and all exterior cleaning services.' },
  { question: 'How often do San Jose homes need to be washed?', answer: 'Most San Jose homes benefit from house washing every 12–24 months. Homes under large oak trees or in shaded neighborhoods may need annual service due to accelerated algae growth from the winter moisture cycle.' },
  { question: 'What areas of San Jose do you serve?', answer: 'We serve all of San Jose including Almaden Valley, Willow Glen, Rose Garden, Berryessa, Evergreen, Silver Creek, Blossom Valley, Cambrian, and surrounding neighborhoods.' },
];

const RELATED = [
  { title: 'Complete House Washing Guide', href: '/blog/house-washing-san-jose', description: 'Everything you need to know about soft washing your home\'s exterior in San Jose.' },
  { title: 'Roof Cleaning San Jose', href: '/blog/roof-cleaning', description: 'Safe soft wash removal of algae, moss, and black streaks.' },
  { title: 'Driveway Cleaning Guide', href: '/blog/driveway-cleaning', description: 'Oil stains, rust, and concrete restoration for San Jose driveways.' },
];

const localSchema = {
  '@context': 'https://schema.org',
  '@type': 'Service',
  name: 'House Washing San Jose',
  provider: { '@type': 'LocalBusiness', name: 'BayWash Exterior', url: 'https://baywashexterior.com' },
  areaServed: { '@type': 'City', name: 'San Jose', addressRegion: 'CA' },
  description: 'Professional house washing and exterior cleaning services in San Jose, California.',
};

const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: FAQS.map((f) => ({ '@type': 'Question', name: f.question, acceptedAnswer: { '@type': 'Answer', text: f.answer } })),
};

export default function SanJoseCityPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(localSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <div className="min-h-screen bg-white">
        <CityHero
          city="San Jose"
          service="House Washing"
          intro="San Jose's mix of fog-drenched winters and dry summers creates ideal conditions for algae and mildew on home exteriors. BayWash provides professional soft washing and pressure washing services across all San Jose neighborhoods — from Almaden Valley to Berryessa."
          imageUrl="https://res.cloudinary.com/dbdrkehcp/image/upload/v1768542539/When-Is-the-Best-Time-to-Pressure-Wash-Your-House-1024x683_skl9ir.png"
          imageAlt="House washing San Jose California - professional exterior soft washing service"
        />

        {/* Local Context */}
        <section className="px-6 py-20 bg-white">
          <div className="max-w-4xl mx-auto">
            <h2>
              Why San Jose Homes Need <span className="text-blue-600">Regular Washing</span>
            </h2>
            <div className="space-y-5 text-slate-600 font-medium leading-relaxed">
              <p>San Jose's unique climate creates challenging conditions for home exteriors. The marine layer that pushes inland from the Bay during winter months keeps north-facing walls damp for extended periods — prime conditions for Gloeocapsa Magma (the algae responsible for black streaks) and mildew colonies to establish and spread.</p>
              <p>Neighborhoods like Almaden Valley and Los Altos Hills — with their heavy oak and eucalyptus canopy — experience even faster biological growth cycles. Homes in these areas often require annual soft washing to prevent accelerated deterioration of siding and paint.</p>
              <p>Meanwhile, San Jose's hot, dry summers cause a different problem: pollen, dust, and air pollution (particularly near major corridors like 101, 280, and 880) creates a persistent film on siding that makes homes look dingy despite no organic growth.</p>
            </div>
          </div>
        </section>

        {/* Services */}
        <section className="px-6 py-20 bg-slate-900">
          <div className="max-w-5xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-black text-white uppercase tracking-tight mb-8 text-center">Services in San Jose</h2>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {SERVICES.map((s, i) => (
                <a>
                  <CheckCircle className="w-6 h-6 text-blue-400 mb-3" />
                  <h3 className="font-bold text-white mb-2 group-hover:text-blue-400 transition-colors">{s.name}</h3>
                  <p className="text-slate-400 text-sm font-medium leading-relaxed">{s.desc}</p>
                </a>
              ))}
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section className="px-6 py-20 bg-white">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl font-black text-slate-900 uppercase tracking-tight mb-8 text-center">San Jose FAQ</h2>
            <FaqAccordion items={FAQS} />
          </div>
        </section>

        <RelatedGuides guides={RELATED} heading="San Jose Cleaning Guides" />
        <CitiesGrid heading="Other Areas We Serve" excludeHref="/house-washing-san-jose" />
        <QuoteForm />
      </div>
    </>
  );
}
