import { Section } from "@/components/layout/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { GlassPanel } from "@/components/ui/GlassPanel";
import { SourceChip } from "@/components/ui/SourceChip";
import { SECTION_IDS } from "@/lib/constants";
import { fastAskDemo, advancedAskDemo } from "@/content/ask-ai";

export function AskAISection() {
  return (
    <Section id={SECTION_IDS.askAi} background="carbon">
      <SectionHeading
        eyebrow="Facility Data Intelligence"
        title={
          <>
            Ask your facility operations.
            <br />
            <span className="text-text-secondary">
              Get answers you can understand.
            </span>
          </>
        }
        description="From exact operational retrieval to deeper analysis and asset-level intelligence — ASK AI adapts its response to match the complexity of your question."
      />

      <div className="mt-16 grid gap-8 lg:grid-cols-2">
        {/* Fast ASK Demo */}
        <div className="reveal">
          <GlassPanel className="p-5 sm:p-6 h-full" gold>
            <div className="flex items-center gap-2 mb-5 pb-3 border-b border-border">
              <span className="font-mono text-[11px] tracking-wider uppercase text-gold">
                Fast ASK
              </span>
              <span className="font-mono text-[10px] text-text-faint ml-auto">
                Retrieve
              </span>
            </div>

            {/* Query */}
            <div className="flex justify-end mb-3">
              <div className="rounded-xl rounded-br-sm bg-surface px-4 py-2.5 max-w-[90%] border border-border">
                <p className="text-sm text-text-primary">{fastAskDemo.query}</p>
              </div>
            </div>

            {/* Response */}
            <div className="rounded-xl rounded-bl-sm border border-border-gold/50 bg-surface/60 p-4 mb-4">
              <p className="text-2xl font-mono font-semibold text-gold mb-2">
                {fastAskDemo.answer}
              </p>
              <div className="flex flex-wrap gap-2">
                {fastAskDemo.sources.map((src) => (
                  <SourceChip key={src} label={src} variant="smartfm" />
                ))}
                <SourceChip label={fastAskDemo.freshness} variant="synced" />
              </div>
            </div>

            {/* Follow-up table */}
            {fastAskDemo.followUp && (
              <>
                <div className="flex justify-end mb-3">
                  <div className="rounded-xl rounded-br-sm bg-surface px-4 py-2.5 border border-border">
                    <p className="text-sm text-text-primary">
                      {fastAskDemo.followUp.query}
                    </p>
                  </div>
                </div>

                <div className="rounded-lg border border-border overflow-hidden">
                  <table className="w-full text-sm">
                    <thead>
                      <tr className="bg-surface/80">
                        <th className="text-left px-4 py-2.5 font-mono text-[10px] tracking-wider uppercase text-text-muted" scope="col">
                          Locality
                        </th>
                        <th className="text-right px-4 py-2.5 font-mono text-[10px] tracking-wider uppercase text-text-muted" scope="col">
                          Count
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      {fastAskDemo.followUp.tableData?.map((row, i) => (
                        <tr
                          key={row.locality}
                          className={`border-t border-border-subtle ${i === 0 ? "bg-gold/[0.03]" : ""}`}
                        >
                          <td className="px-4 py-2.5 text-text-primary">
                            {row.locality}
                          </td>
                          <td className="px-4 py-2.5 text-right font-mono text-text-secondary">
                            {row.count.toLocaleString()}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </>
            )}
          </GlassPanel>
        </div>

        {/* Advanced ASK Demo */}
        <div className="reveal">
          <GlassPanel className="p-5 sm:p-6 h-full" gold>
            <div className="flex items-center gap-2 mb-5 pb-3 border-b border-border">
              <span className="font-mono text-[11px] tracking-wider uppercase text-gold">
                Advanced ASK
              </span>
              <span className="font-mono text-[10px] text-text-faint ml-auto">
                Analyze
              </span>
            </div>

            {/* Query */}
            <div className="flex justify-end mb-3">
              <div className="rounded-xl rounded-br-sm bg-surface px-4 py-2.5 max-w-[90%] border border-border">
                <p className="text-sm text-text-primary">
                  {advancedAskDemo.query}
                </p>
              </div>
            </div>

            {/* Analysis Result */}
            <div className="rounded-xl rounded-bl-sm border border-border-gold/50 bg-surface/60 p-4 mb-4">
              <p className="text-sm leading-relaxed text-text-secondary mb-4">
                {advancedAskDemo.answer}
              </p>

              {/* Metrics grid */}
              {advancedAskDemo.metrics && (
                <div className="grid grid-cols-2 gap-2 mb-4">
                  {advancedAskDemo.metrics.map((m) => {
                    const color =
                      m.severity === "critical"
                        ? "text-red"
                        : m.severity === "warning"
                          ? "text-amber"
                          : "text-text-primary";
                    return (
                      <div
                        key={m.label}
                        className="rounded-lg bg-obsidian/60 p-3 border border-border-subtle"
                      >
                        <p className="text-[10px] font-mono tracking-wider uppercase text-text-muted mb-1">
                          {m.label}
                        </p>
                        <p className={`text-lg font-mono font-semibold ${color}`}>
                          {m.value}
                        </p>
                      </div>
                    );
                  })}
                </div>
              )}

              {/* Bar chart */}
              {advancedAskDemo.breakdown && (
                <div className="space-y-2">
                  <p className="text-[10px] font-mono tracking-wider uppercase text-text-muted">
                    Breakdown by Category
                  </p>
                  {advancedAskDemo.breakdown.map((item) => {
                    const max = Math.max(
                      ...advancedAskDemo.breakdown!.map((b) =>
                        parseInt(b.value)
                      )
                    );
                    const pct = (parseInt(item.value) / max) * 100;
                    return (
                      <div key={item.category} className="flex items-center gap-3">
                        <span className="text-xs text-text-muted w-20 text-right">
                          {item.category}
                        </span>
                        <div className="flex-1 h-5 bg-obsidian/60 rounded overflow-hidden">
                          <div
                            className="h-full rounded bg-gradient-to-r from-gold-deep to-gold"
                            style={{ width: `${pct}%` }}
                          />
                        </div>
                        <span className="text-xs font-mono text-text-secondary w-8">
                          {item.value}
                        </span>
                      </div>
                    );
                  })}
                </div>
              )}

              <div className="flex flex-wrap gap-2 mt-4">
                {advancedAskDemo.sources.map((src) => (
                  <SourceChip key={src} label={src} variant="smartfm" />
                ))}
                <SourceChip
                  label={advancedAskDemo.recordCount ?? ""}
                  variant="calculated"
                />
              </div>
            </div>
          </GlassPanel>
        </div>
      </div>
    </Section>
  );
}
