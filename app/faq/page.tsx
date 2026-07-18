import React from 'react';
import type { Metadata } from 'next';
import { Home, Droplets, Building2, HelpCircle, FileQuestion, MessageCircleQuestion } from 'lucide-react';
import FaqAccordion from '../../components/Sections/FaqAccordion';
import RelatedGuides from '../../components/Sections/RelatedGuides';
import QuoteForm from '../../components/Sections/QuoteForm';

export const metadata: Metadata = {
  title: 'Pressure Washing FAQ — Common Questions | BayWash Exterior',
  description: 'Get answers to the most common pressure washing questions — from how often to wash to whether soft washing is safe for your siding. San Jose & South Bay.',
};

const FAQ_SECTIONS = [
  {
    id: 'house-washing',
    heading: 'House Washing',
    icon: Home,
    items: [
      {
        question: 'How often should I have my house washed?',
        answer: 'Most homes in the Bay Area benefit from professional house washing every 12–24 months. Homes with more shade, trees, or moisture may require annual cleaning to prevent algae and mildew buildup.',
      },
      {
        question: 'Is pressure washing safe for siding?',
        answer: 'Yes, when performed correctly. We use soft washing on delicate surfaces like vinyl, stucco, painted wood, and fiber cement. High-pressure washing is reserved for durable surfaces such as concrete.',
      },
      {
        question: "What's the difference between soft washing and pressure washing?",
        answer: 'Soft washing relies on specialized cleaning solutions and low pressure to remove algae, mold, mildew, and bacteria without damaging surfaces. Pressure washing uses higher pressure to remove dirt and grime from hard surfaces like concrete.',
      },
      {
        question: 'Can pressure washing damage my home?',
        answer: 'Improper pressure washing can damage siding, wood, paint, windows, and roofing. Our technicians select the appropriate cleaning method for each surface to clean effectively while protecting your property.',
      },
      {
        question: 'Do you use bleach?',
        answer: 'We use professional exterior cleaning solutions that safely eliminate organic growth while being applied according to industry standards. We thoroughly rinse surrounding landscaping and take precautions to protect plants and outdoor areas.',
      },
      {
        question: 'Are your cleaning products safe for pets?',
        answer: 'Yes. Once the cleaning process is complete and surfaces have been rinsed, they are safe for children and pets.',
      },
      {
        question: 'How long does house washing take?',
        answer: 'Most residential house washing projects are completed within two to four hours depending on property size and condition.',
      },
      {
        question: 'Do I need to be home?',
        answer: 'No. As long as we have access to the areas being cleaned and an outdoor water source, most services can be completed without you being home.',
      },
      {
        question: 'Will pressure washing remove mold?',
        answer: 'Yes. Our soft washing process removes mold, mildew, algae, and organic buildup from exterior surfaces while helping prevent rapid regrowth.',
      },
      {
        question: 'How much does house washing cost?',
        answer: 'Pricing depends on the size of the property, the surfaces being cleaned, accessibility, and the level of buildup. Contact us for a free, no-obligation estimate.',
      },
    ],
  },
  {
    id: 'roof-cleaning',
    heading: 'Roof Cleaning',
    icon: Home, // You can change this to a roof icon if available
    items: [
      {
        question: 'How often should my roof be cleaned?',
        answer: 'Most Bay Area roofs benefit from cleaning every three to five years, depending on surrounding trees, moisture, and algae growth.',
      },
      {
        question: 'What causes black streaks on roofs?',
        answer: 'Black streaks are typically caused by Gloeocapsa Magma, an algae that feeds on roofing materials. Soft washing removes the algae safely without damaging shingles.',
      },
    ],
  },
  {
    id: 'concrete',
    heading: 'Concrete & Driveways',
    icon: Droplets,
    items: [
      {
        question: 'Can you remove oil stains from concrete?',
        answer: 'Yes. While some deep stains may leave slight discoloration, professional degreasers combined with surface cleaning can dramatically improve the appearance of most driveways.',
      },
    ],
  },
  {
    id: 'commercial',
    heading: 'Commercial Services',
    icon: Building2,
    items: [
      {
        question: 'Do you clean commercial properties?',
        answer: 'Yes. We provide exterior cleaning for office buildings, apartment communities, retail centers, restaurants, HOAs, parking garages, and industrial facilities.',
      },
    ],
  },
  {
    id: 'general',
    heading: 'General & Pricing',
    icon: HelpCircle,
    items: [
      {
        question: 'How long do results last?',
        answer: 'Most residential cleanings remain noticeably cleaner for one to three years depending on weather, landscaping, and environmental conditions.',
      },
      {
        question: 'Is pressure washing environmentally friendly?',
        answer: 'Our methods use significantly less water than many homeowners expect, and our cleaning solutions are biodegradable and used responsibly.',
      },
      {
        question: 'Do I need to prepare before my appointment?',
        answer: 'We recommend closing all windows, moving fragile decorations, and ensuring outdoor water access. Our technicians handle the rest.',
      },
      {
        question: 'What payment methods do you accept?',
        answer: 'We accept major credit cards, debit cards, electronic payments, and other convenient payment options.',
      },
      {
        question: 'Are you licensed and insured?',
        answer: 'Yes. BayWash is fully licensed and insured, giving you peace of mind throughout every project.',
      },
      {
        question: 'Why choose BayWash?',
        answer: 'We combine commercial-grade equipment, experienced technicians, eco-friendly cleaning practices, transparent pricing, and a commitment to delivering exceptional results on every property.',
      },
    ],
  },
];

const RELATED = [
  { title: 'House Washing Guide', href: '/blog/house-washing-san-jose', description: 'Everything you need to know about safely washing your home\'s exterior.' },
  { title: 'Roof Cleaning Guide', href: '/blog/roof-cleaning', description: 'Understand black streaks, moss, and the soft wash process for all roof types.' },
  { title: 'Soft Washing Explained', href: '/blog/soft-washing-explained', description: 'What is soft washing and when is it the right choice vs. pressure washing?' },
];

const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: FAQ_SECTIONS.flatMap((s) =>
    s.items.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: { '@type': 'Answer', text: item.answer },
    }))
  ),
};

export default function FaqPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />

      <div className="min-h-screen bg-slate-50">
        {/* Hero */}
        <section className="relative bg-slate-900 pt-32 pb-16 px-6 text-center overflow-hidden">
          <div className="relative z-10 max-w-3xl mx-auto">
            <div className="inline-flex items-center gap-2 text-blue-400 font-bold uppercase tracking-widest text-sm mb-4">
              <MessageCircleQuestion className="w-4 h-4" />
              Got Questions?
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-black text-white mb-6 tracking-tight">
              Frequently Asked Questions
            </h1>
            <p className="text-lg md:text-xl text-slate-300 leading-relaxed">
              Everything you need to know about professional pressure washing and exterior cleaning in the Bay Area.
            </p>
          </div>
        </section>

        {/* FAQ Content with Sidebar */}
        <section className="px-6 py-20 max-w-7xl mx-auto relative">
          <div className="grid lg:grid-cols-12 gap-12 items-start">
            
            {/* Sticky Sidebar */}
            <div className="lg:col-span-4 hidden lg:block sticky top-32">
              <div className="bg-white rounded-3xl p-8 border border-slate-200 shadow-xl">
                <h3 className="text-xl font-black text-slate-900 mb-6 uppercase tracking-tight">
                  Categories
                </h3>
                <ul className="space-y-2">
                  {FAQ_SECTIONS.map((section) => (
                    <li key={section.id}>
                      <a 
                        href={`#${section.id}`}
                        className="flex items-center gap-3 px-4 py-3 rounded-xl text-slate-600 font-semibold hover:bg-blue-50 hover:text-blue-700 transition-colors"
                      >
                        <section.icon className="w-5 h-5 shrink-0" />
                        {section.heading}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Accordions */}
            <div className="lg:col-span-8 space-y-16">
              {FAQ_SECTIONS.map((section) => (
                <div key={section.id} id={section.id} className="scroll-mt-32">
                  <div className="flex items-center gap-3 mb-6 pb-4 border-b-2 border-slate-200">
                    <div className="w-12 h-12 rounded-xl bg-blue-100 flex items-center justify-center text-blue-600">
                      <section.icon className="w-6 h-6" />
                    </div>
                    <h2 className="text-2xl md:text-3xl font-black text-slate-900 uppercase tracking-tight">
                      {section.heading}
                    </h2>
                  </div>
                  <FaqAccordion items={section.items} />
                </div>
              ))}
            </div>

          </div>
        </section>

        {/* Related Guides */}
        <RelatedGuides guides={RELATED} heading="Explore Our Guides" />

        {/* CTA */}
        <QuoteForm />
      </div>
    </>
  );
}
