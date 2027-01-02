// Opens the locked prompts on your computer: npm run unlock -- "<the link of our Instagram or X profile>"
import { spawnSync } from "node:child_process";
import path from "node:path";
import { links, openAll } from "./locked.mjs";

const typed = process.argv.slice(2).join(" "), help = `1. Open one of our profiles:\n${links.map((l) => `   ${l}`).join("\n")}\n2. Copy its link and paste it here:\n   npm run unlock -- "<the link>"`;
const opened = typed ? await openAll(typed) : null;
if (opened === null) {
  console.error(`${typed ? "This link does not open the prompts.\n\n" : ""}${help}`);
  process.exit(1);
}
const made = spawnSync(process.execPath, [path.join(import.meta.dirname, "prompts.mjs")], { stdio: ["ignore", "ignore", "inherit"] });
if (made.status) process.exit(made.status);
console.log(opened ? `${opened} prompts are open. Each one is in its folder, in FULL-PROMPT.md.` : "Everything is open already. Each prompt is in its folder, in FULL-PROMPT.md.");
