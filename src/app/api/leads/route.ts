import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/store";
import { requireAdmin } from "@/lib/auth";
import { Lead } from "@/lib/types";

export async function GET(req: NextRequest) {
  const deny = requireAdmin(req);
  if (deny) return deny;
  return NextResponse.json(db.leads.getAll());
}

export async function PATCH(req: NextRequest) {
  const deny = requireAdmin(req);
  if (deny) return deny;

  const body = await req.json();
  const { id, ...updates } = body as { id: string } & Partial<Lead>;
  if (!id) return NextResponse.json({ error: "Missing id" }, { status: 400 });

  // Only allow safe admin-controlled fields — prevent overwriting PII from the panel
  const safeUpdates: Partial<Lead> = {};
  if (updates.status !== undefined) safeUpdates.status = updates.status;
  if (updates.aiQualificationNotes !== undefined) safeUpdates.aiQualificationNotes = updates.aiQualificationNotes;
  if (updates.score !== undefined) safeUpdates.score = updates.score;

  const updated = db.leads.update(id, safeUpdates);
  if (!updated) return NextResponse.json({ error: "Not found" }, { status: 404 });
  return NextResponse.json(updated);
}
