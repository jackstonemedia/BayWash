import React from 'react';
import type { Metadata } from 'next';
import { CheckCircle } from 'lucide-react';
import CityHero from '../../components/Sections/CityHero';
import FaqAccordion from '../../components/Sections/FaqAccordion';
import RelatedGuides from '../../components/Sections/RelatedGuides';
import CitiesGrid from '../../components/Sections/CitiesGrid';
import QuoteForm from '../../components/Sections/QuoteForm';

export const metadata: Metadata = {
  title: 'House Washing Cupertino CA | Exterior Cleaning | BayWash',
  description: 'Professional house washing and exterior cleaning in Cupertino, CA. Soft washing for vinyl, stucco & tile roofs near Apple Park. Free quotes from BayWash.',
};

const SERVICES = [
  { name: 'House Soft Washing', href: '/blog/house-washing-san-jose', desc: 'Safe cleaning for Cupertino\'s vinyl, stucco, and fiber cement homes.' },
  { name: 'Roof Cleaning', href: '/blog/roof-cleaning', desc: 'Tile and asphalt roof soft washing — common in Cupertino\'s Rancho Rinconada and Monta Vista areas.' },
  { name: 'Driveway & Concrete', href: '/blog/driveway-cleaning', desc: 'Oil stains and concrete restoration for Cupertino residential driveways.' },
  { name: 'Deck Cleaning', href: '/blog/deck-cleaning', desc: 'Cedar and composite deck washing near creek corridors.' },
  { name: 'Gutter Brightening', href: '/blog/gutter-brightening', desc: 'Tiger stripe and gutter exterior whitening.' },
  { name: 'Fence Cleaning', href: '/blog/fence-cleaning', desc: 'Wood and vinyl fence washing for Cupertino\'s dense residential neighborhoods.' },
];

const FAQS = [
  { question: 'Do you wash homes in all Cupertino neighborhoods?', answer: 'Yes. We serve Monta Vista, Garden Gate, Rancho Rinconada, Sunridge, Oak Valley, and all Cupertino neighborhoods including areas near Stevens Creek and the Cupertino foothills.' },
  { question: 'Does Cupertino\'s proximity to the foothills affect cleaning needs?', answer: 'Yes. Homes in the western Cupertino foothills have heavier tree canopy and higher moisture retention, which accelerates algae and moss growth. Annual washing is often recommended for these properties.' },
  { question: 'Are your cleaning solutions safe for Cupertino gardens?', answer: 'Yes. We pre-wet and post-rinse all landscaping before and after cleaning. Our biodegradable solutions rapidly break down and have minimal impact on established gardens when applied correctly.' },
];

const RELATED = [
  { title: 'House Washing Guide', href: '/blog/house-washing-san-jose', description: 'Bay Area house washing — frequency, what\'s included, and what to expect.' },
  { title: 'Deck Cleaning Guide', href: '/blog/deck-cleaning', description: 'Cedar and composite deck cleaning for South Bay homeowners.' },
  { title: 'Fence Cleaning Guide', href: '/blog/fence-cleaning', description: 'Wood, vinyl, and composite fence washing methods explained.' },
];

const localSchema = { '@context': 'https://schema.org', '@type': 'Service', name: 'House Washing Cupertino', provider: { '@type': 'LocalBusiness', name: 'BayWash Exterior', url: 'https://baywashexterior.com' }, areaServed: { '@type': 'City', name: 'Cupertino', addressRegion: 'CA' } };
const faqSchema = { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: FAQS.map((f) => ({ '@type': 'Question', name: f.question, acceptedAnswer: { '@type': 'Answer', text: f.answer } })) };

export default function CupertinoPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(localSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <div className="min-h-screen bg-white">
        <CityHero
          city="Cupertino"
          service="House Washing"
          intro="Cupertino is home to some of the South Bay's most well-maintained neighborhoods — and keeping a home's exterior clean is a big part of that. BayWash provides soft washing and pressure washing services throughout Cupertino, with special attention to the foothill neighborhoods where heavy canopy and moisture accelerate biological growth."
          imageUrl="https://res.cloudinary.com/dbdrkehcp/image/upload/v1768542539/When-Is-the-Best-Time-to-Pressure-Wash-Your-House-1024x683_skl9ir.png"
          imageAlt="House washing Cupertino California - professional exterior soft washing"
        />

        <section className="px-6 py-20 bg-white">
          <div className="max-w-4xl mx-auto">
            <h2>
              Why Cupertino Homes <span className="text-blue-600">Need Professional Cleaning</span>
            </h2>
            <div className="space-y-4 text-slate-600 font-medium leading-relaxed">
              <p>Cupertino's neighborhoods range from flat, sun-exposed areas near De Anza College and Apple's campus to heavily wooded foothill areas near the Rancho San Antonio trails. The difference in cleaning needs between these two environments is significant.</p>
              <p>In the foothill areas — Monta Vista, Oak Valley, and the western residential pockets — home exteriors face constant biological pressure from surrounding trees. Shaded walls stay damp for extended periods after rain, creating ideal algae and mildew colonization conditions. Annual soft washing is often the right interval for these homes.</p>
              <p>In the flatlands, pollen from the blooming orchards and parks along Mary Avenue and McClellan Road creates a persistent yellow film on siding each spring. A single house wash removes this buildup and restores the home's original appearance.</p>
            </div>
          </div>
        </section>

        <section className="px-6 py-20 bg-slate-900">
          <div className="max-w-5xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-black text-white uppercase tracking-tight mb-8 text-center">Services in Cupertino</h2>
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
            <h2 className="text-3xl font-black text-slate-900 uppercase tracking-tight mb-8 text-center">Cupertino FAQ</h2>
            <FaqAccordion items={FAQS} />
          </div>
        </section>

        <RelatedGuides guides={RELATED} heading="Cupertino Cleaning Guides" />
        <CitiesGrid heading="Other Areas We Serve" excludeHref="/house-washing-cupertino" />
        <QuoteForm />
      </div>
    </>
  );
}
