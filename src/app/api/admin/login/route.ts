import { NextRequest, NextResponse } from "next/server";

const ADMIN_USERNAME = process.env.ADMIN_USERNAME ?? "an cuypers";
const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD ?? "admin123";
const SESSION_TOKEN  = process.env.ADMIN_SESSION_TOKEN ?? "ancuypers-admin-session-v1";

export async function POST(req: NextRequest) {
  const { username, password } = await req.json();

  const usernameMatch = username?.trim().toLowerCase() === ADMIN_USERNAME.trim().toLowerCase();
  const passwordMatch = password === ADMIN_PASSWORD;

  if (!usernameMatch || !passwordMatch) {
    return NextResponse.json({ error: "Invalid credentials" }, { status: 401 });
  }

  const res = NextResponse.json({ ok: true });
  res.cookies.set("admin_session", SESSION_TOKEN, {
    httpOnly: true,
    sameSite: "strict",
    path: "/",
    maxAge: 60 * 60 * 8, // 8 hours
    // secure: true — enable in production (Vercel sets this automatically on HTTPS)
  });
  return res;
}
