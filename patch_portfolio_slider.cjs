const fs = require('fs');
let content = fs.readFileSync('pages/PortfolioPage.tsx', 'utf8');

const target = `<ImageSlider 
                  beforeImage="https://res.cloudinary.com/dbdrkehcp/image/upload/v1783650760/image3_pg6vsy.jpg"
                  afterImage="https://res.cloudinary.com/dbdrkehcp/image/upload/v1783650760/image3_pg6vsy.jpg"
                />`;

const replacement = `<ImageSlider 
                  isSideBySide={true}
                  imageUrl="https://res.cloudinary.com/dbdrkehcp/image/upload/v1783650760/image3_pg6vsy.jpg"
                />`;

content = content.replace(target, replacement);

fs.writeFileSync('pages/PortfolioPage.tsx', content);
