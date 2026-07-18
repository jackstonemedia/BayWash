import React from 'react';
import type { Metadata } from 'next';
import { CheckCircle } from 'lucide-react';
import CityHero from '../../components/Sections/CityHero';
import FaqAccordion from '../../components/Sections/FaqAccordion';
import RelatedGuides from '../../components/Sections/RelatedGuides';
import CitiesGrid from '../../components/Sections/CitiesGrid';
import QuoteForm from '../../components/Sections/QuoteForm';

export const metadata: Metadata = {
  title: 'Pressure Washing Fremont CA | House & Exterior Cleaning | BayWash',
  description: 'Professional pressure washing in Fremont, CA. House washing, concrete cleaning, and commercial pressure washing across all Fremont neighborhoods. Free quotes.',
};

const SERVICES = [
  { name: 'House Soft Washing', href: '/blog/house-washing-san-jose', desc: 'Low-pressure exterior washing for all siding types in Fremont.' },
  { name: 'Roof Cleaning', href: '/blog/roof-cleaning', desc: 'Safe soft wash removal of algae and black streaks.' },
  { name: 'Driveway Cleaning', href: '/blog/driveway-cleaning', desc: 'Oil stains, rust, and concrete restoration.' },
  { name: 'Deck & Fence', href: '/blog/deck-cleaning', desc: 'Wood and composite deck and fence washing.' },
  { name: 'Gutter Brightening', href: '/blog/gutter-brightening', desc: 'Tiger stripe and exterior gutter whitening.' },
  { name: 'Concrete Cleaning', href: '/blog/concrete-cleaning', desc: 'Patio, sidewalk, and walkway cleaning.' },
];

const FAQS = [
  {
    question: 'Do you serve all of Fremont\'s neighborhoods?',
    answer: 'Yes. We serve Centerville, Niles, Mission San Jose, Irvington, Warm Springs, Ardenwood, and all other Fremont neighborhoods. Each area has distinct exterior cleaning needs based on proximity to the Bay, tree coverage, and housing age.',
  },
  {
    question: 'Can you handle large commercial properties in Fremont?',
    answer: 'Yes. We regularly work on larger commercial properties throughout Fremont including warehouses, office buildings, and retail centers. We schedule commercial work around business hours when needed.',
  },
  {
    question: 'How does Bay proximity affect exterior cleaning in Fremont?',
    answer: 'Fremont neighborhoods near the Bay and the Coyote Hills Regional Park experience higher humidity year-round. This creates faster biological growth cycles — homes in these areas typically need washing every 12 months rather than every 18-24 months.',
  },
];

const RELATED = [
  { title: 'House Washing Guide', href: '/blog/house-washing-san-jose', description: 'Complete guide to exterior soft washing for Bay Area homes.' },
  { title: 'Commercial Pressure Washing', href: '/blog/commercial-pressure-washing', description: 'Warehouses, office buildings, and commercial exterior cleaning.' },
  { title: 'Driveway Cleaning Guide', href: '/blog/driveway-cleaning', description: 'Oil stains, rust, and concrete restoration for driveways.' },
];

const localSchema = {
  '@context': 'https://schema.org',
  '@type': 'Service',
  name: 'Pressure Washing Fremont',
  provider: { '@type': 'LocalBusiness', name: 'BayWash Exterior', url: 'https://baywashexterior.com' },
  areaServed: { '@type': 'City', name: 'Fremont', addressRegion: 'CA' },
};

const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: FAQS.map((f) => ({ '@type': 'Question', name: f.question, acceptedAnswer: { '@type': 'Answer', text: f.answer } })),
};

export default function FremontPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(localSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <div className="min-h-screen bg-white">
        <CityHero
          city="Fremont"
          service="Pressure Washing"
          intro="Fremont is the fourth-largest city in the Bay Area — a diverse, sprawling community of distinct neighborhoods ranging from Niles Canyon and Mission San Jose near the Diablo Range foothills to newer developments near the Warm Springs BART station. BayWash provides exterior cleaning services throughout Fremont."
          imageUrl="https://res.cloudinary.com/dbdrkehcp/image/upload/v1783653244/image0_1_zwfdtf.jpg"
          imageAlt="Pressure washing in Fremont California - professional exterior cleaning service"
        />

        <section className="px-6 py-20 bg-white">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-black text-slate-900 uppercase tracking-tight mb-6">
              Exterior Cleaning in <span className="text-blue-600">Fremont</span>
            </h2>
            <div className="space-y-4 text-slate-600 font-medium leading-relaxed">
              <p>Fremont's geography spans from Bay-adjacent lowlands near Newark to foothill neighborhoods at the base of the Diablo Range — and the cleaning needs differ significantly between these areas. Lowland neighborhoods near the Bay experience higher sustained humidity and therefore more aggressive biological growth cycles.</p>
              <p>The Niles Historic District and Mission San Jose neighborhood have a large inventory of older homes — some dating to the late 1800s and early 1900s — with original or heritage-era finishes. These properties require expert soft washing at significantly lower pressures than modern construction.</p>
              <p>Fremont also hosts significant commercial and industrial activity, particularly near the Tesla manufacturing facility and the Warm Springs tech corridor. Commercial exterior cleaning for warehouses, office buildings, and retail properties is a regular part of our Fremont work.</p>
            </div>
          </div>
        </section>

        <section className="px-6 py-20 bg-slate-900">
          <div className="max-w-5xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-black text-white uppercase tracking-tight mb-8 text-center">Services in Fremont</h2>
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
            <h2 className="text-3xl font-black text-slate-900 uppercase tracking-tight mb-8 text-center">Fremont FAQ</h2>
            <FaqAccordion items={FAQS} />
          </div>
        </section>

        <RelatedGuides guides={RELATED} heading="Fremont Cleaning Guides" />
        <CitiesGrid heading="Other Areas We Serve" excludeHref="/pressure-washing-fremont" />
        <QuoteForm />
      </div>
    </>
  );
}
