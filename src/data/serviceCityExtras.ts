/**
 * Extra section for selected service × city pages (2026-11-05, Ahrefs content gap).
 * Only pages under the owner's protection threshold are listed here: the section is added to
 * these pages and no other page changes. Mold and air quality pages link to each other because
 * mold callers often book air quality testing.
 */
import localServicePages from "./localServicePages.json";
import { locationData } from "./locationData";

export interface CityExtra {
  heading: string;
  paragraphs: string[];
  questions?: [string, string][];
  links: { label: string; href: string }[];
}

const moldExtra = (city: string, citySlug: string): CityExtra => ({
  heading: `Mold Inspection and Mold Testing in ${city}`,
  paragraphs: [
    `A mold inspection in ${city} starts with a visual check and moisture readings, using a thermal camera to find wet areas behind walls and under floors without opening them. Where testing is needed, air samples are taken inside and outside the home and sent to an accredited laboratory, so the indoor spore count can be compared with the outdoor baseline.`,
    `Mold testing is most useful when there is a musty smell with no visible mold, after a leak or basement flood, when someone in the home has symptoms, or before buying a home with signs of past water damage. ASADS inspects and tests only; we do not do mold removal, so the results are independent.`,
  ],
  links: [
    { label: `Air quality testing in ${city}`, href: `/services/air-quality/${citySlug}` },
    { label: "Mold testing vs mold inspection", href: "/blog/mold-testing-vs-mold-inspection" },
    { label: "Mold test kits vs professional testing", href: "/blog/mold-test-kit-vs-professional-mold-testing" },
  ],
});

const airExtra = (city: string, citySlug: string): CityExtra => ({
  heading: `Indoor Air Quality Testing in ${city}`,
  paragraphs: [
    `An indoor air quality test in ${city} measures what is actually in the air you breathe at home: airborne mold spores compared with an outdoor sample, and, where needed, particulates, volatile organic compounds (VOCs), carbon dioxide and humidity. Samples are analysed by an accredited laboratory and explained in a written report.`,
    `Homeowners usually book air quality testing for a lingering musty or chemical smell, after water damage or a renovation, when allergy or breathing symptoms improve away from home, or before moving into a home. If mold is suspected, a mold inspection is often done at the same visit.`,
  ],
  links: [
    { label: `Mold inspection in ${city}`, href: `/services/mold-inspection/${citySlug}` },
    { label: "How to test air quality in your home", href: "/blog/how-to-test-air-quality-in-your-home" },
    { label: "Home indoor air quality in Ontario", href: "/blog/home-indoor-air-quality-ontario" },
  ],
});

const CITIES: Record<string, string> = {
  toronto: "Toronto", hamilton: "Hamilton", vaughan: "Vaughan", oakville: "Oakville", markham: "Markham",
  brampton: "Brampton", burlington: "Burlington", mississauga: "Mississauga",
};
const MOLD = ["toronto", "hamilton", "vaughan", "oakville", "markham", "brampton"];
const AIR = ["hamilton", "burlington", "vaughan", "oakville", "markham", "mississauga"];

const HUB_CITIES: Record<string, string> = { markham: "Markham", milton: "Milton", whitby: "Whitby", ajax: "Ajax", cambridge: "Cambridge" };
const hubExtra = (city: string, citySlug: string, kind: string, hubHref = `/locations/home-inspection-${citySlug}`): CityExtra => ({
  heading: `Home Inspection in ${city}`,
  paragraphs: [
    `This page covers ${kind} in ${city}. For every type of home inspection ASADS offers in ${city}, along with local housing notes, pricing and booking, see the main ${city} home inspection page.`,
  ],
  links: [{ label: `Home inspection in ${city}`, href: hubHref }],
});
// Group 1 (2026-11-08): only pages under the protection threshold get the section.
const KIND: Record<string, string> = { "pre-purchase": "pre-purchase inspections", "pre-listing": "pre-listing inspections", "new-construction": "new construction inspections" };
const GROUP1: [string, string, string[], string?][] = [
  ["hamilton", "Hamilton", ["pre-purchase", "pre-listing", "new-construction"]],
  ["kitchener", "Kitchener", ["pre-purchase", "pre-listing", "new-construction"]],
  ["guelph", "Guelph", ["pre-purchase", "new-construction"]],
  ["oakville", "Oakville", ["pre-listing", "new-construction"], "/services/pre-purchase/oakville"],
  ["toronto", "Toronto", ["pre-listing", "new-construction"], "/services/pre-purchase/toronto"],
];

const manualExtras: Record<string, CityExtra> = {
  // Owner approved linking 2027-01-01: these pages rank for other cities' searches, so they link to those cities' pages.
  "air-quality/brampton": {
    ...airExtra("Brampton", "brampton"),
    links: [
      { label: "Mold inspection in Brampton", href: "/services/mold-inspection/brampton" },
      { label: "Air quality testing in Mississauga", href: "/services/air-quality/mississauga" },
      { label: "Air quality testing in Hamilton", href: "/services/air-quality/hamilton" },
      { label: "Air quality testing in Cambridge", href: "/services/air-quality/cambridge" },
      { label: "How to test air quality in your home", href: "/blog/how-to-test-air-quality-in-your-home" },
    ],
  },
  "asbestos-testing/east-york": {
    heading: "Asbestos Testing in East York and Nearby Areas",
    paragraphs: [
      "ASADS collects asbestos samples from suspect materials in East York homes, such as popcorn ceilings, plaster, floor tiles and pipe insulation, and sends them to an independent accredited laboratory under a chain of custody. We test and report only; we do not do removal.",
    ],
    links: [
      { label: "Asbestos testing in Scarborough", href: "/services/asbestos-testing/scarborough" },
      { label: "Asbestos testing in Markham", href: "/services/asbestos-testing/markham" },
      { label: "Asbestos testing in Toronto", href: "/services/asbestos-testing/toronto" },
      { label: "Asbestos testing cost in Ontario", href: "/blog/asbestos-testing-cost-ontario" },
    ],
  },
  "condo/toronto": {
    heading: "Condo Inspection in Toronto: What Is Checked and What It Costs",
    paragraphs: [
      "A Toronto condo inspection covers everything inside your unit: the in-suite heating and cooling (fan coil, heat pump or through-wall unit), plumbing and fixtures, the electrical panel and outlets, appliances, windows and balcony door seals, flooring, and signs of leaks from the unit above or from the building envelope. A thermal camera finds hidden moisture and drafts around windows that cannot be seen in a viewing. Common elements such as the roof, garage and lobby belong to the corporation and are reviewed through the status certificate rather than the inspection.",
      "ASADS condo inspections are $399 for any unit size. Buying a new condo from a builder? Book a PDI inspection before your pre-delivery walk-through instead.",
    ],
    links: [
      { label: "Condo inspection Toronto: buyer's guide", href: "/blog/condo-inspection-toronto-guide" },
      { label: "Home inspection cost in Toronto", href: "/blog/home-inspection-cost-toronto" },
      { label: "PDI inspection in Toronto", href: "/services/pdi-inspection/toronto" },
      { label: "What is a PDI inspection?", href: "/blog/what-is-a-pdi-inspection-ontario" },
    ],
  },
};

export const serviceCityExtras: Record<string, CityExtra> = Object.fromEntries([
  ...MOLD.map((c) => [`mold-inspection/${c}`, moldExtra(CITIES[c], c)] as const),
  ...AIR.map((c) => [`air-quality/${c}`, airExtra(CITIES[c], c)] as const),
  ...Object.entries(HUB_CITIES).flatMap(([c, n]) => [
    [`pre-purchase/${c}`, hubExtra(n, c, "pre-purchase inspections")] as const,
    [`new-construction/${c}`, hubExtra(n, c, "new construction inspections")] as const,
  ]),
  ...GROUP1.flatMap(([c, n, kinds, hub]) => kinds.map((k) => [`${k}/${c}`, hubExtra(n, c, KIND[k], hub)] as const)),
  ...Object.entries(manualExtras),
  // Unique local sections (2026-12-13, owner approved): replace the shared template on these pages.
  ...Object.entries(localServicePages).filter(([k]) => !k.startsWith("_")) as [string, CityExtra][],
]);

/**
 * Every commercial and PDI city page (2026-11-08, owner approved): a short section pointing to the
 * Ontario hub and the matching guides, so the city pages support the hub instead of competing with it.
 * Pages still protected by clicks are left out.
 */
const SERVICE_WIDE_SKIP = new Set([
  "commercial/toronto", "commercial/halton-hills",
  "pdi-inspection/toronto", "pdi-inspection/ancaster", "pdi-inspection/waterloo",
]);
const serviceWide: Record<string, (city: string) => CityExtra> = {
  commercial: (city) => ({
    heading: `Commercial Building Inspection Across Ontario`,
    paragraphs: [
      `ASADS inspects retail, office, industrial and multi-unit buildings in ${city} and across Ontario. A commercial inspection is a property condition assessment (PCA): the roof, structure, building envelope, mechanical, electrical, plumbing and life-safety systems are reviewed, and the written report sets out what needs attention now and what to plan for over the coming years, for buyers, lenders and owners.`,
    ],
    links: [
      { label: "Commercial building inspection in Ontario", href: "/services/commercial" },
      { label: "Building condition assessment explained", href: "/blog/building-condition-assessment-ontario" },
      { label: "Commercial property inspection guide", href: "/blog/commercial-property-inspection-ontario" },
    ],
  }),
  "pdi-inspection": (city) => ({
    heading: `PDI Inspections for New Homes in ${city}`,
    paragraphs: [
      `A pre-delivery inspection (PDI) is your walk-through with the builder before you take possession of a new home or condo. An independent inspector checks the home for you and gives you a written list of deficiencies to record on your Tarion PDI form, so they are on record from day one.`,
    ],
    links: [
      { label: "PDI inspection in Ontario", href: "/services/pdi-inspection" },
      { label: "What is a PDI inspection?", href: "/blog/what-is-a-pdi-inspection-ontario" },
      { label: "New build inspection checklist", href: "/blog/new-build-home-inspection-checklist-ontario" },
    ],
  }),
};

/**
 * City pages (owner approved 2027-01-01, all cities): the pre-purchase, pre-listing and new construction pages
 * for every city with a city page always link to /locations/home-inspection-{city}, so Google treats it as the main page
 * for "home inspection {city}". Toronto and Oakville keep the pre-purchase page as their main page.
 */
const MAIN_CITY_HUBS: Record<string, string> = Object.fromEntries(
  locationData
    .map((l) => [l.slug.replace(/^home-inspection-/, ""), l.city] as const)
    .filter(([c]) => c !== "toronto" && c !== "oakville"),
);
const HUB_KINDS: Record<string, string> = { "pre-purchase": "pre-purchase inspections", "pre-listing": "pre-listing inspections", "new-construction": "new construction inspections" };

export function getCityExtra(serviceSlug: string, citySlug: string, city: string): CityExtra | undefined {
  const base = getBaseCityExtra(serviceSlug, citySlug, city);
  const hubName = MAIN_CITY_HUBS[citySlug];
  if (!hubName || !HUB_KINDS[serviceSlug]) return base;
  const href = `/locations/home-inspection-${citySlug}`;
  if (!base) return hubExtra(hubName, citySlug, HUB_KINDS[serviceSlug], href);
  if (base.links.some((l) => l.href === href)) return base;
  return { ...base, links: [{ label: `Home inspection in ${hubName}: prices and booking`, href }, ...base.links] };
}

function getBaseCityExtra(serviceSlug: string, citySlug: string, city: string): CityExtra | undefined {
  const key = `${serviceSlug}/${citySlug}`;
  if (serviceCityExtras[key]) return serviceCityExtras[key];
  if (SERVICE_WIDE_SKIP.has(key)) return undefined;
  return serviceWide[serviceSlug]?.(city);
}
