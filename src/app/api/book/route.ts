import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/store";
import { qualifyLead, addToMailchimp } from "@/lib/qualify";

export async function POST(req: NextRequest) {
  const body = await req.json();
  const {
    firstName, lastName, email, phone,
    challenge, language, format, insurance,
    slotId, utmSource, utmMedium, utmCampaign, adClickId,
  } = body;

  // ── Validate ──────────────────────────────────────────────────────────
  if (!firstName?.trim()) return NextResponse.json({ error: "First name is required" }, { status: 400 });
  if (!email?.trim())     return NextResponse.json({ error: "Email is required" },      { status: 400 });
  if (!slotId)            return NextResponse.json({ error: "No slot selected" },       { status: 400 });
  const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRe.test(email)) return NextResponse.json({ error: "Invalid email format" }, { status: 400 });

  // ── Qualify ───────────────────────────────────────────────────────────
  const { score, status, notes: aiNotes, welcomeMessage: aiMessage } = qualifyLead(
    `${challenge || ""} ${firstName} ${lastName}`
  );

  // ── Source detection ──────────────────────────────────────────────────
  const source =
    utmMedium === "cpc"                                         ? "google_ads"
    : (utmMedium === "paid" || utmMedium === "social") && utmSource === "facebook" ? "meta_ads"
    : utmSource === "referral"                                  ? "referral"
    :                                                             "website";

  // ── Save lead — create() returns the persisted record with its id ─────
  let newLead;
  try {
    newLead = db.leads.create({
      firstName, lastName, email,
      phone:             phone     || undefined,
      challenge:         challenge || undefined,
      status, score, source,
      utmSource, utmMedium, utmCampaign, adClickId,
      aiQualificationNotes: aiNotes,
      preferredLanguage: language,
      sessionFormat:     format,
      insuranceProvider: insurance || undefined,
      timeline: "Immediate",
    });
  } catch (err: unknown) {
    const msg = err instanceof Error ? err.message : "Validation failed";
    return NextResponse.json({ error: msg }, { status: 400 });
  }

  // ── Book slot using the returned lead object — no race condition ───────
  const booked = db.bookings.book(slotId, newLead);
  if (booked) {
    db.leads.update(newLead.id, { bookedSlotId: slotId });
  }

  // ── Mailchimp fire-and-forget ─────────────────────────────────────────
  addToMailchimp({ email, firstName, lastName, score, source, language }).catch(() => {});

  return NextResponse.json({ success: true, aiMessage, score });
}
