import { NextResponse } from "next/server";
import { getSession, hasRole } from "@/lib/admin/auth";
import { exportContent } from "@/lib/cms/service";
import { logActivity } from "@/lib/cms/store";

export const dynamic = "force-dynamic";

export async function GET() {
  const user = await getSession();
  if (!user) return NextResponse.json({ error: "Sign in first." }, { status: 401 });
  if (!hasRole(user, "super")) return NextResponse.json({ error: "Only Super Admins can export content." }, { status: 403 });
  const data = await exportContent();
  await logActivity(user.name, "Exported a backup", "All content");
  return new NextResponse(JSON.stringify(data, null, 2), {
    headers: {
      "Content-Type": "application/json",
      "Cache-Control": "no-store",
      "Content-Disposition": `attachment; filename="ada-design-content-${data.exportedAt.slice(0, 10)}.json"`,
    },
  });
}
