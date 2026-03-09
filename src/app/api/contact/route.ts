import { NextRequest, NextResponse } from "next/server";
import Anthropic from "@anthropic-ai/sdk";
import { db } from "@/lib/store";

export async function POST(req: NextRequest) {
  const client = new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY });
  const body = await req.json();
  const { fullName, email, phone, message } = body;

  if (!fullName || !email) {
    return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
  }

  const [firstName, ...rest] = fullName.split(" ");
  const lastName = rest.join(" ") || "";

  // AI qualification of the contact form message
  let score = 40;
  let aiNotes = "";

  try {
    const msg = await client.messages.create({
      model: "claude-sonnet-4-6",
      max_tokens: 300,
      system: `You are an assistant for An Cuypers, a psychotherapist in Geneva.
Analyse a contact form message and return JSON:
{
  "score": <0-100>,
  "notes": "<brief assessment>",
  "suggestedSlot": "<next available slot suggestion like 'Tue 11 Mar 09:00 — free 15-min call' or null>"
}`,
      messages: [
        {
          role: "user",
          content: `Contact form submission:
Name: ${fullName}
Email: ${email}
Message: ${message || "No message provided"}`,
        },
      ],
    });

    const rawText = msg.content[0].type === "text" ? msg.content[0].text : "";
    const jsonMatch = rawText.match(/\{[\s\S]*\}/);
    if (jsonMatch) {
      const parsed = JSON.parse(jsonMatch[0]);
      score = parsed.score ?? 40;
      aiNotes = parsed.notes ?? "";
    }
  } catch {
    aiNotes = "AI analysis unavailable";
  }

  db.leads.create({
    firstName,
    lastName,
    email,
    phone,
    challenge: message,
    status: "new",
    score,
    source: "website",
    aiQualificationNotes: aiNotes,
    timeline: "Unknown",
  });

  return NextResponse.json({ success: true });
}
