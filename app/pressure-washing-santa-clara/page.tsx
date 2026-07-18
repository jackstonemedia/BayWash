import React from 'react';
import type { Metadata } from 'next';
import { CheckCircle } from 'lucide-react';
import CityHero from '../../components/Sections/CityHero';
import FaqAccordion from '../../components/Sections/FaqAccordion';
import RelatedGuides from '../../components/Sections/RelatedGuides';
import CitiesGrid from '../../components/Sections/CitiesGrid';
import QuoteForm from '../../components/Sections/QuoteForm';

export const metadata: Metadata = {
  title: 'Pressure Washing Santa Clara CA | Exterior Cleaning | BayWash',
  description: 'Professional pressure washing and exterior cleaning in Santa Clara, CA. House washing, concrete cleaning, and commercial services. Free quotes from BayWash.',
};

const SERVICES = [
  { name: 'House Soft Washing', href: '/blog/house-washing-san-jose', desc: 'Gentle, safe cleaning for all siding types — vinyl, stucco, painted wood.' },
  { name: 'Concrete & Driveway', href: '/blog/driveway-cleaning', desc: 'Oil removal, rust treatment, and parking area restoration.' },
  { name: 'Commercial Washing', href: '/blog/commercial-pressure-washing', desc: 'Storefronts, parking lots, and office buildings near the Convention Center corridor.' },
  { name: 'Roof Cleaning', href: '/blog/roof-cleaning', desc: 'Soft wash removal of algae and black streaks from all roof types.' },
  { name: 'Gutter Brightening', href: '/blog/gutter-brightening', desc: 'Tiger stripe removal and gutter exterior whitening.' },
  { name: 'Deck & Fence', href: '/blog/deck-cleaning', desc: 'Wood, composite, and vinyl deck and fence washing.' },
];

const FAQS = [
  { question: 'Do you serve Santa Clara neighborhoods near Levi\'s Stadium?', answer: 'Yes. We serve all Santa Clara neighborhoods including areas near Levi\'s Stadium, Mission College, and the Great America corridor. Commercial clients in these areas often need parking lot cleaning before major events.' },
  { question: 'How often should Santa Clara homes be washed?', answer: 'Most Santa Clara homes benefit from exterior washing every 12–24 months. Santa Clara\'s relatively lower tree density compared to hillside cities means somewhat slower algae cycles, though winter moisture still promotes mildew on shaded walls.' },
  { question: 'Do you service commercial properties in Santa Clara?', answer: 'Yes. Santa Clara has a dense commercial corridor with tech campuses, retail centers, and restaurants. We offer scheduled maintenance contracts for commercial properties throughout the city.' },
];

const RELATED = [
  { title: 'House Washing Guide', href: '/blog/house-washing-san-jose', description: 'Complete guide to exterior soft washing for Bay Area homes.' },
  { title: 'Commercial Pressure Washing', href: '/blog/commercial-pressure-washing', description: 'Storefronts, parking lots, and office buildings — commercial cleaning guide.' },
  { title: 'Driveway Cleaning Guide', href: '/blog/driveway-cleaning', description: 'Oil, rust, and concrete cleaning for residential and commercial properties.' },
];

const localSchema = {
  '@context': 'https://schema.org',
  '@type': 'Service',
  name: 'Pressure Washing Santa Clara',
  provider: { '@type': 'LocalBusiness', name: 'BayWash Exterior', url: 'https://baywashexterior.com' },
  areaServed: { '@type': 'City', name: 'Santa Clara', addressRegion: 'CA' },
};

const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: FAQS.map((f) => ({ '@type': 'Question', name: f.question, acceptedAnswer: { '@type': 'Answer', text: f.answer } })),
};

export default function SantaClaraPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(localSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <div className="min-h-screen bg-white">
        <CityHero
          city="Santa Clara"
          service="Pressure Washing"
          intro="Santa Clara sits at the heart of Silicon Valley — a city of tech campuses, residential neighborhoods, and busy commercial corridors. BayWash provides professional exterior cleaning for homes and businesses throughout Santa Clara, from residential streets near Mission Santa Clara to commercial properties near the Convention Center."
          imageUrl="https://res.cloudinary.com/dbdrkehcp/image/upload/v1783653244/image0_1_zwfdtf.jpg"
          imageAlt="Pressure washing in Santa Clara California - professional exterior cleaning service"
        />

        <section className="px-6 py-20 bg-white">
          <div className="max-w-4xl mx-auto">
            <h2>
              Santa Clara's Exterior Cleaning <span className="text-blue-600">Challenges</span>
            </h2>
            <div className="space-y-5 text-slate-600 font-medium leading-relaxed">
              <p>Santa Clara's position between the Bay and the foothills means it experiences a wide range of microclimatic conditions. Summer fog is common in western neighborhoods, while eastern areas near Alviso can see higher humidity from proximity to the Bay — both of which accelerate biological growth on home exteriors.</p>
              <p>The city's aging residential stock — including many homes built in the 1950s and 60s with original or early-replacement stucco and wood siding — requires particular care during exterior cleaning. Soft washing is the appropriate method for these materials to avoid damaging older, more brittle surfaces.</p>
              <p>On the commercial side, Santa Clara's dense tech campus corridors and retail areas around El Camino Real benefit from regular scheduled washing to maintain professional appearances in an extremely competitive market.</p>
            </div>
          </div>
        </section>

        <section className="px-6 py-20 bg-slate-900">
          <div className="max-w-5xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-black text-white uppercase tracking-tight mb-8 text-center">Services in Santa Clara</h2>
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
            <h2 className="text-3xl font-black text-slate-900 uppercase tracking-tight mb-8 text-center">Santa Clara FAQ</h2>
            <FaqAccordion items={FAQS} />
          </div>
        </section>

        <RelatedGuides guides={RELATED} heading="Santa Clara Cleaning Guides" />
        <CitiesGrid heading="Other Areas We Serve" excludeHref="/pressure-washing-santa-clara" />
        <QuoteForm />
      </div>
    </>
  );
}
