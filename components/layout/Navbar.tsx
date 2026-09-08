"use client";

import { useState, useEffect, useCallback } from "react";
import { NAV_ITEMS, CTA_PRIMARY, SECTION_IDS } from "@/lib/constants";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const sectionIds = Object.values(SECTION_IDS);
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { rootMargin: "-40% 0px -55% 0px" }
    );

    sectionIds.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  const closeMobile = useCallback(() => setMobileOpen(false), []);

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = "hidden";
      const onEsc = (e: KeyboardEvent) => {
        if (e.key === "Escape") closeMobile();
      };
      document.addEventListener("keydown", onEsc);
      return () => {
        document.body.style.overflow = "";
        document.removeEventListener("keydown", onEsc);
      };
    }
  }, [mobileOpen, closeMobile]);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? "glass-strong shadow-lg shadow-black/20"
          : "bg-transparent"
      }`}
    >
      <nav
        className="mx-auto flex max-w-7xl items-center justify-between px-5 sm:px-6 lg:px-8 h-16 lg:h-18"
        aria-label="Main navigation"
      >
        {/* Logo */}
        <a
          href="#hero"
          className="flex items-center gap-2 text-lg font-semibold tracking-tight"
        >
          <span className="gold-text text-xl font-bold">Iqqra</span>
          <span className="text-text-primary font-light">AI</span>
        </a>

        {/* Desktop nav */}
        <div className="hidden items-center gap-1 md:flex">
          {NAV_ITEMS.map((item) => {
            const sectionId = item.href.replace("#", "");
            const isActive = activeSection === sectionId;
            return (
              <a
                key={item.label}
                href={item.href}
                className={`relative px-3.5 py-2 text-sm font-medium transition-colors duration-200 rounded-md ${
                  isActive
                    ? "text-gold"
                    : "text-text-secondary hover:text-text-primary"
                }`}
              >
                {item.label}
                {isActive && (
                  <span className="absolute bottom-0.5 left-1/2 -translate-x-1/2 h-0.5 w-5 rounded-full bg-gold" />
                )}
              </a>
            );
          })}
        </div>

        {/* Desktop CTA */}
        <a
          href={`#${SECTION_IDS.cta}`}
          className="hidden md:inline-flex items-center px-5 py-2 text-sm font-medium rounded-lg gold-gradient-bg text-obsidian hover:shadow-[0_0_20px_rgba(212,175,55,0.3)] transition-all duration-300"
        >
          {CTA_PRIMARY}
        </a>

        {/* Mobile menu button */}
        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          className="md:hidden p-2 text-text-secondary hover:text-text-primary"
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
          aria-expanded={mobileOpen}
        >
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
            {mobileOpen ? (
              <path d="M6 6l12 12M6 18L18 6" strokeLinecap="round" />
            ) : (
              <path d="M4 7h16M4 12h16M4 17h16" strokeLinecap="round" />
            )}
          </svg>
        </button>
      </nav>

      {/* Mobile menu */}
      {mobileOpen && (
        <>
          <div
            className="fixed inset-0 bg-black/60 md:hidden z-40"
            onClick={closeMobile}
            aria-hidden="true"
          />
          <div
            className="fixed top-16 right-0 w-72 h-[calc(100vh-4rem)] glass-strong z-50 md:hidden overflow-y-auto"
            role="dialog"
            aria-modal="true"
            aria-label="Navigation menu"
          >
            <div className="flex flex-col p-6 gap-1">
              {NAV_ITEMS.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  onClick={closeMobile}
                  className="px-4 py-3 text-base font-medium text-text-secondary hover:text-gold transition-colors rounded-lg hover:bg-surface/50"
                >
                  {item.label}
                </a>
              ))}
              <div className="mt-4 pt-4 border-t border-border">
                <a
                  href={`#${SECTION_IDS.cta}`}
                  onClick={closeMobile}
                  className="block w-full text-center px-5 py-3 text-sm font-medium rounded-lg gold-gradient-bg text-obsidian"
                >
                  {CTA_PRIMARY}
                </a>
              </div>
            </div>
          </div>
        </>
      )}
    </header>
  );
}
