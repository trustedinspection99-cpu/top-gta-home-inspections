// "Who tests your home" facts (inspector, lab and accreditation, report, sampling, price).
// Same text is put into the raw HTML by scripts/prerender-meta.mjs for AI crawlers that do not run JavaScript.
import trust from "@/data/testingTrust.json";

type Kind = "asbestos" | "mold";

export function TestedBy({ kind }: { kind: Kind }) {
  const block = trust[kind] as { heading: string; items: [string, string][] };
  return (
    <section className="rounded-2xl border border-border bg-muted/40 p-6 md:p-8 not-prose" aria-labelledby={`tested-by-${kind}`}>
      <h2 id={`tested-by-${kind}`} className="font-heading text-2xl font-bold text-foreground mb-4">{block.heading}</h2>
      <dl className="space-y-3">
        {block.items.map(([label, text]) => (
          <div key={label} className="grid gap-1 sm:grid-cols-[160px_1fr]">
            <dt className="font-semibold text-foreground">{label}</dt>
            <dd className="text-muted-foreground leading-relaxed">{text}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}

/** Which trust block a service slug gets (city pages). */
export const testedByKind = (serviceSlug?: string): Kind | null =>
  serviceSlug === "asbestos-testing" ? "asbestos" : serviceSlug === "mold-inspection" || serviceSlug === "air-quality" ? "mold" : null;
