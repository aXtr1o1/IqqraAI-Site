export type Exchange = {
  role: "user" | "system";
  content: string;
  type?: "query" | "processing" | "result" | "evidence" | "followup";
};

export type ResultMetric = {
  label: string;
  value: string;
  trend?: "up" | "down" | "neutral";
  severity?: "critical" | "warning" | "healthy" | "neutral";
};

export type FacilityResult = {
  name: string;
  severity: "high" | "moderate" | "low";
  details: string[];
};

export type Scenario = {
  id: string;
  label: string;
  icon: string;
  persona: string;
  sources: string[];
  exchanges: Exchange[];
  metrics?: ResultMetric[];
  facilities?: FacilityResult[];
};

export const scenarios: Scenario[] = [
  {
    id: "fm-leadership",
    label: "FM Leadership",
    icon: "📊",
    persona: "FM Manager",
    sources: ["Assets", "BDM", "PPM", "SLA"],
    exchanges: [
      {
        role: "user",
        content: "Which facilities need attention today?",
        type: "query",
      },
      {
        role: "system",
        content: "Analyzing Assets, BDM, PPM and SLA exposure…",
        type: "processing",
      },
      {
        role: "system",
        content: "3 facilities require management attention",
        type: "result",
      },
      {
        role: "user",
        content: "Why is Terminal A2 the highest priority?",
        type: "followup",
      },
      {
        role: "system",
        content:
          "71% of current SLA exposure is concentrated in HVAC-related work orders. Three have exceeded normal resolution duration and four remain unassigned.",
        type: "evidence",
      },
    ],
    facilities: [
      {
        name: "Terminal A2",
        severity: "high",
        details: [
          "9 SLA-risk work orders",
          "4 unassigned",
          "2 recurring HVAC issues",
        ],
      },
      {
        name: "Residential High Rise",
        severity: "moderate",
        details: [
          "6 repeated breakdowns",
          "4 overdue maintenance activities",
        ],
      },
      {
        name: "Commercial Block C",
        severity: "low",
        details: [
          "2 pending inspections",
          "1 escalated complaint",
        ],
      },
    ],
  },
  {
    id: "maintenance",
    label: "Maintenance",
    icon: "🔧",
    persona: "Maintenance Lead",
    sources: ["Work Orders", "Assets", "PPM"],
    exchanges: [
      {
        role: "user",
        content: "Why did reactive maintenance increase this month?",
        type: "query",
      },
      {
        role: "system",
        content: "Analyzing work order patterns across maintenance categories…",
        type: "processing",
      },
      {
        role: "system",
        content:
          "Reactive maintenance increased 31% month-over-month. Primary drivers: HVAC (+18 work orders), Electrical (+9 work orders). 74% of the increase came from 5 recurring assets.",
        type: "result",
      },
    ],
    metrics: [
      { label: "Reactive MoM Change", value: "+31%", trend: "up", severity: "warning" },
      { label: "HVAC Increase", value: "+18", trend: "up", severity: "warning" },
      { label: "Electrical Increase", value: "+9", trend: "up", severity: "neutral" },
      { label: "Recurring Assets", value: "5", trend: "neutral", severity: "critical" },
    ],
  },
  {
    id: "asset-reliability",
    label: "Asset Reliability",
    icon: "⚙️",
    persona: "Asset Manager",
    sources: ["Assets", "Work Orders", "BDM"],
    exchanges: [
      {
        role: "user",
        content: "Which assets have the highest breakdown frequency this quarter?",
        type: "query",
      },
      {
        role: "system",
        content: "Analyzing breakdown distribution across asset categories…",
        type: "processing",
      },
      {
        role: "system",
        content:
          "Top 5 assets by breakdown frequency identified. AHU-T2-04 leads with 12 breakdowns in Q3, primarily related to compressor and fan motor failures.",
        type: "result",
      },
    ],
    metrics: [
      { label: "AHU-T2-04", value: "12", trend: "up", severity: "critical" },
      { label: "CHW-P-03", value: "8", trend: "up", severity: "warning" },
      { label: "ELV-B1-02", value: "7", trend: "neutral", severity: "warning" },
      { label: "FCU-L3-18", value: "5", trend: "down", severity: "neutral" },
    ],
  },
  {
    id: "sla",
    label: "SLA",
    icon: "📋",
    persona: "SLA Coordinator",
    sources: ["SLA", "Work Orders", "Contracts"],
    exchanges: [
      {
        role: "user",
        content: "What is our current SLA compliance rate?",
        type: "query",
      },
      {
        role: "system",
        content: "Calculating SLA metrics across active contracts…",
        type: "processing",
      },
      {
        role: "system",
        content:
          "Overall SLA compliance is 87.3% against a target of 95%. Critical gap in HVAC response time — currently at 78% compliance. 14 work orders are within 2 hours of SLA breach.",
        type: "result",
      },
    ],
    metrics: [
      { label: "Overall Compliance", value: "87.3%", trend: "down", severity: "warning" },
      { label: "Target", value: "95%", trend: "neutral", severity: "healthy" },
      { label: "HVAC Compliance", value: "78%", trend: "down", severity: "critical" },
      { label: "At Risk", value: "14", trend: "up", severity: "warning" },
    ],
  },
  {
    id: "helpdesk",
    label: "Helpdesk",
    icon: "🎧",
    persona: "Helpdesk Agent",
    sources: ["BDM", "Facilities", "Employees"],
    exchanges: [
      {
        role: "user",
        content: "Show me open complaints for Building A",
        type: "query",
      },
      {
        role: "system",
        content: "Retrieving active BDM records for Building A…",
        type: "processing",
      },
      {
        role: "system",
        content:
          "8 open complaints for Building A. 3 are high priority (HVAC, plumbing, electrical). Average age: 2.4 days. Oldest unresolved complaint: 5 days (BDM-18742, HVAC – Level 3).",
        type: "result",
      },
    ],
    metrics: [
      { label: "Open Complaints", value: "8", trend: "neutral", severity: "neutral" },
      { label: "High Priority", value: "3", trend: "neutral", severity: "warning" },
      { label: "Avg Age", value: "2.4 days", trend: "neutral", severity: "neutral" },
      { label: "Oldest Open", value: "5 days", trend: "up", severity: "critical" },
    ],
  },
  {
    id: "voice",
    label: "Voice",
    icon: "🎙️",
    persona: "Facility User",
    sources: ["BDM", "Facilities", "SmartFM"],
    exchanges: [
      {
        role: "user",
        content: "The AC in our meeting room isn't cooling.",
        type: "query",
      },
      {
        role: "system",
        content: "I found Building A, Level 2. Is this the East Meeting Room?",
        type: "result",
      },
      {
        role: "user",
        content: "Yes.",
        type: "followup",
      },
      {
        role: "system",
        content:
          "I can register the service request. Shall I continue?",
        type: "result",
      },
      {
        role: "user",
        content: "Yes.",
        type: "followup",
      },
      {
        role: "system",
        content: "Ticket BDM-19283 has been registered. Priority P2. Building A, Level 2, East Meeting Room.",
        type: "result",
      },
    ],
  },
];
