import { useRef, useState, type ChangeEvent } from "react";
import { Camera, LoaderCircle, Upload } from "lucide-react";
import { toast } from "sonner";
import { Input, Label, Separator, Slider } from "@/components/ui/controls";
import { LOGO_FULL, LOGO_FULL_REV, LOGO_WORDMARK, LOGO_WORDMARK_REV, isDark } from "@/lib/logos";
import { MAX_BYTES, uploadImage } from "@/lib/upload";
import type { SignatureData, SocialKey, Theme } from "@/lib/types";
import { CropDialog } from "./CropDialog";

const LOGOS = [{ url: LOGO_FULL, revUrl: LOGO_FULL_REV, label: "Full Logo" }, { url: LOGO_WORDMARK, revUrl: LOGO_WORDMARK_REV, label: "Wordmark" }];
const FIELDS = [
  { label: "Full Name", field: "fullName", placeholder: "John Smith" }, { label: "Title", field: "title", placeholder: "Senior Real Estate Agent" },
  { label: "Company", field: "company", placeholder: "Signature Group Real Estate" }, { label: "Phone", field: "phone", placeholder: "(555) 123-4567" },
  { label: "Email", field: "email", placeholder: "john@signaturegroup.com" }, { label: "Address", field: "address", placeholder: "123 Main St, Suite 100, City, ST 12345" },
  { label: "Website", field: "website", placeholder: "www.signaturegroup.com" },
] as const;
const SOCIALS: { label: string; field: SocialKey }[] = [
  { label: "LinkedIn", field: "linkedin" }, { label: "Facebook", field: "facebook" }, { label: "Instagram", field: "instagram" },
  { label: "Twitter / X", field: "twitter" }, { label: "YouTube", field: "youtube" },
];
interface Props { data: SignatureData; onChange: (d: SignatureData) => void; theme: Theme }
export const SignatureForm = ({ data, onChange, theme }: Props) => {
  const headshot = useRef<HTMLInputElement>(null);
  const logo = useRef<HTMLInputElement>(null);
  const [uploading, setUploading] = useState(false);
  const [cropSrc, setCropSrc] = useState<string | null>(null);
  const set = <K extends keyof SignatureData>(k: K, v: SignatureData[K]) => onChange({ ...data, [k]: v });
  const setSocial = (k: SocialKey, v: string) => onChange({ ...data, socialLinks: { ...data.socialLinks, [k]: v } });

  const pickHeadshot = (e: ChangeEvent<HTMLInputElement>) => {
    const f = e.target.files?.[0];
    if (!f) return;
    if (f.size > MAX_BYTES) { toast.error("File must be under 5 MB"); return; }
    const r = new FileReader();
    r.onload = () => setCropSrc(r.result as string);
    r.readAsDataURL(f);
    e.target.value = "";
  };
  const cropped = async (b: Blob) => {
    set("headshotUrl", await uploadImage(new File([b], `headshot-${Date.now()}.jpg`, { type: "image/jpeg" })));
    setCropSrc(null);
    toast.success("Headshot uploaded!");
  };
  const pickLogo = async (e: ChangeEvent<HTMLInputElement>) => {
    const f = e.target.files?.[0];
    if (!f) return;
    if (f.size > MAX_BYTES) { toast.error("File must be under 5 MB"); return; }
    setUploading(true);
    try { set("logoUrl", await uploadImage(f)); toast.success("Logo uploaded!"); }
    catch (err) { toast.error((err as Error).message || "Failed to upload logo"); }
    finally { setUploading(false); }
  };
  const dark = isDark(theme.backgroundColor);
  return (
    <div className="space-y-6">
      <div>
        <h3 className="text-sm font-semibold text-foreground mb-3">Photos</h3>
        <div className="flex gap-4">
          <div className="flex flex-col items-center gap-2">
            <button aria-label="Upload headshot" onClick={() => headshot.current?.click()} disabled={uploading} className="w-20 h-20 rounded-full bg-muted border-2 border-dashed border-border flex items-center justify-center overflow-hidden hover:border-accent transition-colors">
              {uploading ? <LoaderCircle className="w-5 h-5 text-muted-foreground animate-spin" /> : data.headshotUrl ? <img src={data.headshotUrl} alt="Headshot" className="w-full h-full object-cover" /> : <Camera className="w-5 h-5 text-muted-foreground" />}
            </button>
            <span className="text-xs text-muted-foreground">Headshot</span>
            <input ref={headshot} type="file" accept="image/jpeg,image/png" className="hidden" onChange={pickHeadshot} />
          </div>
          <CropDialog open={!!cropSrc} imageSrc={cropSrc ?? ""} onCropComplete={cropped} onCancel={() => setCropSrc(null)} />
        </div>
      </div>
      <Separator />
      <div>
        <h3 className="text-sm font-semibold text-foreground mb-3">Logo</h3>
        <div className="grid grid-cols-2 gap-3 mb-3">
          {LOGOS.map(({ url, revUrl, label }) => {
            const on = data.logoUrl === url || data.logoUrl === revUrl;
            return (
              <button key={label} onClick={() => set("logoUrl", dark ? revUrl : url)} className={`rounded-lg border-2 p-3 flex flex-col items-center gap-1 transition-colors ${on ? "border-primary bg-primary/10" : "border-border hover:border-accent"}`}>
                <img src={dark ? revUrl : url} alt={label} className="h-10 w-auto object-contain" />
                <span className="text-[10px] text-muted-foreground">{label}</span>
              </button>
            );
          })}
        </div>
        <button onClick={() => logo.current?.click()} disabled={uploading} className="w-full h-10 rounded-lg bg-muted border-2 border-dashed border-border flex items-center justify-center gap-2 hover:border-accent transition-colors">
          {uploading ? <LoaderCircle className="w-4 h-4 text-muted-foreground animate-spin" /> : <Upload className="w-4 h-4 text-muted-foreground" />}
          <span className="text-xs text-muted-foreground">Upload your own logo</span>
        </button>
        <input ref={logo} type="file" accept="image/jpeg,image/png" className="hidden" onChange={pickLogo} />
        <div className="mt-3">
          <Label className="text-xs text-muted-foreground">Logo Size: {data.logoSize}%</Label>
          <Slider value={[data.logoSize]} onValueChange={([v]) => set("logoSize", v)} min={50} max={200} step={5} className="mt-2" />
        </div>
      </div>
      <Separator />
      <div className="grid gap-3">
        <h3 className="text-sm font-semibold text-foreground">Contact Info</h3>
        {FIELDS.map(({ label, field, placeholder }) => (
          <div key={field} className="grid gap-1">
            <Label className="text-xs text-muted-foreground">{label}</Label>
            <Input value={data[field]} onChange={(e) => set(field, e.target.value)} placeholder={placeholder} className="h-9 text-sm" />
          </div>
        ))}
      </div>
      <Separator />
      <div className="grid gap-3">
        <h3 className="text-sm font-semibold text-foreground">Social Links</h3>
        {SOCIALS.map(({ label, field }) => (
          <div key={field} className="grid gap-1">
            <Label className="text-xs text-muted-foreground">{label}</Label>
            <Input value={data.socialLinks[field]} onChange={(e) => setSocial(field, e.target.value)} placeholder={`https://${field}.com/...`} className="h-9 text-sm" />
          </div>
        ))}
      </div>
    </div>
  );
};
