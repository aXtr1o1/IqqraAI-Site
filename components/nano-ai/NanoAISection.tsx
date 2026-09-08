import { Section } from "@/components/layout/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { GlassPanel } from "@/components/ui/GlassPanel";
import { Badge } from "@/components/ui/Badge";
import { SECTION_IDS } from "@/lib/constants";
import { nanoAIConversation, nanoTicket, nanoFlowSteps } from "@/content/nano-ai";

export function NanoAISection() {
  return (
    <Section id={SECTION_IDS.nanoAi} background="carbon">
      <SectionHeading
        eyebrow="Facility Voice Intelligence"
        title={
          <>
            When the easiest interface
            <br />
            <span className="text-text-secondary">is a conversation.</span>
          </>
        }
        description="Nano AI enables users to interact with Facility Management workflows naturally — understanding service context, guiding conversations and connecting ticket/status interactions back to SmartFM."
      />

      <div className="mt-16 grid gap-8 lg:grid-cols-2 items-start">
        {/* Conversation Demo */}
        <div className="reveal">
          <GlassPanel className="p-5 sm:p-6" gold>
            {/* Header */}
            <div className="flex items-center gap-2 mb-5 pb-4 border-b border-border">
              <div className="flex items-center gap-2">
                {/* Waveform */}
                <div className="flex items-end gap-0.5 h-4">
                  {[3, 8, 14, 10, 6, 12, 4, 9, 7].map((h, i) => (
                    <div
                      key={i}
                      className="w-0.5 rounded-full bg-gold/60"
                      style={{
                        height: `${h}px`,
                        animationName: "waveform",
                        animationDuration: `${0.8 + i * 0.1}s`,
                        animationIterationCount: "infinite",
                        animationTimingFunction: "ease-in-out",
                      }}
                    />
                  ))}
                </div>
                <span className="font-mono text-[11px] tracking-wider uppercase text-gold">
                  Nano AI
                </span>
              </div>
              <Badge variant="gold" className="ml-auto">
                Voice Active
              </Badge>
            </div>

            {/* Conversation */}
            <div className="space-y-3">
              {nanoAIConversation.map((exchange, i) => (
                <div key={i}>
                  {exchange.role === "caller" ? (
                    <div className="flex justify-end">
                      <div className="rounded-xl rounded-br-sm bg-surface px-4 py-2.5 max-w-[85%] border border-border">
                        <p className="text-xs text-text-faint mb-1 font-mono">
                          Caller
                        </p>
                        <p className="text-sm text-text-primary">
                          {exchange.content}
                        </p>
                      </div>
                    </div>
                  ) : (
                    <div className="rounded-xl rounded-bl-sm border border-border-gold/50 bg-surface/60 px-4 py-2.5">
                      <p className="text-xs text-gold mb-1 font-mono">
                        Nano AI
                      </p>
                      <p className="text-sm text-text-secondary">
                        {exchange.content}
                      </p>
                    </div>
                  )}
                </div>
              ))}
            </div>

            {/* Ticket Result */}
            <div className="mt-4 rounded-lg bg-obsidian/60 p-4 border border-gold/20">
              <div className="flex items-center justify-between mb-3">
                <span className="font-mono text-sm font-semibold text-gold">
                  {nanoTicket.id}
                </span>
                <Badge variant="amber">{nanoTicket.priority}</Badge>
              </div>
              <div className="grid grid-cols-2 gap-2">
                {[
                  { label: "Building", value: nanoTicket.building },
                  { label: "Level", value: nanoTicket.level },
                  { label: "Space", value: nanoTicket.space },
                  { label: "Category", value: nanoTicket.category },
                ].map((item) => (
                  <div key={item.label}>
                    <p className="text-[10px] font-mono tracking-wider uppercase text-text-muted">
                      {item.label}
                    </p>
                    <p className="text-sm text-text-primary">{item.value}</p>
                  </div>
                ))}
              </div>
            </div>
          </GlassPanel>
        </div>

        {/* Flow Steps */}
        <div className="reveal">
          <div className="space-y-3">
            {nanoFlowSteps.map((flowStep, i) => (
              <div key={flowStep.label} className="flex items-start gap-4">
                {/* Line connector */}
                <div className="flex flex-col items-center">
                  <div className="flex h-8 w-8 items-center justify-center rounded-full border border-gold/30 bg-gold/5">
                    <span className="font-mono text-xs font-bold text-gold">
                      {i + 1}
                    </span>
                  </div>
                  {i < nanoFlowSteps.length - 1 && (
                    <div className="h-8 w-px bg-gradient-to-b from-gold/20 to-transparent mt-1" />
                  )}
                </div>
                <div className="pt-1">
                  <p className="text-sm font-semibold text-text-primary">
                    {flowStep.label}
                  </p>
                  <p className="text-xs text-text-muted mt-0.5">
                    {flowStep.description}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* SmartFM interaction note */}
          <div className="mt-8 rounded-lg bg-surface/40 p-4 border border-border-subtle">
            <div className="flex items-center gap-2 mb-2">
              <span className="h-1.5 w-1.5 rounded-full bg-cyan" />
              <span className="font-mono text-[10px] tracking-wider uppercase text-cyan">
                SmartFM Interaction
              </span>
            </div>
            <p className="text-sm text-text-muted leading-relaxed">
              Every Nano AI conversation connects back to SmartFM — creating
              tickets, resolving status, and interacting with existing workflows
              within the governed operational system.
            </p>
          </div>
        </div>
      </div>
    </Section>
  );
}
