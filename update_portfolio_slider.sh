sed -i 's/import { projects } from '\''..\/components\/Sections\/Portfolio'\'';/import { projects } from '\''..\/components\/Sections\/Portfolio'\'';\nimport ImageSlider from '\''..\/components\/UI\/ImageSlider'\'';/g' pages/PortfolioPage.tsx

cat << 'INNEREOF' > patch.js
const fs = require('fs');
let content = fs.readFileSync('pages/PortfolioPage.tsx', 'utf8');

const target = `<div className="aspect-[4/3] rounded-3xl overflow-hidden shadow-2xl relative">
                <div className="absolute inset-0 bg-slate-900/10 z-10" />
                <img 
                  src="https://res.cloudinary.com/dbdrkehcp/image/upload/v1783653244/image0_1_zwfdtf.jpg" 
                  alt="Team at work" 
                  className="w-full h-full object-cover"
                />
              </div>`;

const replacement = `<div className="aspect-[4/3] rounded-3xl overflow-hidden shadow-2xl relative">
                <div className="absolute inset-0 bg-slate-900/10 z-10 pointer-events-none" />
                <ImageSlider 
                  beforeImage="https://res.cloudinary.com/dbdrkehcp/image/upload/v1783653249/image2_1_dblgrn.jpg"
                  afterImage="https://res.cloudinary.com/dbdrkehcp/image/upload/v1783653244/image0_1_zwfdtf.jpg"
                />
              </div>`;

content = content.replace(target, replacement);
fs.writeFileSync('pages/PortfolioPage.tsx', content);
INNEREOF

node patch.js
