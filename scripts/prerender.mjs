import fs from 'node:fs/promises';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

const rootDir = process.cwd();
const distDir = path.join(rootDir, 'dist');
const ssrDir = path.join(rootDir, 'dist-ssr');
const indexHtmlPath = path.join(distDir, 'index.html');

async function main() {
  const ssrEntryPath = path.join(ssrDir, 'entry-ssr.js');
  const { render } = await import(pathToFileURL(ssrEntryPath).href);
  const appHtml = render();

  const template = await fs.readFile(indexHtmlPath, 'utf8');
  const placeholder = '<!--app-html-->';
  if (!template.includes(placeholder)) {
    throw new Error('Prerender placeholder <!--app-html--> not found in dist/index.html');
  }

  const finalHtml = template.replace(placeholder, appHtml);
  await fs.writeFile(indexHtmlPath, finalHtml, 'utf8');
  await fs.rm(ssrDir, { recursive: true, force: true });

  console.log(`Prerendered dist/index.html (${Buffer.byteLength(finalHtml, 'utf8')} bytes)`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
