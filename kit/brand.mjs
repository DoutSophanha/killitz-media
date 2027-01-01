// Makes the Killitz Media logo files and the cover picture from kit/assets/brand.json.
//   node kit/brand.mjs
import { existsSync } from "node:fs";
import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { chromium } from "playwright-core";
import { findChrome } from "./chrome.mjs";

const root = path.resolve(import.meta.dirname, ".."), out = path.join(root, "brand/logo");
const b = JSON.parse(await readFile(path.join(root, "kit/assets/brand.json"), "utf8"));
const VIOLET = "#7540fa", SOFT = "#b09bff", NIGHT = "#06030e";

// The same sizes as the Killitz logo with its name: the small version of the mark, then the letters.
const H = 760, k = (H * 0.1) / 108, gap = H * 0.185, second = H + gap + (b.killitz.width + 190) * k, W = Math.ceil(second + b.media.width * k);
const lockup = (mark, one, two) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="Killitz Media"><path fill="${mark}" transform="translate(-220 -220)" d="${b.small}"/><g transform="translate(${H + gap} ${(H * 0.829).toFixed(1)}) scale(${k.toFixed(4)})"><path fill="${one}" d="${b.killitz.d}"/><path fill="${two}" transform="translate(${b.killitz.width + 190})" d="${b.media.d}"/></g></svg>\n`;
const icon = (color) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${b.viewBox}" role="img" aria-label="Killitz Media"><path fill="${color}" d="${b.mark}"/></svg>\n`;

const files = {
  "killitz-media-on-light": lockup(VIOLET, "#0b0714", "#0b0714"),
  "killitz-media-on-dark": lockup(SOFT, "#ffffff", "#ffffff"),
  "killitz-media-black": lockup("#000", "#000", "#000"),
  "killitz-media-white": lockup("#fff", "#fff", "#fff"),
  "icon-violet": icon(VIOLET),
  "icon-white": icon("#fff"),
  "icon-black": icon("#000"),
};
await mkdir(out, { recursive: true });
const browser = await chromium.launch({ executablePath: findChrome() });
const shoot = async (html, width, height, file, clear = true) => {
  const page = await browser.newPage({ viewport: { width, height } });
  await page.setContent(`<style>*{margin:0;box-sizing:border-box}svg{display:block}</style>${html}`);
  await page.evaluate(async () => { await Promise.all([...document.images].map((i) => i.decode())); await document.fonts.ready; });
  await page.screenshot({ path: file, omitBackground: clear });
  await page.close();
};
for (const [name, svg] of Object.entries(files)) {
  await writeFile(path.join(out, `${name}.svg`), svg);
  const [w, h] = name.startsWith("icon") ? [1024, 1024] : [2400, Math.round((2400 * H) / W)];
  await shoot(svg.replace("<svg ", `<svg width="${w}" height="${h}" `), w, h, path.join(out, `${name}.png`));
}

// The cover: ten of the samples on a wall, with the logo in front. Also the right size for a GitHub social preview.
const styles = ["05-clear-glass", "13-comic-strip", "01-dark-studio", "15-shadow-theatre", "04-swiss-grid", "10-dot-field", "12-three-inks", "11-one-window", "14-pixel-quest", "07-soft-clay"];
if (styles.every((s) => existsSync(path.join(root, "styles", s, "poster.jpg")))) {
  const pics = Object.fromEntries(await Promise.all(styles.map(async (s) => [s, (await readFile(path.join(root, "styles", s, "poster.jpg"))).toString("base64")])));
  const row = (list, shift) => `<div class="row" style="transform:translateX(${shift}px)">${list.map((s) => `<img src="data:image/jpeg;base64,${pics[s]}">`).join("")}</div>`;
  const logo = files["killitz-media-on-dark"].replace("<svg ", '<svg width="1120" ');
  await shoot(`<style>
    body{width:2560px;height:1280px;background:${NIGHT};overflow:hidden;position:relative}
    .wall{position:absolute;left:0;top:28px;display:grid;gap:36px}.row{display:flex;gap:36px}
    img{width:640px;height:360px;border-radius:28px;object-fit:cover}
    .front{position:absolute;inset:424px 0 0;height:432px;display:grid;place-items:center;background:${NIGHT}}
  </style><div class="wall">${row(styles.slice(0, 5), -520)}<div style="height:432px"></div>${row(styles.slice(5), -260)}</div><div class="front">${logo}</div>`, 2560, 1280, path.join(root, "brand/cover.png"), false);
}
await browser.close();
console.log("Logo files and cover are in brand/.");
