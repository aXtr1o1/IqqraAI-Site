export type VoiceExchange = {
  role: "caller" | "nano";
  content: string;
  isConfirmation?: boolean;
};

export const nanoAIConversation: VoiceExchange[] = [
  {
    role: "caller",
    content: "Hey, the AC in the main boardroom is completely dead. It's getting really hot and we have a client meeting in 10 minutes.",
  },
  {
    role: "nano",
    content: "I've pulled up the Main Boardroom on Level 3. The ambient sensor confirms a temperature of 26°C. Should I log an urgent P1 ticket for the HVAC team?",
  },
  {
    role: "caller",
    content: "Yes, please do. Tell them to hurry.",
    isConfirmation: true,
  },
  {
    role: "nano",
    content: "Done. Ticket BDM-19284 is logged as Priority 1 and dispatched to the on-site technician. They'll be there shortly.",
  },
];

export const nanoTicket = {
  id: "BDM-19284",
  priority: "P1",
  building: "HQ Tower",
  level: "Level 3",
  space: "Main Boardroom",
  category: "HVAC",
  description: "AC completely dead in main boardroom",
  status: "Dispatched",
};

export const nanoFlowSteps = [
  { label: "Speak", description: "Natural language input" },
  { label: "Understand", description: "Facility context resolution" },
  { label: "Resolve", description: "Location and asset matching" },
  { label: "Confirm", description: "User verification" },
  { label: "Interact", description: "SmartFM ticket creation" },
];

export const nanoCapabilities = [
  {
    verb: "Listen",
    description: "Understand natural facility service descriptions",
  },
  {
    verb: "Resolve",
    description: "Match context to facilities, assets and locations",
  },
  {
    verb: "Interact",
    description: "Create tickets and trigger SmartFM workflows",
  },
];
