import type { MediaItem } from "@/lib/cms/types";

/** Large photos are reduced in the browser first, to stay under the server's upload limit */
async function shrink(file: File): Promise<File> {
  if (file.size < 3_500_000) return file;
  try {
    const bitmap = await createImageBitmap(file, { imageOrientation: "from-image" });
    const scale = Math.min(1, 2400 / Math.max(bitmap.width, bitmap.height));
    const canvas = document.createElement("canvas");
    canvas.width = Math.round(bitmap.width * scale);
    canvas.height = Math.round(bitmap.height * scale);
    const ctx = canvas.getContext("2d")!;
    ctx.fillStyle = "#fff";
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.drawImage(bitmap, 0, 0, canvas.width, canvas.height);
    const blob = await new Promise<Blob | null>((r) => canvas.toBlob(r, "image/jpeg", 0.92));
    return blob ? new File([blob], file.name.replace(/\.[^.]+$/, ".jpg"), { type: "image/jpeg" }) : file;
  } catch {
    return file;
  }
}

export async function sendImage(file: File, extra: Record<string, string>): Promise<{ item?: MediaItem; error?: string }> {
  try {
    const body = new FormData();
    body.set("file", await shrink(file));
    Object.entries(extra).forEach(([k, v]) => body.set(k, v));
    const res = await fetch("/api/dashboard/media", { method: "POST", body });
    if (res.status === 413) return { error: "The image is too large to upload." };
    return await res.json();
  } catch {
    return { error: "The upload failed. Check your connection and try again." };
  }
}
