import { forwardRef, type CSSProperties, type ReactNode } from "react";
import { Globe, Instagram, Linkedin, Mail, MapPin, Phone, Twitter, Youtube, type LucideIcon } from "lucide-react";
import { SOCIAL_COLOR, TITLE_COLOR, iconColor, logoFor, textColor } from "@/lib/logos";
import type { Layout, SignatureData, SocialKey, SocialLinks, Theme } from "@/lib/types";

const FONT = "'Inter', Arial, sans-serif";
type P = { data: SignatureData; theme: Theme };

const Ico = ({ I, bg, size }: { I: LucideIcon; bg: string; size: number }) => (
  <span style={{ display: "inline-flex", alignItems: "center", marginRight: "6px", verticalAlign: "middle", color: iconColor(bg) }}>
    <I size={size} color={iconColor(bg)} />
  </span>
);
const FacebookIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke={SOCIAL_COLOR} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
  </svg>
);
const st = { width: 16, height: 16, color: SOCIAL_COLOR };
const SOCIAL: [SocialKey, ReactNode][] = [
  ["linkedin", <Linkedin style={st} />], ["facebook", <FacebookIcon />], ["instagram", <Instagram style={st} />],
  ["twitter", <Twitter style={st} />], ["youtube", <Youtube style={st} />],
];
const Social = ({ links }: { links: SocialLinks }) => {
  const used = SOCIAL.filter(([k]) => links[k]);
  if (!used.length) return null;
  return (
    <div style={{ display: "flex", gap: "8px", marginTop: "8px" }}>
      {used.map(([k, icon]) => <a key={k} href={links[k]} target="_blank" rel="noopener noreferrer">{icon}</a>)}
    </div>
  );
};
const Photo = ({ src, size, radius, style }: { src: string; size: number; radius: string; style?: CSSProperties }) => (
  <img src={src} alt="" style={{ width: size, height: size, borderRadius: radius, objectFit: "cover", ...style }} />
);
const Logo = ({ d, bg, w, style }: { d: SignatureData; bg: string; w: number; style?: CSSProperties }) => (
  <img src={logoFor(d.logoUrl, bg)} alt="" style={{ width: w * (d.logoSize / 100), height: "auto", ...style, objectFit: "contain" }} />
);
const CONTACT: [keyof SignatureData, LucideIcon][] = [["phone", Phone], ["email", Mail], ["website", Globe], ["address", MapPin]];
const Lines = ({ d, bg }: { d: SignatureData; bg: string }) => (
  <>{CONTACT.map(([k, I]) => d[k] ? <div key={k}><Ico I={I} bg={bg} size={13} />{d[k] as string}</div> : null)}</>
);
const Company = ({ d, bg }: { d: SignatureData; bg: string }) =>
  d.company ? <div style={{ fontSize: "13px", color: textColor(bg), fontWeight: 600, marginTop: "2px" }}>{d.company}</div> : null;

const Horizontal = forwardRef<HTMLDivElement, P>(({ data: d, theme }, ref) => {
  const bg = theme.backgroundColor;
  return (
    <div ref={ref} style={{ fontFamily: FONT, backgroundColor: bg, padding: "20px", maxWidth: "600px" }}>
      <table cellPadding="0" cellSpacing="0" style={{ borderCollapse: "collapse" }}><tbody><tr>
        {d.headshotUrl && <td style={{ paddingRight: "16px", verticalAlign: "top" }}><Photo src={d.headshotUrl} size={90} radius="50%" /></td>}
        <td style={{ verticalAlign: "top", borderLeft: `3px solid ${theme.primaryColor}`, paddingLeft: "16px" }}>
          <div style={{ fontSize: "18px", fontWeight: 700, color: textColor(bg) }}>{d.fullName || "Your Name"}</div>
          {d.title && <div style={{ fontSize: "13px", color: TITLE_COLOR, fontWeight: 500, marginTop: "2px", textTransform: "uppercase" }}>{d.title}</div>}
          <Company d={d} bg={bg} />
          <div style={{ marginTop: "10px", fontSize: "12px", color: textColor(bg), lineHeight: "2" }}><Lines d={d} bg={bg} /></div>
          <Social links={d.socialLinks} />
        </td>
        {d.logoUrl && <td style={{ paddingLeft: "20px", verticalAlign: "top" }}><Logo d={d} bg={bg} w={160} /></td>}
      </tr></tbody></table>
    </div>
  );
});
const Vertical = forwardRef<HTMLDivElement, P>(({ data: d, theme }, ref) => {
  const bg = theme.backgroundColor;
  return (
    <div ref={ref} style={{ fontFamily: FONT, backgroundColor: bg, padding: "20px", maxWidth: "400px", textAlign: "center" }}>
      {d.headshotUrl && <Photo src={d.headshotUrl} size={80} radius="50%" style={{ margin: "0 auto 12px" }} />}
      <div style={{ fontSize: "18px", fontWeight: 700, color: textColor(bg) }}>{d.fullName || "Your Name"}</div>
      {d.title && <div style={{ fontSize: "13px", color: TITLE_COLOR, marginTop: "2px", textTransform: "uppercase" }}>{d.title}</div>}
      <Company d={d} bg={bg} />
      <div style={{ width: "60px", height: "3px", backgroundColor: theme.primaryColor, margin: "12px auto" }} />
      <div style={{ fontSize: "12px", color: textColor(bg), lineHeight: "2" }}><Lines d={d} bg={bg} /></div>
      <div style={{ display: "flex", justifyContent: "center" }}><Social links={d.socialLinks} /></div>
      {d.logoUrl && <Logo d={d} bg={bg} w={140} style={{ margin: "12px auto 0" }} />}
    </div>
  );
});
const Compact = forwardRef<HTMLDivElement, P>(({ data: d, theme }, ref) => {
  const bg = theme.backgroundColor;
  return (
    <div ref={ref} style={{ fontFamily: FONT, backgroundColor: bg, padding: "16px", maxWidth: "500px" }}>
      <table cellPadding="0" cellSpacing="0" style={{ borderCollapse: "collapse" }}><tbody><tr>
        {d.headshotUrl && <td style={{ paddingRight: "12px", verticalAlign: "middle" }}><Photo src={d.headshotUrl} size={60} radius="8px" /></td>}
        <td style={{ verticalAlign: "middle" }}>
          <span style={{ fontSize: "15px", fontWeight: 700, color: textColor(bg) }}>{d.fullName || "Your Name"}</span>
          {d.title && <span style={{ fontSize: "12px", color: TITLE_COLOR, textTransform: "uppercase" }}>{" | "}{d.title}</span>}
          {d.company && <span style={{ fontSize: "12px", color: textColor(bg), fontWeight: 600 }}>{" · "}{d.company}</span>}
          <div style={{ fontSize: "11px", color: textColor(bg), marginTop: "4px", display: "flex", alignItems: "center", gap: "8px", flexWrap: "wrap" }}>
            {CONTACT.slice(0, 3).map(([k, I]) => d[k] ? <span key={k}><Ico I={I} bg={bg} size={11} />{d[k] as string}</span> : null)}
          </div>
          <Social links={d.socialLinks} />
        </td>
        {d.logoUrl && <td style={{ paddingLeft: "12px", verticalAlign: "middle" }}><Logo d={d} bg={bg} w={120} /></td>}
      </tr></tbody></table>
    </div>
  );
});
const Modern = forwardRef<HTMLDivElement, P>(({ data: d, theme }, ref) => {
  const bg = theme.backgroundColor;
  return (
    <div ref={ref} style={{ fontFamily: FONT, backgroundColor: bg, padding: "24px", maxWidth: "550px" }}>
      <div style={{ display: "flex", alignItems: "center", gap: "16px", marginBottom: "16px" }}>
        {d.headshotUrl && <Photo src={d.headshotUrl} size={70} radius="12px" />}
        <div>
          <div style={{ fontSize: "20px", fontWeight: 700, color: textColor(bg), letterSpacing: "-0.02em" }}>{d.fullName || "Your Name"}</div>
          {d.title && <div style={{ fontSize: "13px", color: TITLE_COLOR, fontWeight: 500, marginTop: "2px", textTransform: "uppercase" }}>{d.title}</div>}
          {d.company && <div style={{ fontSize: "12px", color: textColor(bg), fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.05em", marginTop: "2px" }}>{d.company}</div>}
        </div>
        {d.logoUrl && <div style={{ marginLeft: "auto" }}><Logo d={d} bg={bg} w={160} /></div>}
      </div>
      <div style={{ height: "2px", background: `linear-gradient(90deg, ${theme.primaryColor}, ${theme.secondaryColor})`, borderRadius: "2px" }} />
      <div style={{ display: "flex", gap: "20px", marginTop: "12px", fontSize: "12px", color: textColor(bg), flexWrap: "wrap" }}>
        {CONTACT.slice(0, 3).map(([k, I]) => d[k] ? <span key={k} style={{ display: "inline-flex", alignItems: "center" }}><Ico I={I} bg={bg} size={13} />{d[k] as string}</span> : null)}
      </div>
      {d.address && <div style={{ fontSize: "11px", color: TITLE_COLOR, marginTop: "6px", display: "flex", alignItems: "center" }}><Ico I={MapPin} bg={bg} size={12} />{d.address}</div>}
      <Social links={d.socialLinks} />
    </div>
  );
});
const MAP = { horizontal: Horizontal, vertical: Vertical, compact: Compact, modern: Modern };
export const SignaturePreview = forwardRef<HTMLDivElement, P & { layout: Layout }>(({ layout, ...p }, ref) => {
  const C = MAP[layout] ?? Horizontal;
  return <C ref={ref} {...p} />;
});
