import { NextRequest, NextResponse } from "next/server";
import { UserError } from "@/lib/admin/accounts";
import { requireRole } from "@/lib/admin/auth";
import { uploadMedia } from "@/lib/cms/service";

export async function POST(req: NextRequest) {
  try {
    const user = await requireRole("admin");
    const file = (await req.formData()).get("file");
    if (!(file instanceof File)) return NextResponse.json({ error: "No file provided" }, { status: 400 });
    return NextResponse.json({ url: (await uploadMedia(user, file, "Projects")).url });
  } catch (e) {
    if (!(e instanceof UserError)) console.error(e);
    return NextResponse.json({ error: e instanceof UserError ? e.message : "Upload failed" }, { status: 400 });
  }
}
