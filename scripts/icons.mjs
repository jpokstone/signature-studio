// Renders src/lib/socialIcons.ts to 80px PNGs (4x the 20px display size) in ./icons
import { build } from "esbuild"; import { mkdirSync } from "fs"; import puppeteer from "puppeteer-core";
const out = await build({ entryPoints: ["src/lib/socialIcons.ts"], bundle: true, format: "esm", write: false });
const { SOCIAL_ICONS } = await import("data:text/javascript," + encodeURIComponent(out.outputFiles[0].text));
mkdirSync("icons", { recursive: true });
const b = await puppeteer.launch({ executablePath: process.env.CHROME || "/usr/bin/google-chrome", args: ["--no-sandbox"] });
const p = await b.newPage(); await p.setViewport({ width: 80, height: 80 });
for (const [k, s] of Object.entries(SOCIAL_ICONS)) {
  await p.setContent(`<body style="margin:0;color:#9d9289"><svg style="display:block" xmlns="http://www.w3.org/2000/svg" width="80" height="80" viewBox="0 0 48 48">${s}</svg>`);
  await p.screenshot({ path: `icons/${k}.png`, omitBackground: true });
}
await b.close();
