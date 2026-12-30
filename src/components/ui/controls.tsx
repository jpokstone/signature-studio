import * as React from "react";
import * as L from "@radix-ui/react-label";
import * as Sep from "@radix-ui/react-separator";
import * as Sl from "@radix-ui/react-slider";
import * as SA from "@radix-ui/react-scroll-area";
import { cn } from "@/lib/utils";

export const Input = React.forwardRef<HTMLInputElement, React.ComponentProps<"input">>(({ className, type, ...p }, ref) => (
  <input type={type} ref={ref} className={cn("flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-base ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium file:text-foreground placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 md:text-sm", className)} {...p} />
));
export const Label = ({ className, ...p }: React.ComponentProps<typeof L.Root>) => (
  <L.Root className={cn("text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70", className)} {...p} />
);
export const Separator = () => <Sep.Root decorative orientation="horizontal" className="shrink-0 bg-border h-[1px] w-full" />;
export const Slider = ({ className, ...p }: React.ComponentProps<typeof Sl.Root>) => (
  <Sl.Root className={cn("relative flex w-full touch-none select-none items-center", className)} {...p}>
    <Sl.Track className="relative h-2 w-full grow overflow-hidden rounded-full bg-secondary"><Sl.Range className="absolute h-full bg-primary" /></Sl.Track>
    <Sl.Thumb aria-label="Logo size" className="block h-5 w-5 rounded-full border-2 border-primary bg-background ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50" />
  </Sl.Root>
);
export const ScrollArea = ({ className, children }: { className?: string; children: React.ReactNode }) => (
  <SA.Root className={cn("relative overflow-hidden", className)}>
    <SA.Viewport className="h-full w-full rounded-[inherit]">{children}</SA.Viewport>
    <SA.Scrollbar orientation="vertical" className="flex touch-none select-none transition-colors h-full w-2.5 border-l border-l-transparent p-[1px]">
      <SA.Thumb className="relative flex-1 rounded-full bg-border" />
    </SA.Scrollbar>
    <SA.Corner />
  </SA.Root>
);
