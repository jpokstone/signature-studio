import { PUBLIC_BASE } from "@/config";
import { uploadImage } from "./upload";

// Details saved by the original app (same domain, same storage keys) point at its old image storage.
// Bring those images over so newly copied signatures never depend on it.
const OLD_BASE = "https://lcrvckhopelvnccnzriv.supabase.co/storage/v1/object/public/signatures/";
export const isOld = (url?: string) => !!url?.startsWith(OLD_BASE);

export async function moveOldImage(url: string): Promise<string> {
  const path = url.slice(OLD_BASE.length);
  if (/^logos\/logo-(full|wordmark)(-rev)?\.png$/.test(path)) return `${PUBLIC_BASE}/${path}`;
  const res = await fetch(url);
  if (!res.ok) throw new Error("Old image unavailable");
  const blob = await res.blob();
  return uploadImage(new File([blob], path.split("/").pop()!, { type: blob.type }));
}
