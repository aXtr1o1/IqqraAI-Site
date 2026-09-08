"use client";

import { useState } from "react";
import { scenarios, type Scenario } from "@/content/scenarios";
import { SECTION_IDS } from "@/lib/constants";
import { GlassPanel } from "@/components/ui/GlassPanel";
import { SourceChip } from "@/components/ui/SourceChip";
import { Badge } from "@/components/ui/Badge";

function MetricCard({
  label,
  value,
  severity,
}: {
  label: string;
  value: string;
  severity?: string;
}) {
  const severityColor =
    severity === "critical"
      ? "text-red"
      : severity === "warning"
        ? "text-amber"
        : severity === "healthy"
          ? "text-green"
          : "text-text-primary";

  return (
    <div className="rounded-lg bg-obsidian/60 p-3 border border-border-subtle">
      <p className="text-[10px] font-mono tracking-wider uppercase text-text-muted mb-1">
        {label}
      </p>
      <p className={`text-lg font-mono font-semibold ${severityColor}`}>
        {value}
      </p>
    </div>
  );
}

function ScenarioPanel({ scenario }: { scenario: Scenario }) {
  return (
    <GlassPanel intensity="strong" gold className="p-5 sm:p-6">
      {/* Header */}
      <div className="flex items-center gap-2 mb-5 pb-4 border-b border-border">
        <div className="h-2 w-2 rounded-full bg-gold" />
        <span className="font-mono text-[11px] tracking-wider uppercase text-gold">
          {scenario.id === "voice" ? "Nano AI" : "ASK AI"}
        </span>
        <span className="ml-auto text-xs text-text-faint">
          {scenario.persona}
        </span>
      </div>

      {/* Conversation */}
      <div className="space-y-3">
        {scenario.exchanges.map((exchange, i) => (
          <div key={i}>
            {exchange.role === "user" ? (
              <div className="flex justify-end">
                <div className="rounded-xl rounded-br-sm bg-surface px-4 py-2.5 max-w-[85%] border border-border">
                  <p className="text-sm text-text-primary">{exchange.content}</p>
                </div>
              </div>
            ) : exchange.type === "processing" ? (
              <div className="flex flex-wrap gap-1.5 py-1">
                {scenario.sources.map((src) => (
                  <SourceChip key={src} label={src} variant="smartfm" />
                ))}
              </div>
            ) : (
              <div className="rounded-xl rounded-bl-sm border border-border-gold/50 bg-surface/60 px-4 py-3">
                <p className="text-sm leading-relaxed text-text-secondary">
                  {exchange.content}
                </p>
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Facilities (FM Leadership) */}
      {scenario.facilities && (
        <div className="mt-4 space-y-2">
          {scenario.facilities.map((f) => (
            <div
              key={f.name}
              className="rounded-lg bg-obsidian/60 p-3 border border-border-subtle"
            >
              <div className="flex items-center justify-between mb-1.5">
                <span className="text-sm font-medium text-text-primary">
                  {f.name}
                </span>
                <Badge
                  variant={
                    f.severity === "high"
                      ? "red"
                      : f.severity === "moderate"
                        ? "amber"
                        : "green"
                  }
                >
                  {f.severity === "high"
                    ? "High Attention"
                    : f.severity === "moderate"
                      ? "Moderate"
                      : "Low"}
                </Badge>
              </div>
              <ul className="space-y-0.5">
                {f.details.map((d) => (
                  <li key={d} className="text-xs text-text-muted">
                    · {d}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      )}

      {/* Metrics */}
      {scenario.metrics && (
        <div className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-4">
          {scenario.metrics.map((m) => (
            <MetricCard
              key={m.label}
              label={m.label}
              value={m.value}
              severity={m.severity}
            />
          ))}
        </div>
      )}

      {/* Provenance */}
      <div className="mt-4 flex flex-wrap gap-2">
        <SourceChip label="SmartFM Live" variant="smartfm" />
        <SourceChip label="Analyzed · just now" variant="calculated" />
      </div>
    </GlassPanel>
  );
}

export function IntelligenceInAction() {
  const [activeId, setActiveId] = useState(scenarios[0].id);
  const activeScenario = scenarios.find((s) => s.id === activeId) ?? scenarios[0];

  return (
    <section
      id={SECTION_IDS.intelligence}
      className="py-20 md:py-28 lg:py-32 bg-obsidian"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
        {/* Heading */}
        <div className="text-center mb-12">
          <p className="mb-4 font-mono text-xs font-medium tracking-[0.2em] uppercase text-gold">
            Intelligence in Action
          </p>
          <h2 className="text-3xl font-semibold leading-tight tracking-tight sm:text-4xl lg:text-5xl text-text-primary">
            See how Iqqra moves from a natural question
            <br />
            <span className="text-text-secondary">
              to operational evidence.
            </span>
          </h2>
        </div>

        {/* Tabs */}
        <div className="mb-8 flex justify-center">
          <div
            className="inline-flex flex-wrap justify-center gap-1 rounded-xl bg-surface/60 p-1.5 border border-border"
            role="tablist"
            aria-label="Scenario tabs"
          >
            {scenarios.map((scenario) => (
              <button
                key={scenario.id}
                role="tab"
                aria-selected={activeId === scenario.id}
                aria-controls={`panel-${scenario.id}`}
                onClick={() => setActiveId(scenario.id)}
                className={`px-4 py-2 text-sm font-medium rounded-lg transition-all duration-200 ${
                  activeId === scenario.id
                    ? "bg-gold/10 text-gold border border-gold/20"
                    : "text-text-muted hover:text-text-secondary"
                }`}
              >
                <span className="mr-1.5" aria-hidden="true">
                  {scenario.icon}
                </span>
                {scenario.label}
              </button>
            ))}
          </div>
        </div>

        {/* Panel */}
        <div className="max-w-2xl mx-auto">
          <div
            id={`panel-${activeScenario.id}`}
            role="tabpanel"
            aria-label={activeScenario.label}
            key={activeScenario.id}
            className="animate-fade-in"
          >
            <ScenarioPanel scenario={activeScenario} />
          </div>
        </div>
      </div>
    </section>
  );
}
