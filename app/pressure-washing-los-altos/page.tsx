import React from 'react';
import type { Metadata } from 'next';
import { CheckCircle } from 'lucide-react';
import CityHero from '../../components/Sections/CityHero';
import FaqAccordion from '../../components/Sections/FaqAccordion';
import RelatedGuides from '../../components/Sections/RelatedGuides';
import CitiesGrid from '../../components/Sections/CitiesGrid';
import QuoteForm from '../../components/Sections/QuoteForm';

export const metadata: Metadata = {
  title: 'Pressure Washing Los Altos CA | Premium Home Cleaning | BayWash',
  description: 'Professional pressure washing for Los Altos homes. Expert soft washing for premium wood siding, tile roofs, and mature-canopy neighborhoods. Free quotes.',
};

const SERVICES = [
  { name: 'House Soft Washing', href: '/blog/house-washing-san-jose', desc: 'Low-pressure exterior washing for premium Los Altos homes.' },
  { name: 'Roof Cleaning', href: '/blog/roof-cleaning', desc: 'Safe soft wash removal of algae and black streaks.' },
  { name: 'Driveway Cleaning', href: '/blog/driveway-cleaning', desc: 'Oil stains, rust, and concrete restoration.' },
  { name: 'Deck & Fence', href: '/blog/deck-cleaning', desc: 'Natural wood and composite deck and fence washing.' },
  { name: 'Gutter Brightening', href: '/blog/gutter-brightening', desc: 'Tiger stripe and exterior gutter whitening.' },
  { name: 'Concrete Cleaning', href: '/blog/concrete-cleaning', desc: 'Patio, sidewalk, and flagstone cleaning.' },
];

const FAQS = [
  {
    question: 'Do you also serve Los Altos Hills?',
    answer: 'Yes. We serve both Los Altos and Los Altos Hills. The hillside properties in Los Altos Hills often have more complex site access and premium exterior materials. We conduct site visits for larger or more complex properties.',
  },
  {
    question: 'How does the tree canopy in Los Altos affect cleaning frequency?',
    answer: 'Significantly. The mature canopy keeps walls shaded and retains moisture long after rain events. This is why many Los Altos homeowners find annual soft washing to be the right interval — algae and mildew re-establish quickly in these conditions.',
  },
  {
    question: 'Can you clean around established gardens without damage?',
    answer: 'Yes. We pre-wet all plant beds before applying cleaning solutions and rinse thoroughly afterward. Our biodegradable solutions are designed to be safe for established gardens when used correctly.',
  },
];

const RELATED = [
  { title: 'House Washing Guide', href: '/blog/house-washing-san-jose', description: 'How often to wash, what is included, and soft wash vs. pressure wash.' },
  { title: 'Roof Cleaning Guide', href: '/blog/roof-cleaning', description: 'Clay tile and asphalt roof soft washing for Bay Area homes.' },
  { title: 'Gutter Brightening', href: '/blog/gutter-brightening', description: 'Tiger stripe removal and gutter exterior whitening.' },
];

const localSchema = {
  '@context': 'https://schema.org',
  '@type': 'Service',
  name: 'Pressure Washing Los Altos',
  provider: { '@type': 'LocalBusiness', name: 'BayWash Exterior', url: 'https://baywashexterior.com' },
  areaServed: { '@type': 'City', name: 'Los Altos', addressRegion: 'CA' },
};

const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: FAQS.map((f) => ({ '@type': 'Question', name: f.question, acceptedAnswer: { '@type': 'Answer', text: f.answer } })),
};

export default function LosAltosPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(localSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <div className="min-h-screen bg-white">
        <CityHero
          city="Los Altos"
          service="Pressure Washing"
          intro="Los Altos is defined by quiet, tree-lined streets and premium residential properties — many featuring mature oak and eucalyptus canopy that creates ideal conditions for algae and mildew on home exteriors. BayWash provides professional soft washing and pressure washing throughout Los Altos and neighboring Los Altos Hills."
          imageUrl="https://res.cloudinary.com/dbdrkehcp/image/upload/v1783653244/image0_1_zwfdtf.jpg"
          imageAlt="Pressure washing in Los Altos California - premium home exterior cleaning service"
        />

        <section className="px-6 py-20 bg-white">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-black text-slate-900 uppercase tracking-tight mb-6">
              Exterior Cleaning in <span className="text-blue-600">Los Altos</span>
            </h2>
            <div className="space-y-4 text-slate-600 font-medium leading-relaxed">
              <p>Los Altos' exceptional tree canopy — mature oaks, redwoods, and ornamental trees throughout its established neighborhoods — keeps home exteriors shaded and moist for much of the year. This combination is the primary driver of the algae and mildew growth that darkens siding and stains driveways.</p>
              <p>The city's residential stock skews toward premium single-family homes with high-quality exterior finishes: natural wood siding, clay tile roofing, painted brick, and high-grade stucco. These materials all benefit from soft washing rather than high-pressure approaches that risk surface damage.</p>
              <p>Los Altos Hills (which borders Los Altos to the west) features even more challenging cleaning environments — hillside estates with steep access, complex drainage, and premium natural materials that require specialized equipment and technique.</p>
            </div>
          </div>
        </section>

        <section className="px-6 py-20 bg-slate-900">
          <div className="max-w-5xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-black text-white uppercase tracking-tight mb-8 text-center">Services in Los Altos</h2>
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
            <h2 className="text-3xl font-black text-slate-900 uppercase tracking-tight mb-8 text-center">Los Altos FAQ</h2>
            <FaqAccordion items={FAQS} />
          </div>
        </section>

        <RelatedGuides guides={RELATED} heading="Los Altos Cleaning Guides" />
        <CitiesGrid heading="Other Areas We Serve" excludeHref="/pressure-washing-los-altos" />
        <QuoteForm />
      </div>
    </>
  );
}
