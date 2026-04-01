export type LeadStatus =
  | "lead"
  | "contacted"
  | "replied"
  | "call_booked"
  | "founding_member"
  | "closed";

export type Platform = "linkedin" | "twitter" | "email";

export interface Lead {
  id: string;
  name: string;
  platform: Platform;
  profile_url: string;
  email: string | null;
  notes: string;
  status: LeadStatus;
  relevance_score: number | null;
  pain_signal: boolean;
  last_contacted_at: string | null;
  follow_up_due_at: string | null;
  created_at: string;
}

export const LEAD_STATUSES: LeadStatus[] = [
  "lead",
  "contacted",
  "replied",
  "call_booked",
  "founding_member",
  "closed",
];

export const STATUS_LABELS: Record<LeadStatus, string> = {
  lead: "Lead",
  contacted: "Contacted",
  replied: "Replied",
  call_booked: "Call Booked",
  founding_member: "Founding Member",
  closed: "Closed",
};

export const PLATFORM_LABELS: Record<Platform, string> = {
  linkedin: "LinkedIn",
  twitter: "Twitter/X",
  email: "Email",
};

// Module 2 — DM Generator
export type ScriptType = "cold_open" | "pain_first" | "founding_offer";

export interface DMVariant {
  variant: number;
  text: string;
}

export interface OutreachMessage {
  id: string;
  lead_id: string;
  message_type: string;
  draft_text: string;
  sent_text: string | null;
  sent_at: string | null;
  platform: string;
  created_at: string;
}

export const SCRIPT_LABELS: Record<ScriptType, string> = {
  cold_open: "Cold Open",
  pain_first: "Pain First",
  founding_offer: "Founding Offer",
};

export const SCRIPT_DESCRIPTIONS: Record<ScriptType, string> = {
  cold_open: "Ask about their research process. No mention of StoryCraft.",
  pain_first: "They posted about research stress. Acknowledge it, mention you're building something.",
  founding_offer: "After 2-3 exchanges. Make the 5-founder offer.",
};

// Module 3 — Lead Finder
export interface EnrichedLead {
  name: string;
  platform: Platform;
  profile_url: string;
  summary: string;
  relevance_score: number;
  pain_signals: string[];
  pain_signal: boolean;
}

// Module 4 — Content Drafts
export type ContentAngle = "educational" | "cautionary" | "authority";
export type ContentPlatform = "twitter" | "linkedin" | "both";

export interface ContentDraft {
  id: string;
  topic: string;
  platform: string;
  draft_text: string;
  published_at: string | null;
  created_at: string;
}

export const ANGLE_LABELS: Record<ContentAngle, string> = {
  educational: "Educational",
  cautionary: "Cautionary Tale",
  authority: "Authority Building",
};
