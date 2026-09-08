export const SITE_NAME = "IQQRA AI";
export const SITE_TAGLINE = "Enterprise Intelligence for Facility Management";
export const SITE_DESCRIPTION =
  "IQQRA AI brings conversational intelligence, operational analytics, asset intelligence and voice interaction into the SmartFM ecosystem — turning facility operations into answers you can understand and decisions you can act on.";

export const SECTION_IDS = {
  hero: "hero",
  gap: "intelligence-gap",
  platform: "platform",
  products: "products",
  intelligence: "intelligence-in-action",
  askAi: "ask-ai",
  assetLens: "asset-lens",
  nanoAi: "nano-ai",
  domains: "facility-domains",
  howItWorks: "how-it-works",
  useCases: "use-cases",
  trust: "trust",
  cta: "get-started",
} as const;

export const NAV_ITEMS = [
  { label: "Platform", href: `#${SECTION_IDS.platform}` },
  { label: "ASK AI", href: `#${SECTION_IDS.askAi}` },
  { label: "Nano AI", href: `#${SECTION_IDS.nanoAi}` },
  { label: "Use Cases", href: `#${SECTION_IDS.useCases}` },
  { label: "Trust", href: `#${SECTION_IDS.trust}` },
] as const;

export const CTA_PRIMARY = "See IQQRA in Action";
export const CTA_PRIMARY_HREF = "https://axtr.in/talk-to-us";
export const CTA_SECONDARY = "Explore ASK AI";
export const CTA_CONTACT = "Talk to SmartFM Team";
export const CTA_CONTACT_HREF = "https://smartfm.ae";
