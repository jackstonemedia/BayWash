cat << 'INNEREOF' > patch_services.cjs
const fs = require('fs');
let content = fs.readFileSync('components/Sections/Services.tsx', 'utf8');

// Update header
content = content.replace('RESIDENTIAL VS COMMERCIAL', 'SERVICING RESIDENTIAL AND COMMERCIAL');

// Fix commercial box outline
content = content.replace('className="group rounded-[2rem] bg-slate-900 shadow-xl hover:shadow-2xl transition-all duration-500 overflow-hidden flex flex-col border border-slate-800"', 'className="group rounded-[2rem] bg-slate-900 shadow-xl hover:shadow-2xl transition-all duration-500 overflow-hidden flex flex-col"');

// Update residential buttons
content = content.replace(
  '<Button variant="secondary" className="flex-1 text-lg py-4 px-2 bg-slate-900 hover:bg-slate-800">Get Home Quote</Button>',
  '<Button variant="secondary" className="flex-1 text-lg py-4 px-2 bg-slate-900 hover:bg-slate-800" to="/#contact">Get Home Quote</Button>'
);
content = content.replace(
  '<Button variant="outline" className="flex-1 text-lg py-4 border-slate-300 text-slate-700 hover:bg-slate-50 px-2">Learn More</Button>',
  '<Button variant="outline" className="flex-1 text-lg py-4 border border-slate-300 text-slate-700 hover:bg-slate-50 hover:text-slate-900 px-2" to="/residential">Learn More</Button>'
);

// Update commercial buttons
content = content.replace(
  '<Button variant="primary" className="flex-1 text-lg py-4 px-2">Get Business Quote</Button>',
  '<Button variant="primary" className="flex-1 text-lg py-4 px-2" to="/#contact">Get Business Quote</Button>'
);
content = content.replace(
  '<Button variant="outline" className="flex-1 text-lg py-4 border-slate-700 text-slate-300 hover:bg-slate-800 px-2">Learn More</Button>',
  '<Button variant="outline" className="flex-1 text-lg py-4 border-slate-700 text-slate-300 hover:bg-slate-800 px-2" to="/commercial">Learn More</Button>'
);

fs.writeFileSync('components/Sections/Services.tsx', content);
INNEREOF

node patch_services.cjs
