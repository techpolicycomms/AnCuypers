import { NextRequest, NextResponse } from "next/server";

const SESSION_TOKEN = process.env.ADMIN_SESSION_TOKEN ?? "ancuypers-admin-session-v1";

/** Returns a 401 response if the request is not from an authenticated admin, or null if OK. */
export function requireAdmin(req: NextRequest): NextResponse | null {
  const cookie = req.cookies.get("admin_session")?.value;
  if (cookie === SESSION_TOKEN) return null;
  return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
}
