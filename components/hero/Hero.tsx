import { SECTION_IDS, CTA_PRIMARY, CTA_SECONDARY } from "@/lib/constants";
import { Button } from "@/components/ui/Button";
import { HeroIntelligenceDemo } from "./HeroIntelligenceDemo";

export function Hero() {
  return (
    <section
      id={SECTION_IDS.hero}
      className="relative min-h-screen flex flex-col justify-center overflow-hidden bg-obsidian pt-16"
    >
      {/* Ambient background */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-[600px] h-[600px] bg-gold/[0.03] rounded-full blur-[120px]" />
        <div className="absolute bottom-1/4 right-1/3 w-[500px] h-[500px] bg-cyan/[0.02] rounded-full blur-[100px]" />
        {/* Grid pattern */}
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage:
              "linear-gradient(rgba(255,255,255,0.06) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.06) 1px, transparent 1px)",
            backgroundSize: "60px 60px",
          }}
        />
      </div>

      <div className="relative mx-auto max-w-7xl px-5 sm:px-6 lg:px-8 w-full">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left — Copy */}
          <div className="max-w-2xl">
            <p className="animate-fade-in mb-6 font-mono text-xs font-medium tracking-[0.2em] uppercase text-gold">
              Enterprise Intelligence
            </p>

            <h1 className="animate-fade-in delay-100 text-4xl font-semibold leading-[1.1] tracking-tight sm:text-5xl lg:text-6xl">
              <span className="gold-text">Enterprise Intelligence</span>
              <br />
              <span className="text-text-primary">for Facility Management</span>
            </h1>

            <p className="animate-fade-in delay-200 mt-4 text-lg font-light text-text-secondary sm:text-xl lg:text-2xl">
              Ask your operations.{" "}
              <span className="text-text-primary">Understand what matters.</span>
            </p>

            <p className="animate-fade-in delay-300 mt-6 max-w-lg text-base leading-relaxed text-text-muted">
              Iqqra brings conversational intelligence, operational analytics,
              asset intelligence and voice interaction into the SmartFM
              ecosystem — turning facility operations into answers you can
              understand and decisions you can act on.
            </p>

            <div className="animate-fade-in delay-400 mt-10 flex flex-wrap items-center gap-4">
              <Button href={`#${SECTION_IDS.cta}`} variant="primary" size="lg">
                {CTA_PRIMARY}
              </Button>
              <Button href={`#${SECTION_IDS.askAi}`} variant="secondary" size="lg">
                {CTA_SECONDARY}
              </Button>
            </div>

            <a
              href={`#${SECTION_IDS.nanoAi}`}
              className="animate-fade-in delay-500 mt-5 inline-flex items-center gap-1.5 text-sm text-text-muted hover:text-gold transition-colors"
            >
              Discover Nano AI
              <span aria-hidden="true">→</span>
            </a>
          </div>

          {/* Right — Intelligence Demo */}
          <div className="animate-fade-in delay-300 lg:pl-4">
            <HeroIntelligenceDemo />
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-fade-in delay-700">
        <div className="flex flex-col items-center gap-2 text-text-faint">
          <span className="text-[10px] font-mono tracking-widest uppercase">Scroll</span>
          <div className="h-8 w-px bg-gradient-to-b from-text-faint to-transparent" />
        </div>
      </div>
    </section>
  );
}
