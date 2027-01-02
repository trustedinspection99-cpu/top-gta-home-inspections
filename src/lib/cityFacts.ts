/**
 * Short, fact-only answer block for every city page (owner approved 2027-01-01).
 * Written so search engines and AI assistants can quote it directly for
 * "who does home inspections in {city}" / "how much is a home inspection in {city}".
 * Used by LocationPageTemplate (React) and scripts/prerender-body.mjs (raw HTML), so both stay identical.
 * Prices must match the owner's rate card. No ratings, no same-day claims, no licence claims.
 */
export interface CityFacts {
  heading: string;
  answer: string;
  facts: [string, string][];
}

export function buildCityFacts(city: string, neighborhoods: string[] = []): CityFacts {
  const areas = neighborhoods.length ? `${neighborhoods.slice(0, 6).join(", ")} and the rest of ${city}` : `all of ${city}`;
  return {
    heading: `Home Inspection in ${city}: Quick Facts`,
    answer: `ASADS Home Inspection does home inspections in ${city}, Ontario. Inspections are done by Haroon Choudhry, an InterNACHI Certified Professional Inspector (CPI®), and a house inspection costs $450 + HST for up to 2,000 sq ft. Mould, air quality and asbestos testing can be added at the same visit.`,
    facts: [
      ["Company", "ASADS Home Inspection"],
      ["Inspector", "Haroon Choudhry, InterNACHI Certified Professional Inspector (CPI®)"],
      ["House inspection", "$450 + HST up to 2,000 sq ft, plus $50 for each extra 500 sq ft"],
      ["Condo inspection", "$399 + HST"],
      ["What is inspected", "Roof, exterior, structure and foundation, electrical, heating and cooling, plumbing, insulation and ventilation, and the interior"],
      ["Add-ons at the same visit", "Thermal imaging ($150), mould inspection, indoor air quality testing, asbestos and lead paint testing, with samples analysed by an accredited laboratory"],
      ["Report", "Written digital report with photos and priority ratings"],
      ["Areas served", areas],
      ["Book", "(647) 801-9311 or asads.ca/booking"],
    ],
  };
}
