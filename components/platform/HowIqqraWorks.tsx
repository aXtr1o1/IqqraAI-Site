import { Section } from "@/components/layout/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { GlassPanel } from "@/components/ui/GlassPanel";

const flowSteps = [
  "Natural Language / Voice",
  "Facility Semantic Understanding",
  "SmartFM Operational Context",
  "Structured Data + Live APIs",
  "Deterministic Analytics",
  "Intelligence",
];

const outputFormats = ["Text", "Table", "Graph", "Dashboard", "Voice"];

const principles = [
  {
    label: "Domain-Grounded",
    description:
      "Built specifically for Facility Management semantics, relationships and operational workflows.",
  },
  {
    label: "Data-Grounded",
    description:
      "Every answer traces back to SmartFM operational data — verified, sourced and governed.",
  },
  {
    label: "Deterministic Analytics",
    description:
      "KPIs, comparisons and calculations use deterministic logic — not model approximation.",
  },
  {
    label: "Multimodal",
    description:
      "Results adapt to the question — text, tables, graphs, dashboards, or voice confirmation.",
  },
];

export function HowIqqraWorks() {
  return (
    <Section id="how-it-works" background="carbon">
      <SectionHeading
        eyebrow="How It Works"
        title={
          <>
            Intelligence grounded
            <br />
            <span className="text-text-secondary">
              in operational truth.
            </span>
          </>
        }
      />

      {/* Flow */}
      <div className="mt-14 max-w-xl mx-auto reveal">
        <div className="space-y-0">
          {flowSteps.map((step, i) => (
            <div key={step} className="flex items-center gap-4">
              <div className="flex flex-col items-center">
                <div className="flex h-7 w-7 items-center justify-center rounded-full border border-gold/20 bg-gold/5">
                  <span className="text-[10px] font-mono font-bold text-gold">
                    {i + 1}
                  </span>
                </div>
                {i < flowSteps.length - 1 && (
                  <div className="h-6 w-px bg-gold/10" />
                )}
              </div>
              <p className="text-sm text-text-secondary py-2">{step}</p>
            </div>
          ))}
        </div>

        {/* Output formats */}
        <div className="mt-6 flex flex-wrap justify-center gap-2">
          {outputFormats.map((fmt) => (
            <span
              key={fmt}
              className="rounded-full bg-surface/60 border border-border px-3 py-1.5 font-mono text-[10px] tracking-wider uppercase text-text-muted"
            >
              {fmt}
            </span>
          ))}
        </div>
      </div>

      {/* Principles */}
      <div className="mt-16 grid gap-4 sm:grid-cols-2 lg:grid-cols-4 reveal">
        {principles.map((p) => (
          <GlassPanel key={p.label} className="p-5">
            <p className="font-mono text-xs font-medium tracking-wider uppercase text-gold mb-3">
              {p.label}
            </p>
            <p className="text-sm leading-relaxed text-text-muted">
              {p.description}
            </p>
          </GlassPanel>
        ))}
      </div>
    </Section>
  );
}
