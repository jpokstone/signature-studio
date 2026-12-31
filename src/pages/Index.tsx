import { useCallback, useEffect, useRef, useState } from "react";
import { toPng } from "html-to-image";
import { Code, Copy, Download, RotateCcw } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { ScrollArea, Separator } from "@/components/ui/controls";
import { LayoutSelector, ThemeSelector } from "@/components/signature/Selectors";
import { SignatureForm } from "@/components/signature/SignatureForm";
import { SignaturePreview } from "@/components/signature/SignaturePreview";
import { generateSignatureHtml } from "@/lib/generateHtml";
import { LOGO_FULL } from "@/lib/logos";
import { isOld, moveOldImage } from "@/lib/oldStorage";
import { DEFAULT_DATA, THEMES, type Layout, type SignatureData } from "@/lib/types";

const K = { form: "signature_generator_form", theme: "signature_generator_theme", layout: "signature_generator_layout" };
const load = <T,>(k: string, d: T): T => { try { const v = localStorage.getItem(k); return v ? JSON.parse(v) : d; } catch { return d; } };
const download = (name: string, href: string) => { const a = document.createElement("a"); a.download = name; a.href = href; a.click(); };

export default function Index() {
  const [data, setData] = useState<SignatureData>(() => load(K.form, DEFAULT_DATA));
  const [theme, setTheme] = useState(() => { const id = load(K.theme, THEMES[0].id); return THEMES.find((t) => t.id === id) || THEMES[0]; });
  const [layout, setLayout] = useState<Layout>(() => load<Layout>(K.layout, "horizontal"));
  const preview = useRef<HTMLDivElement>(null);
  useEffect(() => localStorage.setItem(K.form, JSON.stringify(data)), [data]);
  useEffect(() => localStorage.setItem(K.theme, JSON.stringify(theme.id)), [theme]);
  useEffect(() => localStorage.setItem(K.layout, JSON.stringify(layout)), [layout]);

  const [moving, setMoving] = useState(() => isOld(data.headshotUrl) || isOld(data.logoUrl));
  const moveStarted = useRef(false);
  useEffect(() => {
    if (!moving || moveStarted.current) return;
    moveStarted.current = true;
    const move = async (key: "headshotUrl" | "logoUrl") => {
      const old = data[key];
      if (!isOld(old)) return;
      const url = await moveOldImage(old);
      setData((d) => (d[key] === old ? { ...d, [key]: url } : d));
    };
    Promise.allSettled([move("headshotUrl"), move("logoUrl")]).then((r) => {
      if (r.some((x) => x.status === "rejected")) toast.error("Your saved photo or logo couldn't be brought over. Please upload it again.");
      setMoving(false);
    });
  }, [moving, data]);

  const reset = useCallback(() => {
    if (!window.confirm("This will clear your saved progress. Are you sure?")) return;
    Object.values(K).forEach((k) => localStorage.removeItem(k));
    setData(DEFAULT_DATA); setTheme(THEMES[0]); setLayout("horizontal");
    toast.success("Form reset to defaults");
  }, []);
  const exportPng = useCallback(async () => {
    if (!preview.current) return;
    try { download("email-signature.png", await toPng(preview.current, { pixelRatio: 2 })); toast.success("PNG downloaded!"); }
    catch { toast.error("Failed to export PNG"); }
  }, []);
  const exportHtml = useCallback(() => {
    try {
      const html = `<!DOCTYPE html><html><head><meta charset="UTF-8"></head><body style="margin:0;padding:0;">${generateSignatureHtml(data, theme, layout)}</body></html>`;
      const url = URL.createObjectURL(new Blob([html], { type: "text/html" }));
      download("email-signature.html", url);
      URL.revokeObjectURL(url);
      toast.success("HTML downloaded!");
    } catch { toast.error("Failed to export HTML"); }
  }, [data, theme, layout]);
  const copyHtml = useCallback(async () => {
    try { await navigator.clipboard.writeText(generateSignatureHtml(data, theme, layout)); toast.success("HTML copied to clipboard!"); }
    catch { toast.error("Failed to copy HTML"); }
  }, [data, theme, layout]);

  return (
    <div className="min-h-screen bg-background">
      <header className="border-b border-border bg-card">
        <div className="container flex items-center justify-between h-16">
          <div className="flex items-center gap-3">
            <img src={LOGO_FULL} alt="Signature Group" className="h-8" />
            <div>
              <h1 className="text-base font-semibold text-foreground">Email Signature Generator</h1>
              <p className="text-xs text-muted-foreground">Create professional email signatures</p>
            </div>
          </div>
          <div className="flex gap-2">
            <Button variant="ghost" size="sm" onClick={reset} className="text-muted-foreground"><RotateCcw className="w-4 h-4 mr-1" /> Start Over</Button>
            <Button variant="outline" size="sm" onClick={copyHtml} disabled={moving}><Copy className="w-4 h-4 mr-1" /> Copy HTML</Button>
            <Button variant="outline" size="sm" onClick={exportHtml} disabled={moving}><Code className="w-4 h-4 mr-1" /> Export HTML</Button>
            <Button size="sm" onClick={exportPng} className="bg-primary text-primary-foreground hover:bg-primary/90"><Download className="w-4 h-4 mr-1" /> Export PNG</Button>
          </div>
        </div>
      </header>
      <div className="container py-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-4">
            <div className="bg-card rounded-xl border border-border p-5">
              <ScrollArea className="h-[calc(100vh-160px)]">
                <div className="space-y-6 pr-3">
                  <LayoutSelector selected={layout} onSelect={setLayout} />
                  <Separator />
                  <ThemeSelector selected={theme} onSelect={setTheme} />
                  <Separator />
                  <SignatureForm data={data} onChange={setData} theme={theme} />
                </div>
              </ScrollArea>
            </div>
          </div>
          <div className="lg:col-span-8">
            <div className="bg-card rounded-xl border border-border p-8">
              <h2 className="text-sm font-semibold text-foreground mb-4">Live Preview</h2>
              <div className="border border-border rounded-lg p-6 bg-muted/30"><SignaturePreview ref={preview} data={data} theme={theme} layout={layout} /></div>
              <p className="text-xs text-muted-foreground mt-4">Fill in your details on the left to see your signature update in real time. Export as HTML for email clients or PNG for images.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
