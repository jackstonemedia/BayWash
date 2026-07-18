import React from 'react';
import type { Metadata } from 'next';
import { CheckCircle, AlertTriangle, Home, Droplets, Shield, Leaf } from 'lucide-react';
import BlogHero from '../../../components/Sections/BlogHero';
import FaqAccordion from '../../../components/Sections/FaqAccordion';
import RelatedGuides from '../../../components/Sections/RelatedGuides';
import CitiesGrid from '../../../components/Sections/CitiesGrid';
import QuoteForm from '../../../components/Sections/QuoteForm';

export const metadata: Metadata = {
  title: 'Complete Guide to House Washing in San Jose | BayWash',
  description: 'Learn how professional house washing in San Jose removes algae, mildew, and grime from siding, gutters, and trim. Soft washing explained, costs, and frequency guide.',
};

const SIGNS = [
  'Green or black algae streaks on siding',
  'Yellow pollen stains that won\'t rinse off',
  'Black or brown mildew streaks under eaves',
  'Spider webs and insect buildup in corners',
  'Chalky, oxidized paint or faded color',
  'Mildew smell near air intakes or vents',
  'Visible dirt runoff lines after rain',
  'Dingy, dull appearance from street',
];

const INCLUDED = [
  { label: 'Siding & Cladding', desc: 'Vinyl, stucco, fiber cement, wood, and brick all cleaned with the appropriate technique.' },
  { label: 'Fascia & Soffits', desc: 'The horizontal and vertical boards along your roofline — often the first to show algae growth.' },
  { label: 'Gutters (exterior)', desc: 'Tiger stripes and oxidation removed from gutter faces without damage to paint or finish.' },
  { label: 'Trim & Window Frames', desc: 'All framing, shutters, and window exteriors hand-rinsed to prevent streaks.' },
  { label: 'Front Porch & Steps', desc: 'Entry concrete and tile surfaces cleaned to match the rest of the house.' },
  { label: 'Exterior Rinse', desc: 'Windows are gently rinsed as part of the process — not detailed window cleaning.' },
];

const FREQUENCY = [
  { city: 'San Jose & Santa Clara', frequency: 'Every 12–18 months', reason: 'Dry summers reduce algae; damp winters under oak canopy accelerate growth.' },
  { city: 'Sunnyvale & Mountain View', frequency: 'Every 12–24 months', reason: 'Lower tree density and less shade means slower algae cycles.' },
  { city: 'Los Gatos & Saratoga', frequency: 'Every 12 months', reason: 'Heavy tree canopy and foothills moisture create ideal algae conditions.' },
  { city: 'Cupertino & Campbell', frequency: 'Every 18 months', reason: 'Moderate tree cover. Homes near creeks may need annual attention.' },
];

const FAQS = [
  { question: 'How often should I have my house washed in San Jose?', answer: 'Most San Jose homes benefit from house washing every 12–24 months. If your home is near trees or shaded areas, annual washing is recommended to prevent algae and mildew buildup.' },
  { question: 'Is soft washing safe for vinyl siding?', answer: 'Yes. Soft washing is the safest method for vinyl siding. It uses low pressure and cleaning solutions that kill algae at the root without the risk of forcing water behind panels.' },
  { question: 'Will house washing remove mold?', answer: 'Our soft washing process eliminates mold, mildew, and algae from exterior surfaces, and the cleaning solutions help prevent rapid regrowth — keeping your home cleaner for longer.' },
  { question: 'Do I need to be home during the cleaning?', answer: 'No. We only need access to the exterior of the home and an outdoor water source (hose bib). Most customers simply leave us to complete the work while they\'re at the office or running errands.' },
  { question: 'How much does house washing cost in San Jose?', answer: 'Pricing depends on the square footage of your home, the surfaces involved, and the level of buildup. Most residential homes in San Jose range from $250 to $600. Contact us for a free, itemized estimate.' },
];

const RELATED = [
  { title: 'Roof Cleaning Guide', href: '/blog/roof-cleaning', description: 'Black streaks on your roof? Learn about Gloeocapsa Magma and safe soft wash removal.' },
  { title: 'Soft Washing Explained', href: '/blog/soft-washing-explained', description: 'How soft washing works, what chemicals are used, and why it outperforms pressure washing for siding.' },
  { title: 'Driveway Cleaning Guide', href: '/blog/driveway-cleaning', description: 'Complete guide to removing oil, rust, and organic stains from concrete driveways.' },
];

const articleSchema = {
  '@context': 'https://schema.org',
  '@type': 'Article',
  headline: 'The Complete Guide to House Washing in San Jose',
  description: 'A comprehensive guide to professional house washing in San Jose, covering soft washing, pressure washing, frequency, and what\'s included.',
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

export default function HouseWashingGuide() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />

      <div className="min-h-screen bg-white">
        <BlogHero
          badge="House Washing Guide"
          title="The Complete Guide to House Washing in San Jose"
          subtitle="Everything a Bay Area homeowner needs to know about safely cleaning their home's exterior — from soft washing to frequency to what's actually included."
          imageUrl="https://res.cloudinary.com/dbdrkehcp/image/upload/v1768542539/When-Is-the-Best-Time-to-Pressure-Wash-Your-House-1024x683_skl9ir.png"
          imageAlt="House being professionally soft washed in San Jose, California"
        />

        {/* Intro */}
        <section className="px-6 py-20 bg-white">
          <div className="max-w-4xl mx-auto prose-lg">
            <div>
              <h2 className="text-3xl md:text-4xl font-black text-slate-900 uppercase tracking-tight mb-6">Why House Washing Matters</h2>
              <p className="text-slate-600 font-medium leading-relaxed mb-5">
                Your home's exterior is constantly exposed to dirt, dust, pollen, air pollution, mold, mildew, and algae. While these contaminants build up gradually — often invisibly — they actively work to shorten the lifespan of your siding, paint, and trim. A home that looked fine last spring can be noticeably discolored by fall.
              </p>
              <p className="text-slate-600 font-medium leading-relaxed mb-5">
                In the Bay Area, the combination of foggy coastal air in winter and dry dust in summer creates ideal conditions for algae and mildew to take hold — particularly on north-facing and shaded walls. Once established, these organisms feed on the nutrients in your siding and paint, accelerating deterioration far faster than simple weathering would.
              </p>
              <p className="text-slate-600 font-medium leading-relaxed mb-8">
                Professional house washing safely removes years of buildup using specialized equipment and environmentally responsible cleaning solutions — typically restoring a home's exterior in two to four hours.
              </p>

              {/* Benefits */}
              <div className="grid sm:grid-cols-2 gap-3 mb-10">
                {[
                  'Restores curb appeal instantly',
                  'Prevents algae and mold growth',
                  'Protects and extends siding life',
                  'Increases property resale value',
                  'Extends paint life by 5–10 years',
                  'Creates a healthier exterior environment',
                ].map((b, i) => (
                  <div key={i} className="flex items-start gap-3 bg-slate-50 border border-slate-200 rounded-xl p-4">
                    <CheckCircle className="w-5 h-5 text-blue-600 shrink-0 mt-0.5" />
                    <span className="font-semibold text-slate-800 text-sm">{b}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Signs Your Home Needs Washing */}
        <section className="px-6 py-20 bg-slate-900">
          <div className="max-w-4xl mx-auto">
            <h2>
              Signs Your Home Needs Washing
            </h2>
            <div className="grid sm:grid-cols-2 gap-4">
              {SIGNS.map((sign, i) => (
                <div>
                  <AlertTriangle className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                  <span className="text-slate-300 font-medium text-sm">{sign}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Soft Wash vs Pressure Wash */}
        <section className="px-6 py-20 bg-white">
          <div className="max-w-4xl mx-auto">
            <h2>
              Soft Washing vs. <span className="text-blue-600">Pressure Washing</span>
            </h2>
            <div className="grid md:grid-cols-2 gap-6 mb-10">
              <div className="bg-blue-50 border border-blue-200 rounded-2xl p-7">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 bg-blue-100 rounded-xl flex items-center justify-center">
                    <Droplets className="w-5 h-5 text-blue-600" />
                  </div>
                  <h3 className="font-black text-slate-900 text-xl">Soft Washing</h3>
                </div>
                <p className="text-slate-600 font-medium text-sm leading-relaxed mb-4">Low pressure (similar to a garden hose) combined with specialized cleaning solutions. The chemistry does the work, not the force.</p>
                <p className="text-sm font-bold text-blue-700">Best for: Vinyl siding, stucco, painted wood, fiber cement, EIFS, roofs, and any painted surface.</p>
              </div>
              <div className="bg-slate-50 border border-slate-200 rounded-2xl p-7">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 bg-slate-200 rounded-xl flex items-center justify-center">
                    <Shield className="w-5 h-5 text-slate-700" />
                  </div>
                  <h3 className="font-black text-slate-900 text-xl">Pressure Washing</h3>
                </div>
                <p className="text-slate-600 font-medium text-sm leading-relaxed mb-4">High-pressure water (1,500–4,000 PSI) to blast away surface debris and grime through mechanical force alone.</p>
                <p className="text-sm font-bold text-slate-700">Best for: Concrete driveways, brick pavers, stone, and other hard, non-porous surfaces.</p>
              </div>
            </div>
            <div className="bg-amber-50 border border-amber-200 rounded-2xl p-6">
              <p className="text-amber-800 font-semibold text-sm leading-relaxed">
                <strong>Important:</strong> High-pressure washing on vinyl siding, wood, or stucco can force water behind panels, damage seals, scar surfaces, and void manufacturer warranties. A reputable company will always soft wash these surfaces.
              </p>
            </div>
          </div>
        </section>

        {/* How Often to Wash */}
        <section className="px-6 py-20 bg-slate-50 border-t border-slate-200">
          <div className="max-w-4xl mx-auto">
            <h2>
              How Often Should You Wash? <span className="text-blue-600">By City</span>
            </h2>
            <div className="space-y-4">
              {FREQUENCY.map((row, i) => (
                <div>
                  <div className="shrink-0 sm:w-52">
                    <p className="font-black text-slate-900">{row.city}</p>
                    <p className="text-blue-600 font-bold text-sm">{row.frequency}</p>
                  </div>
                  <p className="text-slate-500 font-medium text-sm leading-relaxed">{row.reason}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* What's Included */}
        <section className="px-6 py-20 bg-slate-900">
          <div className="max-w-4xl mx-auto">
            <h2>
              What's Included in a Professional House Wash
            </h2>
            <div className="grid sm:grid-cols-2 gap-5">
              {INCLUDED.map((item, i) => (
                <div>
                  <div className="flex items-center gap-3 mb-3">
                    <Leaf className="w-5 h-5 text-blue-400" />
                    <h3 className="font-bold text-white">{item.label}</h3>
                  </div>
                  <p className="text-slate-400 text-sm font-medium leading-relaxed">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* DIY vs Professional */}
        <section className="px-6 py-20 bg-white">
          <div className="max-w-4xl mx-auto">
            <h2>
              DIY vs. <span className="text-blue-600">Professional</span> House Washing
            </h2>
            <div className="grid md:grid-cols-2 gap-6 text-sm font-medium">
              <div>
                <h3 className="font-black text-slate-900 text-lg mb-4 uppercase tracking-tight">DIY Considerations</h3>
                <ul className="space-y-3 text-slate-600">
                  <li className="flex gap-2"><AlertTriangle className="w-4 h-4 text-amber-500 shrink-0 mt-0.5" /><span>Consumer pressure washers (1,500–2,000 PSI) can damage vinyl siding, strip caulk, and blow window seals</span></li>
                  <li className="flex gap-2"><AlertTriangle className="w-4 h-4 text-amber-500 shrink-0 mt-0.5" /><span>Improper chemical dilution can kill landscaping or leave streaks</span></li>
                  <li className="flex gap-2"><AlertTriangle className="w-4 h-4 text-amber-500 shrink-0 mt-0.5" /><span>Ladder-based work on two-story homes creates significant fall risk</span></li>
                  <li className="flex gap-2"><AlertTriangle className="w-4 h-4 text-amber-500 shrink-0 mt-0.5" /><span>Equipment rental: $80–$150/day; cleaning chemicals: $30–$100; time: 4–8 hours</span></li>
                </ul>
              </div>
              <div>
                <h3 className="font-black text-slate-900 text-lg mb-4 uppercase tracking-tight">Professional Advantages</h3>
                <ul className="space-y-3 text-slate-600">
                  <li className="flex gap-2"><CheckCircle className="w-4 h-4 text-blue-600 shrink-0 mt-0.5" /><span>Commercial soft wash equipment reaches all surfaces safely from the ground</span></li>
                  <li className="flex gap-2"><CheckCircle className="w-4 h-4 text-blue-600 shrink-0 mt-0.5" /><span>Professional-grade solutions kill algae spores — not just surface staining</span></li>
                  <li className="flex gap-2"><CheckCircle className="w-4 h-4 text-blue-600 shrink-0 mt-0.5" /><span>Licensed and insured — no liability if something goes wrong</span></li>
                  <li className="flex gap-2"><CheckCircle className="w-4 h-4 text-blue-600 shrink-0 mt-0.5" /><span>Results last 2–4x longer than DIY water-only washing</span></li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section className="px-6 py-20 bg-slate-50 border-t border-slate-200">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl font-black text-slate-900 uppercase tracking-tight mb-8 text-center">
              House Washing FAQ
            </h2>
            <FaqAccordion items={FAQS} />
          </div>
        </section>

        {/* Related Guides */}
        <RelatedGuides guides={RELATED} />

        {/* Cities */}
        <CitiesGrid heading="House Washing Near You" />

        {/* CTA */}
        <QuoteForm />
      </div>
    </>
  );
}
