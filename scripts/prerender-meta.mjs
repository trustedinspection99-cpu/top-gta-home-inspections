/**
 * prerender-meta.mjs
 * Injects correct <title>, <meta name="description">, and <link rel="canonical">
 * into a static HTML copy of each page so Bing/non-JS crawlers see them.
 * Run after `vite build`.
 */

import { readFileSync, writeFileSync, mkdirSync } from 'fs';
import { resolve, dirname } from 'path';
import { fileURLToPath } from 'url';
import { serviceCityBody, locationBody, locationCity } from './prerender-body.mjs';

const __dirname = dirname(fileURLToPath(import.meta.url));
const ROOT = resolve(__dirname, '..');
const noindexBlogSlugs = new Set(JSON.parse(readFileSync(resolve(ROOT, 'src/data/noindexBlogSlugs.json'), 'utf8')));
const DIST = resolve(ROOT, 'dist');
const BASE_URL = 'https://www.asads.ca';

// ─── Read source data ────────────────────────────────────────────────────────

const locationRaw      = readFileSync(resolve(ROOT, 'src/data/locationData.ts'), 'utf8');
const blogRaw          = readFileSync(resolve(ROOT, 'src/data/blogPosts.ts'), 'utf8');
const serviceCityRaw   = readFileSync(resolve(ROOT, 'src/data/serviceCityData.ts'), 'utf8');

function extractField(content, key) {
  // Match double-quoted strings first (handles apostrophes), then single-quoted
  const dq = new RegExp(`${key}:\\s*"([^"]+)"`, 'g');
  const sq = new RegExp(`${key}:\\s*'([^']+)'`, 'g');
  const dqMatches = [...content.matchAll(dq)].map(m => m[1]);
  if (dqMatches.length > 0) return dqMatches;
  return [...content.matchAll(sq)].map(m => m[1]);
}

function extractPairs(content, slugKey, titleKey, descKey) {
  const results = [];
  const slugs  = extractField(content, slugKey);
  const titles = extractField(content, titleKey);
  const descs  = extractField(content, descKey);
  for (let i = 0; i < slugs.length; i++) {
    if (slugs[i] && titles[i] && descs[i]) {
      results.push({ slug: slugs[i], title: titles[i], desc: descs[i] });
    }
  }
  return results;
}

const locations = extractPairs(locationRaw, 'slug', 'metaTitle', 'metaDescription');
const blogs     = extractPairs(blogRaw,     'slug', 'metaTitle', 'metaDescription');

// Full article HTML for blogs on the allowlist, so crawlers that don't run
// JavaScript (ChatGPT, Perplexity) can read the article. Same title and content
// that BlogPost.tsx renders. Protected blogs are added only with the owner's OK.
const articleAllowlist = new Set(JSON.parse(readFileSync(resolve(__dirname, 'prerender-article-allowlist.json'), 'utf8')).blogs);
// Guard: on Dec 17 2026 this file was accidentally emptied and no blog had readable HTML for 9 days.
if (articleAllowlist.size < 50) throw new Error(`prerender-article-allowlist.json has only ${articleAllowlist.size} blogs - expected the full list`);
const blogArticles = {};
{
  const slugMatches = [...blogRaw.matchAll(/slug:\s*"([^"]+)"/g)];
  slugMatches.forEach((m, i) => {
    const chunk = blogRaw.slice(m.index, i + 1 < slugMatches.length ? slugMatches[i + 1].index : blogRaw.length);
    const title = chunk.match(/\btitle:\s*"([^"]*)"/);
    const author = chunk.match(/author:\s*"([^"]+)"/);
    const date = chunk.match(/date:\s*"([^"]+)"/);
    const content = chunk.match(/content:\s*`([\s\S]*?)`/);
    if (title && content) {
      blogArticles[m[1]] = {
        title: title[1].replace(/\\"/g, '"'),
        byline: [author && author[1], date && date[1]].filter(Boolean).join(' · '),
        date: date && date[1],
        image: (chunk.match(/image:\s*"([^"]+)"/) || [])[1],
        content: content[1],
      };
    }
  });
}

// ─── Service pages ────────────────────────────────────────────────────────────

const servicePages = [
  { path: '/services/pre-purchase',    title: 'Pre-Purchase Home Inspection Ontario | From $450 | ASADS',            desc: 'Pre-purchase home inspection in Ontario from $450 by an InterNACHI CPI. Thermal imaging option and a digital report with photos. Book online.' },
  { path: '/services/pre-listing',     title: 'Pre-Listing Home Inspection Ontario | Seller Inspection',             desc: 'Pre-listing home inspection for Ontario sellers. Identify issues before buyers do. ASADS certified inspectors, digital report. Call (647) 801-9311.' },
  { path: '/services/condo',           title: 'Condo Inspection Ontario | From $399 | ASADS',                       desc: 'Certified condo inspection in Toronto & GTA. Fan coil units, balcony membranes, windows, plumbing and electrical. Digital report.' },
  { path: '/services/new-construction',title: 'New Construction/PDI Inspection Ontario | Tarion Warranty',           desc: 'New home inspection before Tarion warranty deadlines. Detect builder deficiencies in Ontario new builds. Digital report. Call (647) 801-9311.' },
  { path: '/services/pdi-inspection',  title: 'PDI Inspection Ontario | Pre-Delivery Inspection | ASADS',            desc: 'Independent PDI inspection in Ontario. Catch builder deficiencies before your Tarion closing, with a digital report. From $349.' },
  { path: '/services/commercial',      title: 'Commercial Building Inspection Ontario | PCA & BCA | ASADS',                       desc: 'Commercial building inspections and property condition assessments (PCA) across Ontario: retail, office, industrial and multi-unit. Call (647) 801-9311.' },
  { path: '/services/thermal-imaging', title: 'Thermal Imaging Home Inspection Ontario | $150 | ASADS',  desc: 'Thermal imaging home inspection in Ontario: an infrared scan for hidden moisture, missing insulation and hot electrical connections. $150 add-on or $350 alone.' },
  { path: '/services/mold-inspection', title: 'Mold Inspection & Testing Ontario | From $450 | ASADS',              desc: 'Mold inspection Ontario from $450. EMSL Canada accredited lab. Air sampling, black mold ID, AIHA lab results. Independent, no remediation. Call (647) 801-9311.' },
  { path: '/services/asbestos-testing',title: 'Asbestos Testing Ontario | Accredited Lab | From $350',           desc: 'Asbestos testing Ontario: $350 visit + $110/sample, EMSL Canada NVLAP-accredited lab. Pre-renovation & demolition. Call (647) 801-9311.' },
  { path: '/services/well-water-testing',title:'Private Well Water Testing Ontario | E.coli & Arsenic | ASADS',           desc: 'Well water testing for E. coli, bacteria, nitrates and arsenic for private wells, cottages and rural Ontario homes. Sterile kit, accredited lab results.' },
  { path: '/services/lead-paint-testing',title:'Lead Paint Testing Ontario | Lab-Tested | From $350 | ASADS',              desc: 'Lead paint testing across Ontario for older homes. Paint samples analyzed by an accredited lab, with a written report. From $399 + HST. Call (647) 801-9311.' },
  { path: '/services/air-quality',     title: 'Home Air Quality Testing Ontario | From $650 | ASADS',         desc: 'Home and indoor air quality testing in Ontario: air samples inside and outside your home, analysed by an accredited lab. From $650. Call (647) 801-9311.' },
  { path: '/services/designated-substance-survey', title: 'Designated Substance Survey Ontario | O.Reg 278/05 | ASADS', desc: 'Certified Designated Substance Survey Ontario. Required before renovation or demolition. All 11 substances under OHSA. From $399. Flexible scheduling.' },
  { path: '/services/same-day-home-inspection', title: 'Same-Day Home Inspection Ontario | Book Today',             desc: 'Need a home inspection today in Ontario? ASADS offers home inspections across the GTA — certified inspectors, thermal imaging, digital report in hours.' },
  { path: '/services/insurance-inspection',     title: 'Insurance Home Inspection Ontario | From $249 | ASADS',    desc: 'Insurance home inspection in Ontario: a condition report for insurer renewals, new policies and hard-to-insure homes. Call (647) 801-9311.' },
];

// ─── Static pages ─────────────────────────────────────────────────────────────

const staticPages = [
  { path: '/',              title: 'Home Inspection Ontario | Certified Home Inspector | ASADS',         desc: 'Home inspections across Toronto, the GTA and Ontario, plus thermal imaging and mould, asbestos and air quality testing. Call (647) 801-9311.' },
  { path: '/about',         title: 'About ASADS Home Inspection | Certified Ontario Inspectors',         desc: 'ASADS Home Inspection: home and condo inspections and asbestos, mold and air quality testing across Ontario. InterNACHI member. Call (647) 801-9311.' },
  { path: '/locations',     title: 'Home Inspection Service Areas | GTA & Ontario | ASADS',              desc: 'ASADS Home Inspection serves 106 cities across the GTA and Ontario. Find your city and book a certified home inspector near you.' },
  { path: '/services',      title: 'Home Inspection Services Ontario | ASADS',                           desc: 'Full range of home inspection services: pre-purchase, thermal imaging, mold, asbestos, air quality & more. Serving GTA & Ontario. Call (647) 801-9311.' },
  { path: '/blog',          title: 'Home Inspection Blog | Ontario Homeowner Tips | ASADS',              desc: 'Expert home inspection tips, guides, and advice for Ontario homeowners and buyers. Read the latest from ASADS certified inspectors.' },
  { path: '/pricing',       title: 'Home Inspection Cost Ontario | Homes $450, Condos $399',            desc: 'Home inspection cost in Ontario: $450 + HST for a house up to 2,000 sq ft, $399 for a condo. Mould from $450, asbestos $350 + $110 per sample.' },
  { path: '/booking',       title: 'Book a Home Inspection Online | Ontario | ASADS',                  desc: 'Book your certified home inspection online. Infrared imaging included, GTA & Ontario. ASADS inspectors — call (647) 801-9311.' },
  { path: '/contact',       title: 'Contact ASADS Home Inspection | (647) 801-9311',                     desc: 'Contact ASADS Home Inspection for questions or to book your inspection. Call (647) 801-9311, email info@asads.ca, or use our online form.' },
  { path: '/faq',           title: 'Home Inspection FAQ Ontario | Common Questions | ASADS',             desc: 'Answers to the most common home inspection questions from Ontario buyers and sellers. What\'s included, how long it takes, and what to do with the report.' },
  { path: '/company-facts', title: 'ASADS Home Inspection: Company Facts, Credentials & Prices', desc: 'ASADS Home Inspection facts: inspector credentials, EMSL Canada accredited lab, service area across Ontario and current prices for inspections and testing.' },
  { path: '/privacy-policy',title: 'Privacy Policy | ASADS Home Inspection',                            desc: 'ASADS Home Inspection privacy policy. Learn how we collect, use, store, and protect your personal information when booking an inspection.' },
  { path: '/terms',         title: 'Terms of Service | ASADS Home Inspection',                          desc: 'ASADS Home Inspection terms of service and booking conditions for Ontario homeowners and property buyers. Read before scheduling an inspection.' },
  { path: '/sitemap',       title: 'Site Map | ASADS Home Inspection',                                  desc: 'Full site map for ASADS Home Inspection. Find all pages including service areas, inspection services, blog, and contact information.' },
  { path: '/sample-report',          title: 'Sample Home Inspection Report | ASADS Ontario',               desc: 'See what an ASADS home inspection report looks like — photo documentation, thermal imaging, findings by severity. Digital report delivery across Ontario.' },
  { path: '/our-promise',            title: 'ASADS Independence Promise | Conflict-Free Inspection Ontario', desc: 'ASADS is 100% conflict-free. No remediation, no realtor referral fees, no financial stake in findings. Our only job is to tell you the truth.' },
  { path: '/for-condo-buyers',       title: 'Condo Home Inspection Ontario | ASADS Condo Specialists',     desc: 'Buying a condo in Ontario? ASADS condo inspections are $399. Thermal imaging add-on ($150), digital report. We know what most inspectors miss.' },
  { path: '/for-investors',          title: 'Home Inspection for Investors Ontario | Multi-Unit & Portfolio', desc: 'Real estate investors trust ASADS for multi-unit, duplex, triplex, and portfolio inspections. Volume pricing, investor-focused reports. Call (647) 801-9311.' },
  { path: '/urgent-home-inspection',    title: 'Urgent Home Inspection Ontario | Same-Day & Next-Day Booking', desc: 'Need a home inspection fast in Ontario? ASADS schedules around your closing dates across the GTA. Condition expiring? Call (647) 801-9311 now.' },
  { path: '/for-first-time-buyers',    title: 'First-Time Home Buyer Inspection Ontario | ASADS',            desc: 'First home in Ontario? ASADS walks first-time buyers through every step — what we check, what findings mean, and what to ask. GTA booking.' },
  { path: '/environmental-screening',  title: 'Environmental Home Inspection Ontario | Mold Asbestos Air', desc: 'ASADS screens for mold, asbestos, lead and air quality during Ontario home inspections. We test and refer to accredited labs — no conflict of interest.' },
  { path: '/bundled-inspection',       title: 'Bundled Home Inspection Ontario | Mold, Asbestos, Air',       desc: 'Book your home inspection plus mold, asbestos, lead or air quality testing in one visit. ASADS bundles specialty tests with every inspection across Ontario.' },
  { path: '/ultimate-home-health-inspection', title: 'Home Inspection Package | Mold, Asbestos & Water | ASADS', desc: 'Home inspection package with mold, air quality, asbestos and well water testing in one visit. From $1,795 + HST across Ontario. Call (647) 801-9311.' },
  { path: '/what-we-find',             title: 'What Home Inspectors Find in Ontario | ASADS Data',            desc: 'What do Ontario home inspectors actually find? ASADS data on common deficiencies by home era, property type, and region. Real findings, real frequency.' },
  { path: '/services/insurance-home-inspection', title: 'Insurance Home Inspection Ontario | Insurer Required', desc: 'Insurer asking for a home inspection before coverage? ASADS provides insurance inspections for older Ontario homes. Call (647) 801-9311.' },
];

// ─── Build page map ───────────────────────────────────────────────────────────

const pages = [];

staticPages.forEach(p => pages.push({ path: p.path, title: p.title, desc: p.desc }));
servicePages.forEach(p => pages.push({ path: p.path, title: p.title, desc: p.desc }));
locations.forEach(loc => {
  const rawTitle = loc.title;
  const title = rawTitle.length > 60 ? rawTitle.slice(0, 57) + '...' : rawTitle;
  const rawDesc = loc.desc;
  const desc = rawDesc.length > 160 ? rawDesc.slice(0, 157) + '...' : rawDesc;
  pages.push({ path: `/locations/${loc.slug}`, title, desc });
});
blogs.forEach(b => {
  const rawTitle = b.title;
  const title = rawTitle.length > 60 ? rawTitle.slice(0, 57) + '...' : rawTitle;
  const rawDesc = b.desc;
  const desc = rawDesc.length > 160 ? rawDesc.slice(0, 157) + '...' : rawDesc;
  pages.push({ path: `/blog/${b.slug}`, title, desc });
});

// ─── Service × City cross-pages ───────────────────────────────────────────────

// Extract service definitions from serviceCityData.ts
// Anchors on metaTitleTemplate (only in top-level service defs, never in relatedServices)
// then backtracks to find the slug that owns that template.
function extractServiceDefs(content) {
  const results = [];
  const titleRe = /metaTitleTemplate:\s*"([^"]+)"/g;
  const descRe  = /metaDescTemplate:\s*"([^"]+)"/g;
  const titleMatches = [...content.matchAll(titleRe)];
  const descMatches  = [...content.matchAll(descRe)];
  for (let i = 0; i < titleMatches.length; i++) {
    // Find the slug: "..." that immediately precedes this metaTitleTemplate
    const before = content.substring(0, titleMatches[i].index);
    const slugMatch = before.match(/slug:\s*"([^"]+)"\s*,?[^{]*$/);
    if (slugMatch && descMatches[i]) {
      results.push({
        slug:  slugMatch[1],
        title: titleMatches[i][1],
        desc:  descMatches[i][1],
      });
    }
  }
  return results;
}

const serviceDefs = extractServiceDefs(serviceCityRaw);
const titleOverrides = JSON.parse(readFileSync(resolve(ROOT, 'src/data/serviceCityTitleOverrides.json'), 'utf8'));
const descOverrides = JSON.parse(readFileSync(resolve(ROOT, 'src/data/serviceCityDescOverrides.json'), 'utf8'));
const h1Overrides = JSON.parse(readFileSync(resolve(ROOT, 'src/data/serviceCityH1Overrides.json'), 'utf8'));

// Extract FAQ arrays per service slug from serviceCityData.ts
function extractServiceFaqsMap(content) {
  const results = {};
  // Anchor on metaTitleTemplate — same strategy as extractServiceDefs
  const titleRe = /metaTitleTemplate:\s*"([^"]+)"/g;
  const titleMatches = [...content.matchAll(titleRe)];

  for (let i = 0; i < titleMatches.length; i++) {
    const before = content.substring(0, titleMatches[i].index);
    const slugMatch = before.match(/slug:\s*"([^"]+)"\s*,?[^{]*$/);
    if (!slugMatch) continue;
    const slug = slugMatch[1];

    const sectionStart = titleMatches[i].index;
    const sectionEnd = i + 1 < titleMatches.length ? titleMatches[i + 1].index : content.length;
    const section = content.substring(sectionStart, sectionEnd);

    // Match { q: "...", a: "..." } pairs — handles prices with $ correctly
    const faqRe = /\{\s*q:\s*"([^"]+)"\s*,\s*a:\s*"([^"]+)"\s*\}/g;
    const faqs = [];
    let m;
    while ((m = faqRe.exec(section)) !== null) {
      faqs.push({ q: m[1], a: m[2] });
    }
    if (faqs.length > 0) results[slug] = faqs;
  }
  return results;
}

const serviceFaqsMap = extractServiceFaqsMap(serviceCityRaw);

// Extract location slugs and city names from locationData.ts
function extractLocationSlugs(content) {
  const results = [];
  const fullSlugs = [...content.matchAll(/slug:\s*"(home-inspection-[^"]+)"/g)].map(m => m[1]);
  const cities    = [...content.matchAll(/city:\s*"([^"]+)"/g)].map(m => m[1]);
  for (let i = 0; i < fullSlugs.length; i++) {
    results.push({
      fullSlug: fullSlugs[i],
      citySlug: fullSlugs[i].replace(/^home-inspection-/, ''), // e.g. "brampton"
      city: cities[i] || fullSlugs[i],
    });
  }
  return results;
}

const locationOnly = new Set(JSON.parse(readFileSync(resolve(ROOT, 'src/data/locationOnlySlugs.json'), 'utf8')));
const locationSlugs = extractLocationSlugs(locationRaw);
const serviceCitySlugs = locationSlugs.filter(l => !locationOnly.has(l.fullSlug));

serviceDefs.forEach(svc => {
  serviceCitySlugs.forEach(loc => {
    const city = loc.city;
    const rawTitle = titleOverrides[`${svc.slug}/${loc.citySlug}`] ?? svc.title.replace(/\{city\}/g, city);
    const title = rawTitle.length > 60 ? rawTitle.slice(0, 57) + '...' : rawTitle;
    const rawDesc = descOverrides[`${svc.slug}/${loc.citySlug}`] ?? svc.desc.replace(/\{city\}/g, city);
    const desc  = rawDesc.length > 160 ? rawDesc.slice(0, 157) + '...' : rawDesc;
    pages.push({
      path: `/services/${svc.slug}/${loc.citySlug}`,
      title,
      desc,
    });
  });
});

// Blog × City cross-pages are noindex — excluded from prerender to save build time
// Crawl budget should be focused on service×city pages instead

// ─── HTML helpers ─────────────────────────────────────────────────────────────

function esc(s) {
  return String(s)
    .replace(/&/g, '&amp;').replace(/"/g, '&quot;')
    .replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

function nav(sections) {
  const inner = sections
    .map(([label, links]) => `<p style="margin-bottom:0.35rem"><strong>${label}:</strong> ${links}</p>`)
    .join('');
  return `<nav aria-label="Related pages" style="padding:0.75rem 1rem;font-size:0.8rem;color:#475569">${inner}</nav>`;
}

function aLinks(items) {
  return items.map(([href, text]) => `<a href="${href}">${esc(text)}</a>`).join(' · ');
}

// ─── Read base HTML ───────────────────────────────────────────────────────────

const baseHtml = readFileSync(resolve(DIST, 'index.html'), 'utf8');

// Neutral shell for the hidden blog x city pages (vercel.json rewrites /blog/:slug/:city here), so their raw HTML
// is no longer a copy of the homepage with a homepage canonical (Ahrefs audit 2027-01-01). React still renders the page.
{
  const shell = baseHtml
    .replace(/<link rel="canonical"[^>]*>\s*/, '')
    .replace(/<title>[^<]*<\/title>/, '<title>ASADS Home Inspection</title>')
    .replace(/<meta name="robots" content="[^"]*"/, '<meta name="robots" content="noindex, follow"');
  writeFileSync(resolve(DIST, 'app-shell.html'), shell, 'utf8');
}

// Inject a default meta description into the base index.html if missing
if (!baseHtml.includes('<meta name="description"')) {
  const withDesc = baseHtml.replace(
    '<meta name="robots"',
    '<meta data-rh="true" name="description" content="ASADS certified home inspectors serving Toronto, GTA &amp; Ontario. Pre-purchase, thermal imaging, mold, asbestos &amp; air quality testing. Digital report." />\n    <meta name="robots"'
  );
  writeFileSync(resolve(DIST, 'index.html'), withDesc, 'utf8');
  console.log('✓ Injected default meta description into index.html');
}

// ─── Cross-link data ──────────────────────────────────────────────────────────

// All city slugs (strip "home-inspection-" prefix)
// Location-only towns are left out of the sitewide link lists so existing pages stay unchanged.
const allCitySlugs = serviceCitySlugs.map(l => l.citySlug);
const allCityNames = Object.fromEntries(locationSlugs.map(l => [l.citySlug, l.city]));
const svcCitySlugs = serviceCitySlugs.map(l => l.citySlug);

// Service slugs + names
const allServiceSlugs = serviceDefs.map(s => s.slug);
const serviceNames = Object.fromEntries(serviceDefs.map(s => [s.slug, s.title.replace(/ \{city\}.*/i, '').replace(/ \|.*/,'').trim()]));

// Blog slugs + titles
const allBlogSlugs  = blogs.map(b => b.slug);
const blogTitles    = Object.fromEntries(blogs.map(b => [b.slug, b.title]));

// Links for static hub pages
const staticNavLinks = {
  '/': nav([
    ['Our services', aLinks(allServiceSlugs.map(s => [`/services/${s}`, serviceNames[s]]))],
    ['Service areas — GTA', aLinks(allCitySlugs.slice(0, 30).map(c => [`/locations/home-inspection-${c}`, allCityNames[c]]))],
    ['Service areas — Ontario', aLinks(allCitySlugs.slice(30).map(c => [`/locations/home-inspection-${c}`, allCityNames[c]]))],
    ['Pages', aLinks([['/services','Services'],['/locations','Locations'],['/blog','Blog'],['/pricing','Pricing'],['/booking','Book Now'],['/about','About'],['/contact','Contact'],['/faq','FAQ']])],
  ]),
  '/services': nav([
    ['All services', aLinks(allServiceSlugs.map(s => [`/services/${s}`, serviceNames[s]]))],
  ]),
  '/locations': nav([
    ['All service areas', aLinks(allCitySlugs.map(c => [`/locations/home-inspection-${c}`, allCityNames[c]]))],
    ['More communities we serve', aLinks(locationSlugs.filter(l => locationOnly.has(l.fullSlug)).map(l => [`/locations/${l.fullSlug}`, l.city]))],
  ]),
  '/blog': nav([
    ['Articles', aLinks(allBlogSlugs.map(s => [`/blog/${s}`, (blogTitles[s] || s).slice(0, 40) + '...']))],
  ]),
};

const defaultNav = nav([
  ['Pages', aLinks([['/', 'Home'],['/services','Services'],['/locations','Locations'],['/blog','Blog'],['/pricing','Pricing'],['/booking','Book Now'],['/about','About'],['/contact','Contact'],['/faq','FAQ']])],
]);

// ─── Breadcrumb schema builder ────────────────────────────────────────────────

function buildBreadcrumbSchema(pagePath, parts) {
  const items = [
    { "@type": "ListItem", "position": 1, "name": "Home", "item": BASE_URL + "/" }
  ];

  if (parts[0] === 'locations') {
    items.push({ "@type": "ListItem", "position": 2, "name": "Service Areas", "item": BASE_URL + "/locations" });
    if (parts.length === 2) {
      const cSlug = parts[1].replace(/^home-inspection-/, '');
      const cName = allCityNames[cSlug] || cSlug;
      items.push({ "@type": "ListItem", "position": 3, "name": cName, "item": BASE_URL + pagePath });
    }
  } else if (parts[0] === 'services' && parts.length === 2) {
    items.push({ "@type": "ListItem", "position": 2, "name": "Services", "item": BASE_URL + "/services" });
    const sName = serviceNames[parts[1]] || parts[1];
    items.push({ "@type": "ListItem", "position": 3, "name": sName, "item": BASE_URL + pagePath });
  } else if (parts[0] === 'services' && parts.length === 3) {
    items.push({ "@type": "ListItem", "position": 2, "name": "Services", "item": BASE_URL + "/services" });
    const sName = serviceNames[parts[1]] || parts[1];
    items.push({ "@type": "ListItem", "position": 3, "name": sName, "item": `${BASE_URL}/services/${parts[1]}` });
    const cName = allCityNames[parts[2]] || parts[2];
    items.push({ "@type": "ListItem", "position": 4, "name": cName, "item": BASE_URL + pagePath });
  } else {
    return null;
  }

  const schema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": items
  };

  // Escape </script> inside JSON to prevent HTML parsing issues
  const json = JSON.stringify(schema).replace(/<\/script>/gi, '<\\/script>');
  return `<script type="application/ld+json">${json}</script>`;
}

// ─── FAQ schema builder ───────────────────────────────────────────────────────

// Standard FAQs for location pages — {city} placeholder replaced at runtime
const locationPageFaqs = [
  {
    q: "How much does a home inspection cost in {city}?",
    a: "Home inspections in {city} start from $450 for pre-purchase and $399 for condo inspections. Pricing depends on home size, age, and additional services like thermal imaging or mold testing. Call (647) 801-9311 for a quote."
  },
  {
    q: "How long does a home inspection take in {city}?",
    a: "A standard detached home inspection in {city} takes 2–3 hours. Condos typically take 1.5–2.5 hours. Larger or older properties may take longer. You are welcome and encouraged to attend."
  },
  {
    q: "Are ASADS home inspectors certified in {city}?",
    a: "Yes. ASADS inspectors are InterNACHI-certified and serve {city} and all surrounding areas across the GTA and Ontario. Every inspection includes a written digital report with photos."
  },
  {
    q: "Do you provide digital inspection reports in {city}?",
    a: "Yes — every home inspection in {city} includes a photo-rich digital PDF report, readable on any device."
  },
];

function buildFaqSchema(faqs, city) {
  if (!faqs || faqs.length === 0) return null;
  const schema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": faqs.slice(0, 5).map(faq => ({
      "@type": "Question",
      "name": city ? faq.q.replace(/\{city\}/g, city) : faq.q,
      "acceptedAnswer": {
        "@type": "Answer",
        "text": city ? faq.a.replace(/\{city\}/g, city) : faq.a
      }
    }))
  };
  const json = JSON.stringify(schema).replace(/<\/script>/gi, '<\\/script>');
  return `<script type="application/ld+json">${json}</script>`;
}

// ─── Generate per-page HTML files ─────────────────────────────────────────────

// "Who tests your home" facts (src/data/testingTrust.json, owner approved 2026-12-11): put into the raw HTML of the
// asbestos / mold / air-quality pages and their city pages, because AI crawlers (ChatGPT, Perplexity) do not run JavaScript.
const testingTrust = JSON.parse(readFileSync(resolve(ROOT, 'src/data/testingTrust.json'), 'utf8'));
function trustKind(parts) {
  if (parts[0] !== 'services' || parts.length < 2) return null;
  return parts[1] === 'asbestos-testing' ? 'asbestos' : (parts[1] === 'mold-inspection' || parts[1] === 'air-quality') ? 'mold' : null;
}
// Buyer questions (src/data/buyerQuestions.json, owner approved 2026-12-12): main asbestos / mold / air-quality pages only.
const buyerQuestions = JSON.parse(readFileSync(resolve(ROOT, 'src/data/buyerQuestions.json'), 'utf8'));
function questionsHtml(parts) {
  if (parts[0] !== 'services' || parts.length !== 2) return '';
  const kinds = parts[1] === 'asbestos-testing' ? ['asbestos'] : parts[1] === 'mold-inspection' ? ['mold', 'air'] : parts[1] === 'air-quality' ? ['air', 'mold'] : [];
  return kinds.map((k) => { const b = buyerQuestions[k]; return `<section style="max-width:48rem;margin:0 auto;padding:1rem"><h2 style="font-size:1.25rem;font-weight:700">${esc(b.heading)}</h2>${b.items.map(([q, a]) => `<h3 style="font-weight:600;margin-top:.75rem">${esc(q)}</h3><p>${esc(a)}</p>`).join('')}${b.guide ? `<p><a href="${b.guide.href}">${esc(b.guide.label)}</a></p>` : ''}</section>`; }).join('');
}
// Unique local sections (src/data/localServicePages.json, owner approved 2026-12-13): full text in the raw HTML.
const localServicePages = JSON.parse(readFileSync(resolve(ROOT, 'src/data/localServicePages.json'), 'utf8'));
function localHtml(parts) {
  if (parts[0] !== 'services' || parts.length !== 3) return '';
  const b = localServicePages[`${parts[1]}/${parts[2]}`];
  if (!b) return '';
  return `<section style="max-width:48rem;margin:0 auto;padding:1rem"><h2 style="font-size:1.25rem;font-weight:700">${esc(b.heading)}</h2>${b.paragraphs.map((p) => `<p>${esc(p)}</p>`).join('')}${(b.questions || []).map(([q, a]) => `<h3 style="font-weight:600;margin-top:.75rem">${esc(q)}</h3><p>${esc(a)}</p>`).join('')}<p>${b.links.map((l) => `<a href="${l.href}">${esc(l.label)}</a>`).join(' · ')}</p></section>`;
}
function trustHtml(kind) {
  const b = testingTrust[kind];
  return `<section style="max-width:48rem;margin:0 auto;padding:1rem"><h2 style="font-size:1.25rem;font-weight:700">${esc(b.heading)}</h2><dl>${b.items.map(([k, v]) => `<dt style="font-weight:600;margin-top:.5rem">${esc(k)}</dt><dd style="margin:0">${esc(v)}</dd>`).join('')}</dl></section>`;
}

// Company facts page (src/data/companyFacts.json, owner approved 2026-12-11): full text in the raw HTML for AI crawlers.
const companyFacts = JSON.parse(readFileSync(resolve(ROOT, 'src/data/companyFacts.json'), 'utf8'));
function factsHtml() {
  return `<section style="max-width:48rem;margin:0 auto;padding:1rem"><p>${esc(companyFacts.intro)}</p>${companyFacts.sections.map((sec) => `<h2 style="font-size:1.25rem;font-weight:700;margin-top:1rem">${esc(sec.heading)}</h2><dl>${sec.items.map(([k, v]) => `<dt style="font-weight:600;margin-top:.5rem">${esc(k)}</dt><dd style="margin:0">${esc(v)}</dd>`).join('')}</dl>`).join('')}</section>`;
}
const factsSchema = {
  '@context': 'https://schema.org',
  '@type': 'HomeAndConstructionBusiness',
  '@id': 'https://www.asads.ca/#organization',
  name: 'ASADS Home Inspection',
  url: 'https://www.asads.ca/',
  telephone: '+16478019311',
  email: 'info@asads.ca',
  description: companyFacts.intro,
  areaServed: ['Toronto', 'Mississauga', 'Brampton', 'Vaughan', 'Markham', 'Oakville', 'Burlington', 'Hamilton', 'Oshawa', 'Barrie', 'Kitchener', 'Waterloo', 'Cambridge', 'Guelph', 'Brantford', 'London', 'Niagara Falls', 'St. Catharines'].map((n) => ({ '@type': 'City', name: n })),
  employee: { '@type': 'Person', name: 'Haroon Choudhry', jobTitle: 'Home Inspector', sameAs: ['https://www.nachi.org/certified-inspectors/haroon-choudhry-211835'], hasCredential: [{ '@type': 'EducationalOccupationalCredential', name: 'InterNACHI Certified Professional Inspector (CPI)', recognizedBy: { '@type': 'Organization', name: 'InterNACHI', url: 'https://www.nachi.org' } }, { '@type': 'EducationalOccupationalCredential', name: 'Carson Dunlop Certified Home Inspector', recognizedBy: { '@type': 'Organization', name: 'Carson Dunlop' } }], memberOf: { '@type': 'Organization', name: 'InterNACHI' } },
};

let count = 0;

for (const page of pages) {
  const canonical = `${BASE_URL}${page.path}`;
  const t = esc(page.title);
  const d = esc(page.desc);

  // Build cross-links for this page
  let linksHtml = staticNavLinks[page.path] || defaultNav;

  const parts = page.path.split('/').filter(Boolean);

  if (parts[0] === 'services' && parts.length === 2) {
    // /services/:slug — link to ALL cities + related services
    const sSlug = parts[1];
    const related = allServiceSlugs.filter(s => s !== sSlug);
    linksHtml = nav([
      [`${serviceNames[sSlug] || sSlug} — GTA cities`, aLinks(svcCitySlugs.slice(0, 30).map(c => [`/services/${sSlug}/${c}`, allCityNames[c]]))],
      [`${serviceNames[sSlug] || sSlug} — Ontario cities`, aLinks(svcCitySlugs.slice(30).map(c => [`/services/${sSlug}/${c}`, allCityNames[c]]))],
      ['Related services', aLinks(related.map(s => [`/services/${s}`, serviceNames[s]]))],
      ['Home', aLinks([['/', 'Home'],['/services','All Services'],['/locations','All Cities']])],
    ]);

  } else if (parts[0] === 'services' && parts.length === 3) {
    // /services/:svc/:city — all cities for this service + all services for this city
    const sSlug = parts[1];
    const cSlug = parts[2];
    const ci = svcCitySlugs.indexOf(cSlug);
    // 12 nearby cities (wrap around)
    const nearby = [];
    for (let d = 1; d <= 6; d++) {
      nearby.push(svcCitySlugs[(ci - d + svcCitySlugs.length) % svcCitySlugs.length]);
      nearby.push(svcCitySlugs[(ci + d) % svcCitySlugs.length]);
    }
    linksHtml = nav([
      [`${serviceNames[sSlug] || sSlug} in nearby cities`, aLinks(nearby.map(c => [`/services/${sSlug}/${c}`, allCityNames[c]]))],
      ['All services in this city', aLinks(allServiceSlugs.map(s => [`/services/${s}/${cSlug}`, serviceNames[s]]))],
      [`All ${serviceNames[sSlug] || sSlug} locations`, aLinks(allCitySlugs.filter(c => c !== cSlug).map(c => [`/services/${sSlug}/${c}`, allCityNames[c]]))],
      ['Home', aLinks([['/', 'Home'],[`/services/${sSlug}`, serviceNames[sSlug] || sSlug],[`/locations/home-inspection-${cSlug}`, allCityNames[cSlug] || cSlug]])],
    ]);

  } else if (parts[0] === 'locations' && parts.length === 2) {
    // /locations/home-inspection-:city — services in this city + nearby
    const fullSlug = parts[1];
    const cSlug = fullSlug.replace(/^home-inspection-/, '');
    const ci = allCitySlugs.indexOf(cSlug);
    const nearby = [];
    for (let d = 1; d <= 3; d++) {
      nearby.push(allCitySlugs[(ci - d + allCitySlugs.length) % allCitySlugs.length]);
      nearby.push(allCitySlugs[(ci + d) % allCitySlugs.length]);
    }
    linksHtml = nav([
      [`Services in ${allCityNames[cSlug] || cSlug}`, aLinks(allServiceSlugs.map(s => [`/services/${s}/${cSlug}`, serviceNames[s]]))],
      ['Inspection guides', aLinks(allBlogSlugs.slice(0, 8).map(s => [`/blog/${s}`, (blogTitles[s] || s).slice(0, 35) + '...']))],
      ['Nearby cities', aLinks(nearby.map(c => [`/locations/home-inspection-${c}`, allCityNames[c]]))],
      ['Home', aLinks([['/', 'Home'],['/services','All Services'],['/locations','All Cities']])],
    ]);

  } else if (parts[0] === 'blog' && parts.length === 2) {
    // /blog/:slug — related posts + service links + service×city for top cities
    const bSlug = parts[1];
    const bi = allBlogSlugs.indexOf(bSlug);
    const relPosts = [1, 2, 3, 4, 5].map(d => allBlogSlugs[(bi + d) % allBlogSlugs.length]);
    const topCities = allCitySlugs.slice(0, 10); // Toronto, Mississauga, Brampton, etc.
    linksHtml = nav([
      ['Related articles', aLinks(relPosts.map(s => [`/blog/${s}`, (blogTitles[s] || s).slice(0, 40) + '...']))],
      ['Our services', aLinks(allServiceSlugs.map(s => [`/services/${s}`, serviceNames[s]]))],
      ['Book an inspection', aLinks(topCities.map(c => [`/services/pre-purchase/${c}`, `Home Inspection ${allCityNames[c]}`]))],
      ['Service areas', aLinks(allCitySlugs.slice(0, 20).map(c => [`/locations/home-inspection-${c}`, allCityNames[c]]))],
      ['Home', aLinks([['/', 'Home'],['/blog','All Articles'],['/services','Services'],['/locations','All Cities']])],
    ]);
  }

  // Main service areas on every prerendered page (owner approved linking 2027-01-01)
  linksHtml += nav([['Main service areas', aLinks([["/locations/home-inspection-toronto", "Toronto"], ["/locations/home-inspection-mississauga", "Mississauga"], ["/locations/home-inspection-hamilton", "Hamilton"], ["/locations/home-inspection-kitchener", "Kitchener"], ["/locations/home-inspection-cambridge", "Cambridge"], ["/locations/home-inspection-waterloo", "Waterloo"], ["/locations/home-inspection-guelph", "Guelph"], ["/locations/home-inspection-brampton", "Brampton"], ["/locations/home-inspection-oakville", "Oakville"], ["/locations/home-inspection-burlington", "Burlington"]])]]);
  // Popular guides on every prerendered page (owner approved 2027-01-02)
  linksHtml += nav([['Popular guides', aLinks([["/blog/when-was-asbestos-used-in-homes-canada", "When was asbestos used in homes?"], ["/blog/do-popcorn-ceilings-have-asbestos", "Do popcorn ceilings have asbestos?"], ["/blog/asbestos-ceiling-tiles-ontario", "Asbestos ceiling tiles"], ["/blog/polybutylene-pipes-ontario", "Poly-B pipes in Ontario"], ["/blog/aluminum-wiring-toronto-homes", "Aluminum wiring in houses"], ["/blog/mould-vs-mold", "Mould vs mold"], ["/blog/cold-room-cold-cellar-ontario", "Cold rooms and cold cellars"], ["/blog/home-inspection-cost-ontario-2026", "Home inspection cost in Ontario"]])]]);
  // City pages: plain 'Home Inspection in {City}' heading, except Toronto, Oakville and Brampton (owner approved 2027-01-01)
  const locSlug = page.path.startsWith('/locations/') ? page.path.slice(11) : '';
  const keepH1 = new Set(['home-inspection-toronto', 'home-inspection-oakville', 'home-inspection-brampton']);
  const h1 = esc(h1Overrides[page.path] || (locSlug && !keepH1.has(locSlug) && locationCity(locSlug) ? `Home Inspection in ${locationCity(locSlug)}` : page.title));
  let html = baseHtml;

  // Use function replacements throughout — prevents $ in dynamic content
  // (prices like $399, $149) being misread as regex backreferences
  html = html.replace(/<title>[^<]*<\/title>/, () => `<title>${t}</title>`);
  html = html.replace(/<link rel="canonical"[^>]*>/, () => `<link rel="canonical" href="${canonical}" />`);
  html = html.replace(/<meta name="description"[^>]*\/?>/g, '');
  html = html.replace('<meta name="robots"', () => `<meta data-rh="true" name="description" content="${d}" />\n    <meta name="robots"`);
  // Blog posts hidden from Google (src/data/noindexBlogSlugs.json): server HTML says noindex too.
  if (parts[0] === 'blog' && parts.length === 2 && noindexBlogSlugs.has(parts[1])) {
    html = html.replace(/<meta name="robots" content="[^"]*"/, () => '<meta name="robots" content="noindex, follow"');
  }
  const article = parts[0] === 'blog' && parts.length === 2 && articleAllowlist.has(parts[1]) ? blogArticles[parts[1]] : null;
  if (article) {
    const blogLastmodMap = JSON.parse(readFileSync(resolve(ROOT, 'src/data/blogLastmod.json'), 'utf8'));
    // Article schema in the raw HTML too (Ahrefs audit 2027-01-01: 2 posts showed no Article data when its renderer failed).
    // Inside #root, so React replaces it with its own Helmet copy once JavaScript runs (no duplicate).
    const articleLd = JSON.stringify({ '@context': 'https://schema.org', '@type': 'Article', headline: article.title, description: d,
      image: article.image, datePublished: article.date, dateModified: blogLastmodMap[parts[1]] || article.date,
      author: { '@type': 'Organization', name: 'ASADS Home Inspection', url: 'https://www.asads.ca/about' },
      publisher: { '@type': 'Organization', name: 'ASADS Home Inspection', url: 'https://www.asads.ca' },
      mainEntityOfPage: canonical }).replace(/</g, '\\u003c');
    // BreadcrumbList in the raw HTML too (GSC check 2027-01-02: blog posts had it only after JavaScript ran).
    const crumbLd = JSON.stringify({ '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.asads.ca' },
      { '@type': 'ListItem', position: 2, name: 'Blog', item: 'https://www.asads.ca/blog' },
      { '@type': 'ListItem', position: 3, name: article.title, item: canonical } ] }).replace(/</g, '\\u003c');
    html = html.replace(/<div id="root">[\s\S]*?<\/div>/, () => `<div id="root"><script type="application/ld+json">${articleLd}</script><script type="application/ld+json">${crumbLd}</script><article style="max-width:48rem;margin:0 auto;padding:1rem"><h1 style="font-size:1.5rem;font-weight:700">${esc(article.title)}</h1><p>${esc(article.byline)}</p>${article.content}</article>${linksHtml}</div>`);
  } else {
    const tk = trustKind(parts);
    // Service x city and city pages: full body text from the same data the React page renders (owner approved 2026-12-26).
    const body = parts[0] === 'services' && parts.length === 3 ? serviceCityBody(parts[1], parts[2])
      : parts[0] === 'locations' && parts.length === 2 ? locationBody(parts[1]) : '';
    if ((parts[0] === 'services' && parts.length === 3 || parts[0] === 'locations' && parts.length === 2) && !body) throw new Error(`no body text for ${page.path}`);
    const trust = (body ? '' : localHtml(parts)) + (tk ? trustHtml(tk) : (page.path === '/company-facts' ? factsHtml() : '')) + body + questionsHtml(parts);
    html = html.replace(/<div id="root">[\s\S]*?<\/div>/, () => `<div id="root"><h1 style="font-size:1.5rem;font-weight:700;padding:1rem">${h1}</h1>${trust}${linksHtml}</div>`);
  }

  // Inject breadcrumb JSON-LD into <head> so Googlebot sees it without JS
  const breadcrumbSchema = buildBreadcrumbSchema(page.path, parts);
  if (breadcrumbSchema) {
    html = html.replace('</head>', () => `${breadcrumbSchema}\n</head>`);
  }

  // Inject FAQPage JSON-LD into <head> so Googlebot sees it without JS.
  // React components do NOT render their own FAQPage — prerender is single source of truth.
  const sameDayFaqs = [
    { q: "How quickly can you do a same-day home inspection in Ontario?", a: "Call us before noon and we can typically get an inspector to your property the same afternoon or evening. We operate 7 days a week, 7am–10pm, across Toronto, the GTA, Hamilton, Kitchener-Waterloo, Barrie, and 100+ Ontario cities." },
    { q: "Is a same-day home inspection as thorough as a scheduled one?", a: "Yes — 100%. Our same-day inspections follow the same InterNACHI Standards of Practice as all our inspections: 400+ checkpoints, thermal imaging available, foundation to roof. We never rush or cut corners to meet a same-day request." },
    { q: "How much does a same-day home inspection cost in Ontario?", a: "Same-day inspections are priced identically to standard inspections: condos from $399, townhouses from $450, detached homes from $450. There is no rush surcharge. Thermal imaging, mold inspection and asbestos testing are available as add-ons." },
    { q: "What areas do you cover for same-day home inspections?", a: "We cover 106 cities across Ontario including Toronto, Mississauga, Brampton, Vaughan, Markham, Richmond Hill, Oakville, Burlington, Hamilton, Kitchener, Waterloo, Cambridge, Barrie, Oshawa, Ajax, Whitby, Pickering, Newmarket, Aurora, and more." },
    { q: "Can I get a same-day inspection when waiving a home inspection condition?", a: "Yes — this is one of the most common same-day scenarios we handle. Book first thing in the morning, complete the inspection that afternoon, review the report, then make your decision before your offer expiry." },
  ];
  let faqSchema = null;
  if (parts[0] === 'services' && parts.length === 3) {
    const sSlug = parts[1];
    const cName = allCityNames[parts[2]] || parts[2];
    faqSchema = buildFaqSchema(serviceFaqsMap[sSlug], cName);
  } else if (parts[0] === 'services' && parts.length === 2 && parts[1] === 'same-day-home-inspection') {
    faqSchema = buildFaqSchema(sameDayFaqs, 'Ontario');
  } else if (parts[0] === 'services' && parts.length === 2) {
    faqSchema = buildFaqSchema(serviceFaqsMap[parts[1]], 'Ontario');
  } else if (parts[0] === 'locations' && parts.length === 2) {
    const cSlug = parts[1].replace(/^home-inspection-/, '');
    const cName = allCityNames[cSlug] || cSlug;
    faqSchema = buildFaqSchema(locationPageFaqs, cName);
  }
  if (page.path === '/ultimate-home-health-inspection') {
    const pkgFaqs = [
      { q: 'What does the Ultimate Home Health Inspection include?', a: 'A full home inspection with thermal imaging and moisture readings, air quality testing with two indoor samples and one outdoor comparison sample, and an asbestos survey with up to six laboratory samples, all in one visit and one report. The rural package adds a well water test for bacteria and metals.' },
      { q: 'Is this an environmental home inspection?', a: 'Yes. It combines a standard home inspection with the most common environmental tests for a house: mold and indoor air quality testing, asbestos testing of building materials and, for rural homes, well water testing. Everything is done in one visit and reported together.' },
      { q: 'How much does it cost?', a: '$1,795 + HST for homes on municipal water and $2,295 + HST with well water testing, for homes up to 2,000 sq ft. Larger homes add $50 + HST for every additional 500 sq ft. Booked separately, the same services cost $2,260 and $2,860.' },
      { q: 'What if my home needs more asbestos or air samples?', a: 'Some homes have more suspect materials or more areas of concern. We explain on site before taking any extra samples, and extra samples are billed at our standard rates: $110 + HST per asbestos sample and $150 + HST per air sample. You decide before anything is added.' },
      { q: 'How long until I get the results?', a: 'The inspection findings are available right after the visit. Lab results usually take 3 to 7 business days depending on the test, and the combined report is sent once all results are in.' },
    ];
    faqSchema = buildFaqSchema(pkgFaqs, null);
    const svc = { '@context': 'https://schema.org', '@type': 'Service', 'name': 'Ultimate Home Health Inspection', 'serviceType': 'Home inspection with mold, air quality, asbestos and well water testing', 'provider': { '@type': 'LocalBusiness', 'name': 'ASADS Home Inspection', 'telephone': '+16478019311', 'url': BASE_URL }, 'areaServed': { '@type': 'AdministrativeArea', 'name': 'Ontario, Canada' }, 'url': canonical, 'offers': [ { '@type': 'Offer', 'name': 'Ultimate Home Health Inspection', 'price': '1795', 'priceCurrency': 'CAD' }, { '@type': 'Offer', 'name': 'Ultimate Home Health Inspection + Well Water', 'price': '2295', 'priceCurrency': 'CAD' } ] };
    const crumbs = { '@context': 'https://schema.org', '@type': 'BreadcrumbList', 'itemListElement': [ { '@type': 'ListItem', 'position': 1, 'name': 'Home', 'item': BASE_URL + '/' }, { '@type': 'ListItem', 'position': 2, 'name': 'Ultimate Home Health Inspection', 'item': canonical } ] };
    html = html.replace('</head>', () => `<script type="application/ld+json">${JSON.stringify(svc)}</script>\n<script type="application/ld+json">${JSON.stringify(crumbs)}</script>\n</head>`);
  }
  if (faqSchema) {
    html = html.replace('</head>', () => `${faqSchema}\n</head>`);
  }
  if (page.path === '/company-facts') {
    html = html.replace('</head>', () => `<script type="application/ld+json">${JSON.stringify(factsSchema).replace(/<\/script>/gi, '<\\/script>')}</script>\n</head>`);
  }

  // Write file
  const dir = resolve(DIST, ...page.path.split('/').filter(Boolean));
  mkdirSync(dir, { recursive: true });
  writeFileSync(resolve(dir, 'index.html'), html, 'utf8');
  count++;
}

console.log(`✓ Prerendered: ${count} pages → dist/`);
