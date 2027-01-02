/**
 * Writes src/data/blogLastmod.json: { slug: "YYYY-MM-DD" } from the <lastmod> dates in public/sitemap.xml,
 * so each blog post's Article schema can say when it was last changed (dateModified), not only when it was
 * published. Runs before the Vite build (package.json "build"). Added 2027-01-01 after the Ahrefs audit flagged
 * "Date modified missing or not updated after content change" on 116 pages.
 */
import { readFileSync, writeFileSync } from 'fs';
import { resolve, dirname } from 'path';
import { fileURLToPath } from 'url';

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const xml = readFileSync(resolve(ROOT, 'public/sitemap.xml'), 'utf8');
const out = {};
for (const m of xml.matchAll(/<loc>https:\/\/www\.asads\.ca\/blog\/([a-z0-9-]+)<\/loc><lastmod>(\d{4}-\d{2}-\d{2})<\/lastmod>/g)) {
  out[m[1]] = m[2];
}
// Also use the real last-changed dates in scripts/sitemap-lastmod.json (written by blog-changed-dates.mjs), because the
// committed public/sitemap.xml can be older than the content (2027-01-02).
try {
  const lm = JSON.parse(readFileSync(resolve(ROOT, 'scripts/sitemap-lastmod.json'), 'utf8')).pages || {};
  for (const [k, v] of Object.entries(lm)) { const m = k.match(/^\/blog\/([a-z0-9-]+)$/); if (m && out[m[1]] && v > out[m[1]]) out[m[1]] = v; }
} catch {}
writeFileSync(resolve(ROOT, 'src/data/blogLastmod.json'), JSON.stringify(out, null, 1) + '\n');
console.log(`blog-lastmod: ${Object.keys(out).length} posts`);
