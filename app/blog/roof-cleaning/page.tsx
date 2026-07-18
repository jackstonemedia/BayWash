import React from 'react';
import type { Metadata } from 'next';
import { CheckCircle, AlertTriangle, Shield, Droplets } from 'lucide-react';
import BlogHero from '../../../components/Sections/BlogHero';
import FaqAccordion from '../../../components/Sections/FaqAccordion';
import RelatedGuides from '../../../components/Sections/RelatedGuides';
import CitiesGrid from '../../../components/Sections/CitiesGrid';
import QuoteForm from '../../../components/Sections/QuoteForm';

export const metadata: Metadata = {
  title: 'Roof Cleaning San Jose: Algae, Moss & Black Streaks | BayWash',
  description: 'Learn how soft washing safely removes Gloeocapsa Magma, moss, and black streaks from asphalt shingles, tile, and metal roofs. San Jose roof cleaning guide.',
};

const ROOF_TYPES = [
  {
    type: 'Asphalt Shingles',
    advice: 'The most common Bay Area roofing material. Never use high pressure — it strips granules and voids manufacturer warranties. Soft washing with a low-pressure surfactant is the ARMA (Asphalt Roofing Manufacturers Association) recommended method.',
    icon: '🏠',
  },
  {
    type: 'Tile Roofs (Concrete & Clay)',
    advice: 'Common in San Jose and Saratoga. Tile is durable but the grout lines and valleys trap moisture, creating algae highways. Low-pressure soft washing is safe and effective. Never walk on aged clay tile.',
    icon: '🏛️',
  },
  {
    type: 'Metal Roofs',
    advice: 'Standing seam and metal shingles are increasingly popular in modern South Bay homes. Can be soft washed safely. Avoid harsh acids that can strip coatings. Results last longest of all roof types.',
    icon: '⚙️',
  },
  {
    type: 'Wood Shake',
    advice: 'Less common but present in older Los Gatos and Saratoga homes. Requires careful low-pressure washing and specialized solutions to avoid fiber damage. Annual moss prevention treatments recommended.',
    icon: '🪵',
  },
];

const MYTHS = [
  { myth: '"High pressure is the only way to clean a roof."', truth: 'False. High pressure strips granules from shingles and is explicitly prohibited by most major shingle manufacturers. The ARMA recommends low-pressure soft washing.' },
  { myth: '"Black streaks are just dirt."', truth: 'False. They\'re Gloeocapsa Magma, a living cyanobacteria that feeds on the limestone filler in shingles. It continues spreading until chemically treated.' },
  { myth: '"A clean roof doesn\'t affect home value."', truth: 'False. Appraisers and buyers often mistake algae staining for roof damage or age. A clean roof can add thousands to perceived value and prevent unnecessary replacement.' },
  { myth: '"You should wait until the roof is really bad before cleaning."', truth: 'False. Early-stage algae is far easier and cheaper to remove than a heavily colonized roof. Prevention is always more cost-effective than remediation.' },
];

const FAQS = [
  { question: 'How often should my roof be cleaned in San Jose?', answer: 'Most Bay Area roofs benefit from cleaning every 3–5 years. Homes in Los Gatos, Saratoga, or areas with heavy oak or pine canopy may need annual treatment due to accelerated algae and moss growth.' },
  { question: 'What are the black streaks on my roof?', answer: 'Black streaks are caused by Gloeocapsa Magma, a cyanobacteria that feeds on the limestone filler in asphalt shingles. Left untreated, it spreads and accelerates shingle deterioration. Soft washing kills the organism at the root.' },
  { question: 'Can soft washing damage my shingles?', answer: 'No. Soft washing uses water pressure comparable to a garden hose (under 100 PSI). The cleaning solutions do the work, not the water pressure. It is the method recommended by the Asphalt Roofing Manufacturers Association.' },
  { question: 'Will roof cleaning keep my roof cleaner longer?', answer: 'Yes. Our cleaning solutions include residual inhibitors that slow the return of algae and moss. Most roofs stay visibly clean for 2–5 years after a proper soft wash treatment.' },
  { question: 'Do you need to be home during roof cleaning?', answer: 'No. We work from the ground or gutters and do not require interior access. All we need is access around the property perimeter and an outdoor water source.' },
];

const RELATED = [
  { title: 'House Washing Guide', href: '/blog/house-washing-san-jose', description: 'From siding to soffits — complete guide to professional exterior house washing.' },
  { title: 'Gutter Brightening', href: '/blog/gutter-brightening', description: 'Tiger stripe removal and gutter whitening explained.' },
  { title: 'Soft Washing Explained', href: '/blog/soft-washing-explained', description: 'How soft washing chemistry works and when it\'s the right choice.' },
];

const articleSchema = {
  '@context': 'https://schema.org',
  '@type': 'Article',
  headline: 'Roof Cleaning San Jose: Algae, Moss & Black Streak Removal Guide',
  author: { '@type': 'Organization', name: 'BayWash Exterior' },
  publisher: { '@type': 'Organization', name: 'BayWash Exterior', url: 'https://baywashexterior.com' },
};

const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: FAQS.map((f) => ({
    '@type': 'Question',
    name: f.question,
    acceptedAnswer: { '@type': 'Answer', text: f.answer },
  })),
};

export default function RoofCleaningGuide() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />

      <div className="min-h-screen bg-white">
        <BlogHero
          badge="Roof Cleaning Guide"
          title="Roof Cleaning San Jose: Moss, Algae & Black Streak Removal"
          subtitle="Why your roof turns black, what Gloeocapsa Magma is, and how soft washing safely cleans every roof type without damaging shingles."
          imageUrl="https://res.cloudinary.com/dbdrkehcp/image/upload/v1768542539/When-Is-the-Best-Time-to-Pressure-Wash-Your-House-1024x683_skl9ir.png"
          imageAlt="Roof soft washing in progress in San Jose, California removing black algae streaks"
        />

        {/* Why Roofs Turn Black */}
        <section className="px-6 py-20 bg-white">
          <div className="max-w-4xl mx-auto">
            <h2>
              Why Roofs Turn Black: <span className="text-blue-600">Gloeocapsa Magma</span>
            </h2>
            <div className="space-y-5 text-slate-600 font-medium leading-relaxed">
              <p>Those dark streaks running down your roof aren't simply dirt or age — they're a living organism called <strong className="text-slate-900">Gloeocapsa Magma</strong>, a cyanobacteria (blue-green algae) that feeds on the limestone filler used in asphalt shingles.</p>
              <p>The bacteria arrives via airborne spores and takes hold in areas that stay moist — typically the north-facing sections of your roof, shaded valleys, and areas beneath overhanging trees. Once established, it spreads aggressively, producing a dark, protective outer coating (which is what you see as the black streak) that shields the colony from UV damage.</p>
              <p>Beyond aesthetics, Gloeocapsa Magma actively deteriorates your shingles by consuming the limestone granule binder. A roof showing heavy black staining may have years — not decades — taken from its lifespan.</p>
              <div className="bg-blue-50 border border-blue-200 rounded-2xl p-6">
                <p className="text-blue-800 font-semibold text-sm"><strong>The solution:</strong> Soft washing with a sodium hypochlorite-based solution kills the organism at its root. The dark staining fades over subsequent rainfalls as the dead cells wash away. Rain itself will not remove live colonies — only chemical treatment does.</p>
              </div>
            </div>
          </div>
        </section>

        {/* Soft Wash Process */}
        <section className="px-6 py-20 bg-slate-900">
          <div className="max-w-4xl mx-auto">
            <h2>
              The Soft Wash Process
            </h2>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {[
                { step: '01', label: 'Pre-rinse', desc: 'Surrounding landscaping, gutters, and driveways are wet down to protect plants and prevent runoff staining.' },
                { step: '02', label: 'Solution Application', desc: 'Our proprietary biocide blend is applied from the ground at ultra-low pressure, thoroughly saturating the roof surface.' },
                { step: '03', label: 'Dwell Time', desc: 'The solution is allowed to dwell for 10–20 minutes, penetrating the algae colonies and neutralizing the organisms.' },
                { step: '04', label: 'Low-Pressure Rinse', desc: 'The roof is rinsed thoroughly at garden-hose pressure. Dark staining fades over the next few rain cycles as dead cells wash away.' },
              ].map((s, i) => (
                <div>
                  <p className="text-blue-500 font-black text-3xl mb-3">{s.step}</p>
                  <h3 className="font-bold text-white mb-2">{s.label}</h3>
                  <p className="text-slate-400 text-sm font-medium leading-relaxed">{s.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Roof Types */}
        <section className="px-6 py-20 bg-white">
          <div className="max-w-4xl mx-auto">
            <h2>
              By Roof Type
            </h2>
            <div className="space-y-5">
              {ROOF_TYPES.map((r, i) => (
                <div>
                  <span className="text-3xl shrink-0 mt-1">{r.icon}</span>
                  <div>
                    <h3 className="font-black text-slate-900 text-lg mb-2">{r.type}</h3>
                    <p className="text-slate-600 font-medium text-sm leading-relaxed">{r.advice}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Myths */}
        <section className="px-6 py-20 bg-slate-50 border-t border-slate-200">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-black text-slate-900 uppercase tracking-tight mb-8 text-center">Common Roof Cleaning Myths</h2>
            <div className="space-y-5">
              {MYTHS.map((m, i) => (
                <div key={i} className="bg-white border border-slate-200 rounded-2xl p-6">
                  <p className="font-bold text-red-700 text-sm mb-2">✗ MYTH: {m.myth}</p>
                  <p className="text-slate-600 font-medium text-sm leading-relaxed"><span className="text-green-700 font-bold">✓ TRUTH:</span> {m.truth}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section className="px-6 py-20 bg-white border-t border-slate-200">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl font-black text-slate-900 uppercase tracking-tight mb-8 text-center">Roof Cleaning FAQ</h2>
            <FaqAccordion items={FAQS} />
          </div>
        </section>

        <RelatedGuides guides={RELATED} />
        <CitiesGrid heading="Roof Cleaning Near You" />
        <QuoteForm />
      </div>
    </>
  );
}
