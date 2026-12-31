import { PUBLIC_BASE } from "@/config";
import { TITLE_COLOR, iconColor, logoFor, textColor } from "./logos";
import { contactSegments, withProtocol, type ContactKey } from "./links";
import { SOCIAL_ICON_DIR } from "./socialIcons";
import type { Layout, SignatureData, SocialKey, SocialLinks, Theme } from "./types";

type Icon = (size: number, color: string) => string;
const svg = (body: string): Icon => (s, c) =>
  `<svg xmlns="http://www.w3.org/2000/svg" width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="${c}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="vertical-align:middle;display:inline-block;">${body}</svg>`;

const icons = {
  phone: svg('<path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z"/>'),
  mail: svg('<rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/>'),
  globe: svg('<circle cx="12" cy="12" r="10"/><path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20"/><path d="M2 12h20"/>'),
  mapPin: svg('<path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0"/><circle cx="12" cy="10" r="3"/>'),
};

const SOCIAL_KEYS: SocialKey[] = ["linkedin", "facebook", "instagram", "twitter", "youtube"];
const attr = (s: string) => s.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

// The color is set on both the link and an inner span because some mail apps (Outlook in particular)
// recolor the <a> itself. Linking phones and addresses also stops apps from auto-linking them in blue.
const linked = (key: ContactKey, value: string, color: string) =>
  contactSegments(key, value)
    .map(({ text, href }) =>
      href
        ? `<a href="${attr(href)}" target="_blank" rel="noopener noreferrer" style="color:${color};text-decoration:none;"><span style="color:${color};text-decoration:none;">${text}</span></a>`
        : text,
    )
    .join("");

const socialRow = (links: SocialLinks) => {
  const used = SOCIAL_KEYS.filter((k) => links[k]);
  return used.length
    ? `<div style="margin-top:8px;">${used.map((k) => `<a href="${attr(withProtocol(links[k].trim()))}" target="_blank" rel="noopener noreferrer" style="text-decoration:none;margin-right:8px;"><img src="${PUBLIC_BASE}/${SOCIAL_ICON_DIR}/${k}.png" alt="${k}" width="20" height="20" style="width:20px;height:20px;display:inline-block;vertical-align:middle;" /></a>`).join("")}</div>`
    : "";
};

const contactRow = (icon: Icon, key: ContactKey, value: string, ic: string, tc: string, size = 13) =>
  value
    ? `<tr><td style="padding:2px 6px 2px 0;vertical-align:middle;line-height:1;">${icon(size, ic)}</td><td style="padding:2px 0;font-size:12px;color:${tc};line-height:1.8;white-space:nowrap;">${linked(key, value, tc)}</td></tr>`
    : "";

export function generateSignatureHtml(e: SignatureData, t: Theme, layout: Layout): string {
  const n = t.backgroundColor;
  const s = textColor(n);
  const o = iconColor(n);
  const i = (e.logoSize || 100) / 100;
  const a = e.headshotUrl;
  const l = logoFor(e.logoUrl, n);
  const rows = `${contactRow(icons.phone, "phone", e.phone, o, s)}${contactRow(icons.mail, "email", e.email, o, s)}${contactRow(icons.globe, "website", e.website, o, s)}${contactRow(icons.mapPin, "address", e.address, o, s)}`;
  const c = `<table cellpadding="0" cellspacing="0" border="0" style="border-collapse:collapse;">${rows}</table>`;
  const u = socialRow(e.socialLinks);
  const d = `<div style="font-size:18px;font-weight:700;color:${s};font-family:'Inter',Arial,sans-serif;">${e.fullName || "Your Name"}</div>`;
  const f = e.title ? `<div style="font-size:13px;color:${TITLE_COLOR};font-weight:500;margin-top:2px;text-transform:uppercase;font-family:'Inter',Arial,sans-serif;">${e.title}</div>` : "";
  const h = e.company ? `<div style="font-size:13px;color:${s};font-weight:600;margin-top:2px;font-family:'Inter',Arial,sans-serif;">${e.company}</div>` : "";
  const photo = (m: number, r: string, v = "top", p = "16px") =>
    a ? `<td style="padding-right:${p};vertical-align:${v};"><img src="${a}" alt="" width="${m}" height="${m}" style="width:${m}px;height:${m}px;border-radius:${r};object-fit:cover;display:block;" /></td>` : "";
  const logo = (m: number, v = "top", p = "20px") => {
    const w = Math.round(m * i);
    return l ? `<td style="padding-left:${p};vertical-align:${v};"><img src="${l}" alt="" width="${w}" style="width:${w}px;height:auto;display:block;" /></td>` : "";
  };

  let x = "";
  switch (layout) {
    case "horizontal":
      x = `<table cellpadding="0" cellspacing="0" border="0" style="border-collapse:collapse;background-color:${n};padding:20px;max-width:600px;font-family:'Inter',Arial,sans-serif;">
        <tr>
          ${photo(90, "50%")}
          <td style="vertical-align:top;border-left:3px solid ${t.primaryColor};padding-left:16px;">
            ${d}${f}${h}
            <div style="margin-top:10px;">${c}</div>
            ${u}
          </td>
          ${logo(160)}
        </tr>
      </table>`;
      break;
    case "vertical":
      x = `<table cellpadding="0" cellspacing="0" border="0" style="border-collapse:collapse;background-color:${n};padding:20px;max-width:400px;font-family:'Inter',Arial,sans-serif;">
        <tr><td style="text-align:center;">
          ${a ? `<img src="${a}" alt="" width="80" height="80" style="width:80px;height:80px;border-radius:50%;object-fit:cover;display:block;margin:0 auto 12px;" />` : ""}
          ${d}${f}${h}
          <div style="width:60px;height:3px;background-color:${t.primaryColor};margin:12px auto;"></div>
          <table cellpadding="0" cellspacing="0" border="0" style="border-collapse:collapse;margin:0 auto;">${rows}</table>
          <div style="text-align:center;">${u}</div>
          ${l ? `<img src="${l}" alt="" width="${Math.round(140 * i)}" style="width:${Math.round(140 * i)}px;height:auto;display:block;margin:12px auto 0;" />` : ""}
        </td></tr>
      </table>`;
      break;
    case "compact":
      x = `<table cellpadding="0" cellspacing="0" border="0" style="border-collapse:collapse;background-color:${n};padding:16px;max-width:500px;font-family:'Inter',Arial,sans-serif;">
        <tr>
          ${photo(60, "8px", "middle", "12px")}
          <td style="vertical-align:middle;">
            <span style="font-size:15px;font-weight:700;color:${s};">${e.fullName || "Your Name"}</span>${e.title ? `<span style="font-size:12px;color:${TITLE_COLOR};text-transform:uppercase;"> | ${e.title}</span>` : ""}${e.company ? `<span style="font-size:12px;color:${s};font-weight:600;"> &middot; ${e.company}</span>` : ""}
            <div style="margin-top:4px;">
              <table cellpadding="0" cellspacing="0" border="0" style="border-collapse:collapse;">
                <tr>
                  ${e.phone ? `<td style="font-size:11px;color:${s};padding-right:12px;white-space:nowrap;vertical-align:middle;">${icons.phone(11, o)} ${linked("phone", e.phone, s)}</td>` : ""}
                  ${e.email ? `<td style="font-size:11px;color:${s};padding-right:12px;white-space:nowrap;vertical-align:middle;">${icons.mail(11, o)} ${linked("email", e.email, s)}</td>` : ""}
                  ${e.website ? `<td style="font-size:11px;color:${s};white-space:nowrap;vertical-align:middle;">${icons.globe(11, o)} ${linked("website", e.website, s)}</td>` : ""}
                </tr>
              </table>
            </div>
            ${u}
          </td>
          ${logo(120, "middle", "12px")}
        </tr>
      </table>`;
      break;
    default:
      x = `<table cellpadding="0" cellspacing="0" border="0" style="border-collapse:collapse;background-color:${n};padding:24px;max-width:550px;font-family:'Inter',Arial,sans-serif;">
        <tr>
          ${a ? `<td style="vertical-align:middle;padding-right:16px;"><img src="${a}" alt="" width="70" height="70" style="width:70px;height:70px;border-radius:12px;object-fit:cover;display:block;" /></td>` : ""}
          <td style="vertical-align:middle;">
            <div style="font-size:20px;font-weight:700;color:${s};letter-spacing:-0.02em;">${e.fullName || "Your Name"}</div>
            ${f}
            ${h}
          </td>
          ${logo(160, "middle")}
        </tr>
        <tr><td colspan="3" style="padding-top:12px;padding-bottom:12px;"><div style="height:2px;background:linear-gradient(90deg,${t.primaryColor},${t.secondaryColor});border-radius:2px;"></div></td></tr>
        <tr><td colspan="3">
          <table cellpadding="0" cellspacing="0" border="0" style="border-collapse:collapse;">
            <tr>
              ${e.phone ? `<td style="font-size:12px;color:${s};padding-right:20px;white-space:nowrap;vertical-align:middle;">${icons.phone(13, o)} ${linked("phone", e.phone, s)}</td>` : ""}
              ${e.email ? `<td style="font-size:12px;color:${s};padding-right:20px;white-space:nowrap;vertical-align:middle;">${icons.mail(13, o)} ${linked("email", e.email, s)}</td>` : ""}
              ${e.website ? `<td style="font-size:12px;color:${s};white-space:nowrap;vertical-align:middle;">${icons.globe(13, o)} ${linked("website", e.website, s)}</td>` : ""}
            </tr>
          </table>
          ${e.address ? `<div style="font-size:11px;color:${TITLE_COLOR};margin-top:6px;">${icons.mapPin(12, o)} ${linked("address", e.address, TITLE_COLOR)}</div>` : ""}
          ${u}
        </td></tr>
      </table>`;
  }
  return `<table cellpadding="0" cellspacing="0" border="0" style="border-collapse:collapse;"><tr><td style="padding:20px;background-color:${n};">${x}</td></tr></table>`;
}
