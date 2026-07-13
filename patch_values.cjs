const fs = require('fs');
let content = fs.readFileSync('pages/PortfolioPage.tsx', 'utf8');

const target = `      {/* Values Section */}
      <section className="px-6 py-20 bg-slate-900 text-white border-y border-slate-800">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-black mb-6 tracking-tight uppercase">Why Choose BayWash?</h2>
            <p className="text-slate-400 text-lg md:text-xl max-w-2xl mx-auto">We've built our reputation on reliability, advanced techniques, and a genuine commitment to our community.</p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-12">
            <div className="bg-slate-800/50 p-8 rounded-3xl border border-slate-700">
              <div className="w-14 h-14 bg-blue-500/20 rounded-2xl flex items-center justify-center mb-6">
                <Target className="w-8 h-8 text-blue-400" />
              </div>
              <h3 className="text-2xl font-bold mb-4">Precision & Detail</h3>
              <p className="text-slate-400 leading-relaxed">
                We don't cut corners. From adjusting pressure levels for delicate surfaces to ensuring every crack and crevice is spotless, our meticulous approach sets us apart.
              </p>
            </div>
            
            <div className="bg-slate-800/50 p-8 rounded-3xl border border-slate-700">
              <div className="w-14 h-14 bg-blue-500/20 rounded-2xl flex items-center justify-center mb-6">
                <Shield className="w-8 h-8 text-blue-400" />
              </div>
              <h3 className="text-2xl font-bold mb-4">Professional Grade</h3>
              <p className="text-slate-400 leading-relaxed">
                Using industrial-grade equipment and eco-friendly cleaning solutions allows us to tackle the toughest stains safely without damaging your property's landscaping.
              </p>
            </div>

            <div className="bg-slate-800/50 p-8 rounded-3xl border border-slate-700">
              <div className="w-14 h-14 bg-blue-500/20 rounded-2xl flex items-center justify-center mb-6">
                <Heart className="w-8 h-8 text-blue-400" />
              </div>
              <h3 className="text-2xl font-bold mb-4">Customer First</h3>
              <p className="text-slate-400 leading-relaxed">
                Clear communication, punctual arrivals, and a satisfaction guarantee. We treat every client like a neighbor because we're proud to serve our local community.
              </p>
            </div>
          </div>
        </div>
      </section>`;

const replacement = `      {/* Values Section */}
      <section className="relative px-6 py-24 overflow-hidden bg-slate-900 border-y border-slate-800">
        {/* Background Layers */}
        <div className="absolute inset-0 w-full h-full pointer-events-none"> 
          <div className="absolute inset-0 bg-slate-900 z-0" />
          {/* Main Background Image */}
          <div className="absolute inset-0 bg-cover bg-center z-1" style={{ backgroundImage: "url(https://res.cloudinary.com/dbdrkehcp/image/upload/v1768624230/unnamed_s33jri.jpg)" }} />
          {/* Overlays for readability */}
          <div className="absolute inset-0 bg-slate-900/40 z-3 backdrop-blur-sm" />
          <div className="absolute inset-0 bg-gradient-to-b from-slate-900 via-slate-900/50 to-slate-900 z-3" />
        </div>

        <div className="max-w-7xl mx-auto relative z-10 w-full">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-black mb-6 tracking-tight uppercase text-white">Why Choose BayWash?</h2>
            <p className="text-white text-lg md:text-xl max-w-2xl mx-auto font-medium">We've built our reputation on reliability, advanced techniques, and a genuine commitment to our community.</p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-12">
            <div className="bg-slate-800/80 p-8 rounded-3xl border border-slate-700 backdrop-blur-md shadow-xl flex flex-col items-center text-center">
              <div className="w-16 h-16 bg-blue-500/20 rounded-2xl flex items-center justify-center mb-6 border border-blue-500/30">
                <Target className="w-8 h-8 text-blue-400" />
              </div>
              <h3 className="text-2xl font-bold mb-4 text-white">Precision & Detail</h3>
              <p className="text-slate-300 leading-relaxed font-medium">
                We don't cut corners. From adjusting pressure levels for delicate surfaces to ensuring every crack and crevice is spotless, our meticulous approach sets us apart.
              </p>
            </div>
            
            <div className="bg-slate-800/80 p-8 rounded-3xl border border-slate-700 backdrop-blur-md shadow-xl flex flex-col items-center text-center">
              <div className="w-16 h-16 bg-blue-500/20 rounded-2xl flex items-center justify-center mb-6 border border-blue-500/30">
                <Shield className="w-8 h-8 text-blue-400" />
              </div>
              <h3 className="text-2xl font-bold mb-4 text-white">Professional Grade</h3>
              <p className="text-slate-300 leading-relaxed font-medium">
                Using industrial-grade equipment and eco-friendly cleaning solutions allows us to tackle the toughest stains safely without damaging your property's landscaping.
              </p>
            </div>

            <div className="bg-slate-800/80 p-8 rounded-3xl border border-slate-700 backdrop-blur-md shadow-xl flex flex-col items-center text-center">
              <div className="w-16 h-16 bg-blue-500/20 rounded-2xl flex items-center justify-center mb-6 border border-blue-500/30">
                <Heart className="w-8 h-8 text-blue-400" />
              </div>
              <h3 className="text-2xl font-bold mb-4 text-white">Customer First</h3>
              <p className="text-slate-300 leading-relaxed font-medium">
                Clear communication, punctual arrivals, and a satisfaction guarantee. We treat every client like a neighbor because we're proud to serve our local community.
              </p>
            </div>
          </div>
        </div>
      </section>`;

if (content.includes('Why Choose BayWash?')) {
  content = content.replace(target, replacement);
  fs.writeFileSync('pages/PortfolioPage.tsx', content);
  console.log("Successfully replaced");
} else {
  console.log("Not found");
}
