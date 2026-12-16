export const PARTNERS = [
  { name: "OpenAI", tier: "Services", icon: "openai" },
  { name: "Google", tier: "Premier", icon: "google" },
  { name: "Meta", tier: "Business", icon: "meta" },
  { name: "TikTok", tier: "Marketing", icon: "tiktok" },
  { name: "Snapchat", tier: "Ads", icon: "snapchat" },
  { name: "X", tier: "Ads", icon: "x" },
  { name: "LinkedIn", tier: "Marketing", icon: "linkedin" },
  { name: "Spotify", tier: "Ads", icon: "spotify" },
] as const;

export type PartnerIconName = (typeof PARTNERS)[number]["icon"];
