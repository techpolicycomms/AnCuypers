/**
 * Database abstraction layer.
 *
 * On Vercel, serverless functions are stateless — the in-memory store resets
 * on every cold start. This module uses Vercel KV (Redis) when available,
 * and falls back to the in-memory store for local development.
 *
 * HOW TO SET UP VERCEL KV (free):
 * 1. Go to your Vercel project dashboard
 * 2. Storage tab → Create Database → KV (Redis)
 * 3. Click "Connect" → environment variables are added automatically
 * 4. Run: npm install @vercel/kv
 * 5. Uncomment the KV code below
 *
 * Free tier: 256 MB storage, 30,000 requests/day — more than enough.
 */

import { Lead } from "./types";
import { db as memoryDb } from "./store";

// ── Vercel KV (uncomment when set up) ────────────────────────────────────────
// import { kv } from "@vercel/kv";
//
// const LEADS_KEY = "ancuypers:leads";
//
// export const persistentDb = {
//   leads: {
//     getAll: async (): Promise<Lead[]> => {
//       const leads = await kv.lrange<Lead>(LEADS_KEY, 0, -1);
//       return leads || [];
//     },
//     create: async (lead: Omit<Lead, "id" | "createdAt" | "updatedAt">): Promise<Lead> => {
//       const newLead: Lead = {
//         ...lead,
//         id: Date.now().toString(),
//         createdAt: new Date().toISOString(),
//         updatedAt: new Date().toISOString(),
//       };
//       await kv.lpush(LEADS_KEY, newLead);
//       return newLead;
//     },
//     update: async (id: string, updates: Partial<Lead>): Promise<Lead | null> => {
//       const leads = await persistentDb.leads.getAll();
//       const idx = leads.findIndex((l) => l.id === id);
//       if (idx === -1) return null;
//       leads[idx] = { ...leads[idx], ...updates, updatedAt: new Date().toISOString() };
//       await kv.del(LEADS_KEY);
//       if (leads.length) await kv.lpush(LEADS_KEY, ...leads);
//       return leads[idx];
//     },
//   },
// };
// ─────────────────────────────────────────────────────────────────────────────

/**
 * Current: in-memory store (works for demos and local dev).
 * Replace with persistentDb above once Vercel KV is connected.
 *
 * Alternative: Use Supabase (free PostgreSQL):
 * npm install @supabase/supabase-js
 * Then replace calls below with supabase.from("leads").insert(...)
 */
export const appDb = memoryDb;
