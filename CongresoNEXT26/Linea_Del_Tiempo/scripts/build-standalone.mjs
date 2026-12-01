import { build } from 'vite';
import { readFile, readdir, writeFile, rm } from 'node:fs/promises';
import { extname, join, relative, resolve } from 'node:path';

const root = process.cwd();
const buildDir = resolve(root, '.standalone-build');
const imagesDir = resolve(root, 'public/images');

const mime = {
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.gif': 'image/gif',
};

async function listFiles(dir) {
  const entries = await readdir(dir, { withFileTypes: true });
  const out = [];
  for (const entry of entries) {
    const full = join(dir, entry.name);
    if (entry.isDirectory()) out.push(...(await listFiles(full)));
    else if (entry.isFile()) out.push(full);
  }
  return out;
}

function escapeForHtmlScript(text) {
  return text.replace(/<\/script/gi, '<\\/script');
}

function escapeForHtmlStyle(text) {
  return text.replace(/<\/style/gi, '<\\/style');
}

await build({ build: { outDir: '.standalone-build', emptyOutDir: true } });

const buildFiles = await listFiles(buildDir);
const htmlFile = buildFiles.find((file) => file.toLowerCase().endsWith('.html'));
if (!htmlFile) throw new Error('No se encontró el HTML compilado.');
const builtHtml = await readFile(htmlFile, 'utf8');
const assetFiles = await listFiles(join(buildDir, 'assets'));
const cssFile = assetFiles.find((file) => file.endsWith('.css'));
const jsFile = assetFiles.find((file) => file.endsWith('.js'));
if (!cssFile || !jsFile) throw new Error('No se encontraron el CSS o el JS compilado.');

const css = await readFile(cssFile, 'utf8');
const js = await readFile(jsFile, 'utf8');

const imageFiles = await listFiles(imagesDir);
const assetMap = {};
for (const file of imageFiles) {
  const key = relative(imagesDir, file).replace(/\\/g, '/');
  const type = mime[extname(file).toLowerCase()];
  if (!type) throw new Error(`Tipo de imagen no reconocido: ${file}`);
  const base64 = (await readFile(file)).toString('base64');
  assetMap[`images/${key}`] = `data:${type};base64,${base64}`;
}

const assetScript = `<script>window.__NEXT26_ASSETS__=${JSON.stringify(assetMap)};</script>`;

if (!/<link[^>]+rel="stylesheet"[^>]*>/i.test(builtHtml)) {
  throw new Error('El HTML compilado no tiene la hoja de estilos esperada.');
}
if (!/<script[^>]+type="module"[^>]*><\/script>/i.test(builtHtml)) {
  throw new Error('El HTML compilado no tiene el script esperado.');
}

let html = builtHtml;
html = html.replace(/<link[^>]+rel="stylesheet"[^>]*>/i, () => `<style>${escapeForHtmlStyle(css)}</style>`);
html = html.replace(/<script[^>]+type="module"[^>]*><\/script>/i, '');
html = html.replace(
  /<\/body>/i,
  () => `${assetScript}<script>${escapeForHtmlScript(js)}<\/script></body>`,
);

if (!html.includes('window.__NEXT26_ASSETS__') || !html.includes('<style>')) {
  throw new Error('No se pudo incrustar el CSS o el mapa de imágenes en el HTML.');
}
if (!html.includes('<div id="root"></div>')) {
  throw new Error('No se encontró el contenedor de la aplicación.');
}

await writeFile(resolve(root, 'index.html'), html, 'utf8');
await rm(buildDir, { recursive: true, force: true });

console.log(
  `index.html generado: ${(Buffer.byteLength(html) / 1024 / 1024).toFixed(2)} MB, ${imageFiles.length} imágenes incrustadas.`,
);
