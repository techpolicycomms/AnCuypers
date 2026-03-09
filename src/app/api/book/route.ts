import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/store";
import { qualifyLead, addToMailchimp } from "@/lib/qualify";

export async function POST(req: NextRequest) {
  const body = await req.json();
  const {
    firstName,
    lastName,
    email,
    phone,
    challenge,
    language,
    format,
    insurance,
    slotId,
    utmSource,
    utmMedium,
    utmCampaign,
    adClickId,
  } = body;

  if (!firstName || !email || !slotId) {
    return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
  }

  // 1. Rule-based intake qualification (no API key required)
  const { score, status, notes: aiNotes, welcomeMessage: aiMessage } = qualifyLead(
    `${challenge || ""} ${firstName} ${lastName}`
  );

  // 2. Determine source from UTM
  const source =
    utmMedium === "cpc" && utmSource === "google"
      ? "google_ads"
      : (utmMedium === "paid" || utmMedium === "social") && utmSource === "facebook"
      ? "meta_ads"
      : utmSource === "referral"
      ? "referral"
      : "website";

  // 3. Save lead
  db.leads.create({
    firstName,
    lastName,
    email,
    phone,
    challenge,
    status,
    score,
    source,
    utmSource,
    utmMedium,
    utmCampaign,
    adClickId,
    aiQualificationNotes: aiNotes,
    preferredLanguage: language,
    sessionFormat: format,
    insuranceProvider: insurance,
    timeline: "Immediate",
  });

  // 4. Book the slot
  const allLeads = db.leads.getAll();
  const newLead = allLeads[0];
  db.bookings.book(slotId, newLead.id);

  // 5. Add to Mailchimp audience + trigger automation (requires MAILCHIMP_API_KEY env var)
  await addToMailchimp({ email, firstName, lastName, score, source, language });

  // 6. (Optional) Send confirmation email via Resend:
  // import { Resend } from 'resend';
  // const resend = new Resend(process.env.RESEND_API_KEY);
  // await resend.emails.send({
  //   from: 'An Cuypers <hello@ancuypers.com>',
  //   to: email,
  //   subject: 'Your session is confirmed',
  //   html: `<p>Hi ${firstName}, ...</p>`,
  // });

  return NextResponse.json({ success: true, aiMessage, score });
}
