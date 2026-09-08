export type VoiceExchange = {
  role: "caller" | "nano";
  content: string;
  isConfirmation?: boolean;
};

export const nanoAIConversation: VoiceExchange[] = [
  {
    role: "caller",
    content: "The AC in our meeting room isn't cooling.",
  },
  {
    role: "nano",
    content: "I found Building A, Level 2. Is this the East Meeting Room?",
  },
  {
    role: "caller",
    content: "Yes.",
    isConfirmation: true,
  },
  {
    role: "nano",
    content: "I can register the service request. Shall I continue?",
  },
  {
    role: "caller",
    content: "Yes.",
    isConfirmation: true,
  },
  {
    role: "nano",
    content: "Ticket BDM-19283 has been registered.",
  },
];

export const nanoTicket = {
  id: "BDM-19283",
  priority: "P2",
  building: "Building A",
  level: "Level 2",
  space: "East Meeting Room",
  category: "HVAC",
  description: "AC not cooling in meeting room",
  status: "Open",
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
