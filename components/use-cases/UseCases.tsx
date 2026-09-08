"use client";

import { useState } from "react";
import { useCases } from "@/content/use-cases";
import { SECTION_IDS } from "@/lib/constants";
import { GlassPanel } from "@/components/ui/GlassPanel";

export function UseCases() {
  const [activeId, setActiveId] = useState(useCases[0].id);
  const active = useCases.find((uc) => uc.id === activeId) ?? useCases[0];

  return (
    <section
      id={SECTION_IDS.useCases}
      className="py-20 md:py-28 lg:py-32 bg-obsidian"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
        {/* Heading */}
        <div className="text-center mb-12">
          <p className="mb-4 font-mono text-xs font-medium tracking-[0.2em] uppercase text-gold">
            Use Cases
          </p>
          <h2 className="text-3xl font-semibold leading-tight tracking-tight sm:text-4xl lg:text-5xl text-text-primary">
            Real Facility Operations.
            <br />
            <span className="text-text-secondary">Intelligent Answers.</span>
          </h2>
        </div>

        {/* Tabs */}
        <div className="mb-8 flex justify-center">
          <div
            className="inline-flex flex-wrap justify-center gap-1 rounded-xl bg-surface/60 p-1.5 border border-border"
            role="tablist"
            aria-label="Use case tabs"
          >
            {useCases.map((uc) => (
              <button
                key={uc.id}
                role="tab"
                aria-selected={activeId === uc.id}
                onClick={() => setActiveId(uc.id)}
                className={`px-4 py-2 text-sm font-medium rounded-lg transition-all duration-200 ${
                  activeId === uc.id
                    ? "bg-gold/10 text-gold border border-gold/20"
                    : "text-text-muted hover:text-text-secondary"
                }`}
              >
                <span className="mr-1.5" aria-hidden="true">
                  {uc.icon}
                </span>
                <span className="hidden sm:inline">{uc.label}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Content */}
        <div className="max-w-3xl mx-auto" key={active.id}>
          <div className="grid gap-6 md:grid-cols-2 animate-fade-in">
            {/* Before */}
            <GlassPanel className="p-6">
              <p className="font-mono text-[10px] tracking-wider uppercase text-text-faint mb-3">
                Before Iqqra
              </p>
              <p className="text-sm leading-relaxed text-text-muted">
                {active.before}
              </p>
            </GlassPanel>

            {/* With Iqqra */}
            <GlassPanel className="p-6" gold>
              <p className="font-mono text-[10px] tracking-wider uppercase text-gold mb-3">
                With Iqqra
              </p>
              <p className="text-sm leading-relaxed text-text-secondary">
                {active.withIqqra}
              </p>
              {active.example && (
                <div className="mt-4 rounded-lg bg-obsidian/60 p-3 border border-border-subtle">
                  <p className="text-xs text-text-faint font-mono mb-1">
                    Example query
                  </p>
                  <p className="text-sm text-text-primary italic">
                    &ldquo;{active.example}&rdquo;
                  </p>
                </div>
              )}
            </GlassPanel>
          </div>
        </div>
      </div>
    </section>
  );
}
