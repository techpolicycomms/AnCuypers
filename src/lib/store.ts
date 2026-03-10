/**
 * In-memory store — works for demos and local dev.
 *
 * ⚠  On Vercel serverless each cold start resets this state.
 *    For persistence replace with Vercel KV or Supabase (see src/lib/db.ts).
 */
import { Lead, BookingSlot, Campaign } from './types';

// ── Sanitisation ──────────────────────────────────────────────────────────
function san(v: unknown): string {
  if (typeof v !== 'string') return '';
  return v.replace(/<[^>]*>/g, '').trim().slice(0, 2000);
}

function sanitiseLead(r: Omit<Lead, 'id'|'createdAt'|'updatedAt'>): Omit<Lead, 'id'|'createdAt'|'updatedAt'> {
  return {
    ...r,
    firstName:         san(r.firstName),
    lastName:          san(r.lastName),
    email:             san(r.email).toLowerCase(),
    phone:             r.phone              ? san(r.phone)             : undefined,
    company:           r.company            ? san(r.company)           : undefined,
    jobTitle:          r.jobTitle           ? san(r.jobTitle)          : undefined,
    challenge:         r.challenge          ? san(r.challenge)         : undefined,
    goals:             r.goals              ? san(r.goals)             : undefined,
    insuranceProvider: r.insuranceProvider  ? san(r.insuranceProvider) : undefined,
    utmSource:         r.utmSource          ? san(r.utmSource)         : undefined,
    utmMedium:         r.utmMedium          ? san(r.utmMedium)         : undefined,
    utmCampaign:       r.utmCampaign        ? san(r.utmCampaign)       : undefined,
    adClickId:         r.adClickId          ? san(r.adClickId)         : undefined,
  };
}

// ── Validation ────────────────────────────────────────────────────────────
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function validateLead(r: Partial<Lead>): string[] {
  const errors: string[] = [];
  if (!r.firstName?.trim())           errors.push('First name is required');
  if (!r.email?.trim())               errors.push('Email is required');
  else if (!EMAIL_RE.test(r.email))   errors.push('Email format is invalid');
  return errors;
}

// ── Seed data ─────────────────────────────────────────────────────────────
let leads: Lead[] = [
  {
    id: '1', firstName: 'Sophie', lastName: 'M.', email: 'sophie@un.org',
    phone: '+41 79 123 456', company: 'UNHCR', jobTitle: 'Protection Officer',
    budget: 'full', timeline: 'As soon as possible',
    challenge: 'Experiencing burnout after field deployment in Sudan. Struggling to readjust to Geneva.',
    goals: 'Recover from compassion fatigue, reconnect with myself',
    status: 'qualified', score: 92, source: 'google_ads',
    utmCampaign: 'un-staff-burnout-q1',
    aiQualificationNotes: 'High urgency. Humanitarian work context. Burnout + readjustment themes.',
    suggestedBookingSlot: '2026-03-12T10:00:00', bookedSlotId: 'b4',
    preferredLanguage: 'en', sessionFormat: 'in-person', insuranceProvider: 'CIGNA',
    createdAt: '2026-03-08T09:00:00Z', updatedAt: '2026-03-08T09:05:00Z',
  },
  {
    id: '2', firstName: 'Thomas', lastName: 'B.', email: 'thomas.b@icrc.org',
    company: 'ICRC', jobTitle: 'Legal Adviser', budget: 'discounted', timeline: '2-4 weeks',
    challenge: 'Anxiety and low motivation after sudden restructuring at work',
    goals: 'Manage anxiety, regain sense of direction',
    status: 'new', score: 78, source: 'meta_ads', utmCampaign: 'ingo-mental-health-feb',
    aiQualificationNotes: 'Good fit. Anxiety + work disruption. Suggest checking Cigna coverage.',
    preferredLanguage: 'en', sessionFormat: 'remote',
    createdAt: '2026-03-09T08:30:00Z', updatedAt: '2026-03-09T08:30:00Z',
  },
  {
    id: '3', firstName: 'Marie', lastName: 'L.', email: 'marie.l@ohchr.org',
    company: 'OHCHR', jobTitle: 'Human Rights Officer', budget: 'package', timeline: 'Immediate',
    challenge: 'Grief and disillusionment about the sector. Considering leaving the field entirely.',
    goals: 'Process grief, explore next chapter with clarity',
    status: 'contacted', score: 95, source: 'referral',
    aiQualificationNotes: 'Excellent fit. Sector disillusionment + grief — core specialism. Priority call ASAP.',
    suggestedBookingSlot: '2026-03-11T14:00:00', bookedSlotId: 'b3',
    preferredLanguage: 'fr', sessionFormat: 'either',
    createdAt: '2026-03-07T14:00:00Z', updatedAt: '2026-03-09T10:00:00Z',
  },
];

let bookings: BookingSlot[] = [
  { id: 'b1', date: '2026-03-11', time: '09:00', duration: 15, available: true,  type: 'discovery' },
  { id: 'b2', date: '2026-03-11', time: '10:00', duration: 50, available: true,  type: 'consultation' },
  { id: 'b3', date: '2026-03-11', time: '14:00', duration: 15, available: false, type: 'discovery',    leadId: '3', leadName: 'Marie L.',   leadEmail: 'marie.l@ohchr.org', bookedAt: '2026-03-09T10:00:00Z' },
  { id: 'b4', date: '2026-03-12', time: '10:00', duration: 15, available: false, type: 'discovery',    leadId: '1', leadName: 'Sophie M.',  leadEmail: 'sophie@un.org',       bookedAt: '2026-03-08T09:05:00Z' },
  { id: 'b5', date: '2026-03-12', time: '11:00', duration: 50, available: true,  type: 'consultation' },
  { id: 'b6', date: '2026-03-13', time: '09:00', duration: 15, available: true,  type: 'discovery' },
  { id: 'b7', date: '2026-03-13', time: '14:00', duration: 50, available: true,  type: 'consultation' },
  { id: 'b8', date: '2026-03-14', time: '10:00', duration: 15, available: true,  type: 'discovery' },
  { id: 'b9', date: '2026-03-14', time: '15:00', duration: 50, available: true,  type: 'consultation' },
];

let campaigns: Campaign[] = [
  { id: 'c1', name: 'UN Staff Burnout – Google Search',       platform: 'google', status: 'active', budget: 600, spent: 312, impressions: 8450,  clicks: 423, conversions: 18, leads: 12, startDate: '2026-01-15' },
  { id: 'c2', name: 'INGO Mental Health – Meta Awareness',    platform: 'meta',   status: 'active', budget: 400, spent: 287, impressions: 62400, clicks: 940, conversions: 11, leads: 8,  startDate: '2026-02-01' },
  { id: 'c3', name: 'Geneva Expat Therapy – Meta Retargeting',platform: 'meta',   status: 'active', budget: 250, spent: 89,  impressions: 12300, clicks: 310, conversions: 7,  leads: 5,  startDate: '2026-03-01' },
];

// ── Store API ─────────────────────────────────────────────────────────────
export const db = {
  leads: {
    getAll:  (): Lead[]           => [...leads],
    getById: (id: string)         => leads.find(l => l.id === id),

    create: (raw: Omit<Lead, 'id'|'createdAt'|'updatedAt'>): Lead => {
      const errors = validateLead(raw);
      if (errors.length) throw new Error(errors.join('; '));
      const sanitised = sanitiseLead(raw);
      const lead: Lead = {
        ...sanitised,
        id:        Date.now().toString(),
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      };
      leads.unshift(lead);
      return lead;                   // ← return the saved lead (fixes race condition)
    },

    update: (id: string, updates: Partial<Lead>): Lead | null => {
      const idx = leads.findIndex(l => l.id === id);
      if (idx === -1) return null;
      leads[idx] = { ...leads[idx], ...updates, updatedAt: new Date().toISOString() };
      return leads[idx];
    },
  },

  bookings: {
    getAll:      (): BookingSlot[] => [...bookings],
    getAvailable:()                => bookings.filter(b => b.available),

    /** Atomically books a slot and denormalises lead info for fast admin display */
    book: (slotId: string, lead: Pick<Lead, 'id'|'firstName'|'lastName'|'email'>): BookingSlot | null => {
      const slot = bookings.find(b => b.id === slotId);
      if (!slot || !slot.available) return null;
      slot.available = false;
      slot.leadId    = lead.id;
      slot.leadName  = `${lead.firstName} ${lead.lastName}`.trim();
      slot.leadEmail = lead.email;
      slot.bookedAt  = new Date().toISOString();
      return { ...slot };
    },
  },

  campaigns: {
    getAll: (): Campaign[] => [...campaigns],
  },
};
