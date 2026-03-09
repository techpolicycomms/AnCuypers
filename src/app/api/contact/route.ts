import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/store";
import { qualifyLead, addToMailchimp } from "@/lib/qualify";

export async function POST(req: NextRequest) {
  const body = await req.json();
  const { fullName, email, phone, message } = body;

  if (!fullName || !email) {
    return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
  }

  const [firstName, ...rest] = fullName.split(" ");
  const lastName = rest.join(" ") || "";

  const { score, status, notes: aiNotes } = qualifyLead(`${message || ""} ${fullName}`);

  db.leads.create({
    firstName,
    lastName,
    email,
    phone,
    challenge: message,
    status,
    score,
    source: "website",
    aiQualificationNotes: aiNotes,
    timeline: "Unknown",
  });

  await addToMailchimp({ email, firstName, lastName, score, source: "website" });

  return NextResponse.json({ success: true });
}
