/**
 * Map a page's service name (e.g. "Asbestos Inspection & Testing", "Mold Inspection")
 * to the matching option value in a booking form dropdown. A controlled <select> whose
 * value matches no option shows the FIRST option instead, so asbestos, mold, DSS and
 * thermal pages were showing "Pre-Purchase Inspection — from $450" (found 2026-12-17).
 * Returns "" (the "Select…" placeholder) when nothing matches.
 */
const RULES: [RegExp, RegExp][] = [
  [/designated substance|\bdss\b/i, /designated substance/i],
  [/asbestos/i, /asbestos/i],
  [/mou?ld/i, /mold/i],
  [/air quality|indoor air/i, /air quality/i],
  [/thermal|infrared/i, /thermal/i],
  [/lead/i, /lead paint/i],
  [/well water|water test/i, /well water/i],
  [/pre-?listing|seller/i, /pre-listing/i],
  [/condo/i, /condo/i],
  [/new construction|pre-?delivery|\bpdi\b|tarion|new build/i, /new construction/i],
  [/commercial/i, /commercial/i],
  [/forensic|renovation/i, /forensic/i],
  [/insurance/i, /other/i],
  [/pre-?purchase|buyer|home inspection/i, /pre-purchase/i],
];

export function matchService(name: string, values: string[]): string {
  if (!name) return "";
  if (values.includes(name)) return name;
  for (const [page, option] of RULES) {
    if (page.test(name)) return values.find((v) => option.test(v)) ?? "";
  }
  return "";
}
