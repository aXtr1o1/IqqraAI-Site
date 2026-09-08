type BadgeProps = {
  children: React.ReactNode;
  variant?: "default" | "gold" | "cyan" | "green" | "amber" | "red";
  className?: string;
};

export function Badge({
  children,
  variant = "default",
  className = "",
}: BadgeProps) {
  const variants = {
    default: "bg-surface text-text-secondary border-border",
    gold: "bg-gold/10 text-gold border-gold/20",
    cyan: "bg-cyan/10 text-cyan border-cyan/20",
    green: "bg-green/10 text-green border-green/20",
    amber: "bg-amber/10 text-amber border-amber/20",
    red: "bg-red/10 text-red border-red/20",
  };

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 font-mono text-[11px] font-medium tracking-wider uppercase ${variants[variant]} ${className}`}
    >
      {children}
    </span>
  );
}
