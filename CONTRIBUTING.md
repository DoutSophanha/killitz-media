# Add a style

New styles are welcome. Here is the whole way:

1. Copy `kit/prompt/template.md` to `kit/prompt/styles/11-your-style.md` and fill in every part. [STANDARD.md](STANDARD.md) says what makes a prompt good.
2. Make the sample in `styles/11-your-style/film.js`. Start from one that is close to yours.
   ```js
   export default {
     seconds: 12,
     bpm: 120,
     poster: 11,                                  // the best moment, in seconds
     make: (env) => (ctx, t, sub) => { /* draw the picture at time t */ },
     music: (m) => { /* write the music, in beats */ },
   };
   ```
   Use a made-up brand, and check that no real company in that business has the name.
3. Look at still pictures in both sizes until they are good: `npm run look -- 11 0.5 2 4 6 8 11`
4. Render: `npm run film -- 11`
5. Build the pages and the gallery: `npm run prompts`
6. Check: `npm run prompts -- --check`

**Before you send it**

- It looks different from the styles that are already here. A new color is not a new style.
- You learned from something? Add it to [INSPIRATION.md](INSPIRATION.md) with a link. Never copy footage, logos, music or lines.
- Each video is under 6 MB.

## Add a story

A story is a 6 second clip with a prompt. It takes the trick of one famous film, ad or trend, and shows it in our own way.

1. Choose an idea. [stories/IDEAS.md](stories/IDEAS.md) has some that wait for somebody.
2. Draw the clip in `stories/your-story/film.js` with the helpers in `kit/story.js`. Look at two or three stories that are close to yours first. The top of the picture stays calm after 3.9 seconds, because the words come in there.
3. Look at five moments in both sizes: `node kit/sheet.mjs check your-story`, then open `work/check.jpg`.
4. Write `stories/your-story/story.json`. Copy one that exists. `added` is the date and time of today, and `famous.url` is a page that is really about it. Use every `{SLOT}` from `fields` at least once.
5. Turning a storyboard into a video? Look at the tall size first. Many storyboards were only drawn for the wide size, and need the camera further back in tall.
6. Render: `npm run film -- your-story`
7. Build the pages: `npm run prompts`, then check them: `npm run prompts -- --check`

**No time for a video yet?** Do steps 1 to 4, and add `"pictures": [0.8, 2.8, 5.4]` to `story.json`: three moments in seconds. Then run `node kit/render.mjs pictures your-story`. The website shows them as a big 1, 2, 3 animation until somebody makes the video with step 5. Then change `added` to that day, and take out `pictures` and the three picture files.

**More helpers:** `kit/doc.js` for documentaries (pages, marker, red pen, subtitles), `kit/lesson.js` for language lessons (a flat animal, and every word with its meaning), `kit/flat.js` and `kit/old.js` for 2.5D (flat people in a 3D place), `kit/blocky.js` for block worlds and `kit/bricks.js` for toy bricks. A story in the group Documentary also needs `edit` in `story.json`: pace, words, moves, color and sound. A true story has `fact`, with only what the linked page says. White words on a bright picture? Add `shade: [0.5, 0.4]` in `film.js`.

Take the idea, never the characters, pictures, music or lines. Don't write the name of a film inside a prompt.

**Open or locked?** A new style or story is locked: git ignores its text, and only the encrypted `.locked` file goes to GitHub. To open it for everybody, add its name to `kit/open.json`. To change a locked one, first run `npm run unlock -- "<the link of our profile>"`. Then `npm run prompts` closes it again.

Found a mistake in a prompt? Change the file in `kit/prompt`, not the `PROMPT.md`, because that one is made from it.
