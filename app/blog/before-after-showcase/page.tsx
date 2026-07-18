import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { MapPin, Wrench, ArrowRight } from 'lucide-react';
import BlogHero from '../../../components/Sections/BlogHero';
import QuoteForm from '../../../components/Sections/QuoteForm';

export const metadata: Metadata = {
  title: 'Before & After Pressure Washing Showcase | BayWash Exterior',
  description: 'Real before and after pressure washing results from homes and businesses across San Jose and the South Bay. See what professional exterior cleaning can do.',
};

const PROJECTS = [
  {
    title: 'South San Jose House Wash',
    city: 'San Jose',
    service: 'House Washing',
    problem: 'Green algae had accumulated on north-facing vinyl siding over 3 years. The homeowner had tried DIY cleaning twice with no lasting result.',
    process: 'Full soft wash treatment applied to all four elevations. Pre-wet and post-rinse of landscaping. Fascia and soffit brightening included.',
    result: 'Complete algae removal. Siding restored to original color. Homeowner reported the house looked "brand new" and neighbors asked if they had repainted.',
    href: '/house-washing-san-jose',
  },
  {
    title: 'Tile Roof — Black Streak Removal',
    city: 'Saratoga',
    service: 'Roof Cleaning',
    problem: 'Heavy Gloeocapsa Magma staining covering 60% of a concrete tile roof. The homeowner had received a roofing quote suggesting the roof needed replacement.',
    process: 'Soft wash solution applied from the ground with specialized low-volume pump. 20-minute dwell time before rinse.',
    result: 'Full staining removal. Roof confirmed to be structurally sound — no replacement needed. Homeowner saved an estimated $18,000.',
    href: '/roof-cleaning-sunnyvale',
  },
  {
    title: 'Commercial Parking Lot Cleaning',
    city: 'Santa Clara',
    service: 'Commercial Washing',
    problem: 'Large retail center with oil deposits, tire marks, gum accumulation, and biological growth across 45,000 sq ft of parking area.',
    process: 'Hot-water surface cleaner with commercial degreaser. 3 AM start time to avoid business disruption. Gum removal treatment on high-foot-traffic walkways.',
    result: 'Full lot restored. Property manager reported a visible improvement in customer perception and requested a quarterly maintenance contract.',
    href: '/pressure-washing-santa-clara',
  },
  {
    title: 'Concrete Driveway — Oil Stain Removal',
    city: 'Cupertino',
    service: 'Driveway Cleaning',
    problem: 'Five-year accumulation of automotive oil from a leaking vehicle. Heavy oxidized staining in the main parking bay.',
    process: 'Hot degreaser applied and allowed to dwell. Agitated with a rotary brush before hot-water surface cleaning at 3,500 PSI.',
    result: '90% of staining removed. Slight ghost impression remains (expected for 5+ year oxidized oil). Customer rated results 9/10.',
    href: '/house-washing-cupertino',
  },
  {
    title: 'Cedar Deck Restoration',
    city: 'Los Gatos',
    service: 'Deck Cleaning',
    problem: 'Heavily grayed cedar deck with visible mildew and surface mold in shaded sections. Homeowner wanted to re-stain.',
    process: 'Low-pressure cleaning (700 PSI) with a mildewcidal solution. Followed by oxalic acid wood brightener to restore natural color and open grain.',
    result: 'Original cedar color restored. Wood grain opened and ready for staining. Stain contractor confirmed the surface was "perfectly prepared."',
    href: '/pressure-washing-los-gatos',
  },
  {
    title: 'HOA Entry Monument Cleaning',
    city: 'Campbell',
    service: 'Commercial / HOA',
    problem: 'Stone and stucco entry monuments at a 300-home HOA covered in algae and oxidation from 4 years without service.',
    process: 'Soft wash treatment on all stucco surfaces. Stone sections cleaned at moderate pressure with alkaline solution.',
    result: 'HOA board approved a quarterly maintenance contract after seeing results. "Looks like the day the community was built," per the HOA president.',
    href: '/pressure-washing-campbell',
  },
];

export default function BeforeAfterShowcase() {
  return (
    <div className="min-h-screen bg-white">
      <BlogHero
        badge="Project Showcase"
        title="Before & After Pressure Washing Results"
        subtitle="Real projects. Real results. See what professional exterior cleaning achieves across homes and businesses throughout the South Bay."
        imageUrl="https://res.cloudinary.com/dbdrkehcp/image/upload/v1783653249/image2_1_dblgrn.jpg"
        imageAlt="Side-by-side before and after pressure washing results on a San Jose home exterior"
      />

      <section className="px-6 py-20 bg-white">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-14">
            <h2 className="text-3xl md:text-4xl font-black text-slate-900 uppercase tracking-tight mb-3">Recent Projects</h2>
            <p className="text-slate-500 font-medium">Every project documented with problem, process, and results.</p>
          </div>
          <div className="grid md:grid-cols-2 gap-7">
            {PROJECTS.map((p, i) => (
              <div>
                <div className="bg-slate-900 px-6 py-4 flex items-center justify-between">
                  <div>
                    <h3 className="font-black text-white text-lg">{p.title}</h3>
                    <div className="flex items-center gap-3 mt-1">
                      <span className="flex items-center gap-1 text-blue-400 text-xs font-bold"><MapPin className="w-3 h-3" />{p.city}</span>
                      <span className="flex items-center gap-1 text-slate-400 text-xs font-bold"><Wrench className="w-3 h-3" />{p.service}</span>
                    </div>
                  </div>
                </div>
                <div className="p-6 space-y-4 text-sm">
                  <div>
                    <p className="font-bold text-red-700 uppercase tracking-wide text-xs mb-1">The Problem</p>
                    <p className="text-slate-600 font-medium leading-relaxed">{p.problem}</p>
                  </div>
                  <div>
                    <p className="font-bold text-blue-700 uppercase tracking-wide text-xs mb-1">The Process</p>
                    <p className="text-slate-600 font-medium leading-relaxed">{p.process}</p>
                  </div>
                  <div>
                    <p className="font-bold text-green-700 uppercase tracking-wide text-xs mb-1">The Result</p>
                    <p className="text-slate-600 font-medium leading-relaxed">{p.result}</p>
                  </div>
                  <Link href={p.href} className="inline-flex items-center gap-1.5 text-blue-600 text-sm font-bold hover:gap-2.5 transition-all mt-2">
                    Learn about this service <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <QuoteForm />
    </div>
  );
}
