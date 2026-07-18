import React from 'react';
import type { Metadata } from 'next';
import { CheckCircle, Building2, Users, Briefcase } from 'lucide-react';
import BlogHero from '../../../components/Sections/BlogHero';
import FaqAccordion from '../../../components/Sections/FaqAccordion';
import RelatedGuides from '../../../components/Sections/RelatedGuides';
import CitiesGrid from '../../../components/Sections/CitiesGrid';
import QuoteForm from '../../../components/Sections/QuoteForm';

export const metadata: Metadata = {
  title: 'Commercial Pressure Washing San Jose: HOAs, Storefronts | BayWash',
  description: 'Professional commercial pressure washing for office buildings, HOA communities, restaurants, retail centers, and apartment complexes in San Jose and the South Bay.',
};

const PROPERTY_TYPES = [
  { icon: '🍽️', type: 'Restaurants & Food Service', desc: 'Grease traps, kitchen exhaust canopies, drive-throughs, and dining patios require frequent high-pressure cleaning to meet health code compliance. We schedule around opening hours.', services: ['Hood canopy exteriors', 'Drive-through lanes', 'Dumpster pads', 'Patio seating areas'] },
  { icon: '🛒', type: 'Shopping Centers & Retail', desc: 'Parking lots, storefronts, walkways, and loading docks accumulate oil, gum, food stains, and biological growth that deter customers. First impressions start in the parking lot.', services: ['Parking lot washing', 'Storefront facades', 'Sidewalk & walkways', 'Gum removal'] },
  { icon: '🏢', type: 'Office Buildings', desc: 'Professional appearances matter for tenant retention and attracting new businesses. Entry plazas, parking structures, and building facades benefit from regular scheduled washing.', services: ['Building facades', 'Entry plazas', 'Parking structures', 'Sidewalks & curbs'] },
  { icon: '🏘️', type: 'HOA Communities', desc: 'Homeowners associations have maintenance obligations that often include common area cleaning — clubhouses, pools, entry monuments, fences, and community driveways. We offer HOA maintenance contracts.', services: ['Clubhouse exteriors', 'Entry monuments', 'Community fences', 'Pool areas & decks'] },
  { icon: '🏠', type: 'Apartment Complexes', desc: 'Multi-family properties require regular exterior maintenance to maintain property values, reduce liability, and satisfy tenant expectations. Breezeway cleaning, laundry room exteriors, and parking lot maintenance are commonly included.', services: ['Breezeway washing', 'Laundry room exteriors', 'Carport & parking', 'Dumpster enclosures'] },
  { icon: '🏥', type: 'Medical Offices', desc: 'Healthcare facilities have higher cleanliness standards. We use EPA-registered, biodegradable cleaning agents suitable for medical environments and can work around patient schedules.', services: ['Building exteriors', 'Parking lots', 'Entry walkways', 'Signage cleaning'] },
];

const FAQS = [
  { question: 'Do you offer maintenance contracts for commercial properties?', answer: 'Yes. We offer monthly, quarterly, and semi-annual washing contracts for commercial properties. Scheduled maintenance is more cost-effective than reactive cleaning and keeps properties consistently presentable.' },
  { question: 'Can you work outside of business hours?', answer: 'Yes. We frequently schedule commercial work in early mornings, evenings, and weekends to minimize disruption to business operations and customer traffic.' },
  { question: 'Are you insured for commercial work?', answer: 'Yes. BayWash carries general liability and commercial insurance appropriate for all property types including retail, office, and multi-family residential.' },
  { question: 'Do you provide proof of insurance for HOAs and property managers?', answer: 'Yes. We provide certificates of insurance and can name specific entities as additionally insured upon request — standard for property management contracts.' },
  { question: 'How is commercial pricing determined?', answer: 'Commercial pricing is based on square footage, surface types, frequency, level of buildup, and accessibility. We provide itemized proposals for all commercial accounts. Contact us for a site visit and free estimate.' },
];

const RELATED = [
  { title: 'Commercial Property Maintenance Plans', href: '/blog/commercial-property-maintenance', description: 'Monthly and quarterly washing programs for HOAs and property managers.' },
  { title: 'Driveway & Concrete Cleaning', href: '/blog/driveway-cleaning', description: 'Parking lots, loading docks, and commercial concrete surfaces.' },
  { title: 'Before & After Showcase', href: '/blog/before-after-showcase', description: 'Real commercial project results from across the South Bay.' },
];

const articleSchema = {
  '@context': 'https://schema.org',
  '@type': 'Article',
  headline: 'Commercial Pressure Washing San Jose: Complete Guide',
  author: { '@type': 'Organization', name: 'BayWash Exterior' },
  publisher: { '@type': 'Organization', name: 'BayWash Exterior', url: 'https://baywashexterior.com' },
};

const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: FAQS.map((f) => ({ '@type': 'Question', name: f.question, acceptedAnswer: { '@type': 'Answer', text: f.answer } })),
};

export default function CommercialPressureWashingGuide() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />

      <div className="min-h-screen bg-white">
        <BlogHero
          badge="Commercial Washing Guide"
          title="Commercial Pressure Washing San Jose"
          subtitle="Professional exterior cleaning for restaurants, shopping centers, office buildings, HOA communities, apartment complexes, and medical offices across the South Bay."
          imageUrl="https://res.cloudinary.com/dbdrkehcp/image/upload/v1783653244/image0_1_zwfdtf.jpg"
          imageAlt="Commercial building being pressure washed in San Jose, California"
        />

        {/* Why It Matters */}
        <section className="px-6 py-20 bg-white">
          <div className="max-w-4xl mx-auto">
            <h2>
              Why Commercial Exterior Cleaning <span className="text-blue-600">Matters</span>
            </h2>
            <div className="space-y-5 text-slate-600 font-medium leading-relaxed">
              <p>A dirty exterior communicates one thing to potential customers, tenants, and visitors: neglect. Studies consistently show that the exterior appearance of a commercial property directly impacts customer confidence, foot traffic, and even employee morale.</p>
              <p>For HOA communities and apartment complexes, exterior cleanliness is directly tied to property values, tenant retention rates, and the ability to command premium rents. For retail and restaurant businesses, it can be the difference between a customer choosing to walk in — or walking past.</p>
              <p>Commercial pressure washing also addresses real liability concerns: slip-and-fall incidents on algae-covered walkways and parking areas are among the most common premises liability claims. Regular cleaning eliminates these hazards proactively.</p>
              <div className="grid sm:grid-cols-3 gap-4 mt-8">
                {[
                  { icon: <Building2 className="w-6 h-6 text-blue-600" />, label: 'Protects Asset Value', desc: 'Regular maintenance preserves property value for owners and investors.' },
                  { icon: <Users className="w-6 h-6 text-blue-600" />, label: 'Attracts Customers', desc: 'A clean exterior signals professionalism and builds customer trust.' },
                  { icon: <Briefcase className="w-6 h-6 text-blue-600" />, label: 'Reduces Liability', desc: 'Eliminates slip hazards from organic growth on walkways and entries.' },
                ].map((c, i) => (
                  <div key={i} className="bg-slate-50 border border-slate-200 rounded-2xl p-5 text-center">
                    <div className="w-12 h-12 bg-blue-50 rounded-xl flex items-center justify-center mx-auto mb-3">{c.icon}</div>
                    <h3 className="font-bold text-slate-900 mb-1 text-sm">{c.label}</h3>
                    <p className="text-slate-500 text-xs font-medium leading-relaxed">{c.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Property Types */}
        <section className="px-6 py-20 bg-slate-900">
          <div className="max-w-5xl mx-auto">
            <h2>
              Commercial Property Types We Serve
            </h2>
            <div className="grid md:grid-cols-2 gap-6">
              {PROPERTY_TYPES.map((p, i) => (
                <div>
                  <div className="flex items-center gap-3 mb-3">
                    <span className="text-2xl">{p.icon}</span>
                    <h3 className="font-black text-white text-lg">{p.type}</h3>
                  </div>
                  <p className="text-slate-400 text-sm font-medium leading-relaxed mb-4">{p.desc}</p>
                  <ul className="space-y-1.5">
                    {p.services.map((s, j) => (
                      <li key={j} className="flex items-center gap-2 text-slate-300 text-xs font-semibold">
                        <CheckCircle className="w-3.5 h-3.5 text-blue-500 shrink-0" />
                        {s}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section className="px-6 py-20 bg-white">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl font-black text-slate-900 uppercase tracking-tight mb-8 text-center">Commercial Washing FAQ</h2>
            <FaqAccordion items={FAQS} />
          </div>
        </section>

        <RelatedGuides guides={RELATED} />
        <CitiesGrid heading="Commercial Washing Near You" />
        <QuoteForm />
      </div>
    </>
  );
}
