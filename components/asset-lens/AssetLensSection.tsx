import { Section } from "@/components/layout/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { GlassPanel } from "@/components/ui/GlassPanel";
import { Badge } from "@/components/ui/Badge";
import { SECTION_IDS } from "@/lib/constants";
import { assetLensDemo } from "@/content/ask-ai";

export function AssetLensSection() {
  return (
    <Section id={SECTION_IDS.assetLens}>
      <SectionHeading
        eyebrow="Asset Intelligence"
        title={
          <>
            From an asset barcode
            <br />
            <span className="text-text-secondary">
              to its operational intelligence.
            </span>
          </>
        }
        description="Asset Lens brings identity, maintenance, lifecycle, reliability, work-order and cost context into one dedicated view."
      />

      {/* Steps */}
      <div className="mt-14 grid grid-cols-2 gap-4 md:grid-cols-4 max-w-3xl mx-auto reveal">
        {assetLensDemo.steps.map((step, i) => (
          <div key={step.step} className="text-center">
            <div className="mx-auto mb-3 flex h-10 w-10 items-center justify-center rounded-full border border-gold/30 bg-gold/5">
              <span className="font-mono text-sm font-bold text-gold">
                {step.step}
              </span>
            </div>
            <p className="text-sm font-semibold text-text-primary mb-1">
              {step.label}
            </p>
            <p className="text-xs text-text-muted leading-relaxed">
              {step.description}
            </p>
            {i < assetLensDemo.steps.length - 1 && (
              <div className="hidden md:block absolute" />
            )}
          </div>
        ))}
      </div>

      {/* Asset Lens Demo */}
      <div className="mt-12 max-w-2xl mx-auto reveal">
        <GlassPanel className="p-5 sm:p-6" gold>
          {/* Header */}
          <div className="flex items-center justify-between mb-5 pb-4 border-b border-border">
            <div className="flex items-center gap-2">
              <span className="font-mono text-[11px] tracking-wider uppercase text-gold">
                Asset Lens
              </span>
            </div>
            <Badge variant="amber">Watch</Badge>
          </div>

          {/* Asset Identity */}
          <div className="mb-4">
            <h3 className="text-lg font-semibold text-text-primary mb-1">
              {assetLensDemo.assetId}
            </h3>
            <p className="text-sm text-text-muted">
              {assetLensDemo.assetType} · {assetLensDemo.location}
            </p>
          </div>

          {/* Identity grid */}
          <div className="grid grid-cols-2 gap-px rounded-lg overflow-hidden border border-border mb-4">
            {assetLensDemo.details.identity.map((item) => (
              <div key={item.label} className="bg-surface/60 p-3">
                <p className="text-[10px] font-mono tracking-wider uppercase text-text-muted mb-1">
                  {item.label}
                </p>
                <p className="text-sm font-medium text-text-primary">
                  {item.value}
                </p>
              </div>
            ))}
          </div>

          {/* Maintenance */}
          <div className="mb-4">
            <p className="text-[10px] font-mono tracking-wider uppercase text-text-muted mb-2">
              Maintenance
            </p>
            <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
              {assetLensDemo.details.maintenance.map((item) => (
                <div
                  key={item.label}
                  className="rounded-lg bg-obsidian/60 p-3 border border-border-subtle"
                >
                  <p className="text-[10px] font-mono tracking-wider uppercase text-text-muted mb-1">
                    {item.label}
                  </p>
                  <p className="text-sm font-mono font-medium text-text-primary">
                    {item.value}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Reliability */}
          <div>
            <p className="text-[10px] font-mono tracking-wider uppercase text-text-muted mb-2">
              Reliability
            </p>
            <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
              {assetLensDemo.details.reliability.map((item) => {
                const isCondition = item.label === "Condition";
                return (
                  <div
                    key={item.label}
                    className="rounded-lg bg-obsidian/60 p-3 border border-border-subtle"
                  >
                    <p className="text-[10px] font-mono tracking-wider uppercase text-text-muted mb-1">
                      {item.label}
                    </p>
                    <p
                      className={`text-sm font-mono font-medium ${
                        isCondition ? "text-amber" : "text-text-primary"
                      }`}
                    >
                      {item.value}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Microcopy */}
          <div className="mt-5 pt-4 border-t border-border">
            <p className="text-xs text-text-faint italic text-center">
              One asset. Its operational story.
            </p>
          </div>
        </GlassPanel>
      </div>
    </Section>
  );
}
