export type LeadStatus = 'new' | 'qualified' | 'unqualified' | 'contacted' | 'converted' | 'lost';
export type LeadSource = 'website' | 'google_ads' | 'meta_ads' | 'referral' | 'organic';

export interface Lead {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  phone?: string;
  company?: string;
  jobTitle?: string;
  budget?: 'full' | 'discounted' | 'package' | 'unsure';
  timeline?: string;
  challenge?: string;
  goals?: string;
  status: LeadStatus;
  score: number; // 0–100 AI-generated fit score
  source: LeadSource;
  utmSource?: string;
  utmMedium?: string;
  utmCampaign?: string;
  adClickId?: string; // gclid / fbclid
  aiQualificationNotes?: string;
  suggestedBookingSlot?: string;
  insuranceProvider?: string;
  preferredLanguage?: 'en' | 'fr' | 'nl';
  sessionFormat?: 'in-person' | 'remote' | 'either';
  createdAt: string;
  updatedAt: string;
}

export interface BookingSlot {
  id: string;
  date: string;
  time: string;
  duration: number; // minutes (15 = discovery call, 50 = full session)
  available: boolean;
  leadId?: string;
  type: 'discovery' | 'consultation' | 'follow-up';
}

export interface Campaign {
  id: string;
  name: string;
  platform: 'google' | 'meta';
  status: 'active' | 'paused' | 'ended';
  budget: number;
  spent: number;
  impressions: number;
  clicks: number;
  conversions: number;
  leads: number;
  startDate: string;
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
