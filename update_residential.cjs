const fs = require('fs');

let content = fs.readFileSync('pages/ResidentialPage.tsx', 'utf8');

const newSection = `
      {/* 5. SEO Optimized Content Section */}
      <section className="px-6 py-24 bg-white border-t border-slate-200">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-5xl font-black text-slate-900 mb-6 tracking-tight uppercase">
              Expert Residential <span className="text-blue-600">Pressure Washing</span> Services
            </h2>
            <p className="text-lg text-slate-600 font-medium leading-relaxed mb-8">
              Your home is likely your largest investment, and maintaining its exterior is crucial for both curb appeal and structural integrity. BayWash offers professional residential pressure washing and soft washing services designed to safely remove harmful contaminants like mold, mildew, algae, and accumulated dirt from all of your home's exterior surfaces.
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 gap-8 text-slate-600 font-medium leading-relaxed">
            <div>
              <h3 className="text-2xl font-bold text-slate-900 mb-4">The Importance of Exterior Cleaning</h3>
              <p className="mb-4">
                Over time, weather elements take a toll on your siding, roof, and concrete. Algae and mold don't just look bad—they actively break down building materials. Our expert house washing services utilize the soft wash method, applying eco-friendly detergents at low pressure to melt away organic growth without the risk of water damage associated with high-pressure blasting.
              </p>
              <p>
                From reviving grayed, weathered decks to restoring the original brightness of your driveway, our comprehensive cleaning solutions immediately boost your property value. Whether you are preparing to sell your home or simply taking pride in ownership, professional exterior cleaning makes a night-and-day difference.
              </p>
            </div>
            <div>
              <h3 className="text-2xl font-bold text-slate-900 mb-4">A Safer, Smarter Clean</h3>
              <p className="mb-4">
                Not all pressure washing companies are created equal. We prioritize the safety of your property by using the right technique for each specific surface. Roofs and siding require gentle soft washing, while concrete driveways and stone patios benefit from our professional-grade surface cleaners that extract deep-rooted oil and rust stains evenly.
              </p>
              <p>
                By choosing BayWash, you're partnering with highly-trained professionals who understand the science of cleaning. We use 100% biodegradable solutions that protect your landscaping and family, ensuring a pristine clean that lasts significantly longer than traditional water-only pressure washing.
              </p>
            </div>
          </div>
        </div>
      </section>
`;

content = content.replace('{/* 5. Social Proof (Dark) */}', newSection);
fs.writeFileSync('pages/ResidentialPage.tsx', content);
