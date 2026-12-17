/**
 * Service definitions for service×city cross-pages.
 * Each entry maps to a /services/{slug}/{citySlug} URL.
 */

export interface ServiceDef {
  slug: string;
  name: string;
  shortName: string;
  price: string;
  duration: string;
  metaTitleTemplate: string; // {city} placeholder
  metaDescTemplate: string;  // {city} placeholder
  heroTitle: string;         // {city} placeholder
  whatWeCheck: string[];
  whyItMatters: string;
  processSteps: { title: string; body: string }[];
  faqs: { q: string; a: string }[];
  relatedServices: { name: string; slug: string }[];
}

export const serviceDefinitions: ServiceDef[] = [
  {
    slug: "pre-purchase",
    name: "Pre-Purchase Home Inspection",
    shortName: "Pre-Purchase Inspection",
    price: "From $450",
    duration: "2–3 Hours",
    metaTitleTemplate: "Pre-Purchase Home Inspection {city} | Certified | ASADS",
    metaDescTemplate:
      "Certified pre-purchase home inspection in {city} from $450. 400-point checklist, thermal imaging option, same-day digital report. Book online today.",
    heroTitle: "Pre-Purchase Home Inspection in {city}",
    whatWeCheck: [
      "Roof condition, shingles & flashings",
      "Foundation & structural integrity",
      "HVAC systems — furnace, AC & ductwork",
      "Electrical panel & branch wiring",
      "Plumbing supply & drain system",
      "Attic insulation & ventilation",
      "Windows, doors & weatherproofing",
      "Basement moisture & waterproofing",
      "Garage structure & door safety",
      "All visible interior surfaces",
    ],
    whyItMatters:
      "Buying a home in {city} is one of the largest financial decisions you will ever make — and the Ontario real estate market moves fast. Conditions-free offers are common, but waiving your home inspection right removes your only independent safety net. A certified pre-purchase inspection by ASADS identifies structural defects, failing systems, and hidden moisture before you sign on the dotted line. Our 400-point checklist covers every accessible system: roof, foundation, HVAC, electrical panel, plumbing, attic, basement, and all interior and exterior surfaces. {city}'s housing stock ranges from century-old brick workers' cottages to 1970s raised bungalows and recent infill builds — each era carries distinct risk profiles. Older homes carry risks from knob-and-tube wiring, galvanized plumbing, and asbestos-containing materials. Post-war homes frequently have undersized electrical services and aging furnaces. Even newer builds have deficiencies. Our written report with photos and priority ratings gives you the negotiating power to request repairs, price adjustments, or the option to walk away — protecting your deposit and your family.",
    processSteps: [
      { title: "Book Online", body: "Select your date and time. Confirmation sent instantly." },
      { title: "On-Site Inspection", body: "Certified inspector spends 2–3 hours assessing every accessible area of the home." },
      { title: "Same-Day Digital Report", body: "Photo-rich PDF report delivered the same day, readable on any device." },
      { title: "Inspector Debrief", body: "We walk you through findings and answer every question before we leave." },
    ],
    faqs: [
      { q: "How much does a home inspection cost in {city}?", a: "Pre-purchase inspections in {city} start from $450 for a standard detached home, with pricing based on square footage and age. A 1,500 sq ft bungalow typically runs $450–$500, while larger or older homes run $550–$599. Add-ons like FLIR thermal imaging ($199) and long-term radon testing ($149) are available. Considering the average {city} home price, a $400–$600 inspection is a negligible cost for the protection it provides against five- and six-figure repair surprises." },
      { q: "How long does the inspection take?", a: "A standard detached home in {city} takes 2–3 hours. Older homes — particularly pre-1970 properties with knob-and-tube wiring, galvanized plumbing, or unfinished basements — often require closer to 3 hours. Larger homes over 3,000 sq ft or multi-unit properties may take 3.5–4 hours. Semi-detached and townhomes typically run 1.5–2.5 hours. We never rush — a thorough inspection requires adequate time, and we stay until every accessible system has been assessed and documented." },
      { q: "Should I attend the inspection?", a: "Absolutely — attending is one of the most valuable things a {city} buyer can do. You will hear findings explained in real time, ask questions about the home's systems, and leave with a working knowledge of the furnace, electrical panel, shutoffs, and any deficiencies that need monitoring. First-time buyers especially benefit from the walkthrough debrief at the end of the inspection, where the inspector explains priority items, maintenance timelines, and anything requiring immediate action before or after closing. Attending transforms the report from a document into practical knowledge." },
      { q: "Can I use the report to negotiate?", a: "Yes — this is one of the most practical uses of a pre-purchase inspection report in {city}. Findings categorized as safety hazards or major deficiencies (roof at end-of-life, failing furnace, foundation cracks with active seepage, knob-and-tube wiring) give buyers documented grounds to request price credits, holdbacks, or required repairs before closing. Your real estate lawyer and agent can use the report to structure a Schedule B condition or a post-offer amendment. In competitive {city} markets, even unconditional-offer situations benefit from a pre-offer inspection as a negotiation reference point." },
    ],
    relatedServices: [
      { name: "Thermal Imaging", slug: "thermal-imaging" },
      { name: "Mold Inspection", slug: "mold-inspection" },
    ],
  },
  {
    slug: "pre-listing",
    name: "Pre-Listing Home Inspection",
    shortName: "Pre-Listing Inspection",
    price: "From $450",
    duration: "2–3 Hours",
    metaTitleTemplate: "Pre-Listing Home Inspection {city} | Seller Inspection",
    metaDescTemplate:
      "Pre-listing home inspection in {city} for sellers. Identify issues before buyers do. Same-day report, certified ASADS inspectors. Call (647) 801-9311.",
    heroTitle: "Pre-Listing Home Inspection in {city}",
    whatWeCheck: [
      "All major structural components",
      "Roof, gutters & drainage",
      "Electrical, plumbing & HVAC systems",
      "Interior rooms — floors, walls, ceilings",
      "Attic insulation & ventilation",
      "Basement & crawl space moisture",
      "Exterior cladding, deck & porch",
      "Windows, doors & locks",
      "Garage & driveway condition",
      "All appliances included in sale",
    ],
    whyItMatters:
      "Selling your home in {city} in today's market means facing informed buyers who often bring their own inspector — and every deficiency they find becomes a renegotiation chip after your offer is accepted. A pre-listing inspection flips that dynamic entirely. By completing your own inspection before listing, you know exactly what is in the home, you control the narrative, and you remove the risk of a last-minute price reduction or collapsed deal. {city} buyers and their agents are increasingly skeptical of homes without any inspection history. When you list with a completed ASADS pre-listing report available for review, buyers have less reason to add stringent inspection conditions. Common findings that kill {city} deals — moisture in the basement, aging electrical panels, deteriorating roofs, and HVAC at end-of-life — can be addressed proactively or priced into your asking price before any offer comes in. Our report is formatted to share directly with buyers or their agents, accelerating their decision and protecting your closing timeline.",
    processSteps: [
      { title: "Schedule Before Listing", body: "Book 2–4 weeks before your listing date to allow time for repairs if needed." },
      { title: "Full Property Assessment", body: "Inspector reviews every system and structure — same as a buyer's inspection." },
      { title: "Same-Day Report", body: "Receive a complete, photo-documented PDF report the same day." },
      { title: "Repair or Disclose", body: "Fix issues proactively or disclose them — either approach protects you legally and financially." },
    ],
    faqs: [
      { q: "Why should I pay for an inspection before selling?", a: "A pre-listing inspection in {city} gives you advance knowledge of every deficiency in the home before buyers see it. Without one, you are exposed to last-minute renegotiation — a buyer's inspector finds a cracked heat exchanger or active roof leak the night before closing, and suddenly you are negotiating under extreme time pressure. With a pre-listing report in hand, you can fix issues on your schedule, price the home accurately, or disclose them proactively. {city} sellers who list with a completed inspection report consistently report smoother transactions and fewer conditions from buyers." },
      { q: "Does a pre-listing inspection hurt my sale?", a: "No — it strengthens your listing. {city} buyers and their agents approach homes with no inspection history more cautiously, adding stronger inspection conditions or offering below asking on the assumption there are hidden deficiencies. When you list with a completed ASADS report available for review, buyers have independent documentation, which reduces their uncertainty and their need for aggressive conditions. Some buyers in {city} will waive their own inspection altogether when a credible pre-listing report is already available, which accelerates your closing timeline considerably." },
      { q: "Can I share the report with buyers?", a: "Yes — and most {city} sellers do exactly that. The ASADS pre-listing report is formatted to be shared directly with buyers and their agents as part of listing disclosure. Providing the report upfront signals transparency and good faith, which builds buyer confidence. Your listing agent can include the report link or PDF in the listing package on MLS. Buyers who receive it before making an offer are better informed, make faster decisions, and are less likely to back out after an accepted offer." },
      { q: "What if issues are found?", a: "Finding issues before listing is the entire point. With advance knowledge, you have three options: repair the item before listing (best for high-impact deficiencies like roofing, electrical, or moisture), adjust your asking price to reflect the known condition, or disclose the deficiency in the listing with supporting documentation. Each approach is legally defensible and far preferable to a buyer's inspector finding the same issue after your offer is accepted in {city} — at that stage, you have no leverage and significant time pressure. The report turns a potential liability into a managed disclosure." },
    ],
    relatedServices: [
      { name: "Pre-Purchase Inspection", slug: "pre-purchase" },
      { name: "Mold Inspection", slug: "mold-inspection" },
      { name: "Thermal Imaging", slug: "thermal-imaging" },
    ],
  },
  {
    slug: "condo",
    name: "Condo Inspection",
    shortName: "Condo Inspection",
    price: "From $399",
    duration: "1.5–2.5 Hours",
    metaTitleTemplate: "Condo Inspection {city} | Infrared Same-Day Service",
    metaDescTemplate:
      "Certified condo inspection in {city}. Fan coil units, balcony, parking & status certificate review. Same-day digital report. Call (647) 801-9311.",
    heroTitle: "Condo Inspection in {city}",
    whatWeCheck: [
      "Fan coil HVAC unit & condensate drain",
      "Balcony membrane & railing safety",
      "All interior rooms, walls & ceilings",
      "Windows & patio door seals",
      "In-suite electrical panel & outlets",
      "Plumbing fixtures & water pressure",
      "Kitchen & bathroom conditions",
      "Parking space & locker condition",
      "Building common area observations",
      "Status certificate review guidance",
    ],
    whyItMatters:
      "Buying a condo in {city} comes with a unique set of risks that a standard house inspection does not address. The in-suite systems — particularly the fan coil HVAC unit, its condensate drain, and the balcony membrane — are your financial responsibility after closing, yet they are frequently overlooked by buyers in fast-moving {city} condo markets. Fan coil failures in high-rise buildings can cost $4,000–$8,000 to replace and are one of the most common insurance claims in {city} condo units. Balcony membrane failures cause water intrusion into the suite below, creating disputes and repair costs that can reach tens of thousands of dollars. Beyond the physical inspection, understanding what the status certificate reveals about reserve fund adequacy and pending special assessments is critical — a building with an underfunded reserve in {city} can result in a sudden five-figure special assessment landing on the new owner. ASADS condo inspectors are trained specifically on {city}'s high-rise and mid-rise building systems, providing you with a complete picture of both the physical unit and the financial health signals from the building's documentation.",
    processSteps: [
      { title: "Book with Unit Details", body: "Provide floor, building age, and any known concerns when booking." },
      { title: "In-Suite Inspection", body: "Inspector covers every accessible area of the unit plus visible building elements." },
      { title: "Fan Coil Assessment", body: "The fan coil unit, drain pan, and condensate lines are checked — a common source of costly repairs." },
      { title: "Same-Day Report", body: "Photo-rich PDF delivered same day, including status certificate review notes." },
    ],
    faqs: [
      { q: "Is a condo inspection worth it in {city}?", a: "Absolutely. The fan coil HVAC unit alone costs $4,000–$8,000 to replace, and it is your responsibility after closing — not the condo corporation's. Balcony membrane failures can exceed $20,000 and generate disputes with the unit below. Window seal failures in high-rise buildings are common and costly to remediate. In {city}'s fast-moving condo market, buyers often skip inspections, leaving these risks undetected. An ASADS condo inspection for $399 identifies these issues before your purchase is final, giving you negotiating leverage or the knowledge to walk away." },
      { q: "Do you review the status certificate?", a: "We provide detailed guidance on interpreting the status certificate — a document that many {city} condo buyers receive but do not fully understand. Key items to examine include the reserve fund balance versus the reserve fund study forecast, any pending or recently passed special assessments, the corporation's monthly financial statements, and active litigation involving the building. An underfunded reserve in a {city} building is a strong predictor of a near-term special assessment, which can land on a new owner as a surprise five-figure bill. We flag these warning signs clearly in our report so you can make an informed decision." },
      { q: "How is a condo inspection different from a house inspection?", a: "A condo inspection in {city} focuses on systems and surfaces within the unit boundary plus observable building elements — not the common elements managed by the corporation. The HVAC assessment centres on the in-suite fan coil unit, its condensate drain, and ventilation rather than a central furnace and roof. We inspect the balcony membrane, in-suite electrical panel, plumbing fixtures, windows, and all interior surfaces. Building-wide systems like roofing, elevators, and parking structure are outside our direct scope but are addressed indirectly through the status certificate review and visible common-area observations." },
      { q: "How long does a condo inspection take?", a: "Most condo inspections in {city} take 1.5–2.5 hours. A typical one-bedroom or one-bedroom-plus-den unit runs 1.5 hours. A two- or three-bedroom unit in an older {city} mid-rise where more building-related deficiencies are expected runs closer to 2–2.5 hours. The debrief and report walkthrough are included in that time. We deliver the photo-documented PDF report the same day so you have everything you need for your real estate lawyer and financing approval." },
    ],
    relatedServices: [
      { name: "Pre-Purchase Inspection", slug: "pre-purchase" },
      { name: "Air Quality Testing", slug: "air-quality" },
      { name: "Mold Inspection", slug: "mold-inspection" },
      { name: "Thermal Imaging", slug: "thermal-imaging" },
    ],
  },
  {
    slug: "new-construction",
    name: "New Construction Inspection",
    shortName: "New Construction Inspection",
    price: "From $449",
    duration: "2–4 Hours",
    metaTitleTemplate: "New Construction Inspection {city} | Tarion Warranty | ASADS",
    metaDescTemplate:
      "New home inspection in {city} before Tarion warranty deadlines. Detect builder deficiencies. Same-day report. ASADS certified inspectors. Call (647) 801-9311.",
    heroTitle: "New Construction Inspection in {city}",
    whatWeCheck: [
      "Foundation pour & waterproofing",
      "Framing, sheathing & structural components",
      "Roof shingles, flashings & soffits",
      "HVAC installation & ductwork",
      "Electrical rough-in & panel",
      "Plumbing supply & drain rough-in",
      "Insulation & vapour barrier",
      "Interior finishes — drywall, floors, trim",
      "Windows, doors & weatherstripping",
      "Driveway, grading & drainage",
    ],
    whyItMatters:
      "New homes in {city} are not automatically defect-free. Builder production timelines and subcontractor scheduling pressure routinely result in overlooked details, incomplete finishes, and code-adjacent installations that pass occupancy inspection but fail long-term. {city}'s active new construction market — from high-rise condos to low-rise subdivisions — produces homes where HVAC commissioning, attic insulation coverage, window weatherstripping, and exterior grading are frequently deficient at closing. Under Ontario's Tarion warranty program, you have defined windows to submit documented claims: the PDI, the 30-day form, and the 1-year and 2-year anniversary forms. Items missed at these deadlines are substantially harder to have remediated at builder cost. Our certified new construction inspectors in {city} are trained to identify deficiencies that first-time buyers miss — particularly in mechanical systems, building envelope, and cosmetic finishes. We document every finding with photographs, measurements, and plain-language descriptions so that your Tarion submissions are bulletproof. Buyers in {city} who have ASADS at their PDI typically document 30–80 deficiency items that the builder is then contractually obligated to address.",
    processSteps: [
      { title: "Time the Inspection", body: "Best before your PDI, or at 30-day, 1-year & 2-year Tarion warranty milestones." },
      { title: "Full New-Build Assessment", body: "Inspector reviews all systems and finishes with focus on construction quality and code compliance." },
      { title: "Deficiency Documentation", body: "Every finding is photographed and documented in the report." },
      { title: "Tarion-Ready Report", body: "Report formatted to support your Tarion warranty claim submissions." },
    ],
    faqs: [
      { q: "Should I inspect a new home in {city}?", a: "Absolutely. New homes in {city} are not defect-free — they simply have defects covered by warranty, but only if you document them within the correct Tarion deadline windows. Builder production timelines generate real deficiencies: attic insulation gaps, improperly balanced HRVs, grading that drains toward the foundation, nail pops, and incomplete caulking are common. An independent inspector at your PDI typically documents 30–80 items the builder is contractually required to fix. Missing that window means paying out of pocket for corrections after your warranty expires." },
      { q: "When is the best time to inspect?", a: "There are three critical windows for new home inspection in {city}. First: before your PDI, so your independent inspector attends alongside you and the builder's rep, documenting deficiencies on the official form. Second: the 30-day form deadline, which is your first post-possession claim window for items that were missed or have emerged. Third: the 1-year anniversary form, your final opportunity to submit workmanship and material claims before the second-year envelope and mechanical warranty window opens. Each window is time-sensitive and non-negotiable under Ontario's Tarion program." },
      { q: "What is Tarion warranty?", a: "Tarion administers Ontario's mandatory new home warranty program, which applies to all new homes built by registered builders in {city} and across the province. Coverage includes: 1 year on workmanship and materials; 2 years on electrical, plumbing, heating, water penetration, and building envelope defects; and 7 years on major structural defects. Tarion also provides deposit protection up to $60,000. Claims must be submitted in writing within the correct warranty window — items missed at each deadline become the homeowner's financial responsibility. Our inspectors help you identify and document every warranted deficiency before each submission window closes." },
      { q: "What deficiencies do you commonly find in new {city} builds?", a: "The most frequent deficiencies our inspectors document in new {city} homes include: negative grading that drains toward the foundation (a precursor to basement moisture problems), attic insulation coverage gaps along eaves and rim joists, HRV ductwork that is unbalanced or improperly connected, drywall nail pops and tape separation at wall-ceiling joints, window weatherstripping and hardware operation failures, exterior caulking gaps at penetrations, and garage-to-house fire separation deficiencies. HVAC commissioning issues — particularly improperly set furnaces and HRV fresh air intakes — are among the most consequential and frequently missed." },
    ],
    relatedServices: [
      { name: "Pre-Purchase Inspection", slug: "pre-purchase" },
      { name: "Thermal Imaging", slug: "thermal-imaging" },
      { name: "Air Quality Testing", slug: "air-quality" },
    ],
  },
  {
    slug: "commercial",
    name: "Commercial Building Inspection",
    shortName: "Commercial Inspection",
    price: "From $699",
    duration: "3–6 Hours",
    metaTitleTemplate: "Commercial Inspection {city} | Certified Inspector | ASADS",
    metaDescTemplate:
      "Commercial inspection in {city} for retail, office, industrial & multi-unit buildings. Certified inspector, CapEx report, same-day availability. Call (647) 801-9311.",
    heroTitle: "Commercial Inspection in {city}",
    whatWeCheck: [
      "Roof system & drainage",
      "Foundation & structural components",
      "HVAC — rooftop units, boilers & chillers",
      "Electrical service & distribution panels",
      "Plumbing supply & drain systems",
      "Fire protection & suppression systems",
      "Parking lot, loading docks & driveways",
      "Exterior cladding & windows",
      "ADA/AODA accessibility compliance observations",
      "Environmental concerns — visible mold & asbestos",
      "Life safety systems & emergency egress",
      "Capital expenditure forecasting (20-year)",
    ],
    whyItMatters:
      "Commercial inspection in {city} requires deep knowledge of rooftop HVAC units, three-phase electrical systems, commercial plumbing, and fire suppression — none of which appear in a standard home inspection. Buyers and investors in {city} need a certified commercial inspector who understands retail plazas, industrial warehouses, and multi-unit residential buildings, each with distinct risk profiles. Our commercial inspection reports include capital expenditure forecasting, immediate repair priorities, and compliance observations so you can negotiate with confidence and plan your budget accurately.",
    processSteps: [
      { title: "Scope the Property", body: "Share building size, age, and use type so we can allocate the right inspection time and resources." },
      { title: "Full Commercial Assessment", body: "Certified inspector reviews all accessible structural, mechanical, electrical, and life safety systems inside and out." },
      { title: "Detailed Report with CapEx", body: "Comprehensive findings with photos, priority ratings, and 20-year capital expenditure forecasting." },
      { title: "Due Diligence Support", body: "Report supports your purchase negotiation, financing approval, and insurance requirements." },
    ],
    faqs: [
      { q: "What does a commercial inspection in {city} include?", a: "Our commercial inspection in {city} is a comprehensive assessment of all major building systems: structural components and foundation, roofing and drainage, HVAC (including rooftop units, boilers, and chillers), three-phase electrical service and distribution panels, commercial plumbing, fire protection and suppression systems, parking lot and loading dock condition, exterior cladding, AODA accessibility compliance observations, and visible environmental concerns such as mold or suspected asbestos-containing materials. You receive a written report with photos, priority ratings, and a 20-year capital expenditure forecast — the documentation investors and lenders require." },
      { q: "Do you inspect multi-unit residential buildings in {city}?", a: "Yes. ASADS inspects duplexes, triplexes, fourplexes, and larger multi-unit residential properties throughout {city} and Ontario. Our multi-unit inspection covers each individual unit as well as all common areas, mechanical rooms, shared HVAC systems, electrical distribution, fire separation between units, egress compliance, and building envelope. Investors purchasing income properties in {city} rely on our CapEx reports to accurately project maintenance costs and plan capital reserves — essential for financing and underwriting decisions." },
      { q: "What types of commercial properties do you inspect?", a: "ASADS inspects a broad range of commercial properties in {city}: strip malls and retail plazas, office buildings (single-tenant and multi-tenant), light industrial and warehouse units, mixed-use residential-commercial buildings, auto repair facilities, restaurants, and multi-unit residential buildings. Each property type has distinct risk profiles — rooftop HVAC in retail plazas, three-phase electrical in industrial units, grease trap and exhaust systems in restaurants. Our inspectors have experience across all commercial property types common in {city} and the surrounding Ontario market." },
      { q: "How long does a commercial inspection take?", a: "Most commercial inspections in {city} take 3–6 hours. A small retail unit or standalone building under 5,000 sq ft typically runs 3 hours. A retail plaza, office building, or industrial unit in the 10,000–30,000 sq ft range requires 4–6 hours. Properties over 30,000 sq ft or those with complex mechanical, fire suppression, or environmental systems may require a second visit or a second inspector. We scope every commercial inspection individually — contact us with your property details and we will provide an accurate time and fee estimate." },
      { q: "Do you provide environmental assessments with commercial inspections?", a: "Our commercial inspection includes visual identification of environmental concerns — suspect asbestos-containing materials, mold indicators, and visible contamination — documented in the report. For regulatory compliance prior to renovation or demolition of a {city} building, we also offer a standalone Designated Substance Survey (DSS) under O.Reg 278/05 covering all 11 Ontario designated substances. Full Phase I and Phase II Environmental Site Assessments (ESA) can be coordinated as add-ons. Contact us to discuss the appropriate environmental scope for your {city} commercial transaction." },
      { q: "How much does a commercial inspection cost in {city}?", a: "Commercial inspection pricing in {city} starts from $699 for a small standalone building or retail unit. Mid-size buildings in the 5,000–20,000 sq ft range typically run $900–$1,500. Larger commercial properties, multi-unit residential buildings, and complex industrial facilities are quoted individually based on size, systems, and scope. Every commercial inspection includes a 20-year capital expenditure forecast and a full written report. Call (647) 801-9311 or submit an inquiry online — we typically provide a custom quote within a few business hours." },
    ],
    relatedServices: [
      { name: "Asbestos Testing", slug: "asbestos-testing" },
      { name: "Mold Inspection", slug: "mold-inspection" },
      { name: "Air Quality Testing", slug: "air-quality" },
      { name: "Thermal Imaging", slug: "thermal-imaging" },
    ],
  },
  {
    slug: "thermal-imaging",
    name: "Thermal Imaging Inspection",
    shortName: "Thermal Imaging",
    price: "From $199",
    duration: "Add-On or 1–2 Hours Standalone",
    metaTitleTemplate: "Thermographic & Thermal Imaging {city} | Infrared | ASADS",
    metaDescTemplate:
      "Certified thermographic inspection in {city}. FLIR infrared finds hidden moisture, insulation gaps & electrical faults. From $199. Same-day. (647) 801-9311.",
    heroTitle: "Thermographic & Thermal Imaging Inspection in {city}",
    whatWeCheck: [
      "Hidden moisture behind walls & ceilings",
      "Missing or insufficient insulation",
      "Electrical hotspots & overloaded circuits",
      "HVAC ductwork leaks & cold air infiltration",
      "Radiant heat system performance",
      "Window & door air leakage",
      "Roof membrane moisture retention",
      "Foundation moisture intrusion pathways",
      "Plumbing leak signatures",
      "Pest entry point heat signatures",
    ],
    whyItMatters:
      "A standard home inspection is limited to what the inspector can see with their eyes. Thermal imaging in {city} removes that limitation. Our FLIR infrared cameras detect temperature differentials across walls, ceilings, floors, and electrical panels — revealing moisture intrusion, insulation voids, and electrical hotspots that are completely invisible to the naked eye. In {city}'s older housing stock, hidden moisture behind finished basement walls is one of the most costly surprises a buyer can face. Active water intrusion behind drywall shows as a cold anomaly on the thermal camera weeks before it becomes a visible stain or mold colony. Missing attic insulation — common in {city} homes that have had roof work or additions — shows as heat loss along rafter bays. Electrical hotspots on breakers and connections are safety hazards that thermal imaging catches before they become fires. For optimal results, there should be a 10°C or greater temperature differential between inside and outside — making {city}'s winters ideal for thermal scanning. Thermal imaging is available as an add-on to any ASADS home inspection or as a standalone service for homeowners concerned about specific areas.",
    processSteps: [
      { title: "Condition Requirements", body: "For best results, there should be a 10°C+ temperature differential between inside and outside. Best done in winter or peak summer." },
      { title: "Full Infrared Scan", body: "Inspector scans all accessible walls, ceilings, floors, and electrical panels with a calibrated FLIR camera." },
      { title: "Anomaly Investigation", body: "Thermal anomalies are cross-referenced with moisture meter readings to confirm wet vs. dry cold spots." },
      { title: "Annotated Report", body: "Thermal images are included in the report with colour-calibrated annotations identifying each finding." },
    ],
    faqs: [
      { q: "Is thermal imaging worth it in {city}?", a: "Yes — particularly in {city}'s older housing stock where finished basements, multiple renovations, and decades of moisture exposure create ideal conditions for hidden deficiencies. Thermal imaging regularly identifies active moisture intrusion behind finished walls before it becomes visible mold, missing or damaged attic insulation that drives up heating costs, and electrical hotspots on aging panels that pose a fire risk. A hidden water intrusion that costs $200 to find with thermal imaging can cost $15,000–$40,000 to remediate if left undetected through several more freeze-thaw cycles in Ontario's climate." },
      { q: "Can thermal imaging see through walls?", a: "No — thermal imaging does not see through solid objects. What it detects are surface temperature differentials: areas of a wall or ceiling that are warmer or cooler than surrounding surfaces, indicating differences in what lies behind them. A cold wet spot behind drywall shows cooler than dry drywall. A missing insulation bay shows as heat loss compared to insulated bays on either side. An overloaded electrical connection shows warmer than surrounding components. Our inspectors cross-reference all thermal anomalies with calibrated moisture meters to confirm findings before including them in the report." },
      { q: "When should thermal imaging be done?", a: "For optimal results in {city}, there must be at least a 10°C temperature differential between interior and exterior. Ontario's winters are ideal — when the furnace is running and outdoor temperatures are well below zero, even small insulation voids and moisture anomalies show clearly on the camera. Summer with air conditioning running also works if the differential is sufficient. Spring and fall can be marginal if temperatures are mild. We assess conditions at booking and advise if rescheduling would produce significantly better results for your specific scan." },
      { q: "Do you include thermal imaging in a home inspection?", a: "Thermal imaging is available as an add-on to any ASADS home inspection in {city} for $199, or as a standalone service starting at $199 for existing homeowners who want to assess specific concerns — persistent cold spots, suspected roof leaks, unexplained moisture odours, or aging electrical panels. Adding thermal imaging to your pre-purchase or pre-listing inspection is the most cost-effective approach, since the inspector is already on site. Standalone thermal scans are available for homeowners who want a targeted assessment without a full inspection." },
    ],
    relatedServices: [
      { name: "Pre-Purchase Inspection", slug: "pre-purchase" },
      { name: "Mold Inspection", slug: "mold-inspection" },
      { name: "Air Quality Testing", slug: "air-quality" },
    ],
  },
  {
    slug: "mold-inspection",
    name: "Mold Inspection & Testing",
    shortName: "Mold Inspection",
    price: "From $299",
    duration: "2–3 Hours + Lab Analysis",
    metaTitleTemplate: "Mold Inspection {city} | AIHA Lab Testing | ASADS",
    metaDescTemplate:
      "Mold inspection in {city} from $450. EMSL Canada accredited lab. Air sampling, black mold ID, AIHA-accredited lab results. Independent inspector — we don't do remediation.",
    heroTitle: "Mold Inspection & Testing in {city}",
    whatWeCheck: [
      "Airborne spore count — indoor vs. outdoor baseline",
      "Toxic species identification (Stachybotrys, Aspergillus)",
      "Hidden wall & ceiling moisture",
      "HVAC ductwork contamination",
      "Sump pit & floor drain mold",
      "Attic insulation & sheathing mold",
      "Basement foundation efflorescence",
      "Window condensation & seal analysis",
      "Surface swab & tape-lift sampling",
      "Post-remediation clearance testing",
    ],
    whyItMatters:
      "When you search for mold inspection in {city}, most results are mold removal companies — businesses with a direct financial incentive to find mold and quote you remediation. ASADS is different. We are an independent mold inspection and testing service. We do not do remediation. We never will. That independence means our assessment is completely unbiased: if the lab results come back clean, we tell you that. If elevated spore counts or toxic species are identified, we provide a written remediation scope of work that you can send to any contractor for competitive quotes — no upselling, no pressure. {city} homes — particularly those with finished basements, older HVAC systems, or previous water damage — are at elevated mold risk due to Ontario's freeze-thaw cycles and the seasonal humidity changes that drive condensation inside wall cavities. Our AIHA-accredited lab testing identifies both airborne spore concentration and species using Spore Trap or PCR/DNA analysis, so you know exactly what you are dealing with and whether it poses a health risk. For real estate transactions, insurers, courts, and remediation contractors, our independent report carries the credibility that a remediation company's own assessment cannot.",
    processSteps: [
      { title: "Visual Assessment & Moisture Mapping", body: "FLIR thermal camera and calibrated moisture meters locate hidden wet areas without opening walls." },
      { title: "Air Cassette Sampling", body: "Calibrated pump draws air through cassette filters. Indoor samples are taken alongside outdoor control samples." },
      { title: "AIHA-Accredited Lab Analysis", body: "Samples analyzed using Spore Trap or PCR/DNA method. Results in 24–72 hours." },
      { title: "Written Report & Remediation Scope", body: "If elevated, we provide a written remediation scope of work for contractor tender." },
    ],
    faqs: [
      { q: "How much does mold testing cost in {city}?", a: "Mold inspection in {city} is $450 for the on-site assessment with thermal imaging and moisture mapping, and air sampling is added at $350 plus $150 per air cassette sample with AIHA-accredited lab analysis. A full-home mold assessment with thermal imaging, moisture mapping and three room air samples runs from $1,250. Post-remediation clearance testing — confirming that remediation was successful — is quoted based on the size of the remediated area and the number of samples needed. Considering that professional mold remediation in {city} typically costs $2,000–$15,000 depending on scope, the testing cost is negligible relative to what it confirms or rules out." },
      { q: "How do I know if I have mold?", a: "The most common indicators of a mold problem in a {city} home are: a persistent musty or earthy odour, especially in basements, bathrooms, or after HVAC runs; visible discolouration on walls, ceilings, or around windows; unexplained respiratory symptoms, persistent coughing, or worsening allergies in occupants; and a history of water damage or flooding. However, mold colonies frequently establish behind finished walls, in attic sheathing, or in HVAC ductwork where visual signs are absent. Air sampling is the only reliable method to detect and quantify mold when the source is hidden." },
      { q: "Do you do mold remediation?", a: "No — and that independence is deliberate and important. ASADS is a mold inspection and testing service only. We do not perform remediation and have no financial relationship with any remediation contractor. This means our assessment is completely unbiased: if your {city} home tests clean, we tell you that clearly. If elevated spore counts or toxic species are identified, we provide a written remediation scope of work that you can send to any contractor for competitive quotes. Our independent reports are accepted by insurance companies, landlord-tenant tribunals, real estate lawyers, and remediation companies." },
      { q: "What is black mold?", a: "Black mold typically refers to Stachybotrys chartarum, a species that produces mycotoxins linked to serious respiratory and neurological health effects under chronic high-dose exposure. Critically, not all dark or black-coloured mold growth is Stachybotrys — many common mold species appear dark or black, and Stachybotrys itself requires very specific chronically wet conditions to establish. Visual identification is unreliable. Our AIHA-accredited PCR/DNA testing definitively identifies mold species present in your {city} home, so you are not making remediation decisions based on assumptions. If Stachybotrys is confirmed, we provide a scope of work and remediation protocol consistent with Health Canada guidelines." },
    ],
    relatedServices: [
      { name: "Air Quality Testing", slug: "air-quality" },
      { name: "Thermal Imaging", slug: "thermal-imaging" },
      { name: "Pre-Purchase Inspection", slug: "pre-purchase" },
      { name: "Asbestos Testing", slug: "asbestos-testing" },
    ],
  },
  {
    slug: "asbestos-testing",
    name: "Asbestos Testing",
    shortName: "Asbestos Testing",
    price: "From $299",
    duration: "1–2 Hours + Lab Analysis",
    metaTitleTemplate: "Asbestos Testing {city} | O.Reg 278/05 | ASADS",
    metaDescTemplate:
      "Asbestos testing in {city}: $350 visit + $110/sample, EMSL Canada lab. Bulk sampling, accredited lab, O.Reg 278/05 report. Pre-1990 homes & commercial. Call (647) 801-9311.",
    heroTitle: "Asbestos Testing in {city}",
    whatWeCheck: [
      "Textured ceiling materials (stipple/popcorn)",
      "Vinyl floor tiles & sheet flooring adhesive",
      "Pipe & duct insulation wrapping",
      "Drywall joint compound (pre-1980)",
      "Roofing felt & shingles",
      "Vermiculite attic insulation",
      "Boiler & furnace insulation",
      "Exterior siding (transite/cement board)",
      "Ceiling tiles (pre-1990)",
      "Window glazing compound",
    ],
    whyItMatters:
      "Asbestos-containing materials (ACM) are found in the majority of Ontario homes built before 1990. In {city}, pre-war bungalows and post-war split-levels frequently contain multiple ACM types including stipple ceilings, vinyl floor tiles, pipe wrap insulation, and drywall compound. Disturbing any of these materials during renovation without prior asbestos testing and O.Reg 278/05 compliance exposes workers and occupants to serious long-term health risk and significant legal liability. Our accredited asbestos testing service in {city} provides the written documentation you need to renovate safely, satisfy your insurer, and meet Ontario's regulatory requirements.",
    processSteps: [
      { title: "Identify Suspect Materials", body: "Inspector visually identifies materials likely to contain asbestos based on construction era and type." },
      { title: "Bulk Sampling", body: "Small samples are carefully collected using proper containment procedures to prevent fibre release." },
      { title: "Accredited Lab Analysis", body: "Samples sent to accredited laboratory for PLM (Polarized Light Microscopy) analysis. Results in 3–5 business days." },
      { title: "Written Report & Compliance", body: "Report documents ACM presence, fibre type, percentage, and O.Reg 278/05 compliance requirements." },
    ],
    faqs: [
      { q: "Does my {city} home have asbestos?", a: "If your {city} home was built before 1990, there is a high probability that at least some asbestos-containing materials (ACM) are present. Homes built before 1980 commonly contain multiple ACM types: stipple (popcorn) ceilings, vinyl floor tiles and their adhesive, pipe and duct wrap insulation, drywall joint compound, and potentially vermiculite attic insulation. Homes from the 1980s may have asbestos in roofing and exterior cement board. There is no reliable way to identify asbestos by appearance — laboratory PLM analysis of a bulk sample is the only confirmation. Our inspectors identify all suspect materials during the site visit and collect samples under proper containment procedures." },
      { q: "Is asbestos dangerous in a {city} home?", a: "Asbestos fibres are hazardous when they become airborne and are inhaled — a process called friability. Intact, undamaged ACM that is not being disturbed poses minimal ongoing risk and is generally acceptable to leave in place with monitoring. The danger arises during renovation: sanding stipple ceilings, cutting vinyl tile, demolishing drywall, or disturbing pipe wrap releases microscopic chrysotile or amphibole fibres that cause mesothelioma, lung cancer, and asbestosis with long-term exposure. Ontario's O.Reg 278/05 exists precisely to control this risk. Testing before any renovation in a pre-1990 {city} home is essential, legally required for commercial work, and strongly advisable for residential projects." },
      { q: "What is O.Reg 278/05 and does it apply in {city}?", a: "Ontario Regulation 278/05 (Designated Substance — Asbestos on Construction Projects and in Buildings and Repair Operations) is the provincial regulation governing all asbestos-related work in Ontario, including {city}. It applies to any construction project where asbestos may be disturbed. O.Reg 278/05 requires: a written asbestos survey or Type 1/2/3 classification before disturbance; specific worker training; designated control methods based on asbestos type and quantity; and disposal procedures. Non-compliance exposes owners, contractors, and project managers to Ministry of Labour stop-work orders, significant fines under OHSA, and potential personal liability. Our O.Reg 278/05-compliant reports provide the documentation required to proceed lawfully." },
      { q: "How much does asbestos testing cost in {city}?", a: "Asbestos testing in {city} is $350 for the on-site inspection, identification of suspect materials and bulk sample collection under proper containment procedures, plus $110 for each sample analyzed by a PLM accredited lab (plus HST). Properties with multiple suspect materials — common in pre-1980 {city} homes with stipple ceilings, vinyl tile, and pipe wrap — may require additional samples, with each additional material tested at an incremental cost. We provide a scope and fee estimate before booking based on your home's age and the renovation work planned. Rush 24-hour lab processing is available for time-sensitive real estate transactions." },
      { q: "How long does asbestos testing take in {city}?", a: "The on-site inspection and bulk sampling in {city} takes 1–2 hours depending on the number of suspect materials and property size. Samples are submitted to an accredited laboratory immediately after collection. Standard PLM analysis returns results within 3–5 business days. Rush 24-hour laboratory processing is available for time-sensitive real estate transactions or renovation start deadlines — contact us when booking to arrange rush turnaround. Results are delivered in a written report documenting each material's asbestos content, fibre type, and percentage by PLM analysis." },
      { q: "Do I need asbestos testing before renovating in {city}?", a: "For commercial and institutional properties in {city}, asbestos testing before renovation or demolition is legally required under O.Reg 278/05 and Ontario's OHSA. For residential properties, there is no explicit legal requirement forcing homeowners to test — but any contractor you hire is governed by OHSA obligations, and hiring workers to disturb ACM without disclosing its presence exposes you to liability. Practically speaking, no reputable renovation contractor in {city} will disturb suspect materials in a pre-1990 home without prior testing documentation. Testing protects your workers, your family, and your legal standing." },
    ],
    relatedServices: [
      { name: "Mold Inspection", slug: "mold-inspection" },
      { name: "Air Quality Testing", slug: "air-quality" },
      { name: "Pre-Purchase Inspection", slug: "pre-purchase" },
      { name: "Commercial Inspection", slug: "commercial" },
    ],
  },
  {
    slug: "well-water-testing",
    name: "Well Water Testing",
    shortName: "Well Water Testing",
    price: "From $199",
    duration: "Sampling + 5–10 Day Lab Turnaround",
    metaTitleTemplate: "Well Water Testing {city} | E.coli & Bacteria | ASADS",
    metaDescTemplate:
      "MOH-certified well water testing in {city} from $199. E.coli, bacteria, nitrates & arsenic. Sterile kit, accredited lab results. Call (647) 801-9311.",
    heroTitle: "Well Water Testing in {city}",
    whatWeCheck: [
      "E. coli & coliform bacteria",
      "Nitrates & nitrites",
      "Arsenic & heavy metals",
      "pH & hardness",
      "Sodium & chloride",
      "Iron & manganese",
      "Turbidity",
      "Total dissolved solids",
      "Well casing & cap condition (visual)",
      "Pressure tank & pump system (visual)",
    ],
    whyItMatters:
      "Unlike municipal water systems in {city}, private wells receive no ongoing testing or treatment from the government. The responsibility for water quality falls entirely on the property owner — which means that without regular testing, contamination from bacteria, nitrates, arsenic, or other sources can go undetected for years. {city}'s rural fringe and surrounding Ontario counties have a significant number of properties served by private drilled or dug wells. Agricultural areas bring risks from nitrate runoff and coliform bacteria from nearby livestock operations. Shallow dug wells are particularly vulnerable to seasonal contamination after heavy rainfall or snowmelt. Ontario's geological formations in some regions contribute naturally elevated levels of arsenic, uranium, and hardness minerals that are not apparent from taste or appearance. The Ministry of Health (MOH) recommends testing private wells for bacteria at least twice per year and for chemical parameters every three to five years. Most Ontario lenders and real estate lawyers require current well water test results for any property with a private well as a condition of financing and closing. ASADS provides MOH-approved sterile sample collection, submission to a certified laboratory, and a plain-language written report interpreting results against Ontario Drinking Water Standards.",
    processSteps: [
      { title: "Sterile Sample Kit", body: "We provide MOH-approved sterile sample bottles with collection instructions." },
      { title: "Sample Collection", body: "Samples are collected from the tap after proper flushing as per MOH protocol." },
      { title: "Accredited Lab Analysis", body: "Samples are submitted to a MOH-certified laboratory for full panel analysis." },
      { title: "Written Results", body: "Lab results with plain-language interpretation and any recommended treatment options." },
    ],
    faqs: [
      { q: "How often should I test my well in {city}?", a: "Ontario's Ministry of Health (MOH) recommends testing private wells for bacteria — specifically E. coli and total coliform — at least twice per year, with spring and fall being the highest-risk periods due to snowmelt runoff and seasonal groundwater fluctuation. Chemical parameters such as arsenic, nitrates, sodium, hardness, and iron should be tested every 3–5 years, or immediately following any change in water taste, odour, or appearance; after nearby agricultural activity or spills; after a period of flooding; or after any well maintenance or pump work. Annual testing is advisable for wells near agricultural operations or septic systems." },
      { q: "What contaminants are most common in {city} wells?", a: "In the rural and semi-rural areas served by private wells around {city} and across Ontario, the most common water quality concerns are: total coliform bacteria and E. coli from proximity to septic systems or agricultural runoff; nitrates from fertilizer application and manure — particularly dangerous for infants under six months; naturally occurring arsenic from Ontario's geological formations, which has no taste or odour; iron and manganese causing staining and taste issues; and hardness from calcium and magnesium. Some Ontario regions also have elevated uranium and sodium in bedrock-sourced drilled wells. Our full panel addresses all of these parameters." },
      { q: "Is well water testing required when buying a property?", a: "Yes — for any property with a private well in {city} or elsewhere in Ontario, most mortgage lenders and virtually all real estate lawyers require current well water test results satisfying Ontario Drinking Water Standards before financing and closing can proceed. A 'current' test is typically interpreted as less than 30–90 days old depending on the lender. The potability report must come from a MOH-accredited laboratory. ASADS provides MOH-compliant sample collection and accredited lab submission, with the written report formatted to satisfy lender and lawyer requirements for your {city} property transaction." },
      { q: "What if my water tests positive?", a: "A positive or above-guideline test result does not necessarily mean the property is unmarketable — it means a treatment solution is required. For bacterial contamination (E. coli or coliform), UV disinfection systems and shock chlorination of the well are first-line responses. For nitrates, reverse osmosis or blended water systems are effective. For arsenic, reverse osmosis is the most reliable point-of-use treatment. For iron and hardness, water softeners and iron filters are standard. For active contamination events such as flooding or nearby spill, the well may need professional cleaning and disinfection. ASADS provides a written interpretation of your results and guidance on appropriate treatment options for your specific {city} property." },
    ],
    relatedServices: [
      { name: "Pre-Purchase Inspection", slug: "pre-purchase" },
      { name: "Air Quality Testing", slug: "air-quality" },
      { name: "Mold Inspection", slug: "mold-inspection" },
    ],
  },
  {
    slug: "lead-paint-testing",
    name: "Lead Paint Testing",
    shortName: "Lead Paint Testing",
    price: "From $299 + lab",
    duration: "1–2 Hours",
    metaTitleTemplate: "Lead Paint Testing {city} | Lab-Tested | ASADS",
    metaDescTemplate:
      "Lead paint testing in {city}. Paint samples analyzed by an accredited lab, written report. Pre-1980 homes & renovations. Call (647) 801-9311.",
    heroTitle: "Lead Paint Testing in {city}",
    whatWeCheck: [
      "All painted surfaces — walls, ceilings, trim",
      "Window sills & friction surfaces (highest risk)",
      "Doors & door frames",
      "Exterior siding & trim",
      "Stair railings & banisters",
      "Painted metal surfaces (pipes, radiators)",
      "Garage & outbuilding surfaces",
      "On-site swab screening",
      "Chip sampling for lab confirmation",
      "Risk assessment for disturbance during renovation",
    ],
    whyItMatters:
      "Lead paint is present in the majority of {city} homes built before 1978, and in significant numbers of homes built through the 1980s on exterior surfaces. {city}'s older residential neighbourhoods — including many post-war bungalows, wartime housing, and Victorian-era homes — contain multiple layers of lead-based paint on interior trim, window sills, doors, and exterior siding. The risk is not from lead paint that is intact and undisturbed. The risk is from deteriorating surfaces and, most critically, from renovation work that generates lead dust. Sanding, cutting, grinding, or demolishing painted surfaces in a pre-1978 {city} home without prior testing exposes workers and occupants — particularly children under six and pregnant women — to lead dust concentrations that cause irreversible neurological damage. Even low-level chronic lead exposure produces measurable cognitive effects in children. Ontario contractors working on suspect surfaces have obligations under occupational health regulations to control lead dust exposure. Property owners who hire contractors without warning them of known or suspected lead paint face potential liability. Our lead paint testing in {city} uses on-site swab screening and lab-analyzed paint chip samples to identify lead-containing surfaces, assesses their condition and disturbance risk, and provides a written report that satisfies regulatory requirements and protects everyone involved in your renovation project.",
    processSteps: [
      { title: "On-Site Screening", body: "Swab screening on site helps identify which painted surfaces to sample." },
      { title: "Chip Sampling", body: "Small paint chip samples are taken through all paint layers and sent to an accredited lab." },
      { title: "Risk Assessment", body: "Inspector assesses condition of lead-containing surfaces and disturbance risk during planned renovations." },
      { title: "Written Report", body: "Report identifies all positive surfaces, condition rating, and safe work practice recommendations." },
    ],
    faqs: [
      { q: "Does my {city} home have lead paint?", a: "If your {city} home was built before 1978, there is a high probability that lead-based paint is present on some surfaces. Interior trim, window sills and frames, doors and door frames, and stair railings are the highest-risk locations, as these surfaces received the most paint coats over decades and are also friction surfaces where paint deteriorates. Exterior siding and trim on pre-1978 homes also commonly contain lead paint. Homes built between 1978 and 1990 may still contain lead on exterior surfaces, as use phased out gradually. There is no reliable way to identify lead paint visually — paint chip sampling with lab analysis is the reliable way to confirm it." },
      { q: "Is lead paint dangerous if it's intact?", a: "Intact lead paint in good condition — well-adhered, unpainted-over, and undisturbed — poses minimal ongoing risk in a {city} home. The hazard arises in two scenarios: deteriorating paint that chips, flakes, or chalks, which creates ingestion risk for young children; and disturbance during renovation — sanding, cutting, scraping, or demolishing lead-painted surfaces generates fine lead dust particles that are easily inhaled and cause irreversible neurological damage, particularly in children under six and pregnant women. Even brief renovation exposures without proper containment can generate lead dust concentrations many times above occupational exposure limits. Testing before any renovation work is the essential first step." },
      { q: "Is lead paint testing required before renovation?", a: "For commercial and institutional properties in {city}, lead paint testing and disclosure to workers before renovation is required under Ontario's OHSA and the Construction Regulation. For residential properties, there is no homeowner-specific legal mandate — but under OHSA, any contractor working on a pre-1978 {city} home has occupational health obligations to assess and control lead dust exposure. Most professional renovation contractors in {city} will require prior testing before sanding or demolishing painted surfaces in older homes. Failing to disclose known or suspected lead paint to workers also creates personal liability for property owners. Testing is the responsible and protective step." },
      { q: "How is lead paint tested?", a: "ASADS uses on-site swab screening to help choose surfaces, then takes small paint chip samples through all the paint layers and sends them to an accredited laboratory. The lab measures the lead content of each sample, and the report lists every sampled surface with its result and recommendations for safe handling during renovation. We do not offer XRF scanning; for a room-by-room XRF survey, an environmental consulting firm is the better fit." },
    ],
    relatedServices: [
      { name: "Asbestos Testing", slug: "asbestos-testing" },
      { name: "Air Quality Testing", slug: "air-quality" },
      { name: "Mold Inspection", slug: "mold-inspection" },
      { name: "Pre-Purchase Inspection", slug: "pre-purchase" },
    ],
  },
  {
    slug: "air-quality",
    name: "Air Quality Testing",
    shortName: "Air Quality Testing",
    price: "From $299",
    duration: "2–3 Hours",
    metaTitleTemplate: "Air Quality Testing {city} | VOCs & Allergens | ASADS",
    metaDescTemplate:
      "Indoor air quality testing in {city}. VOCs, particulates, CO2 & allergens. AIHA-accredited lab. Residential & commercial from $299. Call (647) 801-9311.",
    heroTitle: "Air Quality Testing in {city}",
    whatWeCheck: [
      "Volatile Organic Compounds (VOCs)",
      "Airborne particulate matter (PM2.5 & PM10)",
      "Carbon dioxide (CO2) concentration",
      "Carbon monoxide (CO)",
      "Formaldehyde",
      "Mold spore concentration",
      "Allergens — dust mite, pet dander",
      "Humidity & temperature mapping",
      "HVAC filtration effectiveness",
    ],
    whyItMatters:
      "Health Canada research consistently shows that indoor air in Canadian homes is often two to five times more polluted than outdoor air — and {city} residents spend approximately 90% of their time indoors. The sources are numerous: volatile organic compounds (VOCs) off-gassing from new flooring, cabinetry, and paint; carbon dioxide buildup from inadequate ventilation in airtight modern homes; mold spores from hidden moisture; formaldehyde from engineered wood products; and allergens from pets, dust mites, and HVAC systems that have not been serviced. Symptoms like persistent headaches, fatigue, respiratory irritation, and unexplained allergic reactions in a {city} home often have an indoor air quality cause that is not diagnosed without testing. New construction and recently renovated {city} homes have particularly high VOC concentrations in the first year after completion. Older {city} homes with aging HVAC systems or inadequate heat recovery ventilators (HRVs) frequently have elevated CO2 and humidity levels that degrade sleep quality and cognitive function. Our AIHA-accredited laboratory analysis provides certified results against Health Canada, ASHRAE, and WHO indoor air quality guidelines — giving you objective data for health assessments, real estate disclosures, landlord-tenant disputes, and insurance claims.",
    processSteps: [
      { title: "Pre-Test Assessment", body: "Inspector reviews HVAC system, ventilation rates, and visible moisture concerns before sampling." },
      { title: "Air Sampling", body: "Calibrated pumps and passive samplers collect air quality data from key areas of the home." },
      { title: "Accredited Lab Analysis", body: "Samples are analyzed by an AIHA-accredited laboratory. Results in 3–5 business days." },
      { title: "Health-Focused Report", body: "Report compares findings to Health Canada, ASHRAE, and WHO indoor air quality guidelines." },
    ],
    faqs: [
      { q: "When should I get an air quality test in {city}?", a: "Air quality testing in {city} is recommended in several situations: after any renovation involving new flooring, cabinetry, paint, or adhesives (peak VOC off-gassing occurs in the first 6–12 months); when occupants experience unexplained persistent headaches, fatigue, respiratory irritation, or worsening allergies; when moving into a newly constructed or recently renovated {city} home; when an older home has aging HVAC or an HRV that has not been serviced; before or after mold remediation; for landlord-tenant disputes involving indoor air quality complaints; or as a baseline health assessment for families with young children or respiratory conditions." },
      { q: "What are VOCs?", a: "Volatile organic compounds (VOCs) are carbon-based gases emitted at room temperature from a wide range of building materials and household products: paints, varnishes, and lacquers; flooring adhesives and laminate products; new engineered wood furniture and cabinetry; cleaning products; air fresheners; and carpets. In newly constructed or recently renovated {city} homes, total VOC concentrations can be 10 times higher than outdoor air. Formaldehyde — a specific VOC of particular health concern — is emitted by pressed wood products, insulation, and certain textiles. Chronic exposure to elevated VOCs causes respiratory irritation, headaches, dizziness, and has been linked to longer-term health effects in sensitive populations. Our AIHA-accredited laboratory identifies individual VOC compounds and compares them against Health Canada and ASHRAE guidelines." },
      { q: "Does air quality testing detect mold?", a: "Yes — our air quality panel includes airborne mold spore concentration as a measured parameter. The result gives you a total spore count compared against an outdoor control sample, which identifies whether indoor spore levels are elevated relative to the ambient outdoor baseline. However, general air quality testing does not provide species-level identification of mold types. If your results show elevated spore counts, or if you have specific concerns about toxic species like Stachybotrys or Aspergillus, our dedicated mold inspection service uses AIHA-accredited spore trap or PCR/DNA analysis for definitive species identification — the appropriate next step for remediation planning or health assessments in {city}." },
      { q: "How much does air quality testing cost in {city}?", a: "Residential air quality testing in {city} is $350 for the visit plus $150 per air sample, with at least one indoor and one outdoor sample (from $650), for a standard panel covering VOCs, formaldehyde, particulate matter, CO2, carbon monoxide, mold spore concentration, and humidity mapping. Comprehensive multi-room testing packages for larger {city} homes or specific renovation-related concerns run $399–$549. Commercial and multi-unit building air quality assessments are quoted individually based on building size and scope. Results are delivered with AIHA-accredited lab analysis and a written report benchmarking each result against Health Canada, ASHRAE, and WHO indoor air quality guidelines." },
    ],
    relatedServices: [
      { name: "Mold Inspection", slug: "mold-inspection" },
      { name: "Asbestos Testing", slug: "asbestos-testing" },
      { name: "Thermal Imaging", slug: "thermal-imaging" },
    ],
  },
  {
    slug: "designated-substance-survey",
    name: "Designated Substance Survey",
    shortName: "Designated Substance Survey",
    price: "From $399",
    duration: "2–4 Hours + Lab Analysis",
    metaTitleTemplate: "Designated Substance Survey {city} | O.Reg 278/05 | ASADS",
    metaDescTemplate:
      "Certified Designated Substance Survey in {city}. O.Reg 278/05 compliant. Asbestos, lead, mercury & all 11 substances. Required before renovation or demolition. From $399.",
    heroTitle: "Designated Substance Survey in {city}",
    whatWeCheck: [
      "Asbestos-containing materials (ACM)",
      "Lead-based paint & lead piping",
      "Mercury in thermostats & switches",
      "Silica in concrete, mortar & tile",
      "Designated biological agents",
      "Isocyanates in spray foam insulation",
      "Arsenic & heavy metal coatings",
      "Vermiculite attic insulation",
      "Transite (asbestos cement) siding & pipe",
      "All 11 Ontario OHSA designated substances",
      "Written O.Reg 278/05 compliant report",
      "Abatement contractor scope document",
    ],
    whyItMatters:
      "Ontario's Occupational Health and Safety Act (OHSA) requires a Designated Substance Survey before any renovation, demolition, or construction work that may disturb hazardous materials in {city}. Failure to conduct a DSS before disturbing designated substances exposes the property owner, contractor, and project manager to significant fines, stop-work orders, and personal liability. Our certified DSS in {city} covers all 11 Ontario designated substances in a single inspection, providing the legally compliant documentation required to proceed with renovation or demolition safely.",
    processSteps: [
      { title: "Site Review & Scoping", body: "Inspector reviews building age, use history, and renovation scope to identify all areas requiring assessment for each of the 11 designated substances." },
      { title: "Visual Survey & Sampling", body: "Systematic identification and bulk sampling of all suspect materials. Samples collected under controlled conditions to prevent fibre or dust release." },
      { title: "Accredited Lab Analysis", body: "All samples submitted to a CFIA-accredited laboratory for PLM analysis, ICP metals testing, and other substance-specific analytical methods." },
      { title: "Written O.Reg 278/05 Report", body: "Full written report documenting all findings by material type, location, and concentration — formatted for contractor tender and regulatory compliance." },
    ],
    faqs: [
      { q: "When is a Designated Substance Survey required in {city}?", a: "Under Ontario's Occupational Health and Safety Act (OHSA), a Designated Substance Survey is legally required before any construction project — including renovation, alteration, demolition, or repair work — that may disturb designated substances in a {city} building. This obligation applies to all building types: commercial, industrial, institutional, and residential where workers are involved. A property owner who hires workers to renovate a pre-1990 {city} building without first conducting a DSS is in direct violation of OHSA obligations. The requirement applies regardless of project size — even replacing drywall or stripping floors in an older building triggers the DSS requirement if designated substances may be present." },
      { q: "What substances are covered in a DSS?", a: "Ontario's OHSA designates 11 substances that require specific controls when workers may be exposed: asbestos, lead, mercury, silica, acrylonitrile, arsenic, benzene, coke oven emissions, isocyanates, designated biological agents, and vinyl chloride. In {city} pre-1990 buildings, the most commonly found designated substances are asbestos (in multiple material types), lead (in paint and plumbing), mercury (in thermostats, switches, and fluorescent lighting ballasts), and silica (in concrete, masonry, and tile). Our survey assesses all 11 substances systematically, with sampling protocols appropriate to each material type, and delivers a single O.Reg 278/05-compliant report covering the complete scope." },
      { q: "Who needs a Designated Substance Survey?", a: "Under Ontario's OHSA, the obligation to conduct a DSS before construction or renovation work in {city} falls on the constructor (general contractor) and the owner of the property, both of whom have independent legal obligations. Project managers, renovation companies, and subcontractors all share exposure if a DSS was not conducted before work begins. Owner-operators of commercial, industrial, and institutional buildings have the broadest obligations and are most frequently the subject of Ministry of Labour inspections and enforcement. Residential property owners hiring workers for significant renovations of pre-1990 {city} homes are also subject to OHSA obligations as workplace owners." },
      { q: "How much does a Designated Substance Survey cost in {city}?", a: "Designated Substance Survey pricing in {city} starts from $399 for a standard residential property with a defined renovation scope. Small commercial or light industrial units under 5,000 sq ft typically run $600–$900. Larger commercial, multi-unit residential, or institutional buildings requiring comprehensive multi-area sampling and the full 11-substance assessment are quoted individually based on building size, age, and renovation scope. All DSS pricing includes on-site inspection, systematic sampling under proper containment, accredited laboratory analysis, and a full written O.Reg 278/05-compliant report. Contact ASADS at (647) 801-9311 for a custom quote specific to your {city} property." },
      { q: "How long does a DSS take?", a: "The on-site inspection and systematic sampling phase of a Designated Substance Survey in {city} typically takes 2–4 hours for a standard residential or small commercial building, depending on size, number of rooms, and renovation scope. Larger commercial or industrial facilities may require 4–8 hours or multiple site visits. All samples are submitted to an accredited laboratory immediately following the site visit. Standard PLM and metals analysis results are returned within 3–5 business days. Rush 24-hour laboratory processing is available for time-sensitive construction schedules or transaction deadlines — contact us when booking to arrange expedited turnaround for your {city} project." },
    ],
    relatedServices: [
      { name: "Asbestos Testing", slug: "asbestos-testing" },
      { name: "Lead Paint Testing", slug: "lead-paint-testing" },
      { name: "Air Quality Testing", slug: "air-quality" },
      { name: "Commercial Inspection", slug: "commercial" },
    ],
  },
  {
    slug: "pdi-inspection",
    name: "PDI Inspection (Pre-Delivery Inspection)",
    shortName: "PDI Inspection",
    price: "From $349",
    duration: "2–3 Hours",
    metaTitleTemplate: "PDI Inspection {city} | Pre-Delivery Inspection | ASADS",
    metaDescTemplate:
      "Independent PDI inspection in {city}. Catch builder deficiencies before your Tarion closing. Certified inspector, same-day report. From $349.",
    heroTitle: "PDI Inspection in {city}",
    whatWeCheck: [
      "All interior doors, windows & hardware operation",
      "Drywall finish, paint, and trim deficiencies",
      "Flooring installation and surface defects",
      "Kitchen and bathroom fixture operation",
      "HVAC, HRV, and mechanical system function",
      "Electrical panel, outlets, and fixture operation",
      "Exterior grading, eavestroughs & downspouts",
      "Garage door operation and safety reversal",
      "Foundation visible defects and grading",
      "All Tarion statutory warranty items",
      "Comprehensive PDI deficiency list for builder",
      "Same-day digital report with photos",
    ],
    whyItMatters:
      "Your PDI in {city} is your one official opportunity to walk through your new home with the builder before closing and document every deficiency on the record. Items not noted on the PDI form are harder to claim under Tarion warranty later. An independent certified inspector at your PDI in {city} catches deficiencies you would miss — typically 30–80 items in a new home — and ensures every finding is documented correctly on the builder's form before you take possession.",
    processSteps: [
      { title: "Pre-PDI Briefing", body: "Inspector reviews the builder's PDI checklist and explains what to look for, what builder reps commonly minimize, and how to document findings on the official form." },
      { title: "Systematic Unit Walkthrough", body: "Room-by-room inspection covering all surfaces, fixtures, appliances, mechanical systems, and exterior components. Inspector documents all deficiencies with photos." },
      { title: "PDI Form Completion", body: "Inspector ensures all deficiencies are correctly recorded on the builder's PDI form before you sign. You leave with a complete photographic record of every noted item." },
      { title: "30-Day & Tarion Follow-Up", body: "Inspector provides guidance on the 30-day and 1-year Tarion claim windows, and can return for follow-up inspections to verify builder repairs." },
    ],
    faqs: [
      { q: "Do I need an inspector at my PDI in {city}?", a: "You are not legally required to bring an inspector, but it is one of the most valuable steps you can take in a new home purchase in {city}. The builder's PDI representative is employed by the builder — their role is to facilitate a smooth handover and process paperwork, not to advocate for your interests or help you find deficiencies. An independent ASADS inspector attends as your advocate: systematically documenting deficiencies in every room, ensuring each item is properly recorded on the builder's official PDI form before you sign, and capturing photographic evidence of every finding. First-time buyers without an inspector typically document 5–15 items; our inspectors typically document 30–80." },
      { q: "What is covered under Tarion warranty in {city}?", a: "Tarion administers Ontario's mandatory new home warranty for all new homes built by registered builders in {city}. The warranty provides: 1 year of coverage on workmanship and materials (items must be submitted on the PDI form or the 30-day and 1-year forms); 2 years on electrical, plumbing, and heating distribution systems, water penetration of the building envelope, and certain structural elements; and 7 years on major structural defects. Tarion also provides deposit protection up to $60,000. Warranty claims are only accepted if submitted in writing within the correct window — items discovered but not documented in time become the homeowner's responsibility, which is why independent inspection at every milestone is essential." },
      { q: "How many deficiencies are typical in a {city} new home PDI?", a: "ASADS inspectors typically document 30–80 deficiency items in a new construction home in {city} at PDI. The range depends on builder quality control, subcontractor management, and the complexity of the home. Common findings include: drywall nail pops, tape separation at wall-ceiling joints, window hardware that doesn't operate correctly, HRV duct balancing incomplete, exterior grading that pitches toward the foundation, caulking gaps at plumbing and electrical penetrations, garage-to-house fire separation issues, and minor HVAC commissioning deficiencies. Every item documented at PDI costs the builder to fix. Every item missed becomes your out-of-pocket expense after closing." },
      { q: "How much does a PDI inspection cost in {city}?", a: "PDI inspection in {city} starts from $349 for a standard single-family detached home. Townhomes and semi-detached homes typically run $299–$349. Condo unit PDIs are priced from $279. Larger custom homes or those with complex mechanical systems may be quoted higher based on size and scope. The inspection includes our inspector attending your full PDI walkthrough with the builder, systematic deficiency documentation with photos, and a same-day written report with all findings. Considering that each documented deficiency item costs the builder to fix — not you — the PDI inspection fee typically saves ten to fifty times its cost in avoided post-closing repairs." },
      { q: "Can I use ASADS for Tarion 30-day and 1-year inspections too?", a: "Yes — ASADS provides PDI, 30-day Tarion, and 1-year Tarion warranty inspections throughout {city}. Booking all three milestones with the same inspector provides valuable continuity: your inspector knows the specific deficiencies documented at PDI, can verify which items were repaired by the builder, identify new deficiencies that have emerged in the first year, and ensure your warranty claim submissions are complete and correctly timed. The 30-day form is your first post-possession submission window; the 1-year form is your final opportunity for workmanship and material claims before the 2-year envelope and mechanical window begins. Missing either deadline has real financial consequences." },
    ],
    relatedServices: [
      { name: "New Construction Inspection", slug: "new-construction" },
      { name: "Pre-Purchase Inspection", slug: "pre-purchase" },
      { name: "Thermal Imaging", slug: "thermal-imaging" },
    ],
  },
  {
    slug: "contractor-oversight",
    name: "Forensic Renovation Inspection & Contractor Oversight",
    shortName: "Forensic Renovation",
    price: "From $249/Visit",
    duration: "1–2 Hours Per Visit",
    metaTitleTemplate: "Forensic Renovation Inspection {city} | ASADS",
    metaDescTemplate:
      "Forensic renovation inspection in {city}. Verify contractor licences, OBC compliance & build court-ready evidence. Per-visit from $249. (647) 801-9311.",
    heroTitle:
      "Forensic Renovation Inspection {city} — Verify Licences, Build Court-Ready Evidence, Stop Contractor Fraud",
    whatWeCheck: [
      "Contractor licence & insurance verification (ECRA, TSSA)",
      "Building permit status — confirmed pulled & posted on site",
      "Ontario Building Code compliance at each milestone stage",
      "Foundation, formwork & concrete work (pre-pour)",
      "Structural framing, sheathing & load-bearing compliance",
      "Electrical rough-in — ESA/ECRA licensed trade verification",
      "Plumbing rough-in — TSSA licensed trade & code compliance",
      "HVAC installation, venting & gas connections",
      "Insulation & vapour barrier (pre-drywall stage)",
      "Materials match contracted specs",
      "Milestone progress photo documentation",
      "Deficiency punch list with corrective-action recommendations",
    ],
    whyItMatters:
      "Homeowners in {city} hire contractors trusting that the work will be done properly, legally, and to code. In reality, Ontario has tens of thousands of active contractor disputes every year — unlicensed trades, permits pulled but never inspected, and deficiencies buried behind drywall. ASADS forensic renovation inspections in {city} produce evidence-grade documentation at every critical stage: licence verification, OBC compliance checks, and timestamped photo reports written to legal evidentiary standards. This forensic documentation is what forces contractors to correct deficiencies before payment — and what wins disputes in Small Claims Court and Ontario Superior Court. Our inspector is available for affidavits and court appearances against {city} contractors.",
    processSteps: [
      {
        title: "Project Assessment",
        body: "Tell us your renovation scope, contract value, and trade schedule. We recommend the right number of ASADS inspection visits and provide a fixed per-visit quote.",
      },
      {
        title: "ASADS On-Site Inspection",
        body: "Inspector visits at critical stages — pre-pour, rough-in, pre-drywall, final — verifying licences, permits, OBC compliance, and workmanship.",
      },
      {
        title: "Same-Day Site Report",
        body: "Written report delivered the same day with timestamped photos, pass/fail per trade, OBC-cited deficiencies, and corrective-action requirements.",
      },
      {
        title: "Legal Support if Needed",
        body: "If disputes arise, our reports are legally defensible. We provide affidavits and inspector court appearances for {city} legal proceedings.",
      },
    ],
    faqs: [
      {
        q: "How much does contractor oversight cost in {city}?",
        a: "ASADS contractor oversight visits in {city} start from $249 per inspection. A rough-in + pre-drywall package (2 visits) starts at $500, and a full 4-visit renovation package starts at $849. Re-inspections after contractor corrections are $149. The per-visit cost is a small fraction of what a single buried deficiency typically costs to fix after the fact — particularly in {city}'s renovation market where correcting work behind closed walls often costs $5,000–$25,000.",
      },
      {
        q: "Can you verify my contractor's licence in {city}?",
        a: "Yes. Ontario's ECRA and TSSA maintain public registries we check at every visit. An electrician in {city} working without ECRA registration is performing illegal work — any electrical fire caused by unlicensed wiring will be denied by your homeowner insurance. We document the licence verification result in every inspection report.",
      },
      {
        q: "What if I'm already having problems with my contractor in {city}?",
        a: "It's never too late. A mid-project or post-completion inspection in {city} establishes a documented baseline — what has been done, what is deficient, and what remains. This report is what enables you to legally withhold payment, file a complaint with the applicable trades board, or initiate Small Claims Court action. We can also investigate suspected buried deficiencies using thermal imaging when walls are already closed.",
      },
      {
        q: "Is this different from the city of {city}'s building permit inspection?",
        a: "Significantly different. Municipal building inspectors in {city} verify minimum OBC compliance at scheduled milestones — they do not advocate for you, they don't produce written reports you own, and they only check pass/fail against code minimums. ASADS goes further: we verify workmanship quality, trade licences, insurance, contract compliance, and material specs — and deliver a detailed report with photos that is yours to use in negotiations or court.",
      },
      {
        q: "Can your inspector appear in court in {city}?",
        a: "Yes. ASADS provides inspector court appearances for Small Claims Court (up to $35,000) and Ontario Superior Court proceedings involving contractor disputes in {city}. Our forensic inspection reports are written to evidentiary standards — timestamped photos, specific OBC citations, and plain-language deficiency descriptions a judge can follow. Many {city} contractor disputes are resolved before trial once the opposing party's lawyer reviews a properly prepared forensic inspection report. Court appearance fees are quoted separately.",
      },
    ],
    relatedServices: [
      { name: "New Construction Inspection", slug: "new-construction" },
      { name: "Pre-Purchase Inspection", slug: "pre-purchase" },
      { name: "Commercial Inspection", slug: "commercial" },
      { name: "Asbestos Testing", slug: "asbestos-testing" },
    ],
  },
  {
    slug: "insurance-inspection",
    name: "Insurance Home Inspection",
    shortName: "Insurance Inspection",
    price: "From $249",
    duration: "1–2 Hours",
    metaTitleTemplate: "Insurance Home Inspection {city} | Certified | ASADS",
    metaDescTemplate:
      "Insurance home inspection in {city} from $249. Certified inspector provides condition report for insurance renewals, new policies & hard-to-insure homes. Same-day report.",
    heroTitle: "Insurance Home Inspection in {city}",
    whatWeCheck: [
      "Roof condition, age & remaining life estimate",
      "Electrical panel type & wiring (knob-and-tube, aluminum, fuse)",
      "Plumbing material & supply condition (galvanized, KITEC, polybutylene)",
      "Furnace & water heater age and condition",
      "Foundation condition & evidence of water infiltration",
      "Exterior cladding, eavestroughs & grading",
      "Evidence of past or present mould",
      "Structural concerns affecting insurability",
      "Smoke & CO detector presence",
      "Overall property maintenance condition",
    ],
    whyItMatters:
      "Ontario insurance companies increasingly require a condition inspection before issuing or renewing home insurance — particularly for older homes, properties that have changed hands, or homes flagged for high-risk features like knob-and-tube wiring, aluminum wiring, polybutylene plumbing, older roofs, or oil heating. If your insurer has requested an inspection letter, declined your renewal, or you're shopping for new coverage on a {city} property, ASADS provides certified insurance inspection reports that document your home's current condition across all the factors insurers evaluate. Our written report details roofing age and condition, electrical system type, plumbing materials, heating equipment, and any visible deficiencies — giving your broker the documentation needed to bind or renew coverage. We are fully certified, carry E&O insurance, and our reports are accepted by all major Ontario insurance providers.",
    processSteps: [
      { title: "Book Online or Call", body: "Tell us your insurer's specific requirements. We confirm what the report needs to cover." },
      { title: "On-Site Assessment", body: "Certified inspector assesses all insurer-critical components: roof, electrical, plumbing, heating, structure." },
      { title: "Same-Day Report", body: "Written PDF report with photos delivered same day — ready to send to your broker." },
      { title: "Follow-Up Support", body: "We answer broker questions and can provide supplemental documentation if your insurer requires clarification." },
    ],
    faqs: [
      { q: "What is an insurance home inspection?", a: "An insurance home inspection is a condition assessment requested by an insurance company before they will issue, renew, or maintain a home insurance policy. Insurers require these inspections for older homes (typically pre-1970), properties with known high-risk features (knob-and-tube wiring, aluminum wiring, polybutylene or KITEC plumbing, older oil furnaces), or when a home changes ownership. The inspector documents roof age and condition, electrical system type, plumbing materials, heating equipment age, and overall property condition. The resulting report gives your broker the documentation needed to bind coverage." },
      { q: "How much does an insurance inspection cost in {city}?", a: "ASADS insurance home inspections in {city} start from $249, with pricing based on home size and scope. Most standard detached homes run $249–$349. The inspection takes 1–2 hours. The same-day report is included. This is significantly less expensive than a full pre-purchase inspection because the scope focuses specifically on the components insurers evaluate rather than every system in the home." },
      { q: "My insurance company said I need a home inspection — what do I do?", a: "Call ASADS at (647) 801-9311 or book online. Tell us which insurance company is requesting the inspection and what specific concerns they flagged (e.g., knob-and-tube wiring, old roof, KITEC plumbing). We tailor the report to address those specific items. Our report is provided in writing with photographs and will include the inspector's certification details — everything your broker needs to submit to the insurer. We can typically schedule within 24–48 hours." },
      { q: "What triggers an insurance company to require a home inspection?", a: "Ontario insurers typically require an inspection when: the home is over 40–50 years old; the property has changed ownership and the insurer wants documented condition; the home has known high-risk features (knob-and-tube wiring, aluminum wiring, KITEC/polybutylene plumbing, oil heating, older roofs); the policy is up for renewal and the insurer has flagged concerns; or the home has had significant claims history. Insurers are increasingly declining renewal on older {city} homes without documented evidence of electrical, plumbing, and roofing condition." },
      { q: "Will the inspector tell my insurance company everything they find?", a: "The report goes to you — not directly to your insurer. You review the findings first and share the report with your broker. If deficiencies are found (e.g., active knob-and-tube wiring), your broker will advise how to present the findings. In some cases, addressing a specific deficiency (electrical panel upgrade, roof replacement) before submitting the report is the better path. We are happy to discuss findings with you before you share the report." },
    ],
    relatedServices: [
      { name: "Pre-Purchase Inspection", slug: "pre-purchase" },
      { name: "Thermal Imaging", slug: "thermal-imaging" },
      { name: "Mold Inspection", slug: "mold-inspection" },
    ],
  },
];

/** Lookup map: serviceSlug → ServiceDef */
export const serviceBySlug = Object.fromEntries(
  serviceDefinitions.map((s) => [s.slug, s])
);
