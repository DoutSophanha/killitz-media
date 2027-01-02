<!-- Made by kit/prompts.mjs. Change kit/prompt/styles/30-3d-people.md, then run: npm run prompts -->

# 3D People

Round, friendly 3D people act out a small scene from real life.

[![A picture from the Sixish sample ad](poster.jpg)](sample.mp4)

[Watch it wide](sample.mp4) · [Watch it vertical](sample-vertical.mp4) · [See the code](film.js)

| | |
|---|---|
| Category | SaaS & apps, Home & services |
| Length | 15 seconds |
| Good for | apps, family services, health, insurance, work tools |
| Skip it for | luxury, very serious topics |
| The sample | Sixish, a made-up app that does boring office work |
| Learned from | Intermarché "The Unloved" (2025), a 3D character with a real problem, and Pingo Doce's cat "mini drama" on TikTok, a story with one character who comes back. [Sources](../../INSPIRATION.md) |

## Use it

1. Copy the prompt below.
2. Fill in the table in part 1.
3. Paste it into an AI coding tool that can run code, such as Claude Code, Codex or Cursor. Open the tool in your project's folder, so it can read your real product.

## The prompt

````markdown
# Make a commercial in the "3D People" style

**The style in one line:** Round, friendly 3D people act out a small scene from real life.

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

Like a tiny film. You know this person after three seconds.

- **Show the life around the product, not the product.** She gets home on time. That is the ad.
- Somebody else notices the change. *Why: it is stronger than saying it yourself.*
- One person, one problem, one moment that changes it.

## 3. The look

| | |
|---|---|
| Office | `#ffd9bd` in the day, `#8f7fb5` at night |
| Street | Sky from `#7f78d8` to `#ffb08a`, warm windows |
| People | Big heads, small dots for eyes, soft skin in many tones |
| Main character | One bright color in every scene, `#ffbf3d` |
| Font | Geist, heavy, white on a dark edge at the bottom |

- **Everything is a little round.** Tables, houses and shoes have soft edges.
- The light tells the time: blue means too late, orange means home.
- Three or four props in a room. Each one helps the story.

If I gave you a color or font in the table, use mine. Keep the same jobs: background, words, accent.

**Stay away from**

- Skin like plastic and eyes that stare
- The look of a known cartoon or film studio
- A bad boss, a stupid husband and other old jokes
- People who point at a screen and smile

## 4. The movement

- 96 beats per minute.
- The problem is fast and boring: the clock runs, the pile grows, and she hardly moves.
- **Then everything stops for the one click.**
- Feelings first go to the eyebrows, then to the head, then to the arms.
- Walks go up and down a little. People blink. Nobody is ever completely still.

## 5. The story

This is the 15 second version. Put my product in the [BRACKETS].

| Time | What we see | Words | Sound |
|---|---|---|---|
| 0–4.6 s | A day goes by. The boring thing grows | "[NAME OF A PERSON] always [THE PROBLEM]." ("Mona always stayed late.") | A clock, a dull beat |
| 4.6–7 s | One click. The boring thing is gone | "Then [WHAT CHANGED]." ("the boring part did itself.") | Silence, a click, then music |
| 7–10.5 s | Somebody at home sees it | "Guess who noticed." | Small feet that run |
| 10.5–15 s | They are together | "[NAME]", then "[SLOGAN]" ("Be home for dinner.") | The warm part of the song |

**6 seconds:** the pile, the click, the hug with the name.
**30 seconds:** three evenings. On the third one she is home first.

## 6. The sound

Soft drums, a round bass and a ukulele or keys. The office has a clock and typing. The street has birds. The hug has nothing but music.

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

- three.js. Build a person from balls and soft tubes: one group for the body, one for the head, and two lines for each arm and leg.
- Say where the hands and feet are, and calculate the elbows and knees. Then a pose is only a few numbers.
- Make one mouth for each mood (smile, big smile, flat) and show only one.
- Write one walk as a circle for the feet. A child takes more steps than an adult.
- At the end, move the camera to the side, so the name never covers a face.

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

- [ ] I understand who this is and what is wrong in three seconds
- [ ] Nobody has bent knees when they stand, and no hand goes through a table
- [ ] The faces are easy to read on a phone
- [ ] The product really does what the scene shows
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

- **A dentist** (Health & fitness): A boy hides under his chair. The dentist hides under hers. They laugh. "We go first."
- **A meal box** (Food & drink): A father burns three dinners. On the fourth, the smoke alarm sleeps. "Even you."
- **A bank for first jobs** (Finance): Someone gets their first pay and buys their mother a coffee. "Your first one is on you."
