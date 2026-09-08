"use client";

import { useEffect, useRef, type ReactNode } from "react";

type SectionProps = {
  id?: string;
  children: ReactNode;
  className?: string;
  background?: "obsidian" | "carbon" | "surface";
  padded?: boolean;
};

export function Section({
  id,
  children,
  className = "",
  background = "obsidian",
  padded = true,
}: SectionProps) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.querySelectorAll(".reveal").forEach((child) => {
              child.classList.add("visible");
            });
          }
        });
      },
      { threshold: 0.1, rootMargin: "0px 0px -60px 0px" }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const bgClass =
    background === "carbon"
      ? "bg-carbon"
      : background === "surface"
        ? "bg-surface"
        : "bg-obsidian";

  return (
    <section
      id={id}
      ref={ref}
      className={`${bgClass} ${padded ? "py-20 md:py-28 lg:py-32" : ""} ${className}`}
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
        {children}
      </div>
    </section>
  );
}
