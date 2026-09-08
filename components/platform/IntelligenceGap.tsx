import { Section } from "@/components/layout/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { SECTION_IDS } from "@/lib/constants";

const blocks = [
  {
    number: "01",
    title: "Operational data is everywhere",
    description:
      "Assets, work orders, maintenance, complaints, SLA, contracts, workforce and audits generate operational information across every facility.",
  },
  {
    number: "02",
    title: "Insight remains fragmented",
    description:
      "Teams still move between modules, reports, dashboards, spreadsheets and people to connect the operational picture.",
  },
  {
    number: "03",
    title: "Decisions arrive after the signal",
    description:
      "Recurring failures, SLA exposure and workload issues often become obvious only after they become operational problems.",
  },
];

export function IntelligenceGap() {
  return (
    <Section id={SECTION_IDS.gap} background="carbon">
      <SectionHeading
        eyebrow="The Facility Intelligence Gap"
        title={
          <>
            Facility systems capture what happened.
            <br />
            <span className="text-text-secondary">
              Understanding what matters still takes time.
            </span>
          </>
        }
      />

      <div className="mt-16 grid gap-8 md:grid-cols-3 md:gap-12">
        {blocks.map((block) => (
          <div key={block.number} className="reveal">
            <span className="block font-mono text-3xl font-bold text-gold/30 mb-4">
              {block.number}
            </span>
            <h3 className="text-lg font-semibold text-text-primary mb-3">
              {block.title}
            </h3>
            <p className="text-sm leading-relaxed text-text-muted">
              {block.description}
            </p>
          </div>
        ))}
      </div>

      <div className="reveal mt-16 text-center">
        <p className="text-base text-text-secondary">
          <span className="gold-text font-medium">IQQRA</span> turns the
          operating record into an intelligence layer.
        </p>
      </div>
    </Section>
  );
}
