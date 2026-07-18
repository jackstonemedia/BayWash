import React from 'react';
import type { Metadata } from 'next';
import { CheckCircle } from 'lucide-react';
import CityHero from '../../components/Sections/CityHero';
import FaqAccordion from '../../components/Sections/FaqAccordion';
import RelatedGuides from '../../components/Sections/RelatedGuides';
import CitiesGrid from '../../components/Sections/CitiesGrid';
import QuoteForm from '../../components/Sections/QuoteForm';

export const metadata: Metadata = {
  title: 'Pressure Washing Palo Alto CA | House & Roof Cleaning | BayWash',
  description: "Professional pressure washing in Palo Alto, CA. Expert soft washing for Eichler homes, wood siding, and Midcentury exteriors. Free quotes from BayWash.",
};

const SERVICES = [
  { name: 'House Soft Washing', href: '/blog/house-washing-san-jose', desc: 'Low-pressure exterior washing for all siding types in Palo Alto.' },
  { name: 'Roof Cleaning', href: '/blog/roof-cleaning', desc: 'Safe soft wash removal of algae and black streaks.' },
  { name: 'Driveway Cleaning', href: '/blog/driveway-cleaning', desc: 'Oil stains, rust, and concrete restoration.' },
  { name: 'Deck & Fence', href: '/blog/deck-cleaning', desc: 'Wood and composite deck and fence washing.' },
  { name: 'Gutter Brightening', href: '/blog/gutter-brightening', desc: 'Tiger stripe and exterior gutter whitening.' },
  { name: 'Concrete Cleaning', href: '/blog/concrete-cleaning', desc: 'Patio, sidewalk, and walkway cleaning.' },
];

const FAQS = [
  {
    question: "Do you know how to clean Eichler homes in Palo Alto?",
    answer: "Yes. We have extensive experience with Palo Alto's Eichler homes and their distinctive T-111 wood siding. These surfaces require low-pressure soft washing at specific angles to clean effectively without forcing water into vertical grooves or causing wood swelling."
  },
  {
    question: "Do you serve the Old Palo Alto and Crescent Park neighborhoods?",
    answer: "Yes. We serve all of Palo Alto including Old Palo Alto, Crescent Park, College Terrace, Professorville, Midtown, and all surrounding neighborhoods."
  },
  {
    question: "Are your products safe for Palo Alto's mature trees and gardens?",
    answer: "Yes. We pre-wet and post-rinse all landscaping before and after service. Our biodegradable cleaning solutions break down rapidly in soil and have been safely used adjacent to established gardens for years."
  }
];

const RELATED = [
  { title: "House Washing Guide", href: "/blog/house-washing-san-jose", description: "Soft washing methods for wood, stucco, and specialty siding types." },
  { title: "Deck Cleaning Guide", href: "/blog/deck-cleaning", description: "Deck washing and restoration for Bay Area outdoor living spaces." },
  { title: "Fence Cleaning Guide", href: "/blog/fence-cleaning", description: "Wood, vinyl, and composite fence cleaning guide." },
];

const localSchema = {
  '@context': 'https://schema.org',
  '@type': 'Service',
  name: 'Pressure Washing Palo Alto',
  provider: { '@type': 'LocalBusiness', name: 'BayWash Exterior', url: 'https://baywashexterior.com' },
  areaServed: { '@type': 'City', name: 'Palo Alto', addressRegion: 'CA' },
};

const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: FAQS.map((f) => ({ '@type': 'Question', name: f.question, acceptedAnswer: { '@type': 'Answer', text: f.answer } })),
};

export default function PaloAltoPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(localSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <div className="min-h-screen bg-white">
        <CityHero
          city="Palo Alto"
          service="Pressure Washing"
          intro="Palo Alto's distinctive neighborhoods — from the Eichler tracts of Green Gables to the historic Old Palo Alto district and Stanford-adjacent streets — feature some of the South Bay's most architecturally distinctive homes. Cleaning these properties requires expertise and restraint that goes beyond the typical pressure washing company."
          imageUrl="https://res.cloudinary.com/dbdrkehcp/image/upload/v1783653244/image0_1_zwfdtf.jpg"
          imageAlt="Pressure washing in Palo Alto California - professional exterior cleaning service"
        />

        <section className="px-6 py-20 bg-white">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-black text-slate-900 uppercase tracking-tight mb-6">
              Exterior Cleaning in <span className="text-blue-600">Palo Alto</span>
            </h2>
            <div className="space-y-4 text-slate-600 font-medium leading-relaxed">
              <p>Palo Alto is home to an exceptional number of Eichler homes — mid-century modern residences with T-111 wood siding, flat or low-slope roofs, and post-and-beam construction. These homes require specialized soft washing approaches: the T-111 wood siding is vertical-groove oriented and can trap water if cleaned at incorrect angles.</p>
              <p>Mature canopy is ubiquitous in Palo Alto — particularly in the Old Palo Alto, Crescent Park, and College Terrace neighborhoods. California live oak, mature redwoods, and other large trees create high-humidity microclimates that make annual exterior cleaning necessary for many homes.</p>
              <p>The Stanford Research Park area and University Avenue commercial corridors host a mix of retail, restaurants, and professional offices that benefit from regular pressure washing to maintain appearances in a high-foot-traffic, high-visibility setting.</p>
            </div>
          </div>
        </section>

        <section className="px-6 py-20 bg-slate-900">
          <div className="max-w-5xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-black text-white uppercase tracking-tight mb-8 text-center">
              Services in Palo Alto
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
              Palo Alto FAQ
            </h2>
            <FaqAccordion items={FAQS} />
          </div>
        </section>

        <RelatedGuides guides={RELATED} heading="Palo Alto Cleaning Guides" />
        <CitiesGrid heading="Other Areas We Serve" excludeHref="/pressure-washing-palo-alto" />
        <QuoteForm />
      </div>
    </>
  );
}
