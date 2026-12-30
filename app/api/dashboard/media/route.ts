import { NextRequest, NextResponse } from "next/server";
import { UserError } from "@/lib/admin/accounts";
import { getSession } from "@/lib/admin/auth";
import { replaceMedia, uploadMedia } from "@/lib/cms/service";

export const maxDuration = 60;

/** Uploads an image, or replaces one when `replace` holds its id */
export async function POST(req: NextRequest) {
  const user = await getSession();
  if (!user) return NextResponse.json({ error: "Your session has ended. Sign in again." }, { status: 401 });
  const origin = req.headers.get("origin");
  if (origin && new URL(origin).host !== req.headers.get("host")) return NextResponse.json({ error: "Not allowed." }, { status: 403 });
  try {
    const form = await req.formData();
    const file = form.get("file");
    if (!(file instanceof File) || file.size === 0) throw new UserError("Choose an image.");
    const replace = form.get("replace");
    if (typeof replace === "string" && replace) {
      await replaceMedia(user, replace, file);
      return NextResponse.json({ ok: true });
    }
    return NextResponse.json({ item: await uploadMedia(user, file, String(form.get("folder") ?? "")) });
  } catch (e) {
    if (e instanceof UserError) return NextResponse.json({ error: e.message }, { status: 400 });
    console.error("Upload failed:", e);
    return NextResponse.json({ error: "The upload failed. Nothing was changed." }, { status: 500 });
  }
}
