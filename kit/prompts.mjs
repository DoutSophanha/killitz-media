// Builds every styles/<style>/PROMPT.md from the parts in kit/prompt, every stories/<story>/PROMPT.md from its story.json,
// and the galleries in README.md and stories/README.md.
//   node kit/prompts.mjs           write the files
//   node kit/prompts.mjs --check   only check: all parts are there, and the files are up to date
import { existsSync, readdirSync, readFileSync, writeFileSync } from "node:fs";
import path from "node:path";
import { OPEN, closeAll } from "./locked.mjs";
import { GROUPS, LOCKED, loadStories, storyGrid, storyIndex, storyPage } from "./stories.mjs";

const root = path.resolve(import.meta.dirname, ".."), parts = path.join(root, "kit/prompt"), check = process.argv.includes("--check");
const read = (...p) => readFileSync(path.join(...p), "utf8").trim();
const FIELDS = ["name", "line", "good", "skip", "sample", "about", "category", "learned"];
const SECTIONS = ["Feeling", "Look", "Movement", "Story", "Sound", "Build", "Check", "Avoid", "More ads"];
const CATEGORIES = JSON.parse(read(parts, "categories.json"));
const problems = [];

const load = (id) => {
  const [, head, body] = read(parts, "styles", `${id}.md`).match(/^---\n([\s\S]*?)\n---\n([\s\S]*)$/) ?? [];
  if (!head) throw new Error(`${id}: the part between the two --- lines is missing`);
  const info = Object.fromEntries(head.split("\n").map((l) => [l.slice(0, l.indexOf(":")), l.slice(l.indexOf(":") + 1).trim()]));
  const found = body.split(/^## /m).slice(1).map((s) => [s.slice(0, s.indexOf("\n")).trim(), s.slice(s.indexOf("\n")).trim()]);
  for (const f of FIELDS) if (!info[f]) problems.push(`${id}: "${f}" is missing at the top`);
  const names = found.map(([n]) => n).join(", ");
  if (names !== SECTIONS.join(", ")) problems.push(`${id}: the sections must be exactly: ${SECTIONS.join(", ")}. Found: ${names}`);
  const text = Object.fromEntries(found), categories = (info.category ?? "").split(", ");
  const ideas = [...(text["More ads"] ?? "").matchAll(/^- \*\*(.+?)\*\* \((.+?)\): (.+)$/gm)].map(([, title, category]) => ({ title, category }));
  if (ideas.length < 3) problems.push(`${id}: "More ads" needs three ideas, each like this: - **A bank** (Finance): What we see.`);
  for (const c of [...categories, ...ideas.map((i) => i.category)]) if (!CATEGORIES.includes(c)) problems.push(`${id}: "${c}" is not in kit/prompt/categories.json`);
  return { id, number: id.slice(0, 2), seconds: 12, ...info, ...text, categories, ideas };
};

const [product, build, checks] = ["product", "build", "check"].map((f) => read(parts, `${f}.md`));
const prompt = (s) => {
  const [how, voice, order] = build.split(/\n+(?=## 8\. |\*\*Only if I want a voice)/);
  return [
    `# Make a commercial in the "${s.name}" style`,
    `**The style in one line:** ${s.line}`,
    product,
    `## 2. The feeling\n\n${s.Feeling}`,
    `## 3. The look\n\n${s.Look}\n\nIf I gave you a color or font in the table, use mine. Keep the same jobs: background, words, accent.\n\n**Stay away from**\n\n${s.Avoid}`,
    `## 4. The movement\n\n${s.Movement}`,
    `## 5. The story\n\nThis is the ${s.seconds} second version. Put my product in the [BRACKETS].\n\n${s.Story}`,
    `## 6. The sound\n\n${s.Sound}`,
    `${how}\n\n**For this style**\n\n${s.Build}`,
    voice,
    order,
    `## 9. Check before you say it is done\n\n${s.Check}\n${checks}`,
  ].join("\n\n");
};
/** The page of a style. Without `full` a locked style shows everything but its prompt. */
const page = (s, full = true) => `<!-- Made by kit/prompts.mjs. Change kit/prompt/styles/${s.id}.md, then run: npm run prompts -->

# ${s.name}

${s.line}

[![A picture from the ${s.sample} sample ad](poster.jpg)](sample.mp4)

[Watch it wide](sample.mp4) · [Watch it vertical](sample-vertical.mp4) · [See the code](film.js)

| | |
|---|---|
| Category | ${s.category} |
| Length | ${s.seconds} seconds |
| Good for | ${s.good} |
| Skip it for | ${s.skip} |
| The sample | ${s.sample}, ${s.about} |
| Learned from | ${s.learned}. [Sources](../../INSPIRATION.md) |

${full ? `## Use it

1. Copy the prompt below.
2. Fill in the table in part 1.
3. Paste it into an AI coding tool that can run code, such as Claude Code, Codex or Cursor. Open the tool in your project's folder, so it can read your real product.

## The prompt

\`\`\`\`markdown
${prompt(s)}
\`\`\`\`

## More ads in this style

Three ideas to show how far the style can go. The brands and lines are made up.

${s["More ads"]}
` : LOCKED}`;

const gallery = (all) => {
  const cell = (s) => `<td width="50%" valign="top"><a href="styles/${s.id}/PROMPT.md"><img src="styles/${s.id}/preview.webp" width="100%" alt="${s.name}: the ${s.sample} sample ad"></a><br><b>${s.number} ${s.name}</b><br>${s.line}<br><sub>Good for ${s.good}.</sub><br><a href="styles/${s.id}/PROMPT.md">${OPEN.has(s.id) ? "Prompt" : "Prompt, locked"}</a> · <a href="styles/${s.id}/sample.mp4">Wide</a> · <a href="styles/${s.id}/sample-vertical.mp4">Vertical</a></td>`;
  const rows = [];
  for (let i = 0; i < all.length; i += 2) rows.push(`<tr>\n${all.slice(i, i + 2).map(cell).join("\n")}\n</tr>`);
  return `<table>\n${rows.join("\n")}\n</table>`;
};

const byCategory = (all) => {
  const link = (s, words) => `[${words}](styles/${s.id}/PROMPT.md)`;
  const rows = CATEGORIES.map((c) => {
    const ads = all.filter((s) => s.categories.includes(c)).map((s) => link(s, `${s.sample} (${s.name})`));
    const ideas = all.flatMap((s) => s.ideas.filter((i) => i.category === c).map((i) => link(s, `${i.title} (${s.name})`)));
    return `| **${c}** | ${ads.join("<br>") || "Not yet"} | ${ideas.join("<br>")} |`;
  });
  return `| Category | Sample ads | Ideas to make |\n|---|---|---|\n${rows.join("\n")}`;
};

/** Writes text between <!-- name --> and <!-- /name -->. */
const between = (page, name, text) => {
  const open = `<!-- ${name} -->`, close = `<!-- /${name} -->`, a = page.indexOf(open), b = page.indexOf(close);
  if (a < 0 || b < a) throw new Error(`README.md needs ${open} and ${close}`);
  return `${page.slice(0, a + open.length)}\n${text}\n${page.slice(b)}`;
};

const put = (file, text) => {
  if (existsSync(file) && readFileSync(file, "utf8") === text) return;
  if (check) problems.push(`${path.relative(root, file)} is not up to date. Run: npm run prompts`);
  else writeFileSync(file, text);
};

const styles = readdirSync(path.join(parts, "styles")).filter((f) => f.endsWith(".md")).sort().map((f) => load(f.slice(0, -3)));
const { stories, problems: wrong } = loadStories();
problems.push(...wrong);
if (!problems.length) {
  const both = (folder, s, write) => {
    put(path.join(root, folder, s.id, "PROMPT.md"), write(s, OPEN.has(s.id)));
    if (!OPEN.has(s.id)) put(path.join(root, folder, s.id, "FULL-PROMPT.md"), write(s));
  };
  for (const s of stories) {
    both("stories", s, storyPage);
    for (const f of s.video ? ["sample.mp4", "sample-vertical.mp4", "poster.jpg", "preview.webp", "card.mp4"] : ["picture-1.jpg", "picture-2.jpg", "picture-3.jpg"]) if (check && !existsSync(path.join(root, "stories", s.id, f))) problems.push(`stories/${s.id}: ${f} is missing`);
  }
  put(path.join(root, "stories/README.md"), storyIndex(stories));
  for (const s of styles) {
    both("styles", s, page);
    for (const f of ["film.js", "sample.mp4", "sample-vertical.mp4", "poster.jpg", "preview.webp", "card.mp4"]) if (check && !existsSync(path.join(root, "styles", s.id, f))) problems.push(`${s.id}: ${f} is missing`);
  }
  const readme = path.join(root, "README.md");
  for (const old of await closeAll(check)) problems.push(`${old} is not up to date. Run: npm run prompts`);
  const ignore = path.join(root, ".gitignore"), open = [...OPEN].map((id) => (/^\d\d-/.test(id) ? `!kit/prompt/styles/${id}.md` : `!stories/${id}/story.json`)).sort().join("\n");
  put(ignore, readFileSync(ignore, "utf8").replace(/(# open prompts\n)[\s\S]*?(# end\n)/, `$1${open}\n$2`));
  const some = GROUPS.flatMap((g) => stories.filter((s) => s.group === g && s.video).slice(0, 3));
  put(readme, [["gallery", gallery(styles)], ["categories", byCategory(styles)], ["stories", `${storyGrid(some, "stories/")}\n\n**[See all ${stories.length} story prompts](stories/README.md)**`]].reduce((text, [name, part]) => between(text, name, part), readFileSync(readme, "utf8")).replace(/<h3 align="center">.*<\/h3>/, `<h3 align="center">${styles.length} ad styles and ${stories.length} story prompts. Copy one, paste it, get a commercial.</h3>`));
}
if (problems.length) {
  console.error(problems.join("\n"));
  process.exit(1);
}
console.log(`${styles.length} styles and ${stories.length} stories ${check ? "are fine" : "written"}.`);
