/**
 * Blog posts get a short booking form matched to their topic (owner 2027-01-02: blogs brought traffic but the only
 * booking buttons sat in a sidebar that drops below the whole article on phones). Prices must match the rate card.
 */
export interface BlogBookingTopic {
  service: string;   // matches an InlineBookingForm option
  heading: string;
  price: string;
}

const TOPICS: { test: RegExp; topic: BlogBookingTopic }[] = [
  { test: /asbestos|vermiculite|popcorn|designated-substance|\bdss\b/, topic: { service: "Asbestos Testing", heading: "Book asbestos testing", price: "$350 visit + $110 per sample, analysed by an accredited lab (plus HST)" } },
  { test: /air-quality|indoor-air|\biaq\b/, topic: { service: "Air Quality Testing", heading: "Book indoor air quality testing", price: "$350 visit + $150 per air sample, from $650 (plus HST)" } },
  { test: /mou?ld|cold-room|cold-cellar|condensation|humidity/, topic: { service: "Mold Inspection", heading: "Book a mould inspection", price: "Mould inspection $450; air sampling $350 + $150 per sample (plus HST)" } },
  { test: /lead-paint|lead-pipe|\blead\b/, topic: { service: "Lead Paint Testing", heading: "Book lead paint testing", price: "$350 visit + $150 per sample (plus HST)" } },
  { test: /well|coliform|water-test/, topic: { service: "Well Water Testing", heading: "Book well water testing", price: "$299 + lab fee (plus HST)" } },
  { test: /condo/, topic: { service: "Condo Inspection", heading: "Book a condo inspection", price: "Condo inspections $399 (plus HST)" } },
  { test: /pdi|pre-delivery|new-build|new-construction|tarion/, topic: { service: "New Construction / PDI", heading: "Book a PDI or new home inspection", price: "New home inspections from $450 (plus HST)" } },
  { test: /commercial|building-condition/, topic: { service: "Commercial Inspection", heading: "Request a commercial inspection quote", price: "From $749, quoted per building (plus HST)" } },
  { test: /thermal|infrared/, topic: { service: "Thermal Imaging", heading: "Book thermal imaging", price: "$150 add-on with an inspection (plus HST)" } },
  { test: /pre-listing|selling|seller/, topic: { service: "Pre-Listing Inspection", heading: "Book a pre-listing inspection", price: "Houses $450 up to 2,000 sq ft, +$50 per extra 500 sq ft (plus HST)" } },
];

const DEFAULT: BlogBookingTopic = { service: "Pre-Purchase Inspection", heading: "Book a home inspection", price: "Houses $450 up to 2,000 sq ft, +$50 per extra 500 sq ft · Condos $399 (plus HST)" };

export function blogBookingTopic(slug: string, title = ""): BlogBookingTopic {
  const s = (slug + " " + title).toLowerCase();
  return (TOPICS.find((t) => t.test.test(s)) || { topic: DEFAULT }).topic;
}

/** Split post HTML so the form sits after the opening section: before the second <h2>, or after the second paragraph. */
export function splitBlogContent(html: string): [string, string] {
  const h2 = [...html.matchAll(/<h2[\s>]/g)];
  if (h2.length >= 2) return [html.slice(0, h2[1].index), html.slice(h2[1].index)];
  const p = [...html.matchAll(/<\/p>/g)];
  if (p.length >= 3) { const i = p[1].index! + 4; return [html.slice(0, i), html.slice(i)]; }
  return [html, ""];
}
