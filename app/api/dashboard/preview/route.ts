import { draftMode } from "next/headers";
import { NextRequest, NextResponse } from "next/server";
import { getSession } from "@/lib/admin/auth";

const go = (path: string) => new NextResponse(null, { status: 307, headers: { Location: path } });

/** Turns draft preview on and opens a page, or turns it off with ?exit=1 */
export async function GET(req: NextRequest) {
  const mode = await draftMode();
  if (req.nextUrl.searchParams.get("exit")) {
    mode.disable();
    return go("/dashboard");
  }
  if (!(await getSession())) return go("/dashboard/login");
  const path = req.nextUrl.searchParams.get("path") ?? "/";
  if (!/^\/(?![/\\])[a-z0-9\-/]*$/i.test(path)) return NextResponse.json({ error: "Invalid path" }, { status: 400 });
  mode.enable();
  return go(path);
}
