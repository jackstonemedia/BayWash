import React from 'react';
import type { Metadata } from 'next';
import { CheckCircle } from 'lucide-react';
import CityHero from '../../components/Sections/CityHero';
import FaqAccordion from '../../components/Sections/FaqAccordion';
import RelatedGuides from '../../components/Sections/RelatedGuides';
import CitiesGrid from '../../components/Sections/CitiesGrid';
import QuoteForm from '../../components/Sections/QuoteForm';

export const metadata: Metadata = {
  title: 'Pressure Washing Campbell CA | House & Driveway Cleaning | BayWash',
  description: 'Professional pressure washing and exterior cleaning in Campbell, CA. House washing, driveway cleaning, and deck restoration. Free quotes from BayWash Exterior.',
};

const SERVICES = [
  { name: 'House Soft Washing', href: '/blog/house-washing-san-jose', desc: 'Exterior soft washing for Campbell\'s charming older homes and modern developments.' },
  { name: 'Driveway Cleaning', href: '/blog/driveway-cleaning', desc: 'Oil removal and concrete restoration for Campbell residential driveways.' },
  { name: 'Deck Restoration', href: '/blog/deck-cleaning', desc: 'Cedar, redwood, and composite deck cleaning and staining prep.' },
  { name: 'Fence Cleaning', href: '/blog/fence-cleaning', desc: 'Wood and vinyl fence washing in Campbell\'s tree-lined neighborhoods.' },
  { name: 'Roof Cleaning', href: '/blog/roof-cleaning', desc: 'Soft wash algae and black streak removal from asphalt and tile roofs.' },
  { name: 'Gutter Brightening', href: '/blog/gutter-brightening', desc: 'Tiger stripe removal and exterior gutter whitening.' },
];

const FAQS = [
  { question: 'Do you serve Campbell neighborhoods near the Los Gatos Creek Trail?', answer: 'Yes. We serve all of Campbell including neighborhoods along Los Gatos Creek, downtown Campbell, the Pruneyard area, and surrounding residential streets. Creek-adjacent homes often have accelerated algae growth due to higher ambient moisture.' },
  { question: 'How does Campbell\'s older housing stock affect cleaning needs?', answer: 'Campbell has a significant inventory of older homes from the 1950s–1970s with wood siding, original stucco, and aging paint. These surfaces require particularly careful soft washing at lower pressures to avoid damage. We tailor our approach to each home\'s specific construction.' },
  { question: 'What is the best time of year to wash a Campbell home?', answer: 'Spring (March–May) is ideal — after winter rains reveal biological growth and before summer heat sets in. However, BayWash provides year-round service and can assess your property any time of year.' },
];

const RELATED = [
  { title: 'House Washing Guide', href: '/blog/house-washing-san-jose', description: 'Complete exterior house washing guide for South Bay homeowners.' },
  { title: 'Deck Cleaning Guide', href: '/blog/deck-cleaning', description: 'Safely restore cedar, redwood, and composite decks for staining.' },
  { title: 'Seasonal Cleaning Guide', href: '/blog/seasonal-cleaning-guide', description: 'Best timing for each exterior cleaning service in the Bay Area.' },
];

const localSchema = { '@context': 'https://schema.org', '@type': 'Service', name: 'Pressure Washing Campbell', provider: { '@type': 'LocalBusiness', name: 'BayWash Exterior', url: 'https://baywashexterior.com' }, areaServed: { '@type': 'City', name: 'Campbell', addressRegion: 'CA' } };
const faqSchema = { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: FAQS.map((f) => ({ '@type': 'Question', name: f.question, acceptedAnswer: { '@type': 'Answer', text: f.answer } })) };

export default function CampbellPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(localSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <div className="min-h-screen bg-white">
        <CityHero
          city="Campbell"
          service="Pressure Washing"
          intro="Campbell is one of the South Bay's most charming communities — and its older homes, tree-lined streets, and creek-adjacent neighborhoods create specific exterior cleaning challenges. BayWash provides professional soft washing and pressure washing throughout Campbell, from the historic downtown to the newer developments near Hamilton Avenue."
          imageUrl="https://res.cloudinary.com/dbdrkehcp/image/upload/v1783653244/image0_1_zwfdtf.jpg"
          imageAlt="Pressure washing in Campbell California - exterior house and driveway cleaning service"
        />

        <section className="px-6 py-20 bg-white">
          <div className="max-w-4xl mx-auto">
            <h2>
              Campbell's Exterior Cleaning <span className="text-blue-600">Landscape</span>
            </h2>
            <div className="space-y-4 text-slate-600 font-medium leading-relaxed">
              <p>Campbell's proximity to Los Gatos Creek and its abundance of mature trees creates elevated moisture conditions that accelerate biological growth on home exteriors. Homes along the creek corridor often develop visible algae and mildew within 12–18 months of the previous cleaning.</p>
              <p>The city's older housing stock — including many original post-WWII wood-sided and stucco homes — requires particular care. We use lower pressures and more chemistry-intensive approaches for these materials, cleaning effectively without causing surface damage or forcing water behind original siding.</p>
              <p>Campbell's vibrant downtown area also hosts a number of restaurants, retail shops, and office buildings along Campbell Avenue that benefit from regular commercial washing to maintain the area's character and attract customers.</p>
            </div>
          </div>
        </section>

        <section className="px-6 py-20 bg-slate-900">
          <div className="max-w-5xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-black text-white uppercase tracking-tight mb-8 text-center">Services in Campbell</h2>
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
            <h2 className="text-3xl font-black text-slate-900 uppercase tracking-tight mb-8 text-center">Campbell FAQ</h2>
            <FaqAccordion items={FAQS} />
          </div>
        </section>

        <RelatedGuides guides={RELATED} heading="Campbell Cleaning Guides" />
        <CitiesGrid heading="Other Areas We Serve" excludeHref="/pressure-washing-campbell" />
        <QuoteForm />
      </div>
    </>
  );
}
