import { LayoutPanelLeft, Rows3, Sparkles, Square } from "lucide-react";
import { cn } from "@/lib/utils";
import { THEMES, type Layout, type Theme } from "@/lib/types";
const LAYOUTS = [
  { id: "horizontal", name: "Horizontal", icon: LayoutPanelLeft }, { id: "vertical", name: "Vertical", icon: Rows3 },
  { id: "compact", name: "Compact", icon: Square }, { id: "modern", name: "Modern", icon: Sparkles },
] as const;
export const LayoutSelector = ({ selected, onSelect }: { selected: Layout; onSelect: (l: Layout) => void }) => (
  <div className="space-y-3">
    <h3 className="text-sm font-semibold text-foreground">Layout</h3>
    <div className="grid grid-cols-2 gap-2">
      {LAYOUTS.map(({ id, name, icon: I }) => (
        <button key={id} onClick={() => onSelect(id)} className={cn("flex items-center gap-2 p-3 rounded-lg border-2 transition-all text-sm", selected === id ? "border-accent bg-muted font-medium" : "border-transparent hover:border-border text-muted-foreground")}>
          <I className="w-4 h-4" />{name}
        </button>
      ))}
    </div>
  </div>
);
export const ThemeSelector = ({ selected, onSelect }: { selected: Theme; onSelect: (t: Theme) => void }) => (
  <div className="space-y-3">
    <h3 className="text-sm font-semibold text-foreground">Color Theme</h3>
    <div className="grid grid-cols-3 gap-2">
      {THEMES.map((t) => (
        <button key={t.id} onClick={() => onSelect(t)} className={cn("flex flex-col items-center gap-1.5 p-3 rounded-lg border-2 transition-all", selected.id === t.id ? "border-accent bg-muted" : "border-transparent hover:border-border")}>
          <div className="flex gap-1">
            <div className="w-5 h-5 rounded-full border border-border" style={{ backgroundColor: t.primaryColor }} />
            <div className="w-5 h-5 rounded-full border border-border" style={{ backgroundColor: t.secondaryColor }} />
          </div>
          <span className="text-xs text-muted-foreground">{t.name}</span>
        </button>
      ))}
    </div>
  </div>
);
