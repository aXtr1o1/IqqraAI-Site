type SourceChipProps = {
  label: string;
  variant?: "smartfm" | "calculated" | "synced" | "default";
  detail?: string;
};

export function SourceChip({
  label,
  variant = "default",
  detail,
}: SourceChipProps) {
  const dotColors = {
    smartfm: "bg-cyan",
    calculated: "bg-gold",
    synced: "bg-green",
    default: "bg-text-muted",
  };

  return (
    <span className="inline-flex items-center gap-2 rounded-full bg-surface/80 px-3 py-1 border border-border-subtle">
      <span className={`h-1.5 w-1.5 rounded-full ${dotColors[variant]}`} />
      <span className="font-mono text-[10px] font-medium tracking-wider uppercase text-text-secondary">
        {label}
      </span>
      {detail && (
        <>
          <span className="text-text-faint">·</span>
          <span className="font-mono text-[10px] text-text-muted">{detail}</span>
        </>
      )}
    </span>
  );
}
