import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/store";
import { requireAdmin } from "@/lib/auth";

export async function GET(req: NextRequest) {
  const deny = requireAdmin(req);
  if (deny) return deny;
  return NextResponse.json(db.campaigns.getAll());
}
