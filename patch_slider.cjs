const fs = require('fs');
let content = fs.readFileSync('components/UI/ImageSlider.tsx', 'utf8');

const target = `<img src={beforeImage} alt="Before" className="w-full h-full object-cover" draggable="false" />`;
const replacement = `<img src={beforeImage} alt="Before" className={\`w-full h-full object-cover \${beforeImage === afterImage ? 'sepia-[.4] brightness-75 contrast-[1.2] grayscale-[.2]' : ''}\`} draggable="false" />`;

content = content.replace(target, replacement);

fs.writeFileSync('components/UI/ImageSlider.tsx', content);
