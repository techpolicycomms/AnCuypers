import { NextRequest, NextResponse } from "next/server";
import Anthropic from "@anthropic-ai/sdk";
import { db } from "@/lib/store";

export async function POST(req: NextRequest) {
  const client = new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY });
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

  // 1. AI-powered intake analysis using Claude
  let aiMessage = "";
  let score = 50;
  let aiNotes = "";

  try {
    const msg = await client.messages.create({
      model: "claude-sonnet-4-6",
      max_tokens: 500,
      system: `You are a compassionate assistant to An Cuypers, a psychotherapist and counsellor
in Geneva specialising in UN/I-NGO staff, burnout, trauma, and compassion fatigue.

Analyse the new client intake below. Return JSON with:
{
  "score": <0-100 fit score based on relevance to specialism>,
  "status": "qualified" | "new" | "unqualified",
  "notes": "<2-3 sentences: fit assessment, key themes, suggested approach>",
  "welcomeMessage": "<warm, 2-sentence personalised welcome for the client, referencing their situation>"
}

Be warm and non-judgmental. Score 80-100 for humanitarian/UN/INGO staff or clear burnout/trauma themes.
Score 50-79 for general distress. Score below 50 for clearly out-of-scope requests.`,
      messages: [
        {
          role: "user",
          content: `Client intake:
Name: ${firstName} ${lastName}
Language preference: ${language}
Format: ${format}
Insurance: ${insurance || "none stated"}
What brings them here: ${challenge || "Not shared"}`,
        },
      ],
    });

    const rawText = msg.content[0].type === "text" ? msg.content[0].text : "";
    const jsonMatch = rawText.match(/\{[\s\S]*\}/);
    if (jsonMatch) {
      const parsed = JSON.parse(jsonMatch[0]);
      score = parsed.score ?? 50;
      aiNotes = parsed.notes ?? "";
      aiMessage = parsed.welcomeMessage ?? "";
    }
  } catch {
    aiMessage = `Thank you, ${firstName}. I look forward to our conversation and to hearing more about what brings you here.`;
    aiNotes = "AI analysis unavailable";
  }

  // 2. Save lead to store
  const source =
    utmMedium === "cpc" && utmSource === "google"
      ? "google_ads"
      : utmMedium === "paid" && utmSource === "facebook"
      ? "meta_ads"
      : utmSource === "referral"
      ? "referral"
      : "website";

  db.leads.create({
    firstName,
    lastName,
    email,
    phone,
    challenge,
    status: score >= 70 ? "qualified" : "new",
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

  // 3. Book the slot
  const allLeads = db.leads.getAll();
  const newLead = allLeads[0];
  db.bookings.book(slotId, newLead.id);

  // 4. (Production) Trigger email via Resend/SendGrid here
  // await sendEmail({ to: email, subject: "Your session is confirmed", ... })

  return NextResponse.json({ success: true, aiMessage, score });
}
