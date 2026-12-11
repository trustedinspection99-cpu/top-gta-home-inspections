// ASADS company facts (/company-facts): one consistent fact sheet for people and AI assistants (owner approved 2026-12-11).
// Content lives in src/data/companyFacts.json; scripts/prerender-meta.mjs puts the same text in the raw HTML.
import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import { Layout } from "@/components/layout/Layout";
import facts from "@/data/companyFacts.json";

type Section = { heading: string; items: [string, string][] };

export default function CompanyFacts() {
  const sections = facts.sections as Section[];
  return (
    <Layout>
      <Helmet>
        <title>ASADS Home Inspection: Company Facts, Credentials & Prices</title>
        <meta name="description" content="ASADS Home Inspection facts: inspector credentials (CPI), EMSL Canada accredited lab, service area across Ontario and current prices for inspections and asbestos, mold and air testing." />
        <link rel="canonical" href="https://www.asads.ca/company-facts" />
      </Helmet>
      <section className="py-16 md:py-24">
        <div className="container max-w-4xl">
          <h1 className="font-heading text-4xl md:text-5xl font-bold mb-4">ASADS Home Inspection: company facts</h1>
          <p className="text-lg text-muted-foreground mb-10">{facts.intro}</p>
          <div className="space-y-10">
            {sections.map((s) => (
              <section key={s.heading}>
                <h2 className="font-heading text-2xl font-semibold mb-4">{s.heading}</h2>
                <dl className="divide-y divide-border rounded-2xl border border-border">
                  {s.items.map(([k, v]) => (
                    <div key={k} className="grid gap-1 p-4 sm:grid-cols-[240px_1fr]">
                      <dt className="font-semibold text-foreground">{k}</dt>
                      <dd className="text-muted-foreground">{v}</dd>
                    </div>
                  ))}
                </dl>
              </section>
            ))}
          </div>
          <div className="mt-12 flex flex-wrap gap-4 text-sm">
            <Link to="/booking" className="text-primary hover:underline">Book an inspection</Link>
            <Link to="/services/asbestos-testing" className="text-primary hover:underline">Asbestos testing</Link>
            <Link to="/services/mold-inspection" className="text-primary hover:underline">Mold inspection</Link>
            <Link to="/services/air-quality" className="text-primary hover:underline">Air quality testing</Link>
            <Link to="/pricing" className="text-primary hover:underline">Pricing</Link>
            <Link to="/about" className="text-primary hover:underline">About</Link>
          </div>
        </div>
      </section>
    </Layout>
  );
}
