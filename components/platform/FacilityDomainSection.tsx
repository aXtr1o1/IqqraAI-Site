import { Section } from "@/components/layout/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { SECTION_IDS } from "@/lib/constants";

const domains = [
  { name: "Assets", connections: ["Work Orders", "PPM", "Facilities"] },
  { name: "Work Orders", connections: ["Assets", "SLA", "Employees"] },
  { name: "PPM", connections: ["Assets", "Contracts", "Facilities"] },
  { name: "BDM", connections: ["Facilities", "Employees", "SLA"] },
  { name: "Facilities", connections: ["Assets", "BDM", "Space Booking"] },
  { name: "SLA", connections: ["Contracts", "Work Orders", "BDM"] },
  { name: "Contracts", connections: ["SLA", "PPM", "Employees"] },
  { name: "Employees", connections: ["Work Orders", "BDM", "Contracts"] },
  { name: "Facility Audits", connections: ["Facilities", "Assets"] },
  { name: "Space Booking", connections: ["Facilities"] },
];

export function FacilityDomainSection() {
  return (
    <Section id={SECTION_IDS.domains}>
      <SectionHeading
        eyebrow="Facility-Native Intelligence"
        title={
          <>
            Not adapted to Facility Management.
            <br />
            <span className="text-text-secondary">Built around it.</span>
          </>
        }
        description="Iqqra begins with the operational relationships that define Facility Management."
      />

      <div className="mt-14 max-w-4xl mx-auto reveal">
        {/* Domain grid */}
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-5">
          {domains.map((domain) => (
            <div
              key={domain.name}
              className="group rounded-xl bg-surface/60 border border-border p-4 text-center hover:border-gold/30 hover:bg-gold/[0.03] transition-all duration-300"
            >
              <p className="text-sm font-medium text-text-primary group-hover:text-gold transition-colors">
                {domain.name}
              </p>
              <p className="mt-1 text-[10px] text-text-faint font-mono">
                {domain.connections.length} connections
              </p>
            </div>
          ))}
        </div>

        {/* Relationship example */}
        <div className="mt-10 flex items-center justify-center gap-2 flex-wrap text-sm reveal">
          {["Facility", "→", "Asset", "→", "Work Order", "→", "SLA", "→", "Technician"].map(
            (item, i) => (
              <span
                key={i}
                className={
                  item === "→"
                    ? "text-gold/40"
                    : "rounded-md bg-surface/60 px-3 py-1.5 text-text-secondary border border-border-subtle font-mono text-xs"
                }
              >
                {item}
              </span>
            )
          )}
        </div>
      </div>
    </Section>
  );
}
