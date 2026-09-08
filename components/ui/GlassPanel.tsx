import type { ReactNode } from "react";

type GlassPanelProps = {
  children: ReactNode;
  className?: string;
  intensity?: "subtle" | "medium" | "strong";
  gold?: boolean;
};

export function GlassPanel({
  children,
  className = "",
  intensity = "medium",
  gold = false,
}: GlassPanelProps) {
  const intensityStyles = {
    subtle: "bg-surface/40 backdrop-blur-md border-border-subtle",
    medium: "bg-surface/60 backdrop-blur-xl border-border",
    strong: "bg-carbon/80 backdrop-blur-2xl border-border",
  };

  const goldBorder = gold ? "border-border-gold" : "";

  return (
    <div
      className={`rounded-xl border ${intensityStyles[intensity]} ${goldBorder} ${className}`}
    >
      {children}
    </div>
  );
}
