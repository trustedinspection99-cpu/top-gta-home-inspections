/**
 * prerender-body.mjs
 * Builds the main body text of service x city pages and city (location) pages
 * as plain HTML, so crawlers that don't run JavaScript (ChatGPT, Perplexity,
 * Bing) can read the page. Owner approved 2026-12-26.
 *
 * The text comes from the SAME data files the React pages render
 * (serviceCityData.ts, serviceCityExtras.ts, locationData.ts,
 * locationAreaLinks.ts, lib/localExpertise.ts), so the raw HTML matches what
 * visitors see. Nothing is written here by hand. The React app replaces this
 * HTML when it loads (createRoot), exactly like the blog article prerender.
 */

import { build } from 'esbuild';
import { resolve, dirname } from 'path';
import { fileURLToPath, pathToFileURL } from 'url';
import { mkdtempSync, writeFileSync, rmSync } from 'fs';
import { tmpdir } from 'os';

const __dirname = dirname(fileURLToPath(import.meta.url));
const ROOT = resolve(__dirname, '..');

const tmp = mkdtempSync(resolve(tmpdir(), 'asads-prerender-'));
const entry = resolve(tmp, 'entry.ts');
const out = resolve(tmp, 'data.mjs');
writeFileSync(entry, [
  `export { serviceBySlug } from ${JSON.stringify(resolve(ROOT, 'src/data/serviceCityData.ts'))};`,
  `export { getCityExtra } from ${JSON.stringify(resolve(ROOT, 'src/data/serviceCityExtras.ts'))};`,
  `export { locationData } from ${JSON.stringify(resolve(ROOT, 'src/data/locationData.ts'))};`,
  `export { locationAreaLinks } from ${JSON.stringify(resolve(ROOT, 'src/data/locationAreaLinks.ts'))};`,
  `export { buildLocalExpertise } from ${JSON.stringify(resolve(ROOT, 'src/lib/localExpertise.ts'))};`,
  `export { buildCityFacts } from ${JSON.stringify(resolve(ROOT, 'src/lib/cityFacts.ts'))};`,
].join('\n'));
await build({
  entryPoints: [entry],
  bundle: true,
  format: 'esm',
  platform: 'node',
  outfile: out,
  alias: { '@': resolve(ROOT, 'src') },
  logLevel: 'error',
});
const data = await import(pathToFileURL(out).href);
rmSync(tmp, { recursive: true, force: true });

const { serviceBySlug, getCityExtra, locationData, locationAreaLinks, buildLocalExpertise, buildCityFacts } = data;
const locBySlug = Object.fromEntries(locationData.map((l) => [l.slug, l]));

function esc(s) {
  return String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}
const fill = (s, city) => String(s ?? '').replace(/\{city\}/g, city);
const H2 = (t) => `<h2 style="font-size:1.25rem;font-weight:700;margin-top:1.25rem">${esc(t)}</h2>`;
const H3 = (t) => `<h3 style="font-weight:600;margin-top:.75rem">${esc(t)}</h3>`;
const wrap = (inner) => `<section style="max-width:48rem;margin:0 auto;padding:1rem">${inner}</section>`;

/**
 * Body for /services/:service/:city. Returns '' if the page is unknown.
 * includeExtra: false when the caller already prints the local section
 * (localServicePages) itself, so it isn't printed twice.
 */
export function serviceCityBody(serviceSlug, citySlug, { includeExtra = true } = {}) {
  const service = serviceBySlug[serviceSlug];
  const location = locBySlug[`home-inspection-${citySlug}`];
  if (!service || !location) return '';
  const city = location.city;
  let h = `<p>${esc(fill(service.heroTitle, city))}</p>`;
  h += `<p>${/^from\s/i.test(service.price) ? "" : "Starting at "}${esc(service.price)} · ${esc(service.duration)}</p>`;
  h += H2(`${service.shortName} in ${city}`) + `<p>${esc(fill(service.whyItMatters, city))}</p>`;
  const extra = includeExtra ? getCityExtra(serviceSlug, citySlug, city) : null;
  if (extra) {
    h += H3(extra.heading) + extra.paragraphs.map((p) => `<p>${esc(p)}</p>`).join('');
    h += (extra.questions || []).map(([q, a]) => H3(q) + `<p>${esc(a)}</p>`).join('');
    h += `<p>${extra.links.map((l) => `<a href="${esc(l.href)}">${esc(l.label)}</a>`).join(' · ')}</p>`;
  }
  if (location.localInsights?.length) {
    h += H3(`Local Inspection Insights for ${city}`);
    h += `<ul>${location.localInsights.map((i) => `<li><strong>${esc(i.title)}:</strong> ${esc(i.content)}</li>`).join('')}</ul>`;
  }
  h += H2('What We Inspect') + `<ul>${service.whatWeCheck.map((x) => `<li>${esc(fill(x, city))}</li>`).join('')}</ul>`;
  h += H2('How It Works') + `<ol>${service.processSteps.map((s) => `<li><strong>${esc(fill(s.title, city))}</strong>: ${esc(fill(s.body, city))}</li>`).join('')}</ol>`;
  if (location.neighborhoods?.length) {
    h += H2(`${service.shortName} Across ${city}`);
    h += `<p>ASADS provides ${esc(service.shortName.toLowerCase())} throughout ${esc(city)} including these neighbourhoods: ${location.neighborhoods.map(esc).join(', ')}.</p>`;
  }
  h += H2(`${service.shortName} in ${city} — FAQs`);
  h += service.faqs.map((f) => H3(fill(f.q, city)) + `<p>${esc(fill(f.a, city))}</p>`).join('');
  return wrap(h);
}

/** Body for /locations/home-inspection-:city. Returns '' if unknown. */
export function locationCity(fullSlug) {
  return locBySlug[fullSlug]?.city || '';
}

export function locationBody(fullSlug) {
  const d = locBySlug[fullSlug];
  if (!d) return '';
  const city = d.city;
  let h = `<p>${esc(d.description || d.metaDescription)}</p>`;
  const cf = buildCityFacts(city, d.neighborhoods || []);
  h += H2(cf.heading) + `<p>${esc(cf.answer)}</p><dl>` + cf.facts.map(([k, v]) => `<dt><strong>${esc(k)}</strong></dt><dd>${esc(v)}</dd>`).join('') + '</dl>';
  const exp = d.localExpertise || buildLocalExpertise({ city, region: d.region, neighborhoods: d.neighborhoods });
  if (exp) h += H2(exp.title) + exp.paragraphs.map((p) => `<p>${esc(p)}</p>`).join('');
  const area = locationAreaLinks[d.slug];
  if (area) h += H2(area.heading) + `<p>${esc(area.text)}</p><p>${area.links.map((l) => `<a href="${esc(l.href)}">${esc(l.label)}</a>`).join(' · ')}</p>`;
  if (d.localInsights?.length) {
    h += H2(`Local Inspection Insights for ${city}`);
    h += d.localInsights.map((i) => H3(i.title) + `<p>${esc(i.content)}</p>`).join('');
  }
  if (d.neighborhoods?.length) h += H2(`Serving all of ${city}`) + `<p>${d.neighborhoods.map(esc).join(', ')}</p>`;
  return wrap(h);
}
