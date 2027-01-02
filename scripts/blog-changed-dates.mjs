/**
 * Records the real "last changed" date of every blog post in scripts/sitemap-lastmod.json (pages["/blog/<slug>"]),
 * by walking the git history of src/data/blogPosts.ts and noting the last commit where each post's text changed.
 * generate-sitemap.mjs and blog-lastmod.mjs then use it for <lastmod> and the Article dateModified.
 * Added 2027-01-02 (Ahrefs: "Date modified missing or not updated after content change", "Content not refreshed").
 * Run locally after editing posts:  node scripts/blog-changed-dates.mjs   (Vercel's shallow clone has no history.)
 */
import { execSync } from 'child_process';
import { readFileSync, writeFileSync } from 'fs';
import { resolve, dirname } from 'path';
import { fileURLToPath } from 'url';
import { createHash } from 'crypto';

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const git = (cmd) => execSync(`git ${cmd}`, { cwd: ROOT, encoding: 'utf8', maxBuffer: 256 * 1024 * 1024 });

function posts(src) {
  const out = {};
  const re = /slug: "([a-z0-9-]+)"/g; const idx = [];
  for (let m; (m = re.exec(src)); ) idx.push([m.index, m[1]]);
  idx.forEach(([i, slug], k) => {
    const block = src.slice(i, k + 1 < idx.length ? idx[k + 1][0] : src.length).replace(/\s+date: "[^"]*",/, '');
    out[slug] = createHash('sha1').update(block.replace(/\s+/g, ' ')).digest('hex');
  });
  return out;
}

let commits = [];
try { commits = execSync('git log --format=%H_%cs --reverse -- src/data/blogPosts.ts', { cwd: ROOT, encoding: 'utf8', shell: process.platform === 'win32' ? 'bash' : '/bin/sh' }).trim().split('\n').filter(Boolean).map((l) => l.trim().split('_')); }
catch { console.log('blog-changed-dates: no git history, nothing to do'); process.exit(0); }

const changed = {}; let prev = {};
for (const [sha, date] of commits) {
  let src; try { src = git(`show ${sha}:src/data/blogPosts.ts`); } catch { continue; }
  const cur = posts(src);
  for (const [slug, h] of Object.entries(cur)) if (prev[slug] !== h) changed[slug] = date;
  prev = cur;
}
// Uncommitted edits count as today.
const today = new Date().toISOString().slice(0, 10);
const work = posts(readFileSync(resolve(ROOT, 'src/data/blogPosts.ts'), 'utf8'));
for (const [slug, h] of Object.entries(work)) if (prev[slug] !== h) changed[slug] = today;

const file = resolve(ROOT, 'scripts/sitemap-lastmod.json');
const lm = JSON.parse(readFileSync(file, 'utf8'));
let n = 0;
for (const [slug, date] of Object.entries(changed)) {
  const key = `/blog/${slug}`;
  if (!lm.pages[key] || lm.pages[key] < date) { lm.pages[key] = date; n++; }
}
writeFileSync(file, JSON.stringify(lm, null, 2) + '\n');
console.log(`blog-changed-dates: ${Object.keys(changed).length} posts dated from git, ${n} updated`);
