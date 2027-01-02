<!-- Made by kit/prompts.mjs. Change story.json, then run: npm run prompts -->

# What They Do When You Leave

The light goes off, and the things on the shelf throw a party.

[![A picture from our clip](poster.jpg)](sample.mp4)

[Watch it wide](sample.mp4) · [Watch it vertical](sample-vertical.mp4) · [See the code](film.js)

| | |
|---|---|
| Group | Animation, 3D |
| Good for | toys, shops, office tools, kitchens, apps with many helpers |
| The famous one | [Toy Story (1995)](https://en.wikipedia.org/wiki/Toy_Story) |

## What the famous one does

1. Show a secret life that the owner never sees.
2. They freeze when somebody comes.
3. One is always a bit too late.

**Why it works:** We all believed this as children. The freeze is the joke.

We took the idea, not the pictures. The clip, the characters and the music here are our own.

## Make it yours

The prompts below work as they are. To make your own, change these words:

| Part | In the prompt |
|---|---|
| Who wakes up | a yellow duck, a brown bear and a green robot |
| Where they stand | a wooden shelf in a blue room |
| What they do | dance under colored lights |
| Who is too late | the bear still has one arm up |
| Shape of the video | vertical 9:16 |
| Words at the end | More fun than you think. |
| Your brand | my brand name |

## Prompt 1: the first picture

Paste it into an AI picture tool. Make pictures until you like one.

````markdown
Make one still picture, vertical 9:16. It is the first frame of a short film.

**What we see:** A yellow duck, a brown bear and a green robot stand on a wooden shelf in a blue room. They do not move. The light goes off.

**Look:** Clean 3D animation, soft plastic and felt, rounded shapes, bright colors.

**Light:** Normal room light, then dark, then moving pink, blue and green party lights. Then normal light again, at once.

**Who is in the film:** A yellow duck, a brown bear and a green robot. Show them clearly, so that I can use this picture as a reference for the other shots.

Leave empty space at the top. No words, no logos, no watermark.
````

## Prompt 2: the video

Paste it into an AI video tool, such as Veo, Kling, Runway or Seedance, together with your first picture. If your tool makes only short clips, make one shot at a time and use the last frame of one shot as the first frame of the next.

Every tool draws a bit differently, and no two results are the same. Our clip is drawn in code, so yours will look different from it.

````markdown
Make an 8 second video, vertical 9:16.

**Idea:** The light goes off, and the things on the shelf throw a party.

**Look:** Clean 3D animation, soft plastic and felt, rounded shapes, bright colors.

**Camera:** Straight on, at the height of the shelf. It bounces a little with the music.

**Light:** Normal room light, then dark, then moving pink, blue and green party lights. Then normal light again, at once.

**Shots**

1. **0–2 s:** A yellow duck, a brown bear and a green robot stand on a wooden shelf in a blue room. They do not move. The light goes off.
2. **2–4 s:** One eye opens. Then all wake up.
3. **4–6 s:** Dance under colored lights. Blocks jump, a ball rolls by.
4. **6–8 s:** The light goes on. Everybody stands still. The bear still has one arm up.

**Sound:** A click, silence, then a funny dance beat. A second click, and it is quiet in the middle of a note.

**Keep the same** in every shot: the characters, their clothes, the colors and the drawing style.

**Keep the top third calm** in the last two seconds. I will put words there later. Don't write any words in the picture.

**Avoid:** A cowboy or a space ranger. Creepy dolls. Toys with real brand names. Extra fingers, warped faces, flicker, watermarks.
````

## Prompt 3: drawn in code

Paste it into an AI coding tool that can run code, such as Claude Code, Codex or Cursor. This is the way our clip was made.

````markdown
# Make a short story ad: What They Do When You Leave

Draw this film completely in code. No stock video, no photos, no AI video.

## The film

- **Idea:** The light goes off, and the things on the shelf throw a party.
- **Why it works:** We all believed this as children. The freeze is the joke.
- **Length:** 8 seconds. Make vertical 9:16 first. Then make the other one (16:9 or 9:16) with its own layout, not a crop.
- **The words at the end:** "More fun than you think."
- **The brand:** My brand name

## The shots

1. **0–2 s:** A yellow duck, a brown bear and a green robot stand on a wooden shelf in a blue room. They do not move. The light goes off.
2. **2–4 s:** One eye opens. Then all wake up.
3. **4–6 s:** Dance under colored lights. Blocks jump, a ball rolls by.
4. **6–8 s:** The light goes on. Everybody stands still. The bear still has one arm up.

In the last two seconds the words come in at the top, and the brand name at the bottom. Nothing busy behind them.

## The look

- **Style:** Clean 3D animation, soft plastic and felt, rounded shapes, bright colors.
- **Camera:** Straight on, at the height of the shelf. It bounces a little with the music.
- **Light:** Normal room light, then dark, then moving pink, blue and green party lights. Then normal light again, at once.
- **Sound:** A click, silence, then a funny dance beat. A second click, and it is quiet in the middle of a note. Write it in code. Don't use a song that exists.
- **Avoid:** A cowboy or a space ranger. Creepy dolls. Toys with real brand names.

## How to build it

- One web page with three.js. Use soft materials, one main light with soft shadows, and rounded shapes.
- Every picture is a function of time: `draw(t)` always gives the same picture for the same `t`. No clocks and no `Math.random()`.
- Things speed up and slow down. Nothing starts or stops like a machine, unless the story wants it.
- Open the page in headless Chrome, take 30 pictures per second and send them to ffmpeg. Save H.264 with `yuv420p`.
- Write the music with `OfflineAudioContext`, at about -14 LUFS.
- **Ask me before you download or install anything.**

## Work in this order

1. Show me the shots as a table with my words in it. Wait for my OK.
2. Draw one still picture for each shot, in both sizes. Look at them yourself and fix what is wrong.
3. Make the music and the two videos.
4. Look at pictures from the finished videos. Check: is the story clear without sound? Can I read the words twice? Is every claim about the brand true?
5. Say honestly what you checked and what you didn't.
````
