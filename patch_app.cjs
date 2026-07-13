const fs = require('fs');
let content = fs.readFileSync('App.tsx', 'utf8');

// Add imports
const importsTarget = `import PortfolioPage from './pages/PortfolioPage';`;
const importsReplacement = `import PortfolioPage from './pages/PortfolioPage';\nimport ResidentialPage from './pages/ResidentialPage';\nimport CommercialPage from './pages/CommercialPage';`;
content = content.replace(importsTarget, importsReplacement);

// Add routes
const routesTarget = `<Route path="/portfolio" element={<PortfolioPage />} />`;
const routesReplacement = `<Route path="/portfolio" element={<PortfolioPage />} />\n          <Route path="/residential" element={<ResidentialPage />} />\n          <Route path="/commercial" element={<CommercialPage />} />`;
content = content.replace(routesTarget, routesReplacement);

fs.writeFileSync('App.tsx', content);
