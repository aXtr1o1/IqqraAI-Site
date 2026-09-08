import { Section } from "@/components/layout/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { GlassPanel } from "@/components/ui/GlassPanel";
import { SECTION_IDS } from "@/lib/constants";

const trustPrinciples = [
  {
    label: "SmartFM as System of Record",
    description:
      "All operational data flows from SmartFM — the governed, auditable Facility Management platform.",
  },
  {
    label: "Role-Aware Interaction",
    description:
      "Intelligence respects the role structure and access controls defined within SmartFM.",
  },
  {
    label: "Deterministic Calculation",
    description:
      "KPIs, comparisons and operational metrics use deterministic logic — not model approximation.",
  },
  {
    label: "Data Provenance",
    description:
      "Every answer shows its source, scope, freshness and record count. Numbers are traceable.",
  },
  {
    label: "Governed Actions",
    description:
      "Any action triggered through IQQRA follows SmartFM workflows and approval structures.",
  },
  {
    label: "Deployment Flexibility",
    description:
      "IQQRA is designed for enterprise deployment within existing infrastructure boundaries.",
  },
];

export function EnterpriseTrust() {
  return (
    <Section id={SECTION_IDS.trust} background="carbon">
      <SectionHeading
        eyebrow="Enterprise Trust"
        title={
          <>
            Operational intelligence
            <br />
            <span className="text-text-secondary">
              needs operational control.
            </span>
          </>
        }
        description="IQQRA augments SmartFM operational workflows. It does not replace the controls that govern them."
      />

      {/* Trust principles grid */}
      <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 reveal">
        {trustPrinciples.map((p) => (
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

      {/* SmartFM Foundation */}
      <div className="mt-16 reveal">
        <GlassPanel className="p-6 sm:p-8 text-center max-w-2xl mx-auto">
          <div className="flex items-center justify-center gap-2 mb-4">
            <span className="h-2 w-2 rounded-full bg-cyan" />
            <span className="font-mono text-sm font-medium tracking-wider uppercase text-cyan">
              SmartFM Foundation
            </span>
          </div>
          <h3 className="text-xl font-semibold text-text-primary mb-3">
            Built on a real Facility Management operating system.
          </h3>
          <p className="text-sm leading-relaxed text-text-muted mb-6">
            IQQRA isn&apos;t an AI layer searching for a use case. It is
            intelligence built around operational Facility Management context.
          </p>

          {/* Domain chips */}
          <div className="flex flex-wrap justify-center gap-2">
            {[
              "Facilities",
              "Assets",
              "Maintenance",
              "SLA",
              "Contracts",
              "Workforce",
              "Workflows",
            ].map((domain) => (
              <span
                key={domain}
                className="rounded-full bg-surface/60 border border-cyan/10 px-3 py-1.5 font-mono text-[10px] tracking-wider uppercase text-cyan/70"
              >
                {domain}
              </span>
            ))}
          </div>
        </GlassPanel>
      </div>
    </Section>
  );
}
