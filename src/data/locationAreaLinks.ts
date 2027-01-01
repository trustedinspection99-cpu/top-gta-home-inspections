/**
 * Town pages that sit inside a larger municipality link to the parent area page, so Google can tell
 * which page answers which search (2026-11-08, group 2). Only pages under the protection threshold
 * and outside the Nov 1 title test (Bolton, Kleinburg; control Woodbridge) are listed.
 */
export interface AreaLinks {
  heading: string;
  text: string;
  links: { label: string; href: string }[];
}

export const locationAreaLinks: Record<string, AreaLinks> = {
  "home-inspection-flamborough": {
    heading: "Flamborough, Waterdown and Rural Hamilton",
    text: "Flamborough covers Waterdown and the rural north of the City of Hamilton. Many properties here have a private well and septic system, wood heat or outbuildings. Our rural home inspection guide explains what is covered and what to arrange separately, and we also serve neighbouring Burlington and Hamilton.",
    links: [
      { label: "Rural home inspection in Ontario: wells, septic and more", href: "/blog/rural-home-inspection-ontario-well-septic" },
      { label: "Well water testing", href: "/services/well-water-testing" },
      { label: "Home inspection in Hamilton", href: "/locations/home-inspection-hamilton" },
      { label: "Home inspection in Burlington", href: "/locations/home-inspection-burlington" },
    ],
  },
  "home-inspection-acton": {
    heading: "Acton and the Town of Halton Hills",
    text: "Acton is part of the Town of Halton Hills, along with Georgetown and the surrounding rural area. For home inspections anywhere in Halton Hills, see the Halton Hills page.",
    links: [
      { label: "Home inspection in Halton Hills", href: "/locations/home-inspection-halton-hills" },
      { label: "Home inspection in Georgetown", href: "/locations/home-inspection-georgetown" },
    ],
  },
  "home-inspection-unionville": {
    heading: "Unionville and the City of Markham",
    text: "Unionville is a community within the City of Markham. For home inspections across Markham, including Markham Village, Cornell and Cachet, see the Markham page.",
    links: [{ label: "Home inspection in Markham", href: "/locations/home-inspection-markham" }],
  },
  // Testing-service links on main city pages (owner approved linking 2027-01-01)
  "home-inspection-toronto": {
    heading: "Mould, Air Quality and Asbestos Testing in Toronto",
    text: "ASADS also tests for mould, indoor air quality and asbestos in Toronto, with samples analysed by an accredited laboratory. Each service has its own page for Toronto:",
    links: [
      { label: "Mould inspection in Toronto", href: "/services/mold-inspection/toronto" },
      { label: "Air quality testing in Toronto", href: "/services/air-quality/toronto" },
      { label: "Asbestos testing in Toronto", href: "/services/asbestos-testing/toronto" },
    ],
  },
  "home-inspection-mississauga": {
    heading: "Mould, Air Quality and Asbestos Testing in Mississauga",
    text: "ASADS also tests for mould, indoor air quality and asbestos in Mississauga, with samples analysed by an accredited laboratory. Each service has its own page for Mississauga:",
    links: [
      { label: "Mould inspection in Mississauga", href: "/services/mold-inspection/mississauga" },
      { label: "Air quality testing in Mississauga", href: "/services/air-quality/mississauga" },
      { label: "Asbestos testing in Mississauga", href: "/services/asbestos-testing/mississauga" },
    ],
  },
  "home-inspection-hamilton": {
    heading: "Mould, Air Quality and Asbestos Testing in Hamilton",
    text: "ASADS also tests for mould, indoor air quality and asbestos in Hamilton, with samples analysed by an accredited laboratory. Each service has its own page for Hamilton:",
    links: [
      { label: "Mould inspection in Hamilton", href: "/services/mold-inspection/hamilton" },
      { label: "Air quality testing in Hamilton", href: "/services/air-quality/hamilton" },
      { label: "Asbestos testing in Hamilton", href: "/services/asbestos-testing/hamilton" },
    ],
  },
  "home-inspection-kitchener": {
    heading: "Mould, Air Quality and Asbestos Testing in Kitchener",
    text: "ASADS also tests for mould, indoor air quality and asbestos in Kitchener, with samples analysed by an accredited laboratory. Each service has its own page for Kitchener:",
    links: [
      { label: "Mould inspection in Kitchener", href: "/services/mold-inspection/kitchener" },
      { label: "Air quality testing in Kitchener", href: "/services/air-quality/kitchener" },
      { label: "Asbestos testing in Kitchener", href: "/services/asbestos-testing/kitchener" },
    ],
  },
  "home-inspection-cambridge": {
    heading: "Mould, Air Quality and Asbestos Testing in Cambridge",
    text: "ASADS also tests for mould, indoor air quality and asbestos in Cambridge, with samples analysed by an accredited laboratory. Each service has its own page for Cambridge:",
    links: [
      { label: "Mould inspection in Cambridge", href: "/services/mold-inspection/cambridge" },
      { label: "Air quality testing in Cambridge", href: "/services/air-quality/cambridge" },
      { label: "Asbestos testing in Cambridge", href: "/services/asbestos-testing/cambridge" },
    ],
  },
  "home-inspection-waterloo": {
    heading: "Mould, Air Quality and Asbestos Testing in Waterloo",
    text: "ASADS also tests for mould, indoor air quality and asbestos in Waterloo, with samples analysed by an accredited laboratory. Each service has its own page for Waterloo:",
    links: [
      { label: "Mould inspection in Waterloo", href: "/services/mold-inspection/waterloo" },
      { label: "Air quality testing in Waterloo", href: "/services/air-quality/waterloo" },
      { label: "Asbestos testing in Waterloo", href: "/services/asbestos-testing/waterloo" },
    ],
  },
  "home-inspection-guelph": {
    heading: "Mould, Air Quality and Asbestos Testing in Guelph",
    text: "ASADS also tests for mould, indoor air quality and asbestos in Guelph, with samples analysed by an accredited laboratory. Each service has its own page for Guelph:",
    links: [
      { label: "Mould inspection in Guelph", href: "/services/mold-inspection/guelph" },
      { label: "Air quality testing in Guelph", href: "/services/air-quality/guelph" },
      { label: "Asbestos testing in Guelph", href: "/services/asbestos-testing/guelph" },
    ],
  },
  "home-inspection-brampton": {
    heading: "Mould, Air Quality and Asbestos Testing in Brampton",
    text: "ASADS also tests for mould, indoor air quality and asbestos in Brampton, with samples analysed by an accredited laboratory. Each service has its own page for Brampton:",
    links: [
      { label: "Mould inspection in Brampton", href: "/services/mold-inspection/brampton" },
      { label: "Air quality testing in Brampton", href: "/services/air-quality/brampton" },
      { label: "Asbestos testing in Brampton", href: "/services/asbestos-testing/brampton" },
    ],
  },
  "home-inspection-oakville": {
    heading: "Mould, Air Quality and Asbestos Testing in Oakville",
    text: "ASADS also tests for mould, indoor air quality and asbestos in Oakville, with samples analysed by an accredited laboratory. Each service has its own page for Oakville:",
    links: [
      { label: "Mould inspection in Oakville", href: "/services/mold-inspection/oakville" },
      { label: "Air quality testing in Oakville", href: "/services/air-quality/oakville" },
      { label: "Asbestos testing in Oakville", href: "/services/asbestos-testing/oakville" },
    ],
  },
  "home-inspection-burlington": {
    heading: "Mould, Air Quality and Asbestos Testing in Burlington",
    text: "ASADS also tests for mould, indoor air quality and asbestos in Burlington, with samples analysed by an accredited laboratory. Each service has its own page for Burlington:",
    links: [
      { label: "Mould inspection in Burlington", href: "/services/mold-inspection/burlington" },
      { label: "Air quality testing in Burlington", href: "/services/air-quality/burlington" },
      { label: "Asbestos testing in Burlington", href: "/services/asbestos-testing/burlington" },
    ],
  },
  "home-inspection-vaughan": {
    heading: "Mould, Air Quality and Asbestos Testing in Vaughan",
    text: "ASADS also tests for mould, indoor air quality and asbestos in Vaughan, with samples analysed by an accredited laboratory. Each service has its own page for Vaughan:",
    links: [
      { label: "Mould inspection in Vaughan", href: "/services/mold-inspection/vaughan" },
      { label: "Air quality testing in Vaughan", href: "/services/air-quality/vaughan" },
      { label: "Asbestos testing in Vaughan", href: "/services/asbestos-testing/vaughan" },
    ],
  },
  "home-inspection-markham": {
    heading: "Mould, Air Quality and Asbestos Testing in Markham",
    text: "ASADS also tests for mould, indoor air quality and asbestos in Markham, with samples analysed by an accredited laboratory. Each service has its own page for Markham:",
    links: [
      { label: "Mould inspection in Markham", href: "/services/mold-inspection/markham" },
      { label: "Air quality testing in Markham", href: "/services/air-quality/markham" },
      { label: "Asbestos testing in Markham", href: "/services/asbestos-testing/markham" },
    ],
  },
  "home-inspection-etobicoke": {
    heading: "Mould, Air Quality and Asbestos Testing in Etobicoke",
    text: "ASADS also tests for mould, indoor air quality and asbestos in Etobicoke, with samples analysed by an accredited laboratory. Each service has its own page for Etobicoke:",
    links: [
      { label: "Mould inspection in Etobicoke", href: "/services/mold-inspection/etobicoke" },
      { label: "Air quality testing in Etobicoke", href: "/services/air-quality/etobicoke" },
      { label: "Asbestos testing in Etobicoke", href: "/services/asbestos-testing/etobicoke" },
    ],
  },
};
