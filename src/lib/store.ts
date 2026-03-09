// In-memory store (replace with DB like Supabase/PostgreSQL in production)
import { Lead, BookingSlot, Campaign } from './types';

let leads: Lead[] = [
  {
    id: '1',
    firstName: 'Sophie',
    lastName: 'M.',
    email: 'sophie@un.org',
    phone: '+41 79 123 456',
    company: 'UNHCR',
    jobTitle: 'Protection Officer',
    budget: 'full',
    timeline: 'As soon as possible',
    challenge: 'Experiencing burnout after field deployment in Sudan. Struggling to readjust to Geneva.',
    goals: 'Recover from compassion fatigue, reconnect with myself',
    status: 'qualified',
    score: 92,
    source: 'google_ads',
    utmCampaign: 'un-staff-burnout-q1',
    aiQualificationNotes: 'High urgency. Clear humanitarian work context. Burnout + readjustment themes. Recommend 15-min call within 48h.',
    suggestedBookingSlot: '2026-03-12T10:00:00',
    createdAt: '2026-03-08T09:00:00',
    updatedAt: '2026-03-08T09:05:00',
  },
  {
    id: '2',
    firstName: 'Thomas',
    lastName: 'B.',
    email: 'thomas.b@icrc.org',
    company: 'ICRC',
    jobTitle: 'Legal Adviser',
    budget: 'discounted',
    timeline: '2-4 weeks',
    challenge: 'Anxiety and low motivation after sudden restructuring at work',
    goals: 'Manage anxiety, regain sense of direction',
    status: 'new',
    score: 78,
    source: 'meta_ads',
    utmCampaign: 'ingo-mental-health-feb',
    aiQualificationNotes: 'Good fit. Anxiety + work disruption. Suggest checking Cigna coverage before first session.',
    createdAt: '2026-03-09T08:30:00',
    updatedAt: '2026-03-09T08:30:00',
  },
  {
    id: '3',
    firstName: 'Marie',
    lastName: 'L.',
    email: 'marie.l@ohchr.org',
    company: 'OHCHR',
    jobTitle: 'Human Rights Officer',
    budget: 'package',
    timeline: 'Immediate',
    challenge: 'Grief and disillusionment about the sector. Considering leaving the field entirely.',
    goals: 'Process grief, explore next chapter with clarity',
    status: 'contacted',
    score: 95,
    source: 'referral',
    aiQualificationNotes: 'Excellent fit. Sector disillusionment + grief — core specialism. Priority: schedule free 15-min call ASAP.',
    suggestedBookingSlot: '2026-03-11T14:00:00',
    createdAt: '2026-03-07T14:00:00',
    updatedAt: '2026-03-09T10:00:00',
  },
];

let bookings: BookingSlot[] = [
  { id: 'b1', date: '2026-03-11', time: '09:00', duration: 15, available: true, type: 'discovery' },
  { id: 'b2', date: '2026-03-11', time: '10:00', duration: 50, available: true, type: 'consultation' },
  { id: 'b3', date: '2026-03-11', time: '14:00', duration: 15, available: false, leadId: '3', type: 'discovery' },
  { id: 'b4', date: '2026-03-12', time: '10:00', duration: 15, available: false, leadId: '1', type: 'discovery' },
  { id: 'b5', date: '2026-03-12', time: '11:00', duration: 50, available: true, type: 'consultation' },
  { id: 'b6', date: '2026-03-13', time: '09:00', duration: 15, available: true, type: 'discovery' },
  { id: 'b7', date: '2026-03-13', time: '14:00', duration: 50, available: true, type: 'consultation' },
  { id: 'b8', date: '2026-03-14', time: '10:00', duration: 15, available: true, type: 'discovery' },
  { id: 'b9', date: '2026-03-14', time: '15:00', duration: 50, available: true, type: 'consultation' },
];

let campaigns: Campaign[] = [
  {
    id: 'c1',
    name: 'UN Staff Burnout – Google Search',
    platform: 'google',
    status: 'active',
    budget: 600,
    spent: 312,
    impressions: 8450,
    clicks: 423,
    conversions: 18,
    leads: 12,
    startDate: '2026-01-15',
  },
  {
    id: 'c2',
    name: 'INGO Mental Health – Meta Awareness',
    platform: 'meta',
    status: 'active',
    budget: 400,
    spent: 287,
    impressions: 62400,
    clicks: 940,
    conversions: 11,
    leads: 8,
    startDate: '2026-02-01',
  },
  {
    id: 'c3',
    name: 'Geneva Expat Therapy – Meta Retargeting',
    platform: 'meta',
    status: 'active',
    budget: 250,
    spent: 89,
    impressions: 12300,
    clicks: 310,
    conversions: 7,
    leads: 5,
    startDate: '2026-03-01',
  },
];

export const db = {
  leads: {
    getAll: () => [...leads],
    getById: (id: string) => leads.find(l => l.id === id),
    create: (lead: Omit<Lead, 'id' | 'createdAt' | 'updatedAt'>) => {
      const newLead: Lead = {
        ...lead,
        id: Date.now().toString(),
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      };
      leads.unshift(newLead);
      return newLead;
    },
    update: (id: string, updates: Partial<Lead>) => {
      const idx = leads.findIndex(l => l.id === id);
      if (idx === -1) return null;
      leads[idx] = { ...leads[idx], ...updates, updatedAt: new Date().toISOString() };
      return leads[idx];
    },
  },
  bookings: {
    getAll: () => [...bookings],
    getAvailable: () => bookings.filter(b => b.available),
    book: (id: string, leadId: string) => {
      const slot = bookings.find(b => b.id === id);
      if (!slot || !slot.available) return null;
      slot.available = false;
      slot.leadId = leadId;
      return slot;
    },
  },
  campaigns: {
    getAll: () => [...campaigns],
  },
};
