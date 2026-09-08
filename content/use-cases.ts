export type UseCase = {
  id: string;
  label: string;
  icon: string;
  before: string;
  withIqqra: string;
  example?: string;
};

export const useCases: UseCase[] = [
  {
    id: "fm-leadership",
    label: "FM Leadership",
    icon: "📊",
    before:
      "Performance is fragmented across reports, dashboards and operational modules. Building a full picture requires time, manual effort and cross-referencing.",
    withIqqra:
      "Ask which facilities need attention and why. Receive a prioritized operational picture with evidence, trends and actionable recommendations.",
    example: "Which facilities need attention today?",
  },
  {
    id: "maintenance",
    label: "Maintenance",
    icon: "🔧",
    before:
      "Manual investigation across maintenance records, work order histories and asset data to identify patterns and root causes.",
    withIqqra:
      "Identify recurring failure patterns, affected assets and maintenance trends instantly. Understand why reactive maintenance is increasing and where to focus.",
    example: "Why did reactive maintenance increase this month?",
  },
  {
    id: "asset-reliability",
    label: "Asset Reliability",
    icon: "⚙️",
    before:
      "Asset data and history spread across multiple operational views. Building a complete asset picture takes time and expertise.",
    withIqqra:
      "Use Asset Lens to access one intelligence surface — identity, maintenance, reliability, cost and lifecycle in a single view.",
    example: "Show me the operational history of AHU-T2-04",
  },
  {
    id: "sla-management",
    label: "SLA Management",
    icon: "📋",
    before:
      "SLA tracking requires navigating contracts, work orders and compliance dashboards. Risk identification is often reactive.",
    withIqqra:
      "Monitor SLA compliance in real time. Identify at-risk work orders before they breach. Understand exposure by category, facility and contractor.",
    example: "What is our current SLA compliance rate?",
  },
  {
    id: "helpdesk",
    label: "Helpdesk",
    icon: "🎧",
    before:
      "Humans manually translate user descriptions into system requests. Context resolution depends on operator experience.",
    withIqqra:
      "Nano AI structures the interaction around facility context — resolving locations, matching assets and creating tickets through natural conversation.",
    example: "The AC in our meeting room isn't cooling.",
  },
  {
    id: "operations",
    label: "Operations Reporting",
    icon: "📈",
    before:
      "Weekly and monthly reports assembled manually from disparate sources. Data reconciliation consumes significant operational time.",
    withIqqra:
      "Ask operational questions directly and receive structured, evidence-backed answers with provenance. Turn reporting into a conversation.",
    example: "Summarize this month's operational performance",
  },
];
