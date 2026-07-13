const fs = require('fs');
let content = fs.readFileSync('components/Layout/Navbar.tsx', 'utf8');

const newLinks = `          <Link to="/residential" className="text-sm font-bold text-slate-700 hover:text-blue-600 transition-colors uppercase tracking-wide">
            Residential
          </Link>
          <Link to="/commercial" className="text-sm font-bold text-slate-700 hover:text-blue-600 transition-colors uppercase tracking-wide">
            Commercial
          </Link>`;

content = content.replace(
  '<a href="/#services" className="text-sm font-bold text-slate-700 hover:text-blue-600 transition-colors uppercase tracking-wide">\n            Services\n          </a>',
  newLinks
);

fs.writeFileSync('components/Layout/Navbar.tsx', content);
