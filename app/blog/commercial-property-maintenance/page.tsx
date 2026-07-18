import React from 'react';
import type { Metadata } from 'next';
import { CheckCircle, Calendar } from 'lucide-react';
import BlogHero from '../../../components/Sections/BlogHero';
import FaqAccordion from '../../../components/Sections/FaqAccordion';
import RelatedGuides from '../../../components/Sections/RelatedGuides';
import QuoteForm from '../../../components/Sections/QuoteForm';

export const metadata: Metadata = {
  title: 'Commercial Property Maintenance Washing Plans | BayWash Exterior',
  description: 'Monthly and quarterly exterior washing programs for HOAs, property managers, retail centers, apartment complexes, schools, and medical offices in San Jose.',
};

const PROPERTY_TYPES = [
  { type: 'HOA Communities', icon: '🏘️', needs: 'Common area cleaning, entry monument washing, community fence and wall washing, pool deck maintenance, clubhouse exterior.' },
  { type: 'Property Managers', icon: '🏢', needs: 'Multi-property scheduling, standardized service reports, certificate of insurance on file, after-hours scheduling, tenant coordination.' },
  { type: 'Retail Centers', icon: '🛒', needs: 'Parking lot washing, storefront facade cleaning, sidewalk and gum removal, trash enclosure sanitizing.' },
  { type: 'Schools', icon: '🏫', needs: 'Building exteriors, walkways, cafeteria patios, sports court cleaning, scheduled around academic calendar.' },
  { type: 'Churches', icon: '⛪', needs: 'Building facade washing, parking lots, walkways, scheduled around service schedules and events.' },
  { type: 'Medical Buildings', icon: '🏥', needs: 'EPA-registered cleaning agents, strict scheduling around patient hours, entry and parking areas.' },
];

const PLAN_TIERS = [
  { name: 'Quarterly', desc: 'Ideal for office buildings, retail, and low-traffic commercial properties.', includes: ['Full exterior building wash', 'Parking lot & sidewalk cleaning', 'Inspection report after each visit', 'Priority scheduling'] },
  { name: 'Bi-Monthly', desc: 'For retail centers, apartment complexes, and HOA communities with moderate traffic.', includes: ['All Quarterly services', 'Spot treatments between scheduled visits', 'Dedicated account manager', 'Before & after photo documentation'] },
  { name: 'Monthly', desc: 'For high-traffic commercial properties, restaurants, and properties with compliance requirements.', includes: ['All Bi-Monthly services', 'Expanded scope (loading docks, dumpster pads)', 'Emergency response cleaning', 'Annual contract pricing'] },
];

const FAQS = [
  { question: 'Do you offer annual contracts for commercial properties?', answer: 'Yes. Annual maintenance contracts include priority scheduling, locked-in pricing, and volume discounts. Most HOA and property management clients operate on annual contracts.' },
  { question: 'Can you service multiple locations for the same property manager?', answer: 'Yes. We handle multi-property portfolios with centralized billing, standardized service documentation, and coordinated scheduling across locations.' },
  { question: 'How quickly can you respond to commercial cleaning needs?', answer: 'Standard service is scheduled 5–10 business days in advance. Emergency cleaning (post-vandalism, biohazard events, tenant move-out) is available within 24–48 hours.' },
  { question: 'What documentation do you provide?', answer: 'After each commercial service, we provide a completion report with service details, before/after photos, and any observations about the property condition — useful for HOA boards and property owners.' },
];

const RELATED = [
  { title: 'Commercial Pressure Washing Guide', href: '/blog/commercial-pressure-washing', description: 'Overview of commercial exterior cleaning by property type.' },
  { title: 'Driveway & Parking Lot Cleaning', href: '/blog/driveway-cleaning', description: 'Comprehensive guide to concrete and parking surface cleaning.' },
  { title: 'Before & After Showcase', href: '/blog/before-after-showcase', description: 'Commercial project results from around the South Bay.' },
];

const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: FAQS.map((f) => ({ '@type': 'Question', name: f.question, acceptedAnswer: { '@type': 'Answer', text: f.answer } })),
};

export default function CommercialMaintenancePage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <div className="min-h-screen bg-white">
        <BlogHero
          badge="Commercial Maintenance"
          title="Commercial Property Maintenance Washing Plans"
          subtitle="Monthly, bi-monthly, and quarterly exterior washing programs for HOAs, property managers, retail centers, schools, churches, and medical buildings."
          imageUrl="https://res.cloudinary.com/dbdrkehcp/image/upload/v1783653244/image0_1_zwfdtf.jpg"
          imageAlt="Commercial property exterior being professionally pressure washed in San Jose"
        />

        <section className="px-6 py-20 bg-white">
          <div className="max-w-5xl mx-auto">
            <h2>
              Who We Serve
            </h2>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {PROPERTY_TYPES.map((p, i) => (
                <div>
                  <div className="flex items-center gap-3 mb-3">
                    <span className="text-2xl">{p.icon}</span>
                    <h3 className="font-bold text-slate-900">{p.type}</h3>
                  </div>
                  <p className="text-slate-500 text-sm font-medium leading-relaxed">{p.needs}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="px-6 py-20 bg-slate-900">
          <div className="max-w-5xl mx-auto">
            <h2>
              Maintenance Plan Tiers
            </h2>
            <div className="grid md:grid-cols-3 gap-6">
              {PLAN_TIERS.map((p, i) => (
                <div>
                  <div className="flex items-center gap-2 mb-2">
                    <Calendar className={`w-5 h-5 ${i === 2 ? 'text-white' : 'text-blue-400'}`} />
                    <h3 className="font-black text-white text-xl">{p.name}</h3>
                  </div>
                  <p className={`text-sm font-medium mb-5 ${i === 2 ? 'text-blue-100' : 'text-slate-400'}`}>{p.desc}</p>
                  <ul className="space-y-2.5">
                    {p.includes.map((item, j) => (
                      <li key={j} className={`flex items-start gap-2 text-sm font-semibold ${i === 2 ? 'text-white' : 'text-slate-300'}`}>
                        <CheckCircle className={`w-4 h-4 shrink-0 mt-0.5 ${i === 2 ? 'text-white' : 'text-blue-500'}`} />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="px-6 py-20 bg-white">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl font-black text-slate-900 uppercase tracking-tight mb-8 text-center">Commercial Maintenance FAQ</h2>
            <FaqAccordion items={FAQS} />
          </div>
        </section>

        <RelatedGuides guides={RELATED} />
        <QuoteForm />
      </div>
    </>
  );
}
