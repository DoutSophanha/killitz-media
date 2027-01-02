// The story prompts: reads stories/<story>/story.json and turns it into three prompts and a PROMPT.md.
// kit/prompts.mjs writes the files, and site/scripts/media.mjs gives them to the website.
import { existsSync, readdirSync, readFileSync } from "node:fs";
import path from "node:path";
import { fill } from "./fill.mjs";
import { OPEN, links } from "./locked.mjs";

const root = path.resolve(import.meta.dirname, "..");
export const GROUPS = ["Movies", "Ads", "Animation", "2.5D stories", "Documentary", "Language lessons", "Social trends"];
/** A story can also be an ad for one kind of product. It then says for which business, in "categories". */
export const PRODUCT = "Product ads";
const CATEGORIES = JSON.parse(readFileSync(path.join(root, "kit/prompt/categories.json"), "utf8"));
export const KINDS = ["3D", "2D", "2.5D", "Paper"];
const ALL = [["SHAPE", "Shape of the video", "vertical 9:16"]];
/** A documentary style also says how to edit your own clips that way. */
const EDIT = ["pace", "words", "moves", "color", "sound"];
const TEXTS = ["title", "group", "kind", "added", "line", "idea", "why", "good", "look", "camera", "light", "sound", "avoid"];

/** For people who have their own clips, and want this look. */
const editing = (s) => `# Edit my clips like this: ${s.title}

My clips, photos and sound are in this folder: [FOLDER]. Turn them into one short documentary video, {SHAPE}.

## The style

- **Pace:** ${s.edit.pace}
- **Words on the screen:** ${s.edit.words}
- **Moves:** ${s.edit.moves}
- **Color:** ${s.edit.color}
- **Sound:** ${s.edit.sound}
- **The last words:** "{LINE}"
- **The name at the end:** {BRAND}

## Rules

- Never change my files. Make copies in a new folder, and save the video there.
- Use only what is in my folder. If you need more, ask me. I must have the right to use every picture, sound and song.
- Don't invent facts, dates, names, documents or quotes. If something is played or drawn again, write "reconstruction" on it.
- Don't change what a person says by cutting their words. Hide private names, numbers and addresses.
- Ask me before you download or install anything.

## Work in this order

1. Look at every file with ffprobe, and at one picture every two seconds. Write down all spoken words with their times, if you have a tool for it.
2. Tell me the story in three sentences: the question, the turn, the answer. Then show me a table with time, clip, words and sound for every cut. Wait for my OK.
3. Cut it with ffmpeg, or with a small program that makes the pictures. Put the strongest moment in the first two seconds.
4. Add the moves, the words, the color and the sound. Keep words inside the middle 80 percent of the picture, so no button hides them.
5. Save H.264 with \`yuv420p\`, 30 pictures per second, 1080x1920 for vertical or 1920x1080 for wide, and the sound at about -14 LUFS.
6. Look at one picture per second of the finished video. Is everything easy to read on a phone? Is the story clear without sound? Is every fact true? Fix it, then tell me honestly what you could not check.`;

/** A short language lesson is built differently: the rhyme comes first, then the pictures. */
const teaching = (s) => `# Make a rhyming language lesson

Make a cartoon of 10 seconds, {SHAPE}, that teaches four or five words of {LANGUAGE} to people who speak {MINE}. {CHARACTER} acts out every sentence. Draw it completely in code.

## First, write the rhyme

- Start with one funny word in {LANGUAGE}. Collect 10 everyday words that end with the same **sound**, not only the same letters.
- Build four sentences of 3 to 6 words out of them. The last word of one sentence comes back in the next, so the story makes its own chain.
- Use only things that can be drawn. Every sentence is stranger than the one before, and the last one is a small surprise.
- Our example, so you see the size of it. Don't use it again: ${s.lesson.map((l) => `"${l}"`).join(" ")}
- Check the grammar, the accents and the word for word meaning twice. If you are not sure about a word, take another one. **Show me a table: the sentence, every word with its meaning, and what we see. Wait for my OK,** and tell me to ask somebody who speaks {LANGUAGE}.

## The picture

- **Style:** ${s.look}
- **{CHARACTER}** must be easy to recognise: a big square head with round corners, big white eyes, short thick arms and legs, and three clear details. New clothes in every scene. If it is a real person, ask me if I have their OK, and don't make it look as if they take part. No famous cartoon characters and no logos.
- One plain, bright color per scene, and a darker one for the floor. A new scene opens as a growing circle.
- Everybody moves on the beat, 120 beats per minute. One scene is 4 beats, which is 2 seconds.

## The words

- The sentence is at the top, big and white with a dark edge. Every word pops in when it is said.
- Right under each word is a small white card with its meaning in {MINE}. Leave small words without a meaning, such as "the", without a card when {MINE} has no word for them.
- Check that the font has all letters of {LANGUAGE} and {MINE}. Keep the words in the middle 85 percent of the width, and out of the lowest quarter, where phone apps put their buttons.
- The last 2 seconds: all rhyming words again with their cards, the line "{LINE}", and {BRAND}.

## The sound

- A light beat written in code, and a small pop for every card.
- A clear, native {LANGUAGE} voice, one sentence per scene. **Ask me before you install a voice tool or send text to one,** and check that its license allows my use. Take the time of each word from the voice, and let the words on the screen follow it. Without a voice, give me the sentences with their times, so that I can record them.

## Build and check

1. Every picture is a function of time: \`draw(t)\`. No clocks and no \`Math.random()\`.
2. Take 30 pictures per second in headless Chrome, and join them with ffmpeg as H.264 with \`yuv420p\`.
3. Look at one picture of every scene. Is each word above its own meaning? Is anything cut off? Is the story clear without sound? Fix it.
4. Give me the video, a caption of two short lines, and three ideas for the next lesson with {CHARACTER}.
5. Say honestly what you checked and what you didn't.`;

/** Every prompt still has its {SLOTS}. Use fill() from fill.mjs to put words in. */
const prompts = (s) => {
  const shots = s.shots.map(({ time, see }, i) => `${i + 1}. **${time}:** ${see}`).join("\n");
  return {
    video: `Make an 8 second video, {SHAPE}.

**Idea:** ${s.idea}

**Look:** ${s.look}

**Camera:** ${s.camera}

**Light:** ${s.light}

**Shots**

${shots}

**Sound:** ${s.sound}

**Keep the same** in every shot: the characters, their clothes, the colors and the drawing style.

**Keep the top third calm** in the last two seconds. I will put words there later. Don't write any words in the picture.

**Avoid:** ${s.avoid} Extra fingers, warped faces, flicker, watermarks.`,
    picture: `Make one still picture, {SHAPE}. It is the first frame of a short film.

**What we see:** ${s.shots[0].see}

**Look:** ${s.look}

**Light:** ${s.light}

**Who is in the film:** ${s.fields[0].slot === "SHAPE" ? "" : `{${s.fields[0].slot}}`}. Show them clearly, so that I can use this picture as a reference for the other shots.

Leave empty space at the top. No words, no logos, no watermark.`,
    code: s.lesson ? teaching(s) : `# Make a short story ad: ${s.title}

Draw this film completely in code. No stock video, no photos, no AI video.

## The film

- **Idea:** ${s.idea}
- **Why it works:** ${s.why}
- **Length:** 8 seconds. Make {SHAPE} first. Then make the other one (16:9 or 9:16) with its own layout, not a crop.
- **The words at the end:** "{LINE}"
- **The brand:** {BRAND}

## The shots

${shots}

In the last two seconds the words come in at the top, and the brand name at the bottom. Nothing busy behind them.

## The look

- **Style:** ${s.look}
- **Camera:** ${s.camera}
- **Light:** ${s.light}
- **Sound:** ${s.sound} Write it in code. Don't use a song that exists.
- **Avoid:** ${s.avoid}

## How to build it

- One web page with ${s.kind === "3D" ? "three.js. Use soft materials, one main light with soft shadows, and rounded shapes" : s.kind === "2.5D" ? "three.js for the place, with soft materials and one main light. Draw every person on a Canvas 2D, put it on a flat plane that turns toward the camera, and let it throw a shadow" : s.kind === "Paper" ? "Canvas 2D. Draw every piece of paper once, with grain, a light edge and a soft shadow, and then only move the pieces" : "Canvas 2D. Build the picture from layers that move at different speeds"}.
- Every picture is a function of time: \`draw(t)\` always gives the same picture for the same \`t\`. No clocks and no \`Math.random()\`.
- Things speed up and slow down. Nothing starts or stops like a machine, unless the story wants it.
- Open the page in headless Chrome, take 30 pictures per second and send them to ffmpeg. Save H.264 with \`yuv420p\`.
- Write the music with \`OfflineAudioContext\`, at about -14 LUFS.
- **Ask me before you download or install anything.**

## Work in this order

1. Show me the shots as a table with my words in it. Wait for my OK.
2. Draw one still picture for each shot, in both sizes. Look at them yourself and fix what is wrong.
3. Make the music and the two videos.
4. Look at pictures from the finished videos. Check: is the story clear without sound? Can I read the words twice? Is every claim about the brand true?
5. Say honestly what you checked and what you didn't.`,
    ...(s.edit ? { edit: editing(s) } : {}),
  };
};

export const loadStories = () => {
  const problems = [], dir = path.join(root, "stories");
  const stories = readdirSync(dir).filter((d) => existsSync(path.join(dir, d, "film.js"))).sort().flatMap((id) => {
    const file = path.join(dir, id, "story.json"), bad = (what) => problems.push(`stories/${id}: ${what}`);
    if (!existsSync(file)) return bad(existsSync(path.join(dir, id, "story.locked")) ? "is locked. Run: npm run unlock" : "story.json is missing"), [];
    const s = JSON.parse(readFileSync(file, "utf8"));
    for (const t of TEXTS) if (!s[t]) bad(`"${t}" is missing`);
    if (![...GROUPS, PRODUCT].includes(s.group)) bad(`"group" must be one of: ${[...GROUPS, PRODUCT].join(", ")}`);
    if (s.group === PRODUCT && !s.categories?.length) bad(`"categories" is missing`);
    for (const c of s.categories ?? []) if (!CATEGORIES.includes(c)) bad(`"${c}" is not in kit/prompt/categories.json`);
    if (!KINDS.includes(s.kind)) bad(`"kind" must be one of: ${KINDS.join(", ")}`);
    if (Number.isNaN(Date.parse(s.added)) || !String(s.added).includes("T")) bad(`"added" must be a date with a time, such as 2027-01-02T15:00:00+07:00`);
    if (!s.famous?.what || !s.famous?.url?.startsWith("https://")) bad(`"famous" needs "what" and a link in "url"`);
    if (s.learn?.length !== 3) bad(`"learn" needs three points`);
    if (s.shots?.length !== 4) bad(`"shots" needs four shots`);
    if (!(s.fields?.length >= 3)) bad(`"fields" needs three or more things to change`);
    if (!readFileSync(path.join(dir, id, "film.js"), "utf8").includes(`line: ${JSON.stringify(s.line)}`)) bad(`"line" is not the line in film.js`);
    if (s.edit) for (const e of EDIT) if (!s.edit[e]) bad(`"edit" needs "${e}"`);
    if (s.group === "Language lessons" && s.lesson?.length !== 4) bad(`a language lesson needs four sentences in "lesson"`);
    if (s.group === "Documentary" && !s.edit) bad(`a documentary style needs "edit"`);
    const video = ["sample.mp4", "start-vertical.jpg"].every((f) => existsSync(path.join(dir, id, f))); // the first and the last file of a finished video
    if (!video && s.pictures?.length !== 3) bad(`there is no video yet, so "pictures" needs three moments in seconds`);
    if (problems.length) return [];
    const own = s.fields.map((f) => f.slot), body = JSON.stringify([s.look, s.camera, s.light, s.sound, s.shots, s.avoid, s.idea]), used = new Set([...body.matchAll(/\{([A-Z]+)\}/g)].map((m) => m[1]));
    for (const u of used) if (!own.includes(u)) bad(`{${u}} has no field`);
    for (const o of own) if (!used.has(o)) bad(`the field ${o} is never used`);
    const fields = [...s.fields, ...ALL.map(([slot, label, example]) => ({ slot, label, example })), { slot: "LINE", label: "Words at the end", example: s.line }, { slot: "BRAND", label: "Your brand", example: "my brand name" }];
    return [{ id, ...s, video, fields, prompts: prompts(s) }];
  });
  return { stories: stories.sort((a, b) => Date.parse(b.added) - Date.parse(a.added) || [...GROUPS, PRODUCT].indexOf(a.group) - [...GROUPS, PRODUCT].indexOf(b.group)), problems };
};

/** What a page on GitHub says in place of a locked prompt. `up` is the way back to the main folder. */
export const LOCKED = `## The prompt is locked

It is free. The link of our profile opens all the locked prompts at once:

1. Open [our Instagram](${links[0]}) or [our X](${links[1]}) and copy the link of the profile.
2. In the main folder of this project, run:

   \`\`\`bash
   npm run unlock -- "<the link>"
   \`\`\`

3. The full prompt is now in this folder, in \`FULL-PROMPT.md\`.
`;

/** The page of a story. Without `full` a locked story shows everything but its prompts. */
export const storyPage = (s, full = true) => {
  const block = (text) => `\`\`\`\`markdown\n${fill(text, s.fields)}\n\`\`\`\``, plain = (text) => fill(text, s.fields);
  return `<!-- Made by kit/prompts.mjs. Change story.json, then run: npm run prompts -->

# ${s.title}

${plain(s.idea)}

${s.video ? `[![A picture from our clip](poster.jpg)](sample.mp4)

[Watch it wide](sample.mp4) · [Watch it vertical](sample-vertical.mp4) · [See the code](film.js)` : `${[1, 2, 3].map((n) => `<img src="picture-${n}.jpg" width="32%" alt="Picture ${n} of 3">`).join(" ")}

This is how the video can look, in three pictures. [See the code](film.js)`}

| | |
|---|---|
| Group | ${s.group}, ${s.kind} |
| Good for | ${s.good} |
| ${s.fact ? "The true story" : "The famous one"} | [${s.famous.what}](${s.famous.url}) |
${s.fact ? `\n**What really happened:** ${s.fact}\n` : ""}
${full ? "" : `**Why it works:** ${s.why}\n\n${LOCKED}`}${full ? `## ${s.fact ? "What makes it work" : "What the famous one does"}

${s.learn.map((l, i) => `${i + 1}. ${l}`).join("\n")}

**Why it works:** ${s.why}

${s.fact ? "Our clip is a short cartoon of it, not a record. Check the facts again before you make your own. The characters and the music here are our own." : "We took the idea, not the pictures. The clip, the characters and the music here are our own."}

## Make it yours

The prompts below work as they are. To make your own, change these words:

| Part | In the prompt |
|---|---|
${s.fields.map((f) => `| ${f.label} | ${f.example} |`).join("\n")}

## Prompt 1: the first picture

Paste it into an AI picture tool. Make pictures until you like one.

${block(s.prompts.picture)}

## Prompt 2: the video

Paste it into an AI video tool, such as Veo, Kling, Runway or Seedance, together with your first picture. If your tool makes only short clips, make one shot at a time and use the last frame of one shot as the first frame of the next.

Every tool draws a bit differently, and no two results are the same. Our clip is drawn in code, so yours will look different from it.

${block(s.prompts.video)}

## Prompt 3: drawn in code

Paste it into an AI coding tool that can run code, such as Claude Code, Codex or Cursor. This is the way our clip was made.

${block(s.prompts.code)}
${s.edit ? `\n## Prompt 4: edit your own clips\n\nYou already have videos, photos or a recording? Put them in one folder, open an AI coding tool there, such as Claude Code, Codex or Cursor, and paste this. It needs ffmpeg, a free tool for video.\n\n${block(s.prompts.edit)}\n` : ""}` : ""}`;
};

export const storyGrid = (stories, from) => {
  const cell = (s) => `<td width="33%" valign="top"><a href="${from}${s.id}/PROMPT.md"><img src="${from}${s.id}/${s.video ? "preview.webp" : "picture-2.jpg"}" width="100%" alt="${s.title}"></a><br><b>${s.title}</b><br><sub>${fill(s.idea, s.fields)}</sub><br><a href="${from}${s.id}/PROMPT.md">${OPEN.has(s.id) ? "Prompt" : "Prompt, locked"}</a></td>`, rows = [];
  for (let i = 0; i < stories.length; i += 3) rows.push(`<tr>\n${stories.slice(i, i + 3).map(cell).join("\n")}\n</tr>`);
  return `<table>\n${rows.join("\n")}\n</table>`;
};
export const storyIndex = (stories) => `<!-- Made by kit/prompts.mjs. -->

# ${stories.length} story prompts

Each one takes the trick of a famous film, ad or trend, and turns it into a prompt you can use and change. Every clip and picture here is our own, drawn in code. Some show a video, the others show three pictures of how it can look.

**${stories.filter((s) => OPEN.has(s.id)).length} of them are open.** The others are locked, and free: run \`npm run unlock -- "<the link of our Instagram or X profile>"\`. [How it works](../README.md#unlock-every-prompt)

${[...GROUPS, PRODUCT].map((g) => [g, stories.filter((s) => s.group === g)]).filter(([, l]) => l.length).map(([g, l]) => `## ${g}\n\n${storyGrid(l, "")}`).join("\n\n")}
`;
