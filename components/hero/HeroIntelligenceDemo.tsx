"use client";

import { useState, useEffect } from "react";
import { GlassPanel } from "@/components/ui/GlassPanel";
import { SourceChip } from "@/components/ui/SourceChip";
import { Badge } from "@/components/ui/Badge";

const SOURCES = ["Assets", "BDM", "PPM", "SLA"];

const FACILITIES = [
  {
    name: "Terminal A2",
    severity: "high" as const,
    label: "High Attention",
    details: ["9 SLA-risk work orders", "4 unassigned", "2 recurring HVAC issues"],
  },
  {
    name: "Residential High Rise",
    severity: "moderate" as const,
    label: "Moderate",
    details: ["6 repeated breakdowns", "4 overdue maintenance"],
  },
];

type DemoStep = "idle" | "query" | "sources" | "result" | "followup" | "evidence";

export function HeroIntelligenceDemo() {
  const [step, setStep] = useState<DemoStep>("idle");

  useEffect(() => {
    const timers = [
      setTimeout(() => setStep("query"), 800),
      setTimeout(() => setStep("sources"), 2200),
      setTimeout(() => setStep("result"), 3800),
      setTimeout(() => setStep("followup"), 7000),
      setTimeout(() => setStep("evidence"), 8800),
    ];
    return () => timers.forEach(clearTimeout);
  }, []);

  const stepVisible = (target: DemoStep, steps: DemoStep[]) =>
    steps.indexOf(step) >= steps.indexOf(target);

  const allSteps: DemoStep[] = ["idle", "query", "sources", "result", "followup", "evidence"];

  return (
    <GlassPanel intensity="strong" gold className="p-5 sm:p-6 max-w-lg mx-auto lg:mx-0">
      {/* Header */}
      <div className="flex items-center gap-2 mb-5 pb-4 border-b border-border">
        <div className="h-2 w-2 rounded-full bg-gold animate-pulse-gold" />
        <span className="font-mono text-[11px] tracking-wider uppercase text-gold">
          ASK AI
        </span>
        <span className="ml-auto font-mono text-[10px] text-text-faint">
          Intelligence Active
        </span>
      </div>

      {/* Query */}
      {stepVisible("query", allSteps) && (
        <div className="animate-fade-in mb-4">
          <div className="flex justify-end">
            <div className="rounded-xl rounded-br-sm bg-surface px-4 py-3 max-w-[85%] border border-border">
              <p className="text-sm text-text-primary">
                Which facilities need attention today?
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Sources */}
      {stepVisible("sources", allSteps) && (
        <div className="animate-fade-in mb-4">
          <div className="flex flex-wrap gap-1.5">
            {SOURCES.map((src, i) => (
              <span
                key={src}
                className="animate-fade-in"
                style={{ animationDelay: `${i * 100}ms` }}
              >
                <SourceChip label={src} variant="smartfm" />
              </span>
            ))}
          </div>
        </div>
      )}

      {/* Result */}
      {stepVisible("result", allSteps) && (
        <div className="animate-fade-in mb-4">
          <div className="rounded-xl rounded-bl-sm border border-border-gold bg-surface/80 p-4">
            {/* Result header */}
            <div className="flex items-center gap-2 mb-3">
              <span className="h-1.5 w-1.5 rounded-full bg-gold" />
              <span className="text-sm font-medium text-gold">
                3 Facilities Need Attention
              </span>
            </div>

            {/* Facility cards */}
            <div className="space-y-2.5">
              {FACILITIES.map((facility) => (
                <div
                  key={facility.name}
                  className="rounded-lg bg-obsidian/60 p-3 border border-border-subtle"
                >
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm font-medium text-text-primary">
                      {facility.name}
                    </span>
                    <Badge
                      variant={
                        facility.severity === "high"
                          ? "red"
                          : facility.severity === "moderate"
                            ? "amber"
                            : "default"
                      }
                    >
                      {facility.label}
                    </Badge>
                  </div>
                  <ul className="space-y-1">
                    {facility.details.map((detail) => (
                      <li
                        key={detail}
                        className="text-xs text-text-muted flex items-start gap-1.5"
                      >
                        <span className="text-text-faint mt-0.5">·</span>
                        {detail}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>

            {/* Provenance */}
            <div className="mt-3 flex flex-wrap gap-2">
              <SourceChip label="SmartFM Live" variant="smartfm" />
              <SourceChip label="2,421 records" variant="calculated" />
            </div>
          </div>
        </div>
      )}

      {/* Follow-up */}
      {stepVisible("followup", allSteps) && (
        <div className="animate-fade-in mb-4">
          <div className="flex justify-end">
            <div className="rounded-xl rounded-br-sm bg-surface px-4 py-3 border border-border">
              <p className="text-sm text-text-primary">Why?</p>
            </div>
          </div>
        </div>
      )}

      {/* Evidence */}
      {stepVisible("evidence", allSteps) && (
        <div className="animate-fade-in">
          <div className="rounded-xl rounded-bl-sm border border-border bg-surface/60 p-4">
            <p className="text-sm leading-relaxed text-text-secondary">
              <span className="text-gold font-medium">71%</span> of current SLA
              exposure is concentrated in HVAC-related work orders.{" "}
              <span className="text-text-primary">
                Three have exceeded normal resolution duration
              </span>{" "}
              and four remain unassigned.
            </p>
          </div>
        </div>
      )}
    </GlassPanel>
  );
}
