/**
 * prerender-static-pages.mjs (owner approved 2027-01-01, Ahrefs audit "Main content requires JavaScript rendering").
 *
 * The homepage, service hub pages, pricing, FAQ, about, contact and similar pages are hand-written React pages, so
 * prerender-meta.mjs could only give them a heading and links. This step renders those pages with React on the server
 * (same routes and components as the browser) and writes the real page markup into #root, so crawlers and AI tools
 * that don't run JavaScript see the full text. main.tsx uses createRoot (not hydrate), so React simply replaces it.
 *
 * Fail-safe: a page that errors, times out or renders too little is skipped and keeps its prerender-meta HTML.
 * Runs after prerender-meta.mjs in "npm run build".
 */
import { readFileSync, writeFileSync, existsSync, readdirSync, mkdtempSync, rmSync } from 'fs';
import { resolve, dirname, basename, extname } from 'path';
import { fileURLToPath, pathToFileURL } from 'url';
import { tmpdir } from 'os';
import { Writable } from 'stream';

// esbuild and jsdom are loaded dynamically: if either is missing on the build server, skip instead of failing the build.
let build, JSDOM;
try { ({ build } = await import('esbuild')); ({ JSDOM } = await import('jsdom')); }
catch (e) { console.warn('prerender-static-pages: esbuild/jsdom not available, skipping (' + String(e.message).slice(0, 120) + ')'); process.exit(0); }

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const DIST = resolve(ROOT, 'dist');

const PAGES = [
  '/', '/about', '/contact', '/services', '/pricing', '/faq', '/booking', '/sitemap',
  '/services/pre-purchase', '/services/pre-listing', '/services/condo', '/services/commercial',
  '/services/new-construction', '/services/pdi-inspection', '/services/mold-inspection',
  '/services/asbestos-testing', '/services/air-quality', '/services/lead-paint-testing',
  '/services/well-water-testing', '/services/thermal-imaging', '/services/insurance-inspection',
  '/services/same-day-home-inspection', '/services/designated-substance-survey', '/services/contractor-oversight',
  '/what-we-find', '/our-promise', '/bundled-inspection', '/ultimate-home-health-inspection',
  '/sample-report', '/for-first-time-buyers',
];

// Built asset names (hashed) so <img src> in the server markup points at real files.
const assetDir = resolve(DIST, 'assets');
const builtAssets = existsSync(assetDir) ? readdirSync(assetDir) : [];
const assetPlugin = {
  name: 'assets',
  setup(b) {
    b.onLoad({ filter: /\.(png|jpe?g|gif|svg|webp|avif|ico|mp4|webm|woff2?)$/ }, (args) => {
      const ext = extname(args.path), name = basename(args.path, ext);
      const hit = builtAssets.find((f) => f.startsWith(name + '-') && f.endsWith(ext));
      return { contents: `export default ${JSON.stringify(hit ? '/assets/' + hit : '/' + name + ext)};`, loader: 'js' };
    });
    b.onLoad({ filter: /\.css$/ }, () => ({ contents: '', loader: 'js' }));
  },
};

// Browser globals (jsdom) before any app code loads.
const dom = new JSDOM('<!doctype html><html><head></head><body><div id="root"></div></body></html>', { url: 'https://www.asads.ca/', pretendToBeVisual: true });
const g = globalThis;
for (const k of ['window', 'document', 'navigator', 'localStorage', 'sessionStorage', 'location', 'history', 'HTMLElement', 'Element', 'Node', 'getComputedStyle', 'matchMedia', 'requestAnimationFrame', 'cancelAnimationFrame', 'IntersectionObserver', 'ResizeObserver', 'MutationObserver', 'CustomEvent', 'Event']) {
  if (g[k] === undefined && dom.window[k] !== undefined) {
    try { g[k] = typeof dom.window[k] === 'function' && !/^[A-Z]/.test(k) ? dom.window[k].bind(dom.window) : dom.window[k]; } catch {}
  }
}
g.matchMedia = g.matchMedia || (() => ({ matches: false, addListener() {}, removeListener() {}, addEventListener() {}, removeEventListener() {} }));
dom.window.matchMedia = g.matchMedia;
class NoopObserver { observe() {} unobserve() {} disconnect() {} takeRecords() { return []; } }
g.IntersectionObserver = g.IntersectionObserver || NoopObserver; dom.window.IntersectionObserver = g.IntersectionObserver;
g.ResizeObserver = g.ResizeObserver || NoopObserver; dom.window.ResizeObserver = g.ResizeObserver;
g.scrollTo = () => {}; dom.window.scrollTo = () => {};

const tmp = mkdtempSync(resolve(tmpdir(), 'asads-ssr-'));
const entry = resolve(tmp, 'entry.tsx'), out = resolve(tmp, 'ssr.mjs');
writeFileSync(entry, [
  `export { routes } from ${JSON.stringify(resolve(ROOT, 'src/routes.tsx'))};`,
  `export { default as React } from 'react';`,
  `export { renderToPipeableStream } from 'react-dom/server';`,
  `export { createMemoryRouter, RouterProvider } from 'react-router-dom';`,
  `export { HelmetProvider } from 'react-helmet-async';`,
].join('\n'));

let ssr;
try {
  await build({
    entryPoints: [entry], outfile: out, bundle: true, platform: 'node', format: 'esm', target: 'node18',
    jsx: 'automatic', loader: { '.ts': 'ts', '.tsx': 'tsx' }, alias: { '@': resolve(ROOT, 'src') },
    plugins: [assetPlugin], logLevel: 'error', nodePaths: [resolve(ROOT, 'node_modules')],
    define: { 'process.env.NODE_ENV': '"production"', 'import.meta.env.DEV': 'false', 'import.meta.env.PROD': 'true', 'import.meta.env.MODE': '"production"' },
    banner: { js: "import { createRequire as __cr } from 'module'; const require = __cr(import.meta.url);" },
  });
  ssr = await import(pathToFileURL(out).href);
} catch (e) {
  console.warn('prerender-static-pages: bundle failed, skipping (' + String(e.message).slice(0, 300) + ')');
  rmSync(tmp, { recursive: true, force: true });
  process.exit(0);
}
const { routes, React, renderToPipeableStream, createMemoryRouter, RouterProvider, HelmetProvider } = ssr;
// jsdom makes react-helmet-async think it is in a browser; force server mode so it fills helmetContext.
HelmetProvider.canUseDOM = false;

function render(path) {
  const helmetContext = {};
  return new Promise((res, rej) => {
    const router = createMemoryRouter(routes, { initialEntries: [path] });
    let html = '';
    const sink = new Writable({ write(c, _e, cb) { html += c.toString(); cb(); } });
    const timer = setTimeout(() => rej(new Error('timeout')), 20000);
    const { pipe } = renderToPipeableStream(
      React.createElement(HelmetProvider, { context: helmetContext }, React.createElement(RouterProvider, { router })),
      {
        onAllReady() { pipe(sink); sink.on('finish', () => { clearTimeout(timer); const h = helmetContext.helmet; res({ html, ld: h && h.script ? h.script.toString() : '' }); }); },
        onShellError(err) { clearTimeout(timer); rej(err); },
        onError() {},
      },
    );
  });
}

function wordCount(h) {
  return h.replace(/<(script|style)[\s\S]*?<\/\1>/g, ' ').replace(/<[^>]+>/g, ' ').split(/\s+/).filter(Boolean).length;
}

let done = 0;
for (const path of PAGES) {
  const file = path === '/' ? resolve(DIST, 'index.html') : resolve(DIST, path.slice(1), 'index.html');
  if (!existsSync(file)) { console.warn(`  skip ${path}: no prerendered file`); continue; }
  try {
    const r = await render(path);
    let body = r.html;
    body = body.replace(/<!--\$\??-->|<!--\/\$-->|<template[^>]*><\/template>/g, '');
    const words = wordCount(body);
    if (words < 150) { console.warn(`  skip ${path}: only ${words} words rendered`); continue; }
    const page = readFileSync(file, 'utf8');
    const start = page.indexOf('<div id="root">');
    const nextScript = page.indexOf('<script', start);
    const end = page.lastIndexOf('</div>', nextScript);
    if (start < 0 || nextScript < 0 || end < start) { console.warn(`  skip ${path}: root not found`); continue; }
    // The page's JSON-LD (from Helmet) goes inside #root too, so it is readable without JavaScript and is replaced when React mounts.
    const ld = (r.ld || '').replace(/ data-rh="true"/g, '');
    writeFileSync(file, page.slice(0, start) + '<div id="root">' + ld + body + page.slice(end), 'utf8');
    done++;
    console.log(`  ✓ ${path} (${words} words)`);
  } catch (e) {
    console.warn(`  skip ${path}: ${String(e && e.message || e).slice(0, 160)}`);
  }
}
rmSync(tmp, { recursive: true, force: true });
console.log(`✓ prerender-static-pages: ${done}/${PAGES.length} pages rendered with full text`);
process.exit(0);
