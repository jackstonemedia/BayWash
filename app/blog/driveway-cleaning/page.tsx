import React from 'react';
import type { Metadata } from 'next';
import { CheckCircle, AlertTriangle, Droplets } from 'lucide-react';
import BlogHero from '../../../components/Sections/BlogHero';
import FaqAccordion from '../../../components/Sections/FaqAccordion';
import RelatedGuides from '../../../components/Sections/RelatedGuides';
import CitiesGrid from '../../../components/Sections/CitiesGrid';
import QuoteForm from '../../../components/Sections/QuoteForm';

export const metadata: Metadata = {
  title: 'Driveway & Concrete Cleaning San Jose | BayWash Exterior',
  description: 'Remove oil stains, tire marks, rust, moss, and algae from concrete driveways in San Jose. Professional driveway pressure washing guide and cost info.',
};

const STAIN_TYPES = [
  { type: 'Oil & Grease Stains', icon: '🔧', desc: 'Automotive oil is the most common driveway stain. Fresh spills are easiest to treat. Older, oxidized stains may require multiple degreaser applications and a hot-water surface cleaner. Most stains can be dramatically reduced; deeply set stains may leave a slight ghost impression.', tip: 'Tip: Treat oil spills quickly with cat litter or an absorbent to prevent deep penetration.' },
  { type: 'Tire Marks', icon: '⚫', desc: 'Left by hot tires transferring rubber to concrete. Requires an aggressive degreaser and rotary surface cleaner to break the bond. Usually fully removable from standard concrete.', tip: null },
  { type: 'Rust Stains', icon: '🟤', desc: 'Orange or brown stains from metal furniture, fertilizer, or irrigation water. Require a specialized oxalic acid treatment — not removable with standard pressure washing alone. Results are excellent when the right chemistry is used.', tip: null },
  { type: 'Moss & Algae Growth', icon: '🌿', desc: 'Green or black biological growth, most common on shaded driveways and near tree lines. Soft washing with a biocide solution kills the organisms. High pressure alone just scrapes the surface — organisms regrow within weeks.', tip: null },
  { type: 'Organic Stains (Leaves, Berries, Pollen)', icon: '🍂', desc: 'Tannin staining from leaves and berries is common under oak, redwood, and magnolia trees. Responds well to alkaline cleaning solutions and surface washing. Usually fully removed on the first service.', tip: null },
  { type: 'Paint & Coating', icon: '🎨', desc: 'Requires specialized chemical strippers and often a hot-water surface cleaner. Results depend on paint type and how long it has been on the surface. We assess before committing to full removal.', tip: null },
];

const SEALING_BENEFITS = [
  'Prevents oil and chemical absorption for 3–5 years',
  'Slows moss and algae growth by eliminating surface porosity',
  'Protects against freeze-thaw cracking and spalling',
  'Makes future cleaning significantly easier',
  'Enhances color and finish of decorative concrete',
  'Reduces weed germination in cracks and joints',
];

const FAQS = [
  { question: 'Can you remove old oil stains from my concrete driveway?', answer: 'Yes, in most cases. While deeply set, oxidized stains may leave a slight shadow, professional hot-water extraction and degreasers dramatically improve the appearance of most driveways — often by 80–95%.' },
  { question: 'Will pressure washing remove weeds growing in cracks?', answer: 'Surface washing removes visible organic matter from cracks, but does not kill weed roots. We recommend applying a weed barrier or crack filler after cleaning to prevent rapid regrowth.' },
  { question: 'Should I seal my driveway after cleaning?', answer: 'Sealing is highly recommended within 24–48 hours after pressure washing. A clean, porous surface absorbs sealant most effectively. Sealing prevents future staining and extends the life of the clean significantly.' },
  { question: 'How long does driveway cleaning take?', answer: 'Most standard residential driveways (two-car width, 400–600 sq ft) take 45 minutes to 1.5 hours depending on staining severity. Large circular driveways or heavy staining may take longer.' },
  { question: 'How often should I have my driveway cleaned?', answer: 'Most concrete driveways in San Jose benefit from professional cleaning every 1–2 years. Driveways under trees or with frequent vehicle leaks may need annual service.' },
];

const RELATED = [
  { title: 'House Washing Guide', href: '/blog/house-washing-san-jose', description: 'Complete guide to soft washing your home\'s siding, fascia, and trim.' },
  { title: 'Concrete Cleaning Guide', href: '/blog/concrete-cleaning', description: 'Patios, sidewalks, and walkways — how concrete cleaning differs from driveway work.' },
  { title: 'Commercial Pressure Washing', href: '/blog/commercial-pressure-washing', description: 'Parking lot cleaning, loading docks, and commercial concrete surfaces.' },
];

const articleSchema = {
  '@context': 'https://schema.org',
  '@type': 'Article',
  headline: 'Driveway Pressure Washing & Concrete Cleaning in San Jose',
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

export default function DrivewayCleaningGuide() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />

      <div className="min-h-screen bg-white">
        <BlogHero
          badge="Driveway Cleaning Guide"
          title="Driveway & Concrete Pressure Washing Guide"
          subtitle="Oil stains, tire marks, rust, moss, and algae — how professionals remove every type of concrete stain and when to consider sealing afterward."
          imageUrl="https://res.cloudinary.com/dbdrkehcp/image/upload/v1783653249/image2_1_dblgrn.jpg"
          imageAlt="Concrete driveway after pressure washing in San Jose showing dramatic before and after results"
        />

        {/* Intro */}
        <section className="px-6 py-20 bg-white">
          <div className="max-w-4xl mx-auto">
            <h2>
              Why Professional Driveway Cleaning <span className="text-blue-600">Matters</span>
            </h2>
            <div className="space-y-5 text-slate-600 font-medium leading-relaxed">
              <p>Your driveway is one of the first things visitors and potential buyers see. Over time, oil drips, tire marks, leaf staining, rust deposits, and biological growth accumulate to create an impression of neglect — even when the rest of your property is well-maintained.</p>
              <p>Beyond aesthetics, unaddressed organic growth (moss, algae) on concrete creates a genuinely hazardous slip surface, particularly after morning fog or rain. Regular professional cleaning eliminates this risk while extending the life of your concrete by preventing biological acids from degrading the surface.</p>
              <p>Professional driveway pressure washing uses commercial-grade rotary surface cleaners — wide, flat spinning heads that clean in a consistent circular pattern rather than the streaky, uneven results of a hand-held pressure washer wand. Combined with the right chemistry for each stain type, this is the most effective way to restore a driveway's original appearance.</p>
            </div>
          </div>
        </section>

        {/* Stain Types */}
        <section className="px-6 py-20 bg-slate-900">
          <div className="max-w-4xl mx-auto">
            <h2>
              Stain Types & How We Remove Them
            </h2>
            <div className="space-y-5">
              {STAIN_TYPES.map((s, i) => (
                <div>
                  <div className="flex items-center gap-3 mb-3">
                    <span className="text-2xl">{s.icon}</span>
                    <h3 className="font-black text-white text-lg">{s.type}</h3>
                  </div>
                  <p className="text-slate-400 font-medium text-sm leading-relaxed">{s.desc}</p>
                  {s.tip && <p className="mt-3 text-amber-400 font-bold text-xs">{s.tip}</p>}
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Process */}
        <section className="px-6 py-20 bg-white">
          <div className="max-w-4xl mx-auto">
            <h2>
              The Professional Process
            </h2>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {[
                { n: '01', t: 'Pre-treatment', d: 'Heavy stains are pre-treated with the appropriate degreaser or acid solution and allowed to dwell.' },
                { n: '02', t: 'Surface Cleaning', d: 'Commercial rotary surface cleaner works systematically across the entire driveway at 3,000–4,000 PSI for uniform results.' },
                { n: '03', t: 'Hand-edging', d: 'Edges, expansion joints, and corners are detailed by hand to remove any remaining buildup.' },
                { n: '04', t: 'Post-treatment', d: 'Moss or algae areas receive a biocide application to prevent rapid biological regrowth.' },
                { n: '05', t: 'Final Rinse', d: 'Everything is thoroughly rinsed including surrounding areas to prevent cleaner runoff.' },
                { n: '06', t: 'Seal (Optional)', d: 'A penetrating concrete sealer is applied if requested, protecting the surface for 3–5 years.' },
              ].map((s, i) => (
                <div>
                  <p className="text-blue-600 font-black text-2xl mb-2">{s.n}</p>
                  <h3 className="font-bold text-slate-900 mb-2">{s.t}</h3>
                  <p className="text-slate-500 text-sm font-medium leading-relaxed">{s.d}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Sealing */}
        <section className="px-6 py-20 bg-blue-600">
          <div className="max-w-4xl mx-auto">
            <h2>
              Should You Seal After Cleaning?
            </h2>
            <p className="text-blue-100 font-medium text-center mb-8 max-w-2xl mx-auto">Sealing right after professional cleaning is the ideal timing — the concrete is porous, clean, and ready to absorb the sealant most effectively.</p>
            <div className="grid sm:grid-cols-2 gap-4">
              {SEALING_BENEFITS.map((b, i) => (
                <div key={i} className="flex items-start gap-3 bg-white/10 border border-white/20 rounded-xl p-4">
                  <CheckCircle className="w-5 h-5 text-white shrink-0 mt-0.5" />
                  <span className="text-white font-semibold text-sm">{b}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section className="px-6 py-20 bg-white">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl font-black text-slate-900 uppercase tracking-tight mb-8 text-center">Driveway Cleaning FAQ</h2>
            <FaqAccordion items={FAQS} />
          </div>
        </section>

        <RelatedGuides guides={RELATED} />
        <CitiesGrid heading="Driveway Cleaning Near You" />
        <QuoteForm />
      </div>
    </>
  );
}
