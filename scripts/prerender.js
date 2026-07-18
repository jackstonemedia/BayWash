import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import express from 'express';
import puppeteer from 'puppeteer';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootPath = path.resolve(__dirname, '..');
const distPath = path.resolve(rootPath, 'dist');

const routes = ['/', '/portfolio', '/residential', '/commercial', '/faq', '/blog'];

async function prerender() {
  console.log('Starting prerender script...');
  
  // Start static server
  const app = express();
  app.use(express.static(distPath));
  app.use((req, res) => {
    res.sendFile(path.join(distPath, 'index.html'));
  });

  const server = app.listen(0, '127.0.0.1', async () => {
    const port = server.address().port;
    console.log(`Static server running on port ${port}`);

    try {
      const browser = await puppeteer.launch({ headless: 'new' });
      const page = await browser.newPage();
      
      // Wait for network to be idle to ensure JS has rendered
      for (const route of routes) {
        console.log(`Prerendering route: ${route}`);
        await page.goto(`http://127.0.0.1:${port}${route}`, { waitUntil: 'networkidle0' });
        
        // Wait an extra second for Framer Motion / images
        await new Promise(r => setTimeout(r, 1000));

        let html = await page.content();

        // Write to file
        let routePath = path.join(distPath, route);
        if (route !== '/') {
            if (!fs.existsSync(routePath)) {
                fs.mkdirSync(routePath, { recursive: true });
            }
            fs.writeFileSync(path.join(routePath, 'index.html'), html);
        } else {
            // Overwrite original index.html with the pre-rendered one
            fs.writeFileSync(path.join(distPath, 'index.html'), html);
        }
      }

      await browser.close();
      console.log('Prerendering complete!');
    } catch (e) {
      console.error('Error during prerendering:', e);
      process.exitCode = 1;
    } finally {
      server.close();
    }
  });
}

prerender();
