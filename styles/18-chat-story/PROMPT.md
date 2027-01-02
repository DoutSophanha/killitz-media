<!-- Made by kit/prompts.mjs. Change kit/prompt/styles/18-chat-story.md, then run: npm run prompts -->

# Chat Story

The whole ad is one chat, as large as the screen.

[![A picture from the Pico sample ad](poster.jpg)](sample.mp4)

[Watch it wide](sample.mp4) · [Watch it vertical](sample-vertical.mp4) · [See the code](film.js)

| | |
|---|---|
| Category | SaaS & apps |
| Good for | customer support, AI helpers, messaging, booking, online shops |
| Skip it for | products people look at before they talk about them |
| The sample | Pico, a made-up helper that answers customers |
| Learned from | our own earlier menu ad, where big chat bubbles told the story without a voice. [Sources](../../INSPIRATION.md) |

## Use it

1. Copy the prompt below.
2. Fill in the table in part 1.
3. Paste it into an AI coding tool that can run code, such as Claude Code, Codex or Cursor. Open the tool in your project's folder, so it can read your real product.

## The prompt

````markdown
# Make a commercial in the "Chat Story" style

**The style in one line:** The whole ad is one chat, as large as the screen.

You are the director, designer, animator and composer. Make a short commercial for my product, drawn completely in code. No stock video, no templates, no AI-generated footage, no downloaded music.

## 1. My product

| | |
|---|---|
| Name | [NAME] |
| What it does, in one short sentence | [WHAT IT DOES] |
| Who it is for | [CUSTOMER] |
| The problem they have today | [PROBLEM] |
| The one thing to remember | [ONE THING] |
| Up to 3 more things that are true | [FACT 1], [FACT 2], [FACT 3] |
| Slogan, 2 to 6 words | [SLOGAN] |
| Last words | [GET NAME / COMING SOON / YOUR WEBSITE] |
| Logo file | [PATH TO THE SVG] |
| Main color and font | [#HEX AND FONT, OR "USE MY PROJECT'S", OR "USE THE STYLE'S"] |
| Length | [6 / 12 / 30 SECONDS] |
| Sizes | 16:9 (1920×1080) and 9:16 (1080×1920) |
| Voice | [NONE / I RECORD IT MYSELF / AI VOICE] |
| Never show | [FOR EXAMPLE: PRICES] |

Read my project first: the README, the real screens, the logo and the colors. **Every claim in the ad must be true and come from there or from this table.** Don't invent numbers, reviews, customers or features. An example, such as a time on a clock, is fine when it promises nothing. If something you need is missing, ask me before you start.

## 2. The feeling

Close, quick and true. Everybody has waited for an answer at night.

- **It is a small story with two people, not a list of features.** One wants something. Nobody answers. Then somebody does.
- The waiting is the best part. Leave it a little too long. *Why: people laugh because they know it.*
- Write like people really write. Short. With mistakes in how many "?" they use.

## 3. The look

| | |
|---|---|
| Night, nobody answers | `#0b1040` |
| Day, somebody is there | `#1f35ff` |
| Their messages | White bubbles, words in `#10142e` |
| Our messages | `#d4ff3f`, words in `#10142e` |
| Font | Geist SemiBold, very large |

- **The bubbles are huge.** One message can fill half of the picture. No phone around it, no app bar.
- Our side has one color that nobody else has. You see who is speaking without a name.
- A small clock at the top tells when it is.

If I gave you a color or font in the table, use mine. Keep the same jobs: background, words, accent.

**Stay away from**

- The look of a real chat app, like its green or its ticks
- Names or photos of real customers
- An AI that pretends to be a person. Say what it is
- More than eight messages

## 4. The movement

- 104 beats per minute.
- A bubble pops up from its own corner, a bit too large, then settles.
- The chat moves up by itself when a new message needs room.
- The three waiting dots are real movement. Let them work for almost a second before the good answer.
- When the answer comes, its color fills the whole background.

## 5. The story

This is the 12 second version. Put my product in the [BRACKETS].

| Time | What we see | Words | Sound |
|---|---|---|---|
| 0–1.3 s | It is late. A first message. | A normal question ("Hi! Is the blue one still there?") | One soft note |
| 1.3–2.5 s | The same person again | "Hello?", "Anyone??" | The same note, higher |
| 2.5–3.7 s | Many others come, from all sides | Short questions ("Price?", "Size M?") | More and more notes |
| 3.7–5.3 s | Three dots. Then our answer, and the night turns blue. | "[THE ANSWER]" ("Hi Lina! Yes, 3 left.") | Silence, then the warm beat starts |
| 5.3–8.2 s | A happy end, and a heart | "YES please", "Done. Sleep well!" | Keys and bass |
| 8.2–12 s | A bubble grows two eyes. It is the logo. | "[NAME]", then "You sleep. [NAME] answers." | A small tune to remember |

**6 seconds:** the question, "Anyone??", the answer.
**30 seconds:** two chats side by side. One shop answers, the other one doesn't.

## 6. The sound

Night first: one low, soft chord and one bell for each message. The bells come faster and faster, then stop completely. With our answer, a warm beat starts in A minor and turns to C major.

## 7. The build

- **Every picture is a function of time.** `draw(t)` always gives the same picture for the same `t`. No clocks, no `Math.random()`, nothing left over from the frame before. *Why: you can jump to any moment, check it, and render it again exactly.*
- Use one web page with Canvas 2D or three.js. Open it in headless Chrome, ask for each frame at 60 frames per second, and send the frames to `ffmpeg`.
- **Real motion blur:** draw each frame as the average of 8 moments inside it, and 16 or more when something fast crosses the screen. Spread them over half the time between two frames. Average in linear light, not in sRGB. *Why: fast things look filmed, not like a slideshow.*
- **Vertical is its own layout, not a crop.** Same story and timing, but its own camera distance and bigger captions. Keep words out of the top 12% and the bottom 20%, where apps put their buttons.
- Captions come in word by word, about 0.075 seconds apart, and rise out of a small blur. Keep each one still long enough to read it twice. Never show two sentences at once.
- Write the music in code with `OfflineAudioContext`: oscillators, noise and filters only. Set it to about -14 LUFS, with the peak under -1 dB in the finished file. You may use a limiter to get there.
- Save H.264, `yuv420p`, up to 9 Mbit/s (flat colors need much less), with `+faststart`.
- **Ask me before you download or install anything,** and tell me what it is and how big it is.

**For this style**

- Canvas 2D. Write the chat as a list: who, words, when.
- Measure the words first, then draw the bubble around them. Add the heights to know how far the chat must move up.
- Draw the background as a circle that grows out of the answer.
- The bubbles fade at the top edge. Nothing is cut hard.

**Only if I want a voice**

- Write how people talk. At most 2 words for each second. The longest pause comes right before the name.
- My own recording is best. For an AI voice, send me two versions to choose from, and never copy a real person's voice without their permission.
- Find the time of every word with a speech checker such as Whisper, then move the pictures to the words. Never stretch the voice to fit the picture.
- Keep the music quieter while the voice speaks. The captions use the same words, so the ad also works with the sound off.

## 8. Work in this order

1. Read my project. Show me the story as a table: time, picture, words, sound. **Wait for my OK.**
2. Draw still pictures of the 6 most important moments, in both sizes. **Look at them yourself** and fix what is wrong before you render anything.
3. Write the music.
4. Render both sizes.
5. Check the finished files with the list below. Look at pictures taken from the real video, not from the page.
6. Send me the videos, and say honestly what you did and did not check.

## 9. Check before you say it is done

- [ ] You understand the story without sound and without the ending
- [ ] Each message stays long enough to read it twice
- [ ] Our color is used only for us
- [ ] My product can really answer like this
- [ ] With the sound off, a stranger understands what the product does
- [ ] The first 2 seconds make you want to see the next 2, and the first picture is not black or empty
- [ ] Nothing is cut off at the edges, in both sizes
- [ ] No words overlap, and no words sit on something busy
- [ ] No black or frozen parts by accident (`blackdetect` and `freezedetect` in ffmpeg). A still end card is fine. Tell me about anything else it finds
- [ ] Size, length and 60 frames per second are right
- [ ] The sound peak is under -1 dB in the finished file
- [ ] The logo is my real one, not a redrawn one
- [ ] Every claim is true, and nothing from "Never show" appears
- [ ] Take away one thing from every scene. If the scene still works, leave it out

## 10. Tell me what you chose

While you work, keep a list of every design choice that was not in this prompt. At the end, show me the list: what you chose, what else you thought about, and why. Then I can change the ones I don't like.
````

## More ads in this style

Three ideas to show how far the style can go. The brands and lines are made up.

- **A dentist** (Health & fitness): 2 a.m.: "My tooth." "Ow." "OW." The answer: "9:00 works. Don't chew left." "Open all night, online."
- **A bank** (Finance): A son writes "Mom, money pls" in six different ways. She sends it before he finishes typing. "Sent."
- **A taxi** (Travel & transport): "Where are you?" "Here." "Where?" "Look up." The lights of a car fill the bubble. "Already there."
