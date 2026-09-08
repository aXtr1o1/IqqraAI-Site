import type { ReactNode } from "react";

type SectionHeadingProps = {
  eyebrow?: string;
  title: string | ReactNode;
  description?: string;
  align?: "left" | "center";
  className?: string;
};

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "center",
  className = "",
}: SectionHeadingProps) {
  const alignClass = align === "center" ? "text-center mx-auto" : "text-left";

  return (
    <div className={`reveal max-w-3xl ${alignClass} ${className}`}>
      {eyebrow && (
        <p className="mb-4 font-mono text-xs font-medium tracking-[0.2em] uppercase text-gold">
          {eyebrow}
        </p>
      )}
      <h2 className="text-3xl font-semibold leading-tight tracking-tight sm:text-4xl lg:text-5xl text-text-primary">
        {title}
      </h2>
      {description && (
        <p className="mt-5 text-base leading-relaxed sm:text-lg text-text-secondary">
          {description}
        </p>
      )}
    </div>
  );
}
