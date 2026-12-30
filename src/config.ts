// Everything environment-specific lives here. The publishable key is meant to be public;
// what visitors can do is limited by the storage policy on the bucket.
export const SUPABASE_URL = import.meta.env.VITE_SUPABASE_URL || "https://wxufutbusppblddnzwsg.supabase.co";
export const SUPABASE_KEY = import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY || "sb_publishable_MT8jGaFeKAhUNaLf_uFAMA_rIt6fWqT";
export const BUCKET = import.meta.env.VITE_SIGNATURE_BUCKET || "signature-studio";
export const PUBLIC_BASE = `${SUPABASE_URL}/storage/v1/object/public/${BUCKET}`;
