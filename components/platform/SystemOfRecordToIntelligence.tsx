import { Section } from "@/components/layout/Section";
import { SECTION_IDS } from "@/lib/constants";
import { GlassPanel } from "@/components/ui/GlassPanel";

export function SystemOfRecordToIntelligence() {
  return (
    <Section id={SECTION_IDS.platform}>
      <div className="reveal text-center mb-16">
        <p className="font-mono text-xs font-medium tracking-[0.2em] uppercase text-gold mb-4">
          Platform
        </p>
        <h2 className="text-3xl font-semibold leading-tight tracking-tight sm:text-4xl lg:text-5xl text-text-primary">
          From System of Record
          <br />
          <span className="text-text-secondary">to System of Intelligence</span>
        </h2>
      </div>

      {/* Architecture flow */}
      <div className="reveal max-w-3xl mx-auto">
        {/* SmartFM */}
        <GlassPanel className="p-6 text-center mb-1">
          <div className="flex items-center justify-center gap-3 mb-2">
            <span className="h-2 w-2 rounded-full bg-cyan" />
            <span className="font-mono text-sm font-medium tracking-wider uppercase text-cyan">
              SmartFM
            </span>
          </div>
          <p className="text-sm text-text-muted">
            Operational System of Record
          </p>
        </GlassPanel>

        {/* Connector */}
        <div className="flex justify-center py-3">
          <div className="flex flex-col items-center gap-1">
            <div className="h-6 w-px bg-gradient-to-b from-cyan/40 to-gold/40" />
            <span className="font-mono text-[9px] tracking-wider uppercase text-text-faint">
              operational context
            </span>
            <div className="h-6 w-px bg-gradient-to-b from-gold/40 to-gold/20" />
          </div>
        </div>

        {/* Iqqra AI */}
        <GlassPanel className="p-6 text-center mb-1" gold>
          <div className="flex items-center justify-center gap-3 mb-2">
            <span className="h-2 w-2 rounded-full bg-gold" />
            <span className="gold-text font-mono text-sm font-medium tracking-wider uppercase">
              Iqqra AI
            </span>
          </div>
          <p className="text-sm text-text-muted">
            Enterprise Intelligence Layer
          </p>
        </GlassPanel>

        {/* Split connector */}
        <div className="flex justify-center py-3">
          <div className="h-8 w-px bg-gradient-to-b from-gold/30 to-transparent" />
        </div>

        {/* Product split */}
        <div className="grid grid-cols-2 gap-4">
          <GlassPanel className="p-5 text-center" gold>
            <span className="font-mono text-xs font-medium tracking-wider uppercase text-gold">
              ASK AI
            </span>
            <p className="mt-2 text-sm text-text-muted">
              Facility Data Intelligence
            </p>
          </GlassPanel>
          <GlassPanel className="p-5 text-center" gold>
            <span className="font-mono text-xs font-medium tracking-wider uppercase text-gold">
              Nano AI
            </span>
            <p className="mt-2 text-sm text-text-muted">
              Facility Voice Intelligence
            </p>
          </GlassPanel>
        </div>

        {/* Messaging */}
        <div className="reveal mt-14 grid grid-cols-2 gap-8 text-center">
          <div>
            <p className="text-sm text-text-secondary">
              <span className="text-cyan font-medium">SmartFM</span> records the operation.
            </p>
          </div>
          <div>
            <p className="text-sm text-text-secondary">
              <span className="gold-text font-medium">Iqqra</span> understands the operation.
            </p>
          </div>
        </div>
      </div>
    </Section>
  );
}
