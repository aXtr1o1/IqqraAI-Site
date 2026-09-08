export type TableRow = {
  locality: string;
  count: number;
};

export type AskAIDemo = {
  id: string;
  label: string;
  query: string;
  answer: string;
  sources: string[];
  freshness: string;
  recordCount?: string;
  followUp?: {
    query: string;
    tableData?: TableRow[];
  };
  metrics?: {
    label: string;
    value: string;
    trend?: "up" | "down" | "neutral";
    severity?: "critical" | "warning" | "healthy" | "neutral";
  }[];
  breakdown?: {
    category: string;
    value: string;
  }[];
};

export const fastAskDemo: AskAIDemo = {
  id: "fast-ask",
  label: "Fast ASK",
  query: "What is the total number of active equipment records?",
  answer: "3,029 active equipment records",
  sources: ["SmartFM Data", "Assets"],
  freshness: "Synced · 6 min ago",
  recordCount: "3,029 records",
  followUp: {
    query: "List the top 5 localities",
    tableData: [
      { locality: "Doha", count: 2122 },
      { locality: "Airside Area", count: 842 },
      { locality: "Location 1", count: 442 },
      { locality: "Terminal A1", count: 240 },
      { locality: "Terminal A2", count: 161 },
    ],
  },
};

export const advancedAskDemo: AskAIDemo = {
  id: "advanced-ask",
  label: "Advanced ASK",
  query: "Why did reactive maintenance increase this month?",
  answer:
    "Reactive maintenance increased 31% month-over-month. The primary drivers were HVAC (+18 work orders) and Electrical (+9 work orders). 74% of the increase originated from 5 recurring assets, suggesting systemic reliability issues rather than isolated incidents.",
  sources: ["SmartFM Data", "Work Orders", "Assets"],
  freshness: "Analyzed · just now",
  recordCount: "1,847 work orders analyzed",
  metrics: [
    { label: "Reactive MoM", value: "+31%", trend: "up", severity: "warning" },
    { label: "HVAC Increase", value: "+18", trend: "up", severity: "warning" },
    { label: "Electrical", value: "+9", trend: "up", severity: "neutral" },
    { label: "Recurring Assets", value: "5", trend: "neutral", severity: "critical" },
  ],
  breakdown: [
    { category: "HVAC", value: "18" },
    { category: "Electrical", value: "9" },
    { category: "Plumbing", value: "4" },
    { category: "Civil", value: "3" },
    { category: "Other", value: "2" },
  ],
};

export const assetLensDemo = {
  assetId: "AHU-T2-04",
  assetType: "Air Handling Unit",
  location: "Terminal A2, Level 2",
  status: "Operational",
  condition: "Watch",
  steps: [
    {
      step: 1,
      label: "Identify",
      description: "Scan barcode or search by asset ID",
    },
    {
      step: 2,
      label: "Understand",
      description: "View identity, location, classification and status",
    },
    {
      step: 3,
      label: "Maintain",
      description: "Access maintenance history, work orders and schedules",
    },
    {
      step: 4,
      label: "Measure",
      description: "Review reliability metrics, cost and lifecycle data",
    },
  ],
  details: {
    identity: [
      { label: "Asset ID", value: "AHU-T2-04" },
      { label: "Type", value: "Air Handling Unit" },
      { label: "Manufacturer", value: "Carrier" },
      { label: "Model", value: "39HQ Series" },
      { label: "Location", value: "Terminal A2, Level 2" },
      { label: "Status", value: "Operational" },
    ],
    maintenance: [
      { label: "Total Work Orders", value: "47" },
      { label: "Open Work Orders", value: "3" },
      { label: "Last PPM", value: "2026-08-12" },
      { label: "Next PPM Due", value: "2026-09-12" },
      { label: "Breakdowns (Q3)", value: "12" },
    ],
    reliability: [
      { label: "Condition", value: "Watch" },
      { label: "Breakdowns (YTD)", value: "28" },
      { label: "MTBF", value: "13 days" },
      { label: "Downtime (YTD)", value: "84 hours" },
    ],
  },
};
