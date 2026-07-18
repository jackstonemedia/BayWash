import React from 'react';
import type { Metadata } from 'next';
import { CheckCircle } from 'lucide-react';
import CityHero from '../../components/Sections/CityHero';
import FaqAccordion from '../../components/Sections/FaqAccordion';
import RelatedGuides from '../../components/Sections/RelatedGuides';
import CitiesGrid from '../../components/Sections/CitiesGrid';
import QuoteForm from '../../components/Sections/QuoteForm';

export const metadata: Metadata = {
  title: 'Roof Cleaning Sunnyvale CA | Algae & Moss Removal | BayWash',
  description: 'Professional roof cleaning in Sunnyvale, CA. Soft wash removal of algae, moss, and black streaks from asphalt, tile, and metal roofs. Free quotes from BayWash.',
};

const SERVICES = [
  { name: 'Roof Soft Washing', href: '/blog/roof-cleaning', desc: 'Safe, no-pressure algae and moss removal — the ARMA-recommended method.' },
  { name: 'House Washing', href: '/blog/house-washing-san-jose', desc: 'Full exterior soft washing for Sunnyvale homes and their unique stucco and wood siding.' },
  { name: 'Driveway Cleaning', href: '/blog/driveway-cleaning', desc: 'Concrete and paver cleaning for Sunnyvale residential and commercial properties.' },
  { name: 'Gutter Brightening', href: '/blog/gutter-brightening', desc: 'Tiger stripe removal and gutter whitening.' },
  { name: 'Deck Cleaning', href: '/blog/deck-cleaning', desc: 'Deck and patio cleaning for Sunnyvale outdoor living spaces.' },
  { name: 'Commercial Washing', href: '/blog/commercial-pressure-washing', desc: 'Office park and retail cleaning along Murphy Avenue and Mathilda corridors.' },
];

const FAQS = [
  { question: 'Does Sunnyvale\'s climate make roof cleaning more necessary?', answer: 'Sunnyvale sits in a drier pocket of the South Bay compared to coastal cities, but winter moisture from the Bay still creates algae growth conditions. Tile roofs in Sunnyvale are particularly susceptible to algae in valleys and shaded sections.' },
  { question: 'What kind of roofs are most common in Sunnyvale?', answer: 'Sunnyvale has a large stock of concrete tile and flat foam roofs from 1970s–1990s construction, alongside many newer asphalt shingle homes. We soft wash all roof types safely and effectively.' },
  { question: 'Do you offer roof cleaning in all Sunnyvale neighborhoods?', answer: 'Yes. We serve all of Sunnyvale including Lakewood Village, Cherry Chase, Borregas, Ponderosa, Orchard, and all surrounding neighborhoods.' },
];

const RELATED = [
  { title: 'Roof Cleaning Guide', href: '/blog/roof-cleaning', description: 'Complete guide to Gloeocapsa Magma, moss, and soft wash roof cleaning.' },
  { title: 'Seasonal Cleaning Guide', href: '/blog/seasonal-cleaning-guide', description: 'When to schedule roof and home washing throughout the Bay Area year.' },
  { title: 'House Washing Guide', href: '/blog/house-washing-san-jose', description: 'Soft washing for vinyl, stucco, and wood siding in the Bay Area.' },
];

const localSchema = {
  '@context': 'https://schema.org',
  '@type': 'Service',
  name: 'Roof Cleaning Sunnyvale',
  provider: { '@type': 'LocalBusiness', name: 'BayWash Exterior', url: 'https://baywashexterior.com' },
  areaServed: { '@type': 'City', name: 'Sunnyvale', addressRegion: 'CA' },
};

const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: FAQS.map((f) => ({ '@type': 'Question', name: f.question, acceptedAnswer: { '@type': 'Answer', text: f.answer } })),
};

export default function SunnyvalePage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(localSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <div className="min-h-screen bg-white">
        <CityHero
          city="Sunnyvale"
          service="Roof Cleaning"
          intro="Sunnyvale homeowners trust BayWash for safe, effective roof cleaning that removes algae, moss, and black streaks without damaging shingles or tile. Our ground-based soft wash approach is the only method recommended by major shingle manufacturers."
          imageUrl="https://res.cloudinary.com/dbdrkehcp/image/upload/v1768542539/When-Is-the-Best-Time-to-Pressure-Wash-Your-House-1024x683_skl9ir.png"
          imageAlt="Roof cleaning Sunnyvale California - soft wash algae and moss removal"
        />

        <section className="px-6 py-20 bg-white">
          <div className="max-w-4xl mx-auto">
            <h2>
              Roof Cleaning in <span className="text-blue-600">Sunnyvale</span>
            </h2>
            <div className="space-y-5 text-slate-600 font-medium leading-relaxed">
              <p>Sunnyvale's housing stock is a mix of post-WWII tract homes, 1970s–1990s developments, and newer construction — many featuring concrete tile or flat foam roofing that is particularly prone to algae growth in shaded valley sections and near gutters.</p>
              <p>The city's proximity to the Bay means winter fog and light rain create ideal conditions for Gloeocapsa Magma (the cyanobacteria responsible for black roof streaks) to establish and spread. Once present, it feeds on the limestone filler in asphalt shingles — literally eating your roof.</p>
              <p>Sunnyvale homeowners who notice dark streaking or discoloration on their roofs should have it treated promptly. Soft washing eliminates the organism at its root, stops the spread, and extends the functional life of the roof — often by many years.</p>
            </div>
          </div>
        </section>

        <section className="px-6 py-20 bg-slate-900">
          <div className="max-w-5xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-black text-white uppercase tracking-tight mb-8 text-center">Services in Sunnyvale</h2>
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

        <section className="px-6 py-20 bg-white">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl font-black text-slate-900 uppercase tracking-tight mb-8 text-center">Sunnyvale Roof Cleaning FAQ</h2>
            <FaqAccordion items={FAQS} />
          </div>
        </section>

        <RelatedGuides guides={RELATED} heading="Sunnyvale Cleaning Guides" />
        <CitiesGrid heading="Other Areas We Serve" excludeHref="/roof-cleaning-sunnyvale" />
        <QuoteForm />
      </div>
    </>
  );
}
