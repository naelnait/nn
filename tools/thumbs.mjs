// Still pictures of the lessons that open on a 3D view, for the subject pages.
// Run: node tools/thumbs.mjs [first] [count]  (needs a server on site/ at http://127.0.0.1:8765 and Playwright)
import { createRequire } from "node:module";
import { mkdirSync, readdirSync, writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
const { chromium } = createRequire(import.meta.url)("playwright");
const site = fileURLToPath(new URL("../site/", import.meta.url));
const [first = 0, count = 999] = process.argv.slice(2).map(Number);
const name = (key) => key.replaceAll("/", "-") + ".jpg";
mkdirSync(site + "img/t", { recursive: true });
const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1000, height: 700 }, deviceScaleFactor: 0.75, reducedMotion: "reduce" });
await page.goto("http://127.0.0.1:8765/?lang=fr");
await page.waitForFunction("window.__app", null, { timeout: 60000 });
await page.addStyleTag({ content: ".stage{position:fixed!important;left:0;top:0;width:640px!important;height:440px!important;z-index:999}.callouts,.hud,.stage>:not(canvas){display:none!important}" });
const t0 = Date.now();
const keys = await page.evaluate(() => window.__app.topics.filter((t) => t.open.kind === "3d").map((t) => [t.key, t.href, !!(t.explode || t.flight || t.scene)]));
for (const [key, href, slow] of keys.slice(first, first + count)) {
  await page.evaluate((h) => { location.hash = h; }, href);
  await page.waitForTimeout(slow ? 3800 : 1500);
  await page.evaluate(() => window.__app.viewer.scene.traverse((o) => { if (o.userData.text) o.material.opacity = 0; })); // no words: one picture for both languages
  await page.waitForTimeout(200);
  if (Date.now() - t0 > 95000) { console.log(`stopped before ${keys.findIndex((k) => k[0] === key)}`); break; }
  await page.screenshot({ path: site + "img/t/" + name(key), type: "jpeg", quality: 74, clip: { x: 0, y: 0, width: 640, height: 440 } });
}
await browser.close();
const have = new Set(readdirSync(site + "img/t"));
const list = keys.map(([k]) => k).filter((k) => have.has(name(k)));
writeFileSync(site + "data/thumbs.js", `// Written by tools/thumbs.mjs: picture of each lesson that opens on a 3D view\nexport const THUMBS = Object.fromEntries(${JSON.stringify(list)}.map((k) => [k, \`img/t/\${k.replaceAll("/", "-")}.jpg\`]));\n`);
console.log(`${list.length}/${keys.length} pictures`);
