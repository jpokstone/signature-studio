import { useCallback, useRef, useState, type SyntheticEvent } from "react";
import ReactCrop, { type Crop, type PixelCrop } from "react-image-crop";
import "react-image-crop/dist/ReactCrop.css";
import { LoaderCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";

function cropToBlob(img: HTMLImageElement, c: PixelCrop): Promise<Blob> {
  const canvas = document.createElement("canvas");
  const sx = img.naturalWidth / img.width, sy = img.naturalHeight / img.height;
  canvas.width = c.width * sx;
  canvas.height = c.height * sy;
  canvas.getContext("2d")!.drawImage(img, c.x * sx, c.y * sy, c.width * sx, c.height * sy, 0, 0, canvas.width, canvas.height);
  return new Promise((ok, no) => canvas.toBlob((b) => (b ? ok(b) : no(new Error("Crop failed"))), "image/jpeg", 0.92));
}
interface Props { open: boolean; imageSrc: string; onCropComplete: (b: Blob) => Promise<void>; onCancel: () => void }
export const CropDialog = ({ open, imageSrc, onCropComplete, onCancel }: Props) => {
  const img = useRef<HTMLImageElement | null>(null);
  const [crop, setCrop] = useState<Crop>({ unit: "%", x: 10, y: 10, width: 80, height: 80 });
  const [done, setDone] = useState<PixelCrop | null>(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const onLoad = useCallback((e: SyntheticEvent<HTMLImageElement>) => {
    img.current = e.currentTarget;
    const { width, height } = e.currentTarget;
    const s = Math.min(width, height) * 0.8;
    setCrop({ unit: "px", x: (width - s) / 2, y: (height - s) / 2, width: s, height: s });
  }, []);
  const submit = async () => {
    if (!img.current || !done) return;
    setError("");
    setBusy(true);
    try {
      await onCropComplete(await cropToBlob(img.current, done));
    } catch (e) {
      setError((e as Error).message || "Failed to upload headshot");
    } finally {
      // The original left this on after a successful upload, which blocked a second headshot until refresh.
      setBusy(false);
    }
  };
  return (
    <Dialog open={open} onOpenChange={(o) => !o && onCancel()}>
      <DialogContent className="sm:max-w-lg">
        <DialogHeader><DialogTitle>Crop Headshot</DialogTitle></DialogHeader>
        <div className="flex justify-center max-h-[60vh] overflow-auto">
          <ReactCrop crop={crop} onChange={(c) => setCrop(c)} onComplete={(c) => setDone(c)} aspect={1} circularCrop={false}>
            <img src={imageSrc} alt="Crop preview" onLoad={onLoad} style={{ maxHeight: "55vh", maxWidth: "100%" }} />
          </ReactCrop>
        </div>
        {error && <p className="text-sm text-destructive text-center">{error}</p>}
        <div className="flex justify-end gap-2 pt-2">
          <Button variant="outline" onClick={onCancel} disabled={busy}>Cancel</Button>
          <Button onClick={submit} disabled={busy || !done}>
            {busy ? <><LoaderCircle className="w-4 h-4 animate-spin" />Uploading…</> : "Crop & Upload"}
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
};
