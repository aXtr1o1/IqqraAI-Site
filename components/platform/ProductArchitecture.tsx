import { Section } from "@/components/layout/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { GlassPanel } from "@/components/ui/GlassPanel";
import { SECTION_IDS } from "@/lib/constants";

const askAiCapabilities = [
  { label: "Fast ASK", verb: "Retrieve", description: "Exact operational answers" },
  { label: "Advanced ASK", verb: "Analyze", description: "Business analysis + intelligence" },
  { label: "Asset Lens", verb: "Understand", description: "Object-centric intelligence" },
];

const nanoCapabilities = [
  { verb: "Listen", description: "Understand natural facility descriptions" },
  { verb: "Resolve", description: "Match context to facilities and assets" },
  { verb: "Interact", description: "Create tickets and trigger workflows" },
];

export function ProductArchitecture() {
  return (
    <Section id={SECTION_IDS.products} background="carbon">
      <SectionHeading
        eyebrow="Two Intelligence Experiences"
        title={
          <>
            Two Intelligence Experiences.
            <br />
            <span className="text-text-secondary">One Facility Context.</span>
          </>
        }
      />

      <div className="mt-16 grid gap-6 lg:grid-cols-2">
        {/* ASK AI */}
        <GlassPanel className="p-6 sm:p-8 reveal" gold>
          <div className="flex items-center gap-3 mb-4">
            <span className="h-2.5 w-2.5 rounded-full bg-gold" />
            <span className="font-mono text-sm font-medium tracking-wider uppercase text-gold">
              ASK AI
            </span>
          </div>
          <h3 className="text-xl font-semibold text-text-primary mb-2">
            Facility Data Intelligence
          </h3>
          <p className="text-sm leading-relaxed text-text-muted mb-6">
            Ask your facility operations naturally — from exact operational
            retrieval to deeper analysis and asset-level intelligence.
          </p>
          <div className="space-y-3">
            {askAiCapabilities.map((cap) => (
              <div
                key={cap.label}
                className="flex items-center gap-4 rounded-lg bg-obsidian/60 p-3.5 border border-border-subtle"
              >
                <span className="font-mono text-[11px] font-medium tracking-wider uppercase text-gold min-w-[90px]">
                  {cap.verb}
                </span>
                <div>
                  <span className="text-sm font-medium text-text-primary">
                    {cap.label}
                  </span>
                  <p className="text-xs text-text-muted mt-0.5">
                    {cap.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </GlassPanel>

        {/* Nano AI */}
        <GlassPanel className="p-6 sm:p-8 reveal">
          <div className="flex items-center gap-3 mb-4">
            <span className="h-2.5 w-2.5 rounded-full bg-gold" />
            <span className="font-mono text-sm font-medium tracking-wider uppercase text-gold">
              Nano AI
            </span>
          </div>
          <h3 className="text-xl font-semibold text-text-primary mb-2">
            Facility Voice Intelligence
          </h3>
          <p className="text-sm leading-relaxed text-text-muted mb-6">
            Turn natural conversations into structured facility-service
            interactions — understanding context and connecting to SmartFM.
          </p>
          <div className="space-y-3">
            {nanoCapabilities.map((cap) => (
              <div
                key={cap.verb}
                className="flex items-center gap-4 rounded-lg bg-obsidian/60 p-3.5 border border-border-subtle"
              >
                <span className="font-mono text-[11px] font-medium tracking-wider uppercase text-gold min-w-[90px]">
                  {cap.verb}
                </span>
                <p className="text-sm text-text-muted">
                  {cap.description}
                </p>
              </div>
            ))}
          </div>
        </GlassPanel>
      </div>
    </Section>
  );
}
