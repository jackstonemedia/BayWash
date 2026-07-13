const fs = require('fs');
let content = fs.readFileSync('pages/PortfolioPage.tsx', 'utf8');

// Fix "Our Work" color
content = content.replace(
  'Our <span className="text-slate-400">Work</span>',
  'Our <span className="text-slate-900">Work</span>'
);

// Fix "The BayWash Philosophy" color
content = content.replace(
  '<p className="text-slate-500 font-bold uppercase tracking-wider text-sm">The BayWash Philosophy</p>',
  '<p className="text-slate-900 font-bold uppercase tracking-wider text-sm">The BayWash Philosophy</p>'
);

// Replace slider images
const sliderTarget = `<ImageSlider 
                  beforeImage="https://res.cloudinary.com/dbdrkehcp/image/upload/v1783653249/image2_1_dblgrn.jpg"
                  afterImage="https://res.cloudinary.com/dbdrkehcp/image/upload/v1783653244/image0_1_zwfdtf.jpg"
                />`;

const sliderReplacement = `<ImageSlider 
                  beforeImage="https://res.cloudinary.com/dbdrkehcp/image/upload/v1783650760/image3_pg6vsy.jpg"
                  afterImage="https://res.cloudinary.com/dbdrkehcp/image/upload/v1783650760/image3_pg6vsy.jpg"
                />`;

content = content.replace(sliderTarget, sliderReplacement);

fs.writeFileSync('pages/PortfolioPage.tsx', content);
