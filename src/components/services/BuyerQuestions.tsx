// Answers to the questions people ask Google and AI assistants (src/data/buyerQuestions.json).
// The same text is put into the raw HTML by scripts/prerender-meta.mjs for crawlers that do not run JavaScript.
import { Link } from "react-router-dom";
import data from "@/data/buyerQuestions.json";

type Kind = "asbestos" | "mold" | "air";

export function BuyerQuestions({ kinds }: { kinds: Kind[] }) {
  return (
    <section className="not-prose space-y-6" aria-label="Common questions">
      {kinds.map((k) => {
        const block = data[k] as { heading: string; items: [string, string][]; guide?: { label: string; href: string } };
        return (
          <div key={k}>
            <h2 className="font-heading text-2xl font-bold text-foreground mb-4">{block.heading}</h2>
            <div className="space-y-4">
              {block.items.map(([q, a]) => (
                <div key={q}>
                  <h3 className="font-semibold text-foreground mb-1">{q}</h3>
                  <p className="text-muted-foreground leading-relaxed">{a}</p>
                </div>
              ))}
            </div>
            {block.guide && (
              <p className="mt-4">
                <Link to={block.guide.href} className="text-primary underline font-medium">{block.guide.label}</Link>
              </p>
            )}
          </div>
        );
      })}
    </section>
  );
}
