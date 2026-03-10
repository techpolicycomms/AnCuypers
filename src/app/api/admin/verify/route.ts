import { NextRequest, NextResponse } from "next/server";

const SESSION_TOKEN = process.env.ADMIN_SESSION_TOKEN ?? "ancuypers-admin-session-v1";

export function GET(req: NextRequest) {
  const cookie = req.cookies.get("admin_session")?.value;
  if (cookie === SESSION_TOKEN) {
    return NextResponse.json({ authenticated: true });
  }
  return NextResponse.json({ authenticated: false }, { status: 401 });
}
