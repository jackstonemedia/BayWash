#!/usr/bin/env node
// Generates remaining 7 city pages for BayWash
const fs = require('fs');
const path = require('path');

const cities = [
  {
    slug: 'pressure-washing-milpitas',
    city: 'Milpitas',
    service: 'Pressure Washing',
    primaryKw: 'pressure washing milpitas',
    titleTag: 'Pressure Washing Milpitas CA | House & Exterior Cleaning | BayWash',
    metaDesc: 'Professional pressure washing in Milpitas, CA. House washing, roof cleaning, and driveway cleaning near the Milpitas BART corridor. Free quotes from BayWash.',
    heroIntro: "Milpitas sits at the northeastern edge of Silicon Valley, bordering the Bay and the Diablo Range foothills. This geographic position — with Bay moisture to the west and hillside canopy to the east — creates year-round conditions for algae and mildew growth on home exteriors. BayWash provides professional soft washing and pressure washing throughout Milpitas.",
    localContext: [
      "Milpitas' location near the Alviso sloughs and the southern edge of the Bay means homes in the western neighborhoods experience some of the highest ambient humidity in the South Bay. This translates to faster algae and mildew cycles than cities further inland.",
      "The city's rapid residential growth over the past two decades means Milpitas has a wide range of housing types — from older ranch-style homes near the city center to new mixed-use developments near the BART station. Each housing type requires a tailored approach to exterior cleaning.",
      "Homes near the foothills in the eastern Milpitas neighborhoods — backing up to Ed Levin County Park — face heavy tree pollen accumulation and increased biological growth pressure from the surrounding eucalyptus and oak canopy."
    ],
    faqs: [
      { q: 'Do you serve Milpitas neighborhoods near the Bay?', a: 'Yes. We serve all of Milpitas including neighborhoods near Alviso, Calaveras Reservoir, the Great Mall corridor, and the BART station area. Homes near the Bay often require more frequent cleaning due to elevated humidity.' },
      { q: 'Why are Milpitas homes near the Bay especially prone to algae?', a: 'The proximity to the Bay creates higher sustained humidity year-round compared to inland cities. This prevents exterior surfaces from fully drying between fog events, creating persistent conditions for algae and mildew growth.' },
      { q: 'Do you provide commercial washing near the Milpitas BART station?', a: 'Yes. The mixed-use development near the Milpitas BART station includes retail, office, and residential properties. We serve commercial clients throughout this corridor.' },
    ],
    relatedGuide1: { title: 'House Washing Guide', href: '/blog/house-washing-san-jose', desc: 'Complete exterior soft washing guide for Bay Area homeowners.' },
    relatedGuide2: { title: 'Soft Washing Explained', href: '/blog/soft-washing-explained', desc: 'Why soft washing outperforms pressure washing for siding and roofs.' },
    relatedGuide3: { title: 'Seasonal Cleaning Guide', href: '/blog/seasonal-cleaning-guide', desc: 'Bay Area seasonal exterior cleaning schedule.' },
  },
  {
    slug: 'pressure-washing-los-gatos',
    city: 'Los Gatos',
    service: 'Pressure Washing',
    primaryKw: 'pressure washing los gatos',
    titleTag: 'Pressure Washing Los Gatos CA | House & Roof Cleaning | BayWash',
    metaDesc: 'Professional pressure washing in Los Gatos, CA. Expert soft washing for luxury homes, wood siding, and tile roofs in the Los Gatos foothills. Free quotes.',
    heroIntro: "Los Gatos is surrounded by heavily forested foothills and sits at the edge of the Santa Cruz Mountains — creating one of the most biologically aggressive exterior cleaning environments in the South Bay. Dense oak and redwood canopy, heavy winter moisture, and persistent shade combine to make professional house washing a near-annual necessity for Los Gatos homes.",
    localContext: [
      "The Los Gatos foothills retain moisture far longer than flatland cities. After a winter rain, shaded north-facing walls in neighborhoods like Belgatos, Bella Vista, and the hills above Highway 17 may remain damp for days — long enough for algae spores to establish and begin colonizing siding.",
      "Los Gatos has a significant inventory of premium homes with mixed exterior materials — natural wood siding, stucco, stone veneer, and standing-seam metal roofing. Each material requires a different approach. High pressure is never appropriate for wood siding or stone; soft washing is the correct method.",
      "Tile roofs are common throughout Los Gatos, and the valley and ridge areas of aging concrete tile roofs accumulate significant moss and algae growth — particularly on the north-facing slopes. Professional soft washing restores these roofs without the brittleness risk of high-pressure cleaning."
    ],
    faqs: [
      { q: 'Do you soft wash homes in the Los Gatos foothills?', a: 'Yes. We regularly service homes in the Los Gatos hills and mountain communities including Belgatos, Bella Vista, and hillside properties near Lexington Reservoir. These homes typically need annual or biennial soft washing due to the heavy canopy and moisture.' },
      { q: 'Are your cleaning methods safe for natural wood siding?', a: 'Yes. Natural wood siding requires low-pressure cleaning (under 800 PSI) with appropriate cleaning solutions. We never use high-pressure washing on wood — it raises the grain and causes irreversible surface damage. Our approach preserves the wood while removing biological growth effectively.' },
      { q: 'Can you handle large estate properties in Los Gatos?', a: 'Yes. We work on properties of all sizes, including large estates with multiple structures, extensive hardscaping, pool decks, and complex site access. We conduct a site visit for larger properties to provide accurate quotes.' },
    ],
    relatedGuide1: { title: 'House Washing Guide', href: '/blog/house-washing-san-jose', description: 'Soft washing for vinyl, stucco, wood, and stone siding.' },
    relatedGuide2: { title: 'Roof Cleaning Guide', href: '/blog/roof-cleaning', description: 'Tile and asphalt roof soft washing — safe algae removal.' },
    relatedGuide3: { title: 'Deck Cleaning Guide', href: '/blog/deck-cleaning', description: 'Natural wood and composite deck washing and restoration.' },
  },
  {
    slug: 'pressure-washing-saratoga',
    city: 'Saratoga',
    service: 'Pressure Washing',
    primaryKw: 'pressure washing saratoga',
    titleTag: 'Pressure Washing Saratoga CA | Luxury Home Exterior Cleaning | BayWash',
    metaDesc: 'Professional exterior cleaning for Saratoga luxury homes. Soft washing for wood siding, tile roofs, and natural stone. Expert service for estate-sized properties.',
    heroIntro: "Saratoga's elegant hillside estates, mature oak groves, and proximity to the Santa Cruz Mountains create both a stunning setting and a significant exterior cleaning challenge. Heavy canopy, persistent winter moisture, and premium exterior finishes require expert soft washing — not consumer pressure washers — to maintain without risk of damage.",
    localContext: [
      "Saratoga has one of the wealthiest residential markets in the Bay Area, with a housing stock that includes many estate-sized properties featuring natural wood siding, stone cladding, clay tile roofing, and high-end stucco finishes. These materials require specialist cleaning that preserves finish quality rather than simply blasting away surface contamination.",
      "The mature oak and bay laurel canopy throughout Saratoga's neighborhoods — particularly in the foothill areas near Villa Montalvo and the Saratoga Hills — creates near-constant biological growth pressure on exterior surfaces. Many Saratoga homeowners are on annual washing schedules.",
      "Saratoga's older estate homes, some dating to the 1920s and 30s, often have original or early-replacement stucco and wood that is both valuable and fragile. We have extensive experience cleaning heritage-era finishes without causing damage or stripping original paint."
    ],
    faqs: [
      { q: 'Do you work on luxury estate properties in Saratoga?', a: 'Yes. Many of our Saratoga clients have estate-sized properties with multiple structures, complex landscaping, pools, and premium exterior materials. We conduct site visits for all large properties and tailor our approach to each home\'s specific materials and layout.' },
      { q: 'Are your cleaning methods safe for clay tile roofs in Saratoga?', a: 'Yes. Clay tile is one of the most delicate roofing materials for cleaning. We use ground-based soft washing with specialized low-volume application — never walking on aged clay tile, which is brittle and can be cracked under foot traffic.' },
      { q: 'Can you clean natural stone and flagstone around pool areas?', a: 'Yes. Natural stone and flagstone require pH-neutral cleaning solutions to avoid etching or discoloring the surface. We use appropriate chemistry and low-to-moderate pressure depending on the stone type.' },
    ],
    relatedGuide1: { title: 'Roof Cleaning Guide', href: '/blog/roof-cleaning', description: 'Clay tile and asphalt roof soft washing — the only safe method.' },
    relatedGuide2: { title: 'Deck Cleaning Guide', href: '/blog/deck-cleaning', description: 'Natural wood and Ipe hardwood deck cleaning and restoration.' },
    relatedGuide3: { title: 'Concrete Cleaning Guide', href: '/blog/concrete-cleaning', description: 'Flagstone, stone, and decorative concrete cleaning around pools and patios.' },
  },
  {
    slug: 'pressure-washing-mountain-view',
    city: 'Mountain View',
    service: 'Pressure Washing',
    primaryKw: 'pressure washing mountain view',
    titleTag: 'Pressure Washing Mountain View CA | Exterior Cleaning | BayWash',
    metaDesc: 'Professional pressure washing in Mountain View, CA. House washing, roof cleaning, and commercial exterior cleaning near Google and Castro Street. Free quotes.',
    heroIntro: "Mountain View is a city defined by its tech campus culture and vibrant downtown — but it's also a city of residential neighborhoods that face the same exterior cleaning challenges as any Bay Area home. BayWash serves homeowners and commercial property managers throughout Mountain View with professional soft washing and pressure washing services.",
    localContext: [
      "Mountain View's flat terrain and position near the Bay means it receives consistent marine layer influence, particularly in its western neighborhoods near Shoreline Park. This persistent coastal fog contributes to algae growth on home exteriors, particularly on north-facing walls that don't receive direct afternoon sun.",
      "The city's tech campus corridor along Middlefield Road and near Google's headquarters generates significant demand for commercial exterior cleaning — parking structures, office facades, and cafeteria patio areas that require regular maintenance to meet the high standards of tech company campuses.",
      "Mountain View's residential areas include a wide mix of ages — from 1950s ranch homes near Old Middlefield Way to newer developments near the El Camino corridor. The older homes often have more fragile exterior finishes that benefit from soft washing rather than high-pressure approaches."
    ],
    faqs: [
      { q: 'Do you clean commercial properties near Google in Mountain View?', a: 'Yes. We provide commercial exterior cleaning for office buildings, parking structures, and campus-adjacent retail throughout the Mountain View tech corridor.' },
      { q: 'What neighborhoods in Mountain View do you serve?', a: 'We serve all Mountain View neighborhoods including Waverly Park, Old Mountain View, Rex Manor, Crestview, Sylvan Park, and the Castro Street downtown area.' },
      { q: 'How often do Mountain View homes typically need washing?', a: 'Most Mountain View homes benefit from professional washing every 12–24 months. Homes in western Mountain View near the Bay may benefit from annual service due to higher sustained humidity levels.' },
    ],
    relatedGuide1: { title: 'House Washing Guide', href: '/blog/house-washing-san-jose', description: 'Bay Area house washing — frequency, methods, and what\'s included.' },
    relatedGuide2: { title: 'Commercial Pressure Washing', href: '/blog/commercial-pressure-washing', description: 'Office building, parking lot, and tech campus exterior cleaning.' },
    relatedGuide3: { title: 'Soft Washing Explained', href: '/blog/soft-washing-explained', description: 'The chemistry and equipment behind safe, effective exterior cleaning.' },
  },
  {
    slug: 'pressure-washing-palo-alto',
    city: 'Palo Alto',
    service: 'Pressure Washing',
    primaryKw: 'pressure washing palo alto',
    titleTag: 'Pressure Washing Palo Alto CA | House & Roof Cleaning | BayWash',
    metaDesc: 'Professional pressure washing in Palo Alto, CA. Expert soft washing for Eichler homes, wood siding, and Midcentury exteriors. Free quotes from BayWash.',
    heroIntro: "Palo Alto's distinctive neighborhoods — from the Eichler tracts of Green Gables to the historic Old Palo Alto district and Stanford-adjacent streets — feature some of the South Bay's most architecturally distinctive homes. Cleaning these properties requires expertise and restraint that goes beyond the typical pressure washing company.",
    localContext: [
      "Palo Alto is home to an exceptional number of Eichler homes — mid-century modern residences with T-111 wood siding, flat or low-slope roofs, and post-and-beam construction. These homes require specialized soft washing approaches: the T-111 wood siding is vertical-groove oriented and can trap water if cleaned at incorrect angles.",
      "Mature canopy is ubiquitous in Palo Alto — particularly in the Old Palo Alto, Crescent Park, and College Terrace neighborhoods. California live oak, mature redwoods, and other large trees create high-humidity microclimates that make annual exterior cleaning necessary for many homes.",
      "The Stanford Research Park area and University Avenue commercial corridors host a mix of retail, restaurants, and professional offices that benefit from regular pressure washing to maintain appearances in a high-foot-traffic, high-visibility setting."
    ],
    faqs: [
      { q: 'Do you know how to clean Eichler homes in Palo Alto?', a: 'Yes. We have extensive experience with Palo Alto\'s Eichler homes and their distinctive T-111 wood siding. These surfaces require low-pressure soft washing at specific angles to clean effectively without forcing water into vertical grooves or causing wood swelling.' },
      { q: 'Do you serve the Old Palo Alto and Crescent Park neighborhoods?', a: 'Yes. We serve all of Palo Alto including Old Palo Alto, Crescent Park, College Terrace, Professorville, Midtown, and all surrounding neighborhoods.' },
      { q: 'Are your products safe for Palo Alto\'s mature trees and gardens?', a: 'Yes. We pre-wet and post-rinse all landscaping before and after service. Our biodegradable cleaning solutions break down rapidly in soil and have been safely used adjacent to established gardens for years.' },
    ],
    relatedGuide1: { title: 'House Washing Guide', href: '/blog/house-washing-san-jose', description: 'Soft washing methods for wood, stucco, and specialty siding types.' },
    relatedGuide2: { title: 'Deck Cleaning Guide', href: '/blog/deck-cleaning', description: 'Deck washing and restoration for Bay Area outdoor living spaces.' },
    relatedGuide3: { title: 'Fence Cleaning Guide', href: '/blog/fence-cleaning', description: 'Wood, vinyl, and composite fence cleaning guide.' },
  },
  {
    slug: 'pressure-washing-fremont',
    city: 'Fremont',
    service: 'Pressure Washing',
    primaryKw: 'pressure washing fremont',
    titleTag: 'Pressure Washing Fremont CA | House & Exterior Cleaning | BayWash',
    metaDesc: 'Professional pressure washing in Fremont, CA. House washing, concrete cleaning, and commercial pressure washing across Fremont\'s neighborhoods. Free quotes.',
    heroIntro: "Fremont is the fourth-largest city in the Bay Area — a diverse, sprawling community of distinct neighborhoods ranging from Niles Canyon and Mission San Jose near the Diablo Range foothills to newer developments near the Warm Springs BART station. BayWash provides exterior cleaning services throughout Fremont.",
    localContext: [
      "Fremont's geography spans from Bay-adjacent lowlands near Newark to foothill neighborhoods at the base of the Diablo Range — and the cleaning needs differ significantly between these areas. Lowland neighborhoods near the Bay experience higher sustained humidity and therefore more aggressive biological growth cycles.",
      "The Niles Historic District and Mission San Jose neighborhood have a large inventory of older homes — some dating to the late 1800s and early 1900s — with original or heritage-era finishes. These properties require expert soft washing at significantly lower pressures than modern construction.",
      "Fremont also hosts significant commercial and industrial activity, particularly near the Tesla manufacturing facility and the Warm Springs tech corridor. Commercial exterior cleaning for warehouses, office buildings, and retail properties is a regular part of our Fremont work."
    ],
    faqs: [
      { q: 'Do you serve all of Fremont\'s neighborhoods?', a: 'Yes. We serve Centerville, Niles, Mission San Jose, Irvington, Warm Springs, Ardenwood, and all other Fremont neighborhoods. Each area has distinct exterior cleaning needs based on proximity to the Bay, tree coverage, and housing age.' },
      { q: 'Can you handle large commercial properties in Fremont?', a: 'Yes. We regularly work on larger commercial properties throughout Fremont including warehouses, office buildings, and retail centers. We schedule commercial work around business hours when needed.' },
      { q: 'How does Bay proximity affect exterior cleaning in Fremont?', a: 'Fremont neighborhoods near the Bay and the Coyote Hills Regional Park experience higher humidity year-round. This creates faster biological growth cycles — homes in these areas typically need washing every 12 months rather than every 18–24 months.' },
    ],
    relatedGuide1: { title: 'House Washing Guide', href: '/blog/house-washing-san-jose', description: 'Complete guide to exterior soft washing for Bay Area homes.' },
    relatedGuide2: { title: 'Commercial Pressure Washing', href: '/blog/commercial-pressure-washing', description: 'Warehouses, office buildings, and commercial exterior cleaning.' },
    relatedGuide3: { title: 'Driveway Cleaning Guide', href: '/blog/driveway-cleaning', description: 'Oil stains, rust, and concrete restoration for driveways.' },
  },
  {
    slug: 'pressure-washing-los-altos',
    city: 'Los Altos',
    service: 'Pressure Washing',
    primaryKw: 'pressure washing los altos',
    titleTag: 'Pressure Washing Los Altos CA | Premium Home Cleaning | BayWash',
    metaDesc: 'Professional pressure washing for Los Altos homes. Expert soft washing for premium wood siding, tile roofs, and mature-canopy neighborhoods. Free quotes.',
    heroIntro: "Los Altos is defined by quiet, tree-lined streets and premium residential properties — many featuring mature oak and eucalyptus canopy that creates ideal conditions for algae and mildew on home exteriors. BayWash provides professional soft washing and pressure washing throughout Los Altos and neighboring Los Altos Hills.",
    localContext: [
      "Los Altos' exceptional tree canopy — mature oaks, redwoods, and ornamental trees throughout its established neighborhoods — keeps home exteriors shaded and moist for much of the year. This combination is the primary driver of the algae and mildew growth that darkens siding and stains driveways.",
      "The city's residential stock skews toward premium single-family homes with high-quality exterior finishes: natural wood siding, clay tile roofing, painted brick, and high-grade stucco. These materials all benefit from soft washing rather than high-pressure approaches that risk surface damage.",
      "Los Altos Hills (which borders Los Altos to the west) features even more challenging cleaning environments — hillside estates with steep access, complex drainage, and premium natural materials that require specialized equipment and technique."
    ],
    faqs: [
      { q: 'Do you also serve Los Altos Hills?', a: 'Yes. We serve both Los Altos and Los Altos Hills. The hillside properties in Los Altos Hills often have more complex site access and premium exterior materials. We conduct site visits for larger or more complex properties.' },
      { q: 'How does Los Altos\' tree canopy affect cleaning frequency?', a: 'Significantly. Los Altos\' mature canopy keeps walls shaded and retains moisture long after rain events. This is why many Los Altos homeowners find annual soft washing to be the right interval — algae and mildew re-establish quickly in these conditions.' },
      { q: 'Can you clean around Los Altos\' prized gardens without damage?', a: 'Yes. We pre-wet all plant beds before applying cleaning solutions and rinse thoroughly afterward. Our biodegradable solutions are designed to be safe for established gardens when used correctly.' },
    ],
    relatedGuide1: { title: 'House Washing Guide', href: '/blog/house-washing-san-jose', description: 'How often to wash, what\'s included, and soft wash vs. pressure wash.' },
    relatedGuide2: { title: 'Roof Cleaning Guide', href: '/blog/roof-cleaning', description: 'Clay tile and asphalt roof soft washing for Bay Area homes.' },
    relatedGuide3: { title: 'Gutter Brightening', href: '/blog/gutter-brightening', description: 'Tiger stripe removal and gutter exterior whitening.' },
  },
];

const COMMON_SERVICES = [
  { name: 'House Soft Washing', href: '/blog/house-washing-san-jose', desc: 'Low-pressure exterior washing for all siding types.' },
  { name: 'Roof Cleaning', href: '/blog/roof-cleaning', desc: 'Safe soft wash removal of algae and black streaks.' },
  { name: 'Driveway Cleaning', href: '/blog/driveway-cleaning', desc: 'Oil stains, rust, and concrete restoration.' },
  { name: 'Deck & Fence', href: '/blog/deck-cleaning', desc: 'Wood and composite deck and fence washing.' },
  { name: 'Gutter Brightening', href: '/blog/gutter-brightening', desc: 'Tiger stripe and exterior gutter whitening.' },
  { name: 'Concrete Cleaning', href: '/blog/concrete-cleaning', desc: 'Patio, sidewalk, and walkway cleaning.' },
];

function generatePage(city) {
  return `import React from 'react';
import type { Metadata } from 'next';
import { motion } from 'framer-motion';
import { CheckCircle } from 'lucide-react';
import CityHero from '../../components/Sections/CityHero';
import FaqAccordion from '../../components/Sections/FaqAccordion';
import RelatedGuides from '../../components/Sections/RelatedGuides';
import CitiesGrid from '../../components/Sections/CitiesGrid';
import QuoteForm from '../../components/Sections/QuoteForm';

export const metadata: Metadata = {
  title: '${city.titleTag}',
  description: '${city.metaDesc}',
};

const SERVICES = [
  { name: 'House Soft Washing', href: '/blog/house-washing-san-jose', desc: 'Low-pressure exterior washing for all siding types in ${city.city}.' },
  { name: 'Roof Cleaning', href: '/blog/roof-cleaning', desc: 'Safe soft wash removal of algae and black streaks.' },
  { name: 'Driveway Cleaning', href: '/blog/driveway-cleaning', desc: 'Oil stains, rust, and concrete restoration.' },
  { name: 'Deck & Fence', href: '/blog/deck-cleaning', desc: 'Wood and composite deck and fence washing.' },
  { name: 'Gutter Brightening', href: '/blog/gutter-brightening', desc: 'Tiger stripe and exterior gutter whitening.' },
  { name: 'Concrete Cleaning', href: '/blog/concrete-cleaning', desc: 'Patio, sidewalk, and walkway cleaning.' },
];

const FAQS = ${JSON.stringify(city.faqs.map(f => ({ question: f.q, answer: f.a })))};

const RELATED = [
  { title: '${city.relatedGuide1.title}', href: '${city.relatedGuide1.href}', description: '${city.relatedGuide1.description}' },
  { title: '${city.relatedGuide2.title}', href: '${city.relatedGuide2.href}', description: '${city.relatedGuide2.description}' },
  { title: '${city.relatedGuide3.title}', href: '${city.relatedGuide3.href}', description: '${city.relatedGuide3.description}' },
];

const localSchema = {
  '@context': 'https://schema.org',
  '@type': 'Service',
  name: '${city.service} ${city.city}',
  provider: { '@type': 'LocalBusiness', name: 'BayWash Exterior', url: 'https://baywashexterior.com' },
  areaServed: { '@type': 'City', name: '${city.city}', addressRegion: 'CA' },
};

const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: FAQS.map((f) => ({ '@type': 'Question', name: f.question, acceptedAnswer: { '@type': 'Answer', text: f.answer } })),
};

export default function ${city.city.replace(/\\s+/g, '')}Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(localSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <div className="min-h-screen bg-white">
        <CityHero
          city="${city.city}"
          service="${city.service}"
          intro="${city.heroIntro}"
          imageUrl="https://res.cloudinary.com/dbdrkehcp/image/upload/v1783653244/image0_1_zwfdtf.jpg"
          imageAlt="${city.service.toLowerCase()} in ${city.city} California - professional exterior cleaning service"
        />

        <section className="px-6 py-20 bg-white">
          <div className="max-w-4xl mx-auto">
            <motion.h2 initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
              className="text-3xl md:text-4xl font-black text-slate-900 uppercase tracking-tight mb-6">
              Exterior Cleaning in <span className="text-blue-600">${city.city}</span>
            </motion.h2>
            <div className="space-y-4 text-slate-600 font-medium leading-relaxed">
              ${city.localContext.map(p => `<p>${p}</p>`).join('\n              ')}
            </div>
          </div>
        </section>

        <section className="px-6 py-20 bg-slate-900">
          <div className="max-w-5xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-black text-white uppercase tracking-tight mb-8 text-center">
              Services in ${city.city}
            </h2>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {SERVICES.map((s, i) => (
                <motion.a key={i} href={s.href}
                  initial={{ opacity: 0, y: 15 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.08 }}
                  className="bg-slate-800/60 border border-slate-700 rounded-2xl p-6 hover:bg-slate-800 hover:border-blue-600 transition-all group">
                  <CheckCircle className="w-6 h-6 text-blue-400 mb-3" />
                  <h3 className="font-bold text-white mb-2 group-hover:text-blue-400 transition-colors">{s.name}</h3>
                  <p className="text-slate-400 text-sm font-medium leading-relaxed">{s.desc}</p>
                </motion.a>
              ))}
            </div>
          </div>
        </section>

        <section className="px-6 py-20 bg-white">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl font-black text-slate-900 uppercase tracking-tight mb-8 text-center">
              ${city.city} FAQ
            </h2>
            <FaqAccordion items={FAQS} />
          </div>
        </section>

        <RelatedGuides guides={RELATED} heading="${city.city} Cleaning Guides" />
        <CitiesGrid heading="Other Areas We Serve" excludeHref="/${city.slug}" />
        <QuoteForm />
      </div>
    </>
  );
}
`;
}

const baseDir = path.join(__dirname);

cities.forEach((city) => {
  const dir = path.join(baseDir, 'app', city.slug);
  if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
  const content = generatePage(city);
  fs.writeFileSync(path.join(dir, 'page.tsx'), content, 'utf-8');
  console.log(`Created: app/${city.slug}/page.tsx`);
});

console.log('All city pages generated.');
