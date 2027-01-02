import { AlertTriangle, Microscope, ShieldCheck, Factory, HardHat, ClipboardList } from "lucide-react";
import { TestedBy } from "@/components/services/TestedBy";
import { BuyerQuestions } from "@/components/services/BuyerQuestions";
import { ServicePageTemplate } from "@/components/services/ServicePageTemplate";

export default function AsbestosTesting() {
  const pageTitle = "Asbestos Testing Ontario | Accredited Lab | From $350";
  const schemaDescription = "Asbestos testing Ontario: $350 visit + $110/sample, EMSL Canada NVLAP-accredited lab. Pre-renovation & demolition. Call (647) 801-9311.";

  return (
    <ServicePageTemplate
      title="Asbestos Inspection & Testing"
      metaTitle={pageTitle}
      metaDescription={schemaDescription}
      heroTitle="Asbestos Inspection, Testing & Survey — Ontario"
      heroSubtitle="Protect your family and contractors with O.Reg 278/05 compliant asbestos inspection, bulk sampling, and accredited lab analysis. Serving pre-1990 homes, renovations, and commercial sites across Toronto and Ontario."
      icon={AlertTriangle}
      price="$350 + $110/sample"
      duration="1-2 Hours + Lab Time"
      description={
        <div className="space-y-6">
          <TestedBy kind="asbestos" />
          <BuyerQuestions kinds={["asbestos"]} />
          <div className="bg-red-50 border-l-4 border-red-500 p-5 rounded-r-xl">
            <h4 className="text-red-900 font-bold flex items-center gap-2">
              <ShieldCheck className="text-red-600" size={20} />
              Ontario Asbestos Rules
            </h4>
            <p className="text-red-800 text-sm mt-1">
              Under <strong>Ontario Regulation 278/05</strong>, before contractors or workers renovate, repair or demolish part of a building, materials that may contain asbestos must be identified, usually by lab testing. Homes and buildings built before 1990 are the most likely to contain asbestos.
            </p>
          </div>

          <p className="text-lg leading-relaxed text-slate-700">
            Asbestos exposure is responsible for significant health risks, including mesothelioma. Friable materials such as <strong>popcorn ceilings</strong>, <strong>vinyl floor tiles</strong>, or <strong>pipe insulation</strong> release fibers when disturbed. Our certified inspectors safely sample and document asbestos for pre-purchase inspections, renovations, and compliance audits.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 my-8">
            <div className="p-5 bg-slate-50 rounded-xl border border-slate-200 shadow-sm text-center">
              <Microscope className="mx-auto text-primary mb-2" size={32} />
              <h4 className="font-bold text-slate-900">Accredited Lab Analysis</h4>
              <p className="text-xs text-slate-600">PLM and TEM testing to identify chrysotile, amosite, tremolite, and other fibers for accurate risk assessment.</p>
            </div>
            <div className="p-5 bg-slate-50 rounded-xl border border-slate-200 shadow-sm text-center">
              <Factory className="mx-auto text-primary mb-2" size={32} />
              <h4 className="font-bold text-slate-900">Pre-1990 & Renovation Focus</h4>
              <p className="text-xs text-slate-600">Specialized protocols for Toronto’s century homes, mid-century bungalows, and renovation sites across GTA cities like Mississauga, Brampton, and Etobicoke.</p>
            </div>
            <div className="p-5 bg-slate-50 rounded-xl border border-slate-200 shadow-sm text-center">
              <HardHat className="mx-auto text-primary mb-2" size={32} />
              <h4 className="font-bold text-slate-900">Safe Sampling</h4>
              <p className="text-xs text-slate-600">An InterNACHI Certified Professional Inspector using wet sampling and HEPA equipment to limit fibre release.</p>
            </div>
          </div>

          <p>
            Our inspectors identify suspect materials and use <strong>wet-sampling</strong> techniques to limit fibre release. From <strong>Zonolite vermiculite</strong> in attics to <strong>vinyl floor tiles</strong>, we provide comprehensive documentation for pre-purchase buyers, renovations, or commercial compliance. We serve Toronto, Mississauga, Brampton, Markham, Oshawa, North York and the rest of the GTA and southern Ontario.
          </p>

          <div>
            <h3 className="font-heading text-xl font-bold text-slate-900 mb-4">When Is Asbestos Testing Required in Ontario?</h3>
            <ul className="space-y-2">
              {[
                "Before any renovation or demolition in a building built before 1990 (O.Reg 278/05 requires it)",
                "When buying a pre-1990 home as part of due diligence",
                "If popcorn ceilings, floor tiles, or pipe insulation are deteriorating",
                "Before insurance renewals on older buildings",
                "Pre-demolition environmental assessment",
                "When workers will disturb suspect materials (contractors are required to identify asbestos under O. Reg. 278/05)",
              ].map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <ShieldCheck className="text-orange-500 flex-shrink-0 mt-0.5" size={18} />
                  <span className="text-slate-700">{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-heading text-xl font-bold text-slate-900 mb-4">Common Asbestos-Containing Materials in GTA Homes</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {[
                {
                  title: "Popcorn / Acoustic Ceiling Texture",
                  body: "Used extensively 1950s–1990s. Friable when disturbed. Common in Toronto apartment buildings and bungalows.",
                },
                {
                  title: "Vermiculite Insulation (Zonolite)",
                  body: "Attic insulation common 1940s–1990s. Most sourced from Libby, Montana mine which was contaminated with amphibole asbestos.",
                },
                {
                  title: "Vinyl Floor Tiles",
                  body: "9\"×9\" and 12\"×12\" floor tiles and their backing adhesives often contain chrysotile asbestos.",
                },
                {
                  title: "Pipe Insulation (Pipe Wrap)",
                  body: "White or grey fibrous wrap on old heating pipes and duct tape on HVAC systems.",
                },
                {
                  title: "Drywall Joint Compound",
                  body: "Pre-1980s joint compound (mud) contained asbestos fibres. Sanding creates hazardous dust.",
                },
                {
                  title: "Exterior Siding (Transite)",
                  body: "Flat or corrugated fibre-cement panels containing asbestos used on garages, sheds, and house exteriors.",
                },
              ].map((card) => (
                <div key={card.title} className="p-4 bg-orange-50 border border-orange-100 rounded-xl">
                  <h4 className="font-bold text-slate-900 mb-1">{card.title}</h4>
                  <p className="text-sm text-slate-700">{card.body}</p>
                </div>
              ))}
            </div>
          </div>

          <div>
            <h3 className="font-heading text-xl font-bold text-slate-900 mb-4">Asbestos Testing by City</h3>
            <p className="text-slate-700 mb-4">
              Asbestos risk varies significantly by era of construction and neighbourhood. Here is what our inspectors commonly find in the GTA's major cities.
            </p>
            <div className="space-y-4">
              {[
                {
                  city: "Asbestos Testing — Brampton", href: "/services/asbestos-testing/brampton",
                  body: "Brampton experienced explosive residential growth from the 1960s through the 1990s. The older areas of downtown Brampton, Bramalea, and early Springdale developments are full of homes with popcorn ceilings, vinyl floor tiles, and pipe insulation from the asbestos era. Pre-1985 bungalows in Brampton commonly have Zonolite vermiculite in attics. Testing before a renovation tells you and your contractor which materials contain asbestos before anything is disturbed.",
                },
                {
                  city: "Asbestos Testing — Markham", href: "/services/asbestos-testing/markham",
                  body: "Markham's heritage areas — Unionville, Old Markham Village, and Thornhill — include pre-1980 homes where asbestos-containing materials are common. The older bungalow stock east of Warden Avenue and in the Cornell and Milliken Park areas often contains stipple ceiling texture, vinyl floor tile adhesive, and pipe lagging. Buyers of pre-1985 Markham homes should always include asbestos sampling as part of their due diligence.",
                },
                {
                  city: "Asbestos Testing — Mississauga", href: "/services/asbestos-testing/mississauga",
                  body: "Mississauga's Port Credit, Lakeview, Cooksville, and Malton neighbourhoods have significant stocks of pre-1985 housing. Asbestos was used extensively in floor tiles, acoustic ceiling coatings, and HVAC duct insulation in this era. The city's rapid 1970s development boom means a large proportion of detached and semi-detached homes in these areas require pre-renovation testing.",
                },
                {
                  city: "Asbestos Testing — Toronto", href: "/services/asbestos-testing/toronto",
                  body: "Toronto's older boroughs — Etobicoke, North York, Scarborough, and East York — contain some of the GTA's highest concentrations of asbestos-era construction. Post-war bungalows from the 1950s and 1960s, apartment towers from the 1970s, and commercial properties throughout the core frequently test positive for asbestos in ceiling textures, floor underlayment, and insulation systems. ASADS tests homes, condos and light commercial properties across Toronto before renovation, demolition or purchase.",
                },
                {
                  city: "Asbestos Testing — Vaughan", href: "/services/asbestos-testing/vaughan",
                  body: "Vaughan's older residential communities — Woodbridge, Concord, and Maple — contain a significant stock of pre-1990 homes where asbestos testing before renovation is strongly advised. Woodbridge bungalows and split-levels from the 1960s and 1970s commonly contain vermiculite attic insulation, vinyl floor tile adhesive, and stipple ceiling texture. The Concord and Jane–Rutherford corridor includes older commercial and light-industrial buildings where asbestos-containing pipe insulation, floor leveling compound, and fireproofing spray are recurring findings. Contractors must identify asbestos under O. Reg. 278/05 before renovation or demolition work, so testing early avoids delays.",
                },
                {
                  city: "Asbestos Testing — Oakville", href: "/services/asbestos-testing/oakville",
                  body: "Oakville's older neighbourhoods — South Oakville, Kerr Village, Bronte, and Old Oakville near the lakeshore — contain pre-1975 homes where asbestos was used extensively in pipe insulation, acoustic ceiling coatings, and floor tile underlayment. The city's premium resale market regularly sees pre-purchase asbestos sampling requests on heritage and century-home properties. Buyers of Oakville homes built before 1980 should include asbestos assessment in their due diligence, particularly in properties being considered for renovation where materials will be disturbed.",
                },
                {
                  city: "Asbestos Testing — Burlington", href: "/services/asbestos-testing/burlington",
                  body: "Burlington's Aldershot, downtown core, and waterfront neighbourhoods contain a high concentration of pre-1985 bungalows and split-levels where asbestos sampling before renovation is common. Pipe wrap on older boilers and hydronic heating systems is a consistent finding in Burlington's 1950s and 1960s housing. The city's significant condominium and apartment stock from the 1970s and 1980s also requires pre-renovation designated substance surveys before any unit renovation or common-area mechanical work. ASADS provides asbestos testing across Burlington with accredited lab results.",
                },
                {
                  city: "Asbestos Testing — Oshawa & Durham Region", href: "/services/asbestos-testing/oshawa",
                  body: "Oshawa and Durham Region's industrial and residential heritage means asbestos testing needs are high across multiple property types. Oshawa's post-war residential neighbourhoods — Lakeview, Farewell, and the streets surrounding the GM plant corridor — contain bungalows from the 1950s through 1970s with vermiculite insulation, popcorn ceilings, and vinyl floor tiles. Durham Region also has a significant inventory of former industrial and light-manufacturing buildings where asbestos-containing fireproofing spray, pipe insulation, and floor leveling compound need an asbestos survey before demolition or renovation. ASADS serves all of Durham Region including Whitby, Ajax, Pickering, Oshawa, Clarington, and Bowmanville.",
                },
              ].map((item) => (
                <div key={item.city} className="p-4 bg-orange-50 border border-orange-100 rounded-xl">
                  <h4 className="font-bold text-slate-900 mb-1"><a href={item.href} className="hover:underline">{item.city}</a></h4>
                  <p className="text-sm text-slate-700">{item.body} <a href={item.href} className="text-orange-700 underline font-medium">See {item.city.replace("Asbestos Testing — ", "")} asbestos testing</a></p>
                </div>
              ))}
            </div>
          </div>

          <div>
            <h3 className="font-heading text-xl font-bold text-slate-900 mb-4">Asbestos Testing Cost in Ontario</h3>
            <p className="text-slate-700 mb-4">Asbestos testing prices vary by property size, number of suspect materials, and whether rush lab results are needed. All prices include the site visit, sample collection, accredited lab analysis, and written O.Reg 278/05 report.</p>
            <div className="overflow-x-auto mb-4">
              <table className="w-full text-sm border-collapse">
                <thead>
                  <tr className="bg-orange-600 text-white">
                    <th className="text-left p-3 rounded-tl-lg">Survey Type</th>
                    <th className="text-left p-3">Samples</th>
                    <th className="text-left p-3">Lab Turnaround</th>
                    <th className="text-right p-3 rounded-tr-lg">Price</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-orange-100">
                  {[
                    { type: "Site visit, inspection & sampling", samples: "—", turnaround: "1–2 hrs on site", price: "$350" },
                    { type: "Each sample (accredited lab)", samples: "Per material tested", turnaround: "48–72 hrs", price: "+$110" },
                    { type: "Example: 1 material tested", samples: "1 bulk sample", turnaround: "48–72 hrs", price: "$460" },
                    { type: "Example: 3 materials tested", samples: "3 bulk samples", turnaround: "48–72 hrs", price: "$680" },
                    { type: "Pre-Demolition Type 2/3 Survey", samples: "6+ samples", turnaround: "72 hrs+", price: "Call for quote" },
                  ].map((row) => (
                    <tr key={row.type} className="bg-white hover:bg-orange-50 transition-colors">
                      <td className="p-3 font-medium text-slate-900">{row.type}</td>
                      <td className="p-3 text-slate-600">{row.samples}</td>
                      <td className="p-3 text-slate-600">{row.turnaround}</td>
                      <td className="p-3 text-right font-bold text-orange-700">{row.price}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="text-xs text-slate-500">HST not included. Commercial properties and complex sites quoted individually. Lab fees are included in all prices above.</p>
          </div>

          <div>
            <h3 className="font-heading text-xl font-bold text-slate-900 mb-4">Asbestos Testing Process</h3>
            <ol className="space-y-4">
              {[
                {
                  step: "1",
                  title: "Visual Assessment",
                  body: "Our InterNACHI Certified Professional Inspector identifies suspect materials and documents their location, condition (friable vs non-friable), and extent.",
                },
                {
                  step: "2",
                  title: "Safe Sample Collection",
                  body: "We wet the material and collect small samples using proper PPE. The area is HEPA-vacuumed and sealed after sampling.",
                },
                {
                  step: "3",
                  title: "Accredited Lab Analysis",
                  body: "Samples are analyzed by PLM (Polarized Light Microscopy) or TEM (Transmission Electron Microscopy) at an accredited laboratory. Results in 24–72 hours.",
                },
                {
                  step: "4",
                  title: "Written Report",
                  body: "Lab results, material locations, condition assessment, and remediation recommendations compliant with O.Reg 278/05.",
                },
              ].map((item) => (
                <li key={item.step} className="flex items-start gap-4">
                  <span className="flex-shrink-0 h-8 w-8 rounded-full bg-orange-600 text-white text-sm font-bold flex items-center justify-center">
                    {item.step}
                  </span>
                  <div>
                    <h4 className="font-bold text-slate-900">{item.title}</h4>
                    <p className="text-sm text-slate-700">{item.body}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      }
      whatWeInspect={[
        "Vermiculite Attic Insulation (Zonolite)",
        "Popcorn & Stipple Ceilings",
        "Basement Pipe Wrap & Duct Tape",
        "Vinyl Floor Tiles (9x9 & 12x12)",
        "Drywall Joint Compound (Mud)",
        "Plaster & Lathe Systems",
        "Exterior Stucco & Siding",
        "Roofing Shingles & Felt",
        "Electrical Wiring Insulation",
        "Furnace & Boiler Gaskets",
        "Transite Board & Pipe",
        "Fireproofing Sprays",
      ]}
      features={[
        {
          title: "O.Reg 278/05 Inventory",
          description: "Asbestos inventory reports for renovation and demolition work, and documentation for buyers."
        },
        {
          title: "Safe Wet-Sampling",
          description: "HEPA-filtered equipment and specialized wetting agents prevent any fiber release during collection."
        },
        {
          title: "Priority Lab Results",
          description: "48-72 hour standard turnaround, with 24-hour 'Rush' services for emergency pre-renovation or pre-closing inspections."
        },
        {
          title: "Abatement & Risk Assessment",
          description: "If asbestos is detected, we provide a detailed removal roadmap and competitive abatement guidance."
        },
      ]}
      benefits={[
        "InterNACHI Certified Professional Inspector",
        "NVLAP-Accredited Lab (EMSL Canada)",
        "Detailed Asbestos Inventory Reports",
        "OHSA Compliance Support",
        "Permit Documentation Ready",
        "Unbiased 3rd Party Analysis",
        "Serving the GTA and Southern Ontario",
      ]}
      faqs={[
        // Added 2026-12-07 (owner approved step 2): direct answers to Google's "People also ask" questions
        {
          question: "What is the 3-5-7 rule for asbestos sampling?",
          answer: "It is the minimum number of samples for each type of material, based on how much of it there is. Ontario Regulation 278/05 requires at least 3 samples of a material that covers less than 90 square metres (about 970 sq ft), 5 samples for 90 to 450 square metres, and 7 samples for more than 450 square metres. The same 3-5-7 pattern is used in the U.S. EPA's AHERA rule. If any one sample contains asbestos, the whole material is treated as asbestos-containing."
        },
        {
          question: "Would a house built in 1976 have asbestos in Canada?",
          answer: "Quite possibly. Asbestos was common in Canadian homes built before about 1990, and a 1976 house falls right in that period. Common places are vermiculite attic insulation, popcorn or stipple ceilings, drywall joint compound, plaster, vinyl floor tiles and their glue, and pipe or duct wrap. You cannot tell by looking; only a lab test of a sample confirms it. Materials that are intact and left alone are generally low risk."
        },
        {
          question: "When did they stop using asbestos in popcorn ceilings?",
          answer: "Asbestos was largely phased out of spray-on popcorn and stipple ceilings in Canada by the mid-1980s, but older stock was still used for some years after, and asbestos products were only fully banned in Canada on December 30, 2018. A popcorn ceiling from before about 1990 should be tested before you scrape, sand or drill it."
        },
        {
          question: "How can I tell if drywall has asbestos?",
          answer: "Not by looking at it. In Canadian homes the asbestos is usually in the drywall joint compound and textured finishes rather than the gypsum board itself, mostly in homes built before about 1990. A sample has to include every layer (board, tape, compound and paint) and be analysed by an accredited lab. Have it sampled before you cut or sand walls during a renovation."
        },
        {
          question: "Can you sell a house with asbestos in Canada?",
          answer: "Yes. No law in Ontario requires asbestos to be removed before a sale, and it is legal to sell a home that contains it. Sellers should not hide known problems, so if you know asbestos is present, talk to your realtor or lawyer about disclosing it. For buyers, a lab report shows exactly which materials contain asbestos and their condition, which helps with pricing and repair negotiations."
        },
        {
          question: "When is asbestos testing legally required in Ontario?",
          answer: "O.Reg 278/05 applies when contractors or employers do renovation, repair or demolition work: before work that may disturb suspected asbestos, the material must be identified, usually by lab testing. Homeowners doing their own work are not covered by the regulation, but testing first is still strongly advised."
        },
        {
          question: "How do I identify 'Zonolite' vermiculite?",
          answer: "Zonolite is a type of attic insulation often containing asbestos fibers. It is highly friable and should only be sampled by a trained inspector using wet techniques."
        },
        {
          question: "What is the difference between PLM and TEM testing?",
          answer: "PLM (Polarized Light Microscopy) tests bulk materials. TEM (Transmission Electron Microscopy) provides higher-resolution results for air samples or fine materials."
        },
        {
          question: "Can I sample asbestos myself?",
          answer: "No. Disturbing asbestos without containment can contaminate your home. Certified inspectors use wet-sampling and HEPA protocols to keep the environment safe."
        },
        {
          question: "How dangerous is asbestos in good condition?",
          answer: "Non-friable asbestos (intact, not crumbling) poses minimal risk if left undisturbed. The hazard arises when fibres become airborne — during sanding, demolition, or deterioration. Our report identifies both the presence and condition of asbestos-containing materials, so you know exactly what requires action and what can be safely left in place."
        },
        {
          question: "What is the difference between friable and non-friable asbestos?",
          answer: "Friable asbestos can be crumbled, pulverized, or reduced to powder by hand pressure — and therefore releases fibres easily. Popcorn ceilings and pipe insulation are often friable. Non-friable materials like asbestos floor tiles or transite siding are bound in a matrix and don't release fibres unless cut, drilled, or abraded. Ontario Regulation 278/05 has different handling requirements for each category."
        },
        {
          question: "Can I do asbestos abatement myself?",
          answer: "In Ontario, Type 1 asbestos work (minor, low-risk operations like removing undamaged floor tiles) can be done by trained workers without a licensed contractor. However, Type 2 and Type 3 work — which includes disturbing friable asbestos like pipe insulation or spray-applied ceiling texture — must be done by a licensed asbestos abatement contractor following O.Reg 278/05 procedures including air monitoring and disposal."
        },
        {
          question: "How do I use an asbestos report in a real estate transaction?",
          answer: "If testing confirms asbestos-containing materials, you can request the seller perform abatement before closing, provide a price reduction to cover remediation costs, or use the report to walk away if the scope is beyond acceptable limits. We're available to explain findings to realtors and lawyers and can provide cost estimates for remediation tender."
        },
        {
          question: "How much does asbestos testing cost in Ontario?",
          answer: "Asbestos testing with ASADS is $350 for the site visit, inspection and sampling, plus $110 for each sample analyzed by an accredited lab (plus HST). Each different material, such as popcorn ceiling, floor tile or drywall compound, is one sample, so testing one material is $460 and three materials is $680. Pre-demolition Type 2/3 surveys for larger or commercial properties are quoted individually.",
          answer: "With ASADS, an asbestos inspection is $350 for the site visit plus $110 per sample analyzed by an accredited lab. Most homes need 1 to 3 samples, so a typical residential test is $460 to $680. Older homes with many suspect materials, or a full pre-renovation survey, need more samples. All prices include the written report. HST is additional.",
          answer: "The on-site inspection takes 1–2 hours. Accredited laboratory analysis takes 48–72 hours as standard, or 24 hours with the rush turnaround add-on. The complete written O.Reg 278/05 report is delivered once lab results are received — making the total turnaround 2–4 business days for standard testing, or 1–2 days with rush service. Same-day scheduling is available across the GTA."
        },
      ]}
      relatedServices={[
        { title: "Designated Substance Survey", href: "/services/designated-substance-survey" },
        { title: "Lead Paint Testing", href: "/services/lead-paint-testing" },
        { title: "Mold Inspection", href: "/services/mold-inspection" },
        { title: "Pre-Purchase Inspection", href: "/services/pre-purchase" },
      ]}
    />
  );
}
