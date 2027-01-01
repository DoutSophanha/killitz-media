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

Found a mistake in a prompt? Change the file in `kit/prompt`, not the `PROMPT.md`, because that one is made from it.
