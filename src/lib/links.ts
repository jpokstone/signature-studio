/** Turns contact details into links. Anything that doesn't look like a real address or number stays plain text. */
export type Segment = { text: string; href?: string };
export type ContactKey = "phone" | "email" | "website" | "address";

export const withProtocol = (u: string) => (!u || /^https?:\/\//i.test(u) ? u : `https://${u}`);

const PHONE = /\+?\(?\d[\d\s().\-–]{5,}\d/g;
const phoneSegments = (value: string): Segment[] => {
  const out: Segment[] = [];
  let at = 0;
  for (const m of value.matchAll(PHONE)) {
    const digits = m[0].replace(/\D/g, "");
    if (digits.length < 7 || digits.length > 15) continue;
    if (m.index > at) out.push({ text: value.slice(at, m.index) });
    const intl = m[0].startsWith("+") ? `+${digits}` : digits.length === 10 ? `+1${digits}` : digits.length === 11 && digits[0] === "1" ? `+${digits}` : digits;
    out.push({ text: m[0], href: `tel:${intl}` });
    at = m.index + m[0].length;
  }
  if (at < value.length) out.push({ text: value.slice(at) });
  return out;
};

export function contactSegments(key: ContactKey, value: string): Segment[] {
  const v = value.trim();
  switch (key) {
    case "phone":
      return phoneSegments(value);
    case "email":
      return [{ text: value, href: /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v) ? `mailto:${v}` : undefined }];
    case "website":
      return [{ text: value, href: /^\S+\.\S+$/.test(v) ? withProtocol(v) : undefined }];
    case "address":
      return [{ text: value, href: v ? `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(v)}` : undefined }];
  }
}
