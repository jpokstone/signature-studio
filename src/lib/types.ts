import { LOGO_FULL } from "./logos";
export type Layout = "horizontal" | "vertical" | "compact" | "modern";
export type SocialKey = "linkedin" | "facebook" | "instagram" | "twitter" | "youtube";
export type SocialLinks = Record<SocialKey, string>;
export interface SignatureData {
  fullName: string; title: string; company: string; phone: string; email: string; address: string; website: string;
  headshotUrl: string; logoUrl: string; logoSize: number; socialLinks: SocialLinks;
}
export interface Theme { id: string; name: string; primaryColor: string; secondaryColor: string; textColor: string; backgroundColor: string }
export const THEMES: Theme[] = [
  { id: "white", name: "White", primaryColor: "#3d3a31", secondaryColor: "#9d9289", textColor: "#3d3a31", backgroundColor: "#ffffff" },
  { id: "black", name: "Black", primaryColor: "#ffffff", secondaryColor: "#9d9289", textColor: "#ffffff", backgroundColor: "#000000" },
  { id: "cream", name: "Cream", primaryColor: "#3d3a31", secondaryColor: "#928170", textColor: "#3d3a31", backgroundColor: "#e5decf" },
  { id: "charcoal", name: "Charcoal", primaryColor: "#c1bab4", secondaryColor: "#9d9289", textColor: "#ffffff", backgroundColor: "#3d3a31" },
  { id: "mocha", name: "Mocha", primaryColor: "#746654", secondaryColor: "#928170", textColor: "#746654", backgroundColor: "#ffffff" },
  { id: "stone", name: "Stone", primaryColor: "#3d3a31", secondaryColor: "#746654", textColor: "#3d3a31", backgroundColor: "#c1bab4" },
];
export const DEFAULT_DATA: SignatureData = {
  fullName: "", title: "", company: "Signature Group Real Estate", phone: "", email: "", address: "", website: "",
  headshotUrl: "", logoUrl: LOGO_FULL, logoSize: 100,
  socialLinks: { linkedin: "", facebook: "", instagram: "", twitter: "", youtube: "" },
};
