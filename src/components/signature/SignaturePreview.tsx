import { forwardRef, type CSSProperties } from "react";
import { Globe, Mail, MapPin, Phone, type LucideIcon } from "lucide-react";
import { contactSegments, withProtocol, type ContactKey } from "@/lib/links";
import { SOCIAL_ICONS } from "@/lib/socialIcons";
import { SOCIAL_COLOR, TITLE_COLOR, iconColor, logoFor, textColor } from "@/lib/logos";
import type { Layout, SignatureData, SocialKey, SocialLinks, Theme } from "@/lib/types";

const FONT = "'Inter', Arial, sans-serif";
type P = { data: SignatureData; theme: Theme };

const Ico = ({ I, bg, size }: { I: LucideIcon; bg: string; size: number }) => (
  <span style={{ display: "inline-flex", alignItems: "center", marginRight: "6px", verticalAlign: "middle", color: iconColor(bg) }}>
    <I size={size} color={iconColor(bg)} />
  </span>
);
const Linked = ({ k, value }: { k: ContactKey; value: string }) => (
  <>{contactSegments(k, value).map(({ text, href }, i) => href
    ? <a key={i} href={href} target="_blank" rel="noopener noreferrer" style={{ color: "inherit", textDecoration: "none" }}>{text}</a>
    : text)}</>
);
const SOCIAL_KEYS: SocialKey[] = ["linkedin", "facebook", "instagram", "twitter", "youtube"];
const Social = ({ links }: { links: SocialLinks }) => {
  const used = SOCIAL_KEYS.filter((k) => links[k]);
  if (!used.length) return null;
  return (
    <div style={{ display: "flex", gap: "8px", marginTop: "8px" }}>
      {used.map((k) => (
        <a key={k} href={withProtocol(links[k].trim())} target="_blank" rel="noopener noreferrer" aria-label={k}>
          <svg width="20" height="20" viewBox="0 0 48 48" style={{ display: "block", color: SOCIAL_COLOR }} dangerouslySetInnerHTML={{ __html: SOCIAL_ICONS[k] }} />
        </a>
      ))}
    </div>
  );
};
const Photo = ({ src, size, radius, style }: { src: string; size: number; radius: string; style?: CSSProperties }) => (
  <img src={src} alt="" style={{ width: size, height: size, borderRadius: radius, objectFit: "cover", ...style }} />
);
const Logo = ({ d, bg, w, style }: { d: SignatureData; bg: string; w: number; style?: CSSProperties }) => (
  <img src={logoFor(d.logoUrl, bg)} alt="" style={{ width: w * (d.logoSize / 100), height: "auto", ...style, objectFit: "contain" }} />
);
const CONTACT: [ContactKey, LucideIcon][] = [["phone", Phone], ["email", Mail], ["website", Globe], ["address", MapPin]];
const Lines = ({ d, bg }: { d: SignatureData; bg: string }) => (
  <>{CONTACT.map(([k, I]) => d[k] ? <div key={k}><Ico I={I} bg={bg} size={13} /><Linked k={k} value={d[k]} /></div> : null)}</>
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
            {CONTACT.slice(0, 3).map(([k, I]) => d[k] ? <span key={k}><Ico I={I} bg={bg} size={11} /><Linked k={k} value={d[k]} /></span> : null)}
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
        {CONTACT.slice(0, 3).map(([k, I]) => d[k] ? <span key={k} style={{ display: "inline-flex", alignItems: "center" }}><Ico I={I} bg={bg} size={13} /><Linked k={k} value={d[k]} /></span> : null)}
      </div>
      {d.address && <div style={{ fontSize: "11px", color: TITLE_COLOR, marginTop: "6px", display: "flex", alignItems: "center" }}><Ico I={MapPin} bg={bg} size={12} /><Linked k="address" value={d.address} /></div>}
      <Social links={d.socialLinks} />
    </div>
  );
});
const MAP = { horizontal: Horizontal, vertical: Vertical, compact: Compact, modern: Modern };
export const SignaturePreview = forwardRef<HTMLDivElement, P & { layout: Layout }>(({ layout, ...p }, ref) => {
  const C = MAP[layout] ?? Horizontal;
  return <C ref={ref} {...p} />;
});
