const fs = require('fs');
let content = fs.readFileSync('pages/PortfolioPage.tsx', 'utf8');

if (!content.includes('import QuoteForm')) {
  content = content.replace("import ImageSlider from '../components/UI/ImageSlider';", "import ImageSlider from '../components/UI/ImageSlider';\nimport QuoteForm from '../components/Sections/QuoteForm';");
}

if (!content.includes('<QuoteForm />')) {
  // Add it before the last closing div
  content = content.replace(/(<\/div>\s*)$/, '  <QuoteForm />\n$1');
}

fs.writeFileSync('pages/PortfolioPage.tsx', content);
