// Renders the social and contact icons to PNGs at 4x their display size in ./icons
import { build } from "esbuild"; import { mkdirSync } from "fs"; import puppeteer from "puppeteer-core";
const load = async (f) => import("data:text/javascript," + encodeURIComponent((await build({ entryPoints: [f], bundle: true, format: "esm", write: false })).outputFiles[0].text));
const { SOCIAL_ICONS } = await load("src/lib/socialIcons.ts");
const { CONTACT_ICONS, CONTACT_INKS } = await load("src/lib/contactIcons.ts");
mkdirSync("icons/contact", { recursive: true });
const b = await puppeteer.launch({ executablePath: process.env.CHROME || "/usr/bin/google-chrome", args: ["--no-sandbox"] });
const p = await b.newPage();
const render = async (path, size, attrs, body) => {
  await p.setViewport({ width: size, height: size });
  await p.setContent(`<body style="margin:0"><svg style="display:block" xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" ${attrs}>${body}</svg>`);
  await p.screenshot({ path, omitBackground: true });
};
for (const [k, s] of Object.entries(SOCIAL_ICONS)) await render(`icons/${k}.png`, 80, 'viewBox="0 0 48 48" color="#9d9289"', s);
for (const [k, s] of Object.entries(CONTACT_ICONS)) for (const [ink, c] of Object.entries(CONTACT_INKS))
  await render(`icons/contact/${k}-${ink}.png`, 52, `viewBox="0 0 24 24" fill="none" stroke="${c}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"`, s);
await b.close();
