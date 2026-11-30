import { useLocation, Link } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { Layout } from "@/components/layout/Layout";
import { getCanonicalUrl } from "@/lib/seo";
import {
  CheckCircle, Phone, ChevronRight, Home, Wind, Microscope, Droplets,
  Thermometer, FileText, ShieldCheck, ArrowRight, X,
} from "lucide-react";

// Owner-approved 2026-11-30. Prices are + HST. Keep in sync with memory/asads-rate-card.md.
const metaTitle = "Ultimate Home Health Inspection Ontario | ASADS";
const metaDescription =
  "Home inspection, air quality, asbestos and well water testing in one visit. Fixed package price from $1,795 + HST across Ontario. Call (647) 801-9311.";

const packages = [
  {
    name: "Ultimate Home Health Inspection",
    price: "$1,795",
    separately: "$2,260",
    bestFor: "Homes on municipal water. Ideal for buyers of older homes, families with allergies or asthma, and anyone planning renovations.",
    includes: [
      "Full home inspection, up to 2,000 sq ft",
      "Thermal imaging of walls, ceilings and floors",
      "Moisture readings in bathrooms, kitchen and basement",
      "Air quality testing: 2 indoor samples + 1 outdoor comparison sample",
      "Asbestos survey with up to 6 lab samples",
      "One combined report with photos and lab results",
    ],
    featured: false,
  },
  {
    name: "Ultimate Home Health Inspection + Well Water",
    price: "$2,295",
    separately: "$2,860",
    bestFor: "Rural homes and cottages on a private well. Many lenders and buyers want a water test before closing.",
    includes: [
      "Everything in the Ultimate Home Health Inspection",
      "Well water test: bacteria (E. coli and total coliform)",
      "Metals testing of the well water",
      "Water results included in the same report",
    ],
    featured: true,
  },
];

const compare = [
  { item: "Home inspection (up to 2,000 sq ft)", price: 450 },
  { item: "Air quality testing: visit + 3 samples", price: 800 },
  { item: "Asbestos survey: visit + 6 samples", price: 1010 },
  { item: "Well water test + metals (rural package only)", price: 600 },
];

const steps = [
  { icon: Home, title: "Full home inspection", detail: "Roof, exterior, structure, electrical, heating and cooling, plumbing, insulation, ventilation and interior, following the InterNACHI and OAHI/CAHPI Standards of Practice." },
  { icon: Thermometer, title: "Thermal imaging and moisture readings", detail: "An infrared scan finds hidden moisture, missing insulation and heat loss. Moisture meter readings confirm what the camera shows." },
  { icon: Wind, title: "Air quality testing", detail: "Air samples from two indoor areas and one outdoor comparison sample show whether mould spore levels inside are higher than outside." },
  { icon: Microscope, title: "Asbestos survey", detail: "Suspect materials such as ceiling texture, floor tiles, drywall compound, plaster and pipe insulation are sampled following Ontario Regulation 278/05." },
  { icon: Droplets, title: "Well water testing (rural package)", detail: "Water is sampled for bacteria and metals and sent to an accredited laboratory." },
  { icon: FileText, title: "One combined report", detail: "Inspection findings, photos and every lab result in one report, with the most important items listed first in plain language." },
];

const faqs = [
  {
    q: "What does the Ultimate Home Health Inspection include?",
    a: "A full home inspection with thermal imaging and moisture readings, air quality testing with two indoor samples and one outdoor comparison sample, and an asbestos survey with up to six laboratory samples, all in one visit and one report. The rural package adds a well water test for bacteria and metals.",
  },
  {
    q: "How much does it cost?",
    a: "$1,795 + HST for homes on municipal water and $2,295 + HST with well water testing, for homes up to 2,000 sq ft. Larger homes add $50 + HST for every additional 500 sq ft. Booked separately, the same services cost $2,260 and $2,860.",
  },
  {
    q: "What if my home needs more asbestos or air samples?",
    a: "Some homes have more suspect materials or more areas of concern. We explain on site before taking any extra samples, and extra samples are billed at our standard rates: $110 + HST per asbestos sample and $150 + HST per air sample. You decide before anything is added.",
  },
  {
    q: "Why are at least three asbestos samples needed for some materials?",
    a: "Under Ontario Regulation 278/05, one positive result is enough to show a material contains asbestos, but several samples are needed to show a material does not. We sample each suspect material to that standard so the results can be relied on for renovation planning.",
  },
  {
    q: "Who analyzes the samples?",
    a: "All samples go to an independent accredited laboratory with a chain of custody. The lab results are included in your report exactly as the laboratory issues them. ASADS is an inspection and testing company and does not perform remediation or repair work. If repairs are needed, we can recommend qualified contractors, and the choice of contractor is always yours.",
  },
  {
    q: "How long until I get the results?",
    a: "The inspection findings are available right after the visit. Lab results usually take 3 to 7 business days depending on the test, and the combined report is sent once all results are in.",
  },
];

export default function UltimateHomeHealthInspection() {
  const location = useLocation();
  const canonical = getCanonicalUrl(location.pathname);

  return (
    <Layout>
      <Helmet>
        <title>{metaTitle}</title>
        <meta name="description" content={metaDescription} />
        <link rel="canonical" href={canonical} />
        <meta property="og:title" content={metaTitle} />
        <meta property="og:description" content={metaDescription} />
        <meta property="og:url" content={canonical} />
        <meta name="twitter:title" content={metaTitle} />
        <meta name="twitter:description" content={metaDescription} />
        <script type="application/ld+json">{JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Service",
          "name": "Ultimate Home Health Inspection",
          "serviceType": "Home inspection with air quality, asbestos and well water testing",
          "provider": { "@type": "LocalBusiness", "name": "ASADS Home Inspection", "telephone": "+16478019311", "url": "https://www.asads.ca" },
          "areaServed": "Ontario, Canada",
          "description": metaDescription,
          "offers": [
            { "@type": "Offer", "name": "Ultimate Home Health Inspection", "price": "1795", "priceCurrency": "CAD" },
            { "@type": "Offer", "name": "Ultimate Home Health Inspection + Well Water", "price": "2295", "priceCurrency": "CAD" },
          ],
        })}</script>
        <script type="application/ld+json">{JSON.stringify({
          "@context": "https://schema.org",
          "@type": "FAQPage",
          "mainEntity": faqs.map(f => ({ "@type": "Question", "name": f.q, "acceptedAnswer": { "@type": "Answer", "text": f.a } })),
        })}</script>
      </Helmet>

      {/* Hero */}
      <section className="bg-gradient-to-br from-slate-900 to-emerald-900 text-white py-16">
        <div className="container mx-auto px-4 max-w-5xl">
          <div className="flex items-center gap-2 text-slate-400 text-sm mb-4">
            <Link to="/" className="hover:text-white">Home</Link>
            <ChevronRight className="w-4 h-4" />
            <span>Ultimate Home Health Inspection</span>
          </div>
          <h1 className="text-3xl md:text-5xl font-bold mb-4">Ultimate Home Health Inspection</h1>
          <p className="text-lg md:text-xl text-slate-200 max-w-3xl">
            The house, the air, the building materials and the water, checked in one visit. A full home inspection plus air quality, asbestos and well water testing, with one fixed price and one report.
          </p>
          <div className="flex flex-wrap gap-3 mt-8">
            <Link to="/booking" className="flex items-center gap-2 bg-emerald-500 hover:bg-emerald-400 text-white font-bold px-6 py-3 rounded-lg transition-colors">
              Book the Ultimate Package
            </Link>
            <a href="tel:+16478019311" className="flex items-center gap-2 bg-white/10 hover:bg-white/20 text-white font-semibold px-6 py-3 rounded-lg transition-colors border border-white/20">
              <Phone className="w-5 h-5" /> (647) 801-9311
            </a>
          </div>
          <p className="text-sm text-slate-300 mt-4">From $1,795 + HST · Save up to $565 compared with booking each test separately</p>
        </div>
      </section>

      {/* Packages */}
      <section className="py-14 bg-slate-50">
        <div className="container mx-auto px-4 max-w-5xl">
          <h2 className="text-2xl md:text-3xl font-bold mb-2 text-center">Choose Your Package</h2>
          <p className="text-slate-500 text-center mb-10">Fixed prices for homes up to 2,000 sq ft. No surprises after the visit.</p>
          <div className="grid md:grid-cols-2 gap-6">
            {packages.map((p) => (
              <div key={p.name} className={`relative bg-white rounded-2xl p-6 border ${p.featured ? "border-emerald-500 border-2 shadow-lg" : "border-slate-200"}`}>
                {p.featured && (
                  <span className="absolute -top-3 left-6 bg-emerald-600 text-white text-xs font-bold px-3 py-1 rounded-full">BEST FOR RURAL HOMES</span>
                )}
                <h3 className="text-xl font-bold mb-1">{p.name}</h3>
                <div className="flex items-baseline gap-3 mb-1">
                  <span className="text-4xl font-extrabold text-emerald-700">{p.price}</span>
                  <span className="text-slate-500">+ HST</span>
                </div>
                <p className="text-sm text-slate-500 mb-4">Booked separately: <span className="line-through">{p.separately}</span></p>
                <ul className="space-y-2 mb-5">
                  {p.includes.map((i) => (
                    <li key={i} className="flex items-start gap-2 text-sm">
                      <CheckCircle className="w-4 h-4 text-emerald-600 flex-shrink-0 mt-0.5" />
                      <span className="text-slate-700">{i}</span>
                    </li>
                  ))}
                </ul>
                <p className="text-xs text-slate-500"><span className="font-semibold">Best for:</span> {p.bestFor}</p>
              </div>
            ))}
          </div>
          <p className="text-xs text-slate-500 mt-6 text-center max-w-3xl mx-auto">
            Homes over 2,000 sq ft add $50 + HST per additional 500 sq ft. If your home needs more samples than the package includes, we explain why on site before taking them: $110 + HST per extra asbestos sample and $150 + HST per extra air sample. Commercial buildings and churches are quoted separately.
          </p>
        </div>
      </section>

      {/* Value */}
      <section className="py-12 bg-white">
        <div className="container mx-auto px-4 max-w-3xl">
          <h2 className="text-2xl font-bold mb-6">What You Save</h2>
          <div className="border rounded-xl overflow-hidden">
            <table className="w-full text-sm">
              <tbody>
                {compare.map((c) => (
                  <tr key={c.item} className="border-b">
                    <td className="px-4 py-3">{c.item}</td>
                    <td className="px-4 py-3 text-right whitespace-nowrap">${c.price.toLocaleString("en-CA")}</td>
                  </tr>
                ))}
                <tr className="bg-slate-50 font-semibold">
                  <td className="px-4 py-3">Booked separately (municipal / rural)</td>
                  <td className="px-4 py-3 text-right whitespace-nowrap">$2,260 / $2,860</td>
                </tr>
                <tr className="bg-emerald-50 font-bold text-emerald-800">
                  <td className="px-4 py-3">Ultimate package price</td>
                  <td className="px-4 py-3 text-right whitespace-nowrap">$1,795 / $2,295</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">All prices + HST.</p>
        </div>
      </section>

      {/* What happens */}
      <section className="py-12 bg-slate-50">
        <div className="container mx-auto px-4 max-w-5xl">
          <h2 className="text-2xl font-bold mb-8">What Happens During the Visit</h2>
          <div className="grid md:grid-cols-3 gap-5">
            {steps.map((s) => {
              const Icon = s.icon;
              return (
                <div key={s.title} className="bg-white border rounded-xl p-5">
                  <Icon className="w-6 h-6 text-emerald-600 mb-3" />
                  <h3 className="font-semibold mb-2">{s.title}</h3>
                  <p className="text-sm text-slate-600">{s.detail}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Standards */}
      <section className="py-12 bg-slate-900 text-white">
        <div className="container mx-auto px-4 max-w-4xl">
          <div className="flex items-start gap-4">
            <ShieldCheck className="w-8 h-8 text-emerald-400 flex-shrink-0 mt-1" />
            <div>
              <h2 className="text-xl font-bold mb-3">Testing Done Properly</h2>
              <ul className="space-y-2 text-slate-300 text-sm">
                <li>• Every inspection follows the InterNACHI and OAHI/CAHPI Standards of Practice.</li>
                <li>• Asbestos materials are sampled following Ontario Regulation 278/05, so a "no asbestos" result can be relied on.</li>
                <li>• Every air test includes an outdoor comparison sample.</li>
                <li>• All samples go to an independent accredited laboratory with a chain of custody.</li>
                <li>• ASADS is an inspection and testing company. We do not perform remediation or repair work ourselves. If repairs are needed, we can recommend qualified contractors.</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Who it's for */}
      <section className="py-12 bg-white">
        <div className="container mx-auto px-4 max-w-4xl">
          <h2 className="text-2xl font-bold mb-6">Who It's For</h2>
          <div className="grid sm:grid-cols-2 gap-3 text-sm">
            {[
              "Buyers of homes built before 1990, when asbestos was still common in building materials",
              "Families with allergies, asthma or young children",
              "Homes with a musty smell, past leaks or a finished basement",
              "Anyone planning renovations, who needs asbestos results before walls or floors are opened",
              "Rural homes and cottages on a private well",
              "Buyers who want every answer before their condition date",
            ].map((t) => (
              <div key={t} className="flex items-start gap-2 border rounded-lg p-3">
                <CheckCircle className="w-4 h-4 text-emerald-600 flex-shrink-0 mt-0.5" />
                <span className="text-slate-700">{t}</span>
              </div>
            ))}
          </div>
          <div className="mt-6 text-sm text-slate-600">
            <p className="font-semibold mb-2">Not included in the package (available separately):</p>
            <ul className="space-y-1">
              <li className="flex items-start gap-2"><X className="w-4 h-4 text-slate-400 mt-0.5" /> Lead paint testing: $299 + HST plus lab fees</li>
              <li className="flex items-start gap-2"><X className="w-4 h-4 text-slate-400 mt-0.5" /> WETT inspection of wood-burning appliances, arranged with a WETT-certified technician</li>
            </ul>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-12 bg-slate-50">
        <div className="container mx-auto px-4 max-w-3xl">
          <h2 className="text-2xl font-bold mb-6">Questions</h2>
          <div className="space-y-4">
            {faqs.map((f) => (
              <div key={f.q} className="bg-white border rounded-xl p-5">
                <h3 className="font-semibold mb-2">{f.q}</h3>
                <p className="text-sm text-slate-600">{f.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-14 bg-primary text-white">
        <div className="container mx-auto px-4 max-w-3xl text-center">
          <h2 className="text-2xl md:text-3xl font-bold mb-3">Book the Ultimate Home Health Inspection</h2>
          <p className="text-white/80 mb-6">One visit, one fixed price, one report covering the house, the air, the materials and the water.</p>
          <div className="flex flex-wrap gap-4 justify-center">
            <Link to="/booking" className="bg-white text-primary font-semibold px-6 py-3 rounded-lg hover:bg-slate-100 transition-colors">Book Online</Link>
            <a href="tel:+16478019311" className="flex items-center gap-2 border-2 border-white text-white font-semibold px-6 py-3 rounded-lg hover:bg-white/10 transition-colors">
              <Phone className="w-4 h-4" /> (647) 801-9311
            </a>
          </div>
          <p className="text-sm text-white/60 mt-4">
            See also:{" "}
            <Link to="/services/air-quality" className="underline hover:text-white">Air quality testing</Link> ·{" "}
            <Link to="/services/asbestos-testing" className="underline hover:text-white">Asbestos testing</Link> ·{" "}
            <Link to="/services/well-water-testing" className="underline hover:text-white">Well water testing</Link> ·{" "}
            <Link to="/pricing" className="underline hover:text-white inline-flex items-center gap-1">Pricing <ArrowRight className="w-3 h-3" /></Link>
          </p>
        </div>
      </section>
    </Layout>
  );
}
