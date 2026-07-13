const fs = require('fs');

let content = fs.readFileSync('pages/CommercialPage.tsx', 'utf8');

const newSection = `
      {/* 5. SEO Optimized Content Section */}
      <section className="px-6 py-24 bg-white border-t border-slate-200">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-5xl font-black text-slate-900 mb-6 tracking-tight uppercase">
              Top-Rated Commercial <span className="text-blue-600">Pressure Washing</span> in the Bay Area
            </h2>
            <p className="text-lg text-slate-600 font-medium leading-relaxed mb-8">
              Maintaining a spotless exterior is critical for any Bay Area business. A clean property attracts customers, ensures safety compliance, and protects your real estate investment from long-term damage caused by pollution, mold, and urban grime. Our professional commercial pressure washing services are designed to meet the rigorous demands of property managers, HOAs, retail centers, and industrial facilities.
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 gap-8 text-slate-600 font-medium leading-relaxed">
            <div>
              <h3 className="text-2xl font-bold text-slate-900 mb-4">Why First Impressions Matter</h3>
              <p className="mb-4">
                Before a customer ever steps foot inside your establishment, they judge your business based on the exterior. Greasy walkways, graffiti-covered walls, and dirty awnings send the wrong message. We use specialized hot-water pressure washing to eradicate the toughest commercial stains, from chewing gum to motor oil.
              </p>
              <p>
                As a leading provider of exterior building maintenance in the region, BayWash understands local environmental regulations. Our water reclamation systems ensure that all cleaning runoff is handled professionally, keeping your business compliant with local EPA guidelines while achieving an immaculate clean.
              </p>
            </div>
            <div>
              <h3 className="text-2xl font-bold text-slate-900 mb-4">Protecting Your Property Value</h3>
              <p className="mb-4">
                Routine commercial exterior cleaning isn't just about aesthetics; it's a vital preventative maintenance strategy. Acidic bird droppings, mold, and industrial pollutants can degrade concrete, etch glass, and destroy paint over time. 
              </p>
              <p>
                By scheduling regular professional pressure washing, you extend the lifespan of your exterior surfaces, saving tens of thousands of dollars in premature repair and repainting costs. From storefronts to multi-story parking garages, our highly-trained technicians deliver unparalleled results safely and efficiently.
              </p>
            </div>
          </div>
        </div>
      </section>
`;

content = content.replace('{/* 5. Social Proof (Dark) */}', newSection);
fs.writeFileSync('pages/CommercialPage.tsx', content);
