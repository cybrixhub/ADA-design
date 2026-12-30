import { NextRequest, NextResponse } from "next/server";
import { signIn } from "@/lib/admin/sign-in";

export async function POST(req: NextRequest) {
  try {
    const { username, password } = await req.json();
    const error = await signIn(String(username ?? ""), String(password ?? ""));
    return error ? NextResponse.json({ ok: false, error }, { status: 401 }) : NextResponse.json({ ok: true });
  } catch (e) {
    console.error(e);
    return NextResponse.json({ ok: false, error: "Server error" }, { status: 500 });
  }
}
