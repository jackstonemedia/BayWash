import React from 'react';
import type { Metadata } from 'next';
import { CheckCircle } from 'lucide-react';
import CityHero from '../../components/Sections/CityHero';
import FaqAccordion from '../../components/Sections/FaqAccordion';
import RelatedGuides from '../../components/Sections/RelatedGuides';
import CitiesGrid from '../../components/Sections/CitiesGrid';
import QuoteForm from '../../components/Sections/QuoteForm';

export const metadata: Metadata = {
  title: 'Pressure Washing Mountain View CA | Exterior Cleaning | BayWash',
  description: "Professional pressure washing in Mountain View, CA. House washing, roof cleaning, and commercial exterior cleaning near Google and Castro Street. Free quotes.",
};

const SERVICES = [
  { name: 'House Soft Washing', href: '/blog/house-washing-san-jose', desc: 'Low-pressure exterior washing for all siding types in Mountain View.' },
  { name: 'Roof Cleaning', href: '/blog/roof-cleaning', desc: 'Safe soft wash removal of algae and black streaks.' },
  { name: 'Driveway Cleaning', href: '/blog/driveway-cleaning', desc: 'Oil stains, rust, and concrete restoration.' },
  { name: 'Deck & Fence', href: '/blog/deck-cleaning', desc: 'Wood and composite deck and fence washing.' },
  { name: 'Gutter Brightening', href: '/blog/gutter-brightening', desc: 'Tiger stripe and exterior gutter whitening.' },
  { name: 'Concrete Cleaning', href: '/blog/concrete-cleaning', desc: 'Patio, sidewalk, and walkway cleaning.' },
];

const FAQS = [
  {
    question: "Do you clean commercial properties near Google in Mountain View?",
    answer: "Yes. We provide commercial exterior cleaning for office buildings, parking structures, and campus-adjacent retail throughout the Mountain View tech corridor."
  },
  {
    question: "What neighborhoods in Mountain View do you serve?",
    answer: "We serve all Mountain View neighborhoods including Waverly Park, Old Mountain View, Rex Manor, Crestview, Sylvan Park, and the Castro Street downtown area."
  },
  {
    question: "How often do Mountain View homes typically need washing?",
    answer: "Most Mountain View homes benefit from professional washing every 12–24 months. Homes in western Mountain View near the Bay may benefit from annual service due to higher sustained humidity levels."
  }
];

const RELATED = [
  { title: "House Washing Guide", href: "/blog/house-washing-san-jose", description: "Bay Area house washing — frequency, methods, and what is included." },
  { title: "Commercial Pressure Washing", href: "/blog/commercial-pressure-washing", description: "Office building, parking lot, and tech campus exterior cleaning." },
  { title: "Soft Washing Explained", href: "/blog/soft-washing-explained", description: "The chemistry and equipment behind safe, effective exterior cleaning." },
];

const localSchema = {
  '@context': 'https://schema.org',
  '@type': 'Service',
  name: 'Pressure Washing Mountain View',
  provider: { '@type': 'LocalBusiness', name: 'BayWash Exterior', url: 'https://baywashexterior.com' },
  areaServed: { '@type': 'City', name: 'Mountain View', addressRegion: 'CA' },
};

const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: FAQS.map((f) => ({ '@type': 'Question', name: f.question, acceptedAnswer: { '@type': 'Answer', text: f.answer } })),
};

export default function MountainViewPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(localSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <div className="min-h-screen bg-white">
        <CityHero
          city="Mountain View"
          service="Pressure Washing"
          intro="Mountain View is a city defined by its tech campus culture and vibrant downtown — but it is also a city of residential neighborhoods that face the same exterior cleaning challenges as any Bay Area home. BayWash serves homeowners and commercial property managers throughout Mountain View with professional soft washing and pressure washing services."
          imageUrl="https://res.cloudinary.com/dbdrkehcp/image/upload/v1783653244/image0_1_zwfdtf.jpg"
          imageAlt="Pressure washing in Mountain View California - professional exterior cleaning service"
        />

        <section className="px-6 py-20 bg-white">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-black text-slate-900 uppercase tracking-tight mb-6">
              Exterior Cleaning in <span className="text-blue-600">Mountain View</span>
            </h2>
            <div className="space-y-4 text-slate-600 font-medium leading-relaxed">
              <p>Mountain View's flat terrain and position near the Bay means it receives consistent marine layer influence, particularly in its western neighborhoods near Shoreline Park. This persistent coastal fog contributes to algae growth on home exteriors, particularly on north-facing walls that don't receive direct afternoon sun.</p>
              <p>The city's tech campus corridor along Middlefield Road and near Google's headquarters generates significant demand for commercial exterior cleaning — parking structures, office facades, and cafeteria patio areas that require regular maintenance to meet the high standards of tech company campuses.</p>
              <p>Mountain View's residential areas include a wide mix of ages — from 1950s ranch homes near Old Middlefield Way to newer developments near the El Camino corridor. The older homes often have more fragile exterior finishes that benefit from soft washing rather than high-pressure approaches.</p>
            </div>
          </div>
        </section>

        <section className="px-6 py-20 bg-slate-900">
          <div className="max-w-5xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-black text-white uppercase tracking-tight mb-8 text-center">
              Services in Mountain View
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
              Mountain View FAQ
            </h2>
            <FaqAccordion items={FAQS} />
          </div>
        </section>

        <RelatedGuides guides={RELATED} heading="Mountain View Cleaning Guides" />
        <CitiesGrid heading="Other Areas We Serve" excludeHref="/pressure-washing-mountain-view" />
        <QuoteForm />
      </div>
    </>
  );
}
