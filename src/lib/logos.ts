import { PUBLIC_BASE } from "@/config";
export const LOGO_FULL = `${PUBLIC_BASE}/logos/logo-full.png`;
export const LOGO_FULL_REV = `${PUBLIC_BASE}/logos/logo-full-rev.png`;
export const LOGO_WORDMARK = `${PUBLIC_BASE}/logos/logo-wordmark.png`;
export const LOGO_WORDMARK_REV = `${PUBLIC_BASE}/logos/logo-wordmark-rev.png`;
const toRev: Record<string, string> = { [LOGO_FULL]: LOGO_FULL_REV, [LOGO_WORDMARK]: LOGO_WORDMARK_REV };
const toStd: Record<string, string> = Object.fromEntries(Object.entries(toRev).map(([a, b]) => [b, a]));

export const isDark = (hex: string) => {
  const h = hex.replace("#", "");
  const [r, g, b] = [0, 2, 4].map((i) => parseInt(h.substring(i, i + 2), 16) / 255);
  return 0.299 * r + 0.587 * g + 0.114 * b < 0.5;
};
export const TITLE_COLOR = "#a59b91";
export const SOCIAL_COLOR = "#9d9289";
export const iconColor = (bg: string) => (isDark(bg) ? "#f5f0e8" : "#3d3a31");
export const textColor = (bg: string) => (isDark(bg) ? "#ffffff" : "#3d3a31");
export const logoFor = (url: string, bg: string) => (isDark(bg) ? toRev[url] : toStd[url]) || url;
