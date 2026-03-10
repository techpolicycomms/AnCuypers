export type LeadStatus = 'new' | 'qualified' | 'unqualified' | 'contacted' | 'converted' | 'lost';
export type LeadSource = 'website' | 'google_ads' | 'meta_ads' | 'referral' | 'organic';

export interface Lead {
  id: string;
  // ── Contact ────────────────────────────────────────────────────────
  firstName: string;
  lastName: string;
  email: string;
  phone?: string;
  // ── Professional context ───────────────────────────────────────────
  company?: string;
  jobTitle?: string;
  // ── Intake ────────────────────────────────────────────────────────
  budget?: 'full' | 'discounted' | 'package' | 'unsure';
  timeline?: string;
  challenge?: string;
  goals?: string;
  // ── Session preferences ────────────────────────────────────────────
  preferredLanguage?: 'en' | 'fr' | 'nl';
  sessionFormat?: 'in-person' | 'remote' | 'either';
  insuranceProvider?: string;
  // ── CRM ────────────────────────────────────────────────────────────
  status: LeadStatus;
  score: number;           // 0–100 rule-based fit score
  source: LeadSource;
  adminNotes?: string;     // An's private notes on the lead
  // ── Attribution ───────────────────────────────────────────────────
  utmSource?: string;
  utmMedium?: string;
  utmCampaign?: string;
  adClickId?: string;      // gclid (Google) or fbclid (Meta)
  // ── Automation ────────────────────────────────────────────────────
  aiQualificationNotes?: string;
  suggestedBookingSlot?: string;
  bookedSlotId?: string;   // FK to BookingSlot.id
  // ── Timestamps ────────────────────────────────────────────────────
  createdAt: string;       // ISO 8601
  updatedAt: string;       // ISO 8601
}

export interface BookingSlot {
  id: string;
  date: string;            // YYYY-MM-DD
  time: string;            // HH:MM (CET)
  duration: number;        // minutes: 15 = discovery, 50 = full session
  available: boolean;
  leadId?: string;
  leadName?: string;       // denormalised for quick display in admin
  leadEmail?: string;
  type: 'discovery' | 'consultation' | 'follow-up';
  bookedAt?: string;       // ISO 8601 — when the booking was made
}

export interface Campaign {
  id: string;
  name: string;
  platform: 'google' | 'meta';
  status: 'active' | 'paused' | 'ended';
  budget: number;          // CHF
  spent: number;           // CHF
  impressions: number;
  clicks: number;
  conversions: number;
  leads: number;
  startDate: string;       // YYYY-MM-DD
  endDate?: string;
}

export interface AutomationRule {
  id: string;
  name: string;
  trigger: 'new_lead' | 'lead_qualified' | 'booking_created' | 'no_response_48h';
  action: 'send_email' | 'send_sms' | 'create_task' | 'notify_slack';
  active: boolean;
  template?: string;
}
