import type { SocialKey } from "./types";

// One matching set, drawn on a 48px grid. The preview draws these shapes directly; the copied HTML
// uses PNGs made from them (most email apps block SVG). After any change here, run
// `npm run icons`, upload the PNGs under a NEW folder name and update SOCIAL_ICON_DIR.
const frame = '<rect x="6" y="6" width="36" height="36" rx="10" fill="none" stroke="currentColor" stroke-width="3"/>';
export const SOCIAL_ICONS: Record<SocialKey, string> = {
  linkedin: `${frame}<g fill="currentColor"><circle cx="15.7" cy="15.9" r="2.4"/><rect x="13.7" y="20.4" width="4" height="13.6"/><path d="M21.2 20.4H25v1.9c.8-1.4 2.4-2.3 4.4-2.3 3.7 0 5.5 2.4 5.5 6.3V34h-4v-7c0-2.1-.8-3.4-2.7-3.4-1.9 0-3 1.4-3 3.5V34h-4z"/></g>`,
  facebook: `${frame}<path fill="currentColor" d="M26.3 36V25.8h3.9l.7-4.4h-4.6v-2.6c0-1.4.6-2.2 2.3-2.2h2.4v-3.9c-.6-.1-1.9-.2-3.2-.2-3.5 0-5.8 2-5.8 5.8v3.1h-4v4.4h4V36z"/>`,
  instagram: `${frame}<circle cx="24" cy="24" r="7" fill="none" stroke="currentColor" stroke-width="3"/><circle cx="33" cy="15" r="2.2" fill="currentColor"/>`,
  twitter: `${frame}<path fill="currentColor" stroke="currentColor" stroke-width=".9" transform="translate(15 15) scale(.75)" d="M14.234 10.162 22.977 0h-2.072l-7.591 8.824L7.251 0H.258l9.168 13.343L.258 24H2.33l8.016-9.318L16.749 24h6.993zm-2.837 3.299-.929-1.329L3.076 1.56h3.182l5.965 8.532.929 1.329 7.754 11.09h-3.182z"/>`,
  youtube: '<rect x="4" y="10" width="40" height="28" rx="8" fill="none" stroke="currentColor" stroke-width="3"/><path fill="currentColor" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round" d="M20 18.2v11.6L30 24z"/>',
};
export const SOCIAL_ICON_DIR = "social/v2";
