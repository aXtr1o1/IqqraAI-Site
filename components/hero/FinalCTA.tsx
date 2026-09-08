import { SECTION_IDS, CTA_PRIMARY, CTA_CONTACT, CTA_PRIMARY_HREF, CTA_CONTACT_HREF } from "@/lib/constants";
import { Button } from "@/components/ui/Button";

export function FinalCTA() {
  return (
    <section
      id={SECTION_IDS.cta}
      className="relative py-24 md:py-32 bg-obsidian overflow-hidden"
    >
      {/* Ambient glow */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] bg-gold/[0.03] rounded-full blur-[140px]" />
      </div>

      <div className="relative mx-auto max-w-3xl px-5 sm:px-6 lg:px-8 text-center">
        <h2 className="text-3xl font-semibold leading-tight tracking-tight sm:text-4xl lg:text-5xl text-text-primary">
          Turn Facility Management data
          <br />
          <span className="gold-text">
            into Facility Management intelligence.
          </span>
        </h2>

        <p className="mt-6 text-base leading-relaxed text-text-secondary max-w-xl mx-auto">
          See how IQQRA can bring conversational intelligence, operational
          analysis, asset intelligence and voice interaction into your SmartFM
          environment.
        </p>

        <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
          <Button variant="primary" size="lg" href={CTA_PRIMARY_HREF}>
            {CTA_PRIMARY}
          </Button>
          <Button variant="secondary" size="lg" href={CTA_CONTACT_HREF}>
            {CTA_CONTACT}
          </Button>
        </div>
      </div>
    </section>
  );
}
