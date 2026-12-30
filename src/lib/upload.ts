import { BUCKET, PUBLIC_BASE, SUPABASE_KEY, SUPABASE_URL } from "@/config";
export const MAX_BYTES = 5 * 1024 * 1024;

/** Uploads an image to public storage and returns its permanent URL. */
export async function uploadImage(file: File): Promise<string> {
  if (file.size > MAX_BYTES) throw new Error("File must be under 5 MB");
  const ext = file.name.split(".").pop()?.toLowerCase() ?? "jpg";
  const path = `headshots/${crypto.randomUUID()}.${ext}`;
  const res = await fetch(`${SUPABASE_URL}/storage/v1/object/${BUCKET}/${path}`, {
    method: "POST",
    headers: { apikey: SUPABASE_KEY, "content-type": file.type, "cache-control": "max-age=3600", "x-upsert": "false" },
    body: file,
  });
  if (!res.ok) throw new Error((await res.json().catch(() => null))?.message ?? "Upload failed");
  return `${PUBLIC_BASE}/${path}`;
}
