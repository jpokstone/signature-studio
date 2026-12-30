import { createRoot } from "react-dom/client";
import { Toaster } from "sonner";
import Index from "./pages/Index";
import "./index.css";
createRoot(document.getElementById("root")!).render(
  <>
    <Toaster
      theme="system"
      className="toaster group"
      toastOptions={{ classNames: {
        toast: "group toast group-[.toaster]:bg-background group-[.toaster]:text-foreground group-[.toaster]:border-border group-[.toaster]:shadow-lg",
        description: "group-[.toast]:text-muted-foreground",
        actionButton: "group-[.toast]:bg-primary group-[.toast]:text-primary-foreground",
        cancelButton: "group-[.toast]:bg-muted group-[.toast]:text-muted-foreground",
      } }}
    />
    <Index />
  </>,
);
