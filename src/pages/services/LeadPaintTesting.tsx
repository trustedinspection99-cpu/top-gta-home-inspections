import { Pipette, ShieldAlert, FileSearch, HardHat, AlertTriangle, Thermometer } from "lucide-react";
import { ServicePageTemplate } from "@/components/services/ServicePageTemplate";

export default function LeadPaintTesting() {
  const pageTitle = "Lead Paint Testing Ontario | Lab-Tested | From $350 | ASADS";
  const metaDescription = "Lead paint testing across Ontario for older homes. Paint samples analyzed by an accredited lab, with a written report. From $350 + HST. Call (647) 801-9311.";

  return (
    <ServicePageTemplate
      title="Lead Paint Testing"
      metaTitle={pageTitle}
      metaDescription={metaDescription}
      heroTitle="Lead Paint Testing — Ontario"
      heroSubtitle="Lead paint testing for older homes across Ontario. On-site screening and paint samples analyzed by an accredited laboratory, with a written report you can use for renovation planning."
      icon={Pipette}
      price="From $350 + lab"
      duration="1-3 Hours"
      description={
        <div className="space-y-6">
          <div className="bg-blue-50 border-l-4 border-blue-600 p-4 rounded">
            <p className="mb-0"><strong>Quick answer:</strong> Lead paint testing with ASADS is $350 for the visit plus $150 per sample, plus HST. Homes painted before 1978 are the most likely to have lead paint. Samples are analysed by an accredited laboratory, and the written report lists each surface tested and its lead level.</p>
          </div>
          <div className="bg-red-50 border-l-4 border-red-600 p-5 rounded-r-xl">
            <h4 className="text-red-900 font-bold flex items-center gap-2">
              <ShieldAlert className="text-red-600" size={20} />
              HEALTH WARNING: Lead Poisoning Risk
            </h4>
            <p className="text-red-800 text-sm mt-1">
              Lead paint dust is the #1 cause of lead poisoning in children. <strong>85% of homes 
              built before 1990</strong> contain lead-based paint. Disturbing these surfaces 
              during renovations creates toxic, invisible dust that can cause permanent 
              neurological damage.
            </p>
          </div>

          <p className="text-lg leading-relaxed text-slate-700">
            At ASADS, we test lead paint with <strong>paint chip samples analyzed by an accredited laboratory</strong>. Older coatings buried under newer paint are included in the result. Which surfaces to sample is confirmed with you when you book.
          </p>

          <p>
            Whether you are planning a renovation, buying an older Ontario home, or are
            concerned about child safety, our inspectors provide
            testing that covers windowsills, baseboards, and exterior
            siding—the areas where lead concentration is typically highest.
          </p>

          <div className="mt-8">
            <h3 className="text-xl font-bold text-slate-800 mb-4">When Is Lead Paint Testing Required in Ontario?</h3>
            <ul className="space-y-3">
              {[
                "Homes built before 1990 — the older the home, the higher the probability and concentration of lead-based paint",
                "Pre-renovation — Ontario Regulation 278/05 requires testing before disturbing any suspect painted surfaces",
                "Real estate due diligence — buyers and sellers need to understand lead hazards before transferring ownership",
                "Daycares and schools — child-occupied facilities face strict lead safety obligations under provincial regulations",
                "Pre-demolition — demolition contractors must identify lead-containing materials before any structural work begins",
              ].map((item, i) => (
                <li key={i} className="flex items-start gap-3">
                  <ShieldAlert className="text-red-600 mt-0.5 shrink-0" size={18} />
                  <span className="text-slate-700">{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-8">
            <h3 className="text-xl font-bold text-slate-800 mb-4">How Our Lead Paint Testing Works</h3>
            <ol className="space-y-4">
              {[
                { step: "1", title: "Visual Survey of Suspect Materials", body: "Our assessor walks the entire property and identifies all painted surfaces, components, and materials with a likely lead-paint history based on age, condition, and location." },
                { step: "2", title: "On-Site Screening and Paint Chip Sampling", body: "Swab screening on site helps identify which surfaces to sample. Samples are then taken from the surfaces that matter most for your plans, and each sampled spot is sealed afterwards." },
                { step: "3", title: "Samples Sent to an Accredited Lab", body: "Paint chip samples are sealed, labelled by location and sent to an accredited laboratory under a documented chain of custody. Each sample is $110 + HST." },
                { step: "4", title: "Written Report with Lab Results and Remediation Recommendations", body: "You receive a written report with the lab result for each sampled surface, where lead was found, and recommendations for safe handling during renovation." },
              ].map((item) => (
                <li key={item.step} className="flex items-start gap-4 bg-slate-50 rounded-xl p-4 border border-slate-200">
                  <span className="flex-shrink-0 w-8 h-8 bg-red-600 text-white rounded-full flex items-center justify-center font-bold text-sm">{item.step}</span>
                  <div>
                    <h4 className="font-semibold text-slate-800">{item.title}</h4>
                    <p className="text-slate-700 text-sm mt-1">{item.body}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>

          <div className="mt-8">
            <h3 className="text-xl font-bold text-slate-800 mb-4">What If Lead Paint Is Found?</h3>
            <ul className="space-y-3">
              {[
                "If intact and undisturbed, encapsulation (painting over with a bonding primer) may be sufficient — full abatement is not always required",
                "If surfaces will be disturbed during renovation, Ontario Regulation 278/05 requires removal by an Ontario-licensed abatement contractor before work begins",
                "In real estate transactions, identified lead hazards can be used to negotiate a repair credit or price adjustment at closing",
                "We provide a scope of work document suitable for tendering lead paint removal to Ontario-licensed contractors",
              ].map((item, i) => (
                <li key={i} className="flex items-start gap-3">
                  <AlertTriangle className="text-amber-500 mt-0.5 shrink-0" size={18} />
                  <span className="text-slate-700">{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-xl font-bold text-slate-800 mb-4">Lead Paint Testing by City — Ontario</h3>
            <p className="text-slate-700 mb-6">Lead paint risk is directly tied to the age of a home. The older the housing, the higher the probability of lead-based paint on surfaces. Here is what our inspectors find across Ontario's key markets.</p>
            <div className="space-y-4">
              {[
                {
                  city: "Lead Paint Testing — Toronto & Etobicoke",
                  body: "Toronto has one of Ontario's highest concentrations of pre-1960 housing stock — particularly in Etobicoke, North York, East York, and the older downtown neighbourhoods. Lead paint was used on virtually all painted surfaces in homes built before 1978, and remains present on trim, doors, window sashes, and walls in the majority of unrestored Toronto heritage properties. The City of Toronto's community housing portfolio and aging rental stock present ongoing lead paint exposure risks, particularly for children in homes with deteriorating painted surfaces. Lead paint testing during a pre-purchase inspection documents the surfaces with lead — distinguishing between intact encapsulated lead (manageable) and deteriorated friction surfaces (immediate hazard) — so buyers understand exactly what action is required before occupancy or renovation.",
                },
                {
                  city: "Lead Paint Testing — Hamilton & Older Ontario City Cores",
                  body: "Hamilton's lower city, Dundas, and Waterdown contain some of Ontario's densest concentrations of pre-1940 housing where lead paint is present on essentially every painted surface. Hamilton's heritage residential streets — many dating from the late 1800s and early 1900s — have layered paint histories where lead-containing coatings are buried under multiple later paint applications. Sanding, stripping, or abrading these surfaces during renovation creates lead dust exposures that require Designated Substance Survey documentation and Ontario-licensed abatement contractor involvement under O.Reg 278/05. Other older Ontario city cores including Brantford, Guelph, Cambridge, and St. Catharines present similar pre-1940 heritage housing lead paint risks that lab-analyzed paint sampling can document.",
                },
                {
                  city: "Lead Paint Testing — Brampton, Mississauga & 1960s–1980s Housing",
                  body: "Lead was permitted in residential paint in Canada until 1976. Brampton, Mississauga, Scarborough, and the other rapid-growth municipalities of the 1960s and 1970s contain substantial housing stock where lead paint is still present on original trim and interior surfaces. Brampton's Bramalea area, Mississauga's Malton, Cooksville, and Port Credit neighbourhoods, and Scarborough's postwar bungalow tracts all fall within the lead paint era. Sampling takes only small paint chips, and each sampled spot is sealed afterwards, so testing is safe in occupied homes and usually takes 1–2 hours. Pre-purchase lead testing in these markets is standard due diligence for buyers of pre-1980 homes.",
                },
                {
                  city: "Lead Paint Testing — Barrie, Newmarket & Heritage Communities",
                  body: "Barrie's older residential neighbourhoods downtown and Newmarket's heritage core streets contain significant pre-1960 housing where lead paint testing is recommended as part of any pre-purchase or pre-renovation assessment. Cottage country properties across Simcoe County, Muskoka, and the Kawartha Lakes often contain older seasonal and permanent housing where lead paint on window trim, exterior siding, and porch structures has deteriorated significantly due to weather exposure — creating hazardous flaking conditions that standard visual inspection alone cannot quantify. Our lead paint testing covers Barrie, Simcoe County and cottage country, with lab results in a few business days.",
                },
              ].map((item) => (
                <div key={item.city} className="p-4 bg-amber-50 border border-amber-100 rounded-xl">
                  <h4 className="font-bold text-slate-900 mb-1">{item.city}</h4>
                  <p className="text-sm text-slate-700">{item.body}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      }
      whatWeInspect={[
        "Window sashes and sills (High Risk)",
        "Door frames and friction surfaces",
        "Baseboards and decorative trim",
        "Radiators and metal piping",
        "Exterior siding and soffits",
        "Kitchen and bathroom cabinetry",
        "Paint chip laboratory analysis",
        "Child-occupied play area safety",
        "Ontario Reg 278/05 compliance check",
      ]}
      features={[
        {
          title: "Accredited Lab Analysis",
          description: "Paint chips are taken through every layer of paint, so lead in the original coatings under newer paint shows up in the lab result."
        },
        {
          title: "On-Site Screening",
          description: "Swab screening on site helps us choose which surfaces to send for lab analysis, so you only pay for the samples that matter."
        },
        {
          title: "Ontario Reg 278/05",
          description: "Our reports are legally compliant for contractors and homeowners planning renovations in pre-1978 buildings."
        },
        {
          title: "Clear Written Report",
          description: "Results are reported by location with plain-language recommendations for renovation planning and child safety."
        },
      ]}
      benefits={[
        "On-Site Swab Screening",
        "Accredited Lab Documentation",
        "Child Safety Prioritization",
        "Renovation Safety Planning",
        "Ontario Regulation Compliant",
        "Ontario-Wide Service",
      ]}
      faqs={[
        {
          question: "How do I know if my home has lead paint?",
          answer: "If your home was built before 1990, there is a high probability of lead paint. For homes built before 1960, the lead concentration can be as high as 50% by weight. Laboratory analysis of paint chip samples is the reliable way to confirm it."
        },
        {
          question: "Is lead paint testing required for renovations in Ontario?",
          answer: "Yes. Ontario Regulation 278/05 requires testing before any work that disturbs painted surfaces in older buildings to ensure workers and residents are protected from toxic lead dust."
        },
        {
          question: "Are DIY lead test kits accurate?",
          answer: "No. Swab-style DIY kits often produce false negatives because they only test the top layer of paint and cannot penetrate the older, lead-heavy layers underneath."
        },
        {
          question: "What are the health effects of lead exposure?",
          answer: "In children, exposure leads to permanent IQ loss, learning disabilities, and behavioral issues. In adults, it causes hypertension and kidney damage. No amount of lead in the blood is considered safe."
        },
        {
          question: "How much does lead paint testing cost in Ontario?",
          answer: "Lead paint testing is $350 + HST for the visit, plus $150 + HST per paint chip or dust-wipe sample analyzed by the lab. For example, 3 samples would be $350 + $450 = $800 + HST. Call (647) 801-9311 for a quote."
        },
        {
          question: "How does ASADS test for lead paint?",
          answer: "We screen surfaces on site, take small samples from the ones that matter for your plans and send them to an accredited laboratory."
        },
        {
          question: "Can lead paint be left in place?",
          answer: "Yes — if the lead paint is in good condition and will not be disturbed, encapsulation (painting over with a bonding primer) is often sufficient. Ontario Regulation 278/05 only mandates abatement when painted surfaces will be sanded, stripped, or demolished. We'll flag which materials require action in our report."
        },
        {
          question: "What are the health risks of lead paint exposure?",
          answer: "Lead exposure causes irreversible neurological damage in children, particularly those under 6. In adults it causes kidney damage, high blood pressure, and cognitive effects. The primary risk comes from deteriorating paint or renovation dust — intact, well-adhered paint poses minimal risk if undisturbed."
        },
      ]}
      relatedServices={[
        { title: "Designated Substance Survey", href: "/services/designated-substance-survey" },
        { title: "Asbestos Testing", href: "/services/asbestos-testing" },
        { title: "Air Quality Testing", href: "/services/air-quality" },
        { title: "Pre-Purchase Inspection", href: "/services/pre-purchase" },
      ]}
    />
  );
}
