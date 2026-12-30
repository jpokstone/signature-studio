import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import path from "path";
// Relative base, so the app works at any domain or sub-path.
export default defineConfig({ base: "./", plugins: [react()], resolve: { alias: { "@": path.resolve(__dirname, "./src") } } });
