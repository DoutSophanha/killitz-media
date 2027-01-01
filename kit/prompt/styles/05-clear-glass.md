---
name: Clear Glass
line: Light bends through the product, and the words live behind it.
good: perfume, drinks, skincare, calm apps, anything clear or fresh
skip: loud sales, busy products
sample: Vell
about: a made-up perfume
category: Beauty & shopping
learned: the long-running Absolut Vodka campaign, which kept one bottle and gave it very few words
---
## Feeling

Fresh, soft and a little magic. You want to touch it.

- **Show a feeling you can't film.** A smell, a taste, a clear head. Use something from nature that everyone knows.
- **Words are part of the world.** They stand behind the glass and it bends them. *Why: this is the moment people watch twice.*
- Slow is fine. Empty is fine.

## Look

| | |
|---|---|
| Background | Four soft colors that slowly move: lilac `#b8a8fa`, sky `#9ed6ff`, peach `#ffc4a8`, cream `#ffedd6` |
| Words | Very dark violet `#1d1a33`. *Why: glass needs something dark behind it, or you can't see it bend.* |
| Product | Clear glass with a little of its own color inside |

- The glass bends light like the real thing: index of refraction 1.33 for water, about 1.45 for glass.
- Red and blue split a little at the edges of the glass. Only there.
- Long thin reflections from tall lights on both sides. They draw the shape of the glass.
- One font, SemiBold and tight. Small lines are medium weight.

## Movement

- 90 beats per minute. Everything floats.
- Drops rise or fall slowly, each at its own speed.
- One big drop crosses the word once, in about 3 seconds. Don't repeat it.
- The product comes up while it turns, then almost stops with its front to us.

## Story

| Time | What we see | Words | Sound |
|---|---|---|---|
| 0–2.3 s | Soft color and slow drops | "You know that [FEELING]." | Single water drops, a soft chord |
| 2.3–5.3 s | One large word. A big drop slides over it and bends the letters. | "After the [WORD]" | Bells, a long whoosh |
| 5.3–8 s | The product rises out of the color and turns | "We [PUT IT IN HERE]." | The beat comes in, very quiet |
| 8–12 s | The name stands large behind the glass, and you read it through the product | "[NAME]", then "[SLOGAN]" | Full chord, bells going up |

**6 seconds:** the word with the drop, then the name through the glass.
**30 seconds:** three words, three drops, and each one leaves its color in the bottle.

## Sound

Water and bells with a lot of room. Small drops in C sharp minor, not exactly on the beat. Brushes instead of hats. In the second half the chords open to A major.

## Build

- Use three.js with `MeshPhysicalMaterial`: `transmission: 1`, `thickness`, `ior`, and a little `dispersion`.
- **Important:** three.js glass only bends things that are not marked as transparent. Keep `transparent: false` on the words and mix them with `CustomBlending`, or they vanish behind the glass.
- Keep the product's own glass thin (`thickness` about 0.35), so the name stays readable. Make the big drop thick, so it bends a lot.

## Check

- [ ] You can read the name through the glass, in both sizes
- [ ] The glass has clear edges and is not a gray blob
- [ ] At one moment, a word is really bent

## Avoid

- Frosted glass cards. Everyone has seen them
- Rainbow light on everything
- Gray shadows under the drops

## More ads

- **Sparkling water** (Food & drink): Bubbles rise through the word "tired" and turn it upside down. "Wake up cold."
- **An eye clinic** (Health & fitness): A blurry line of letters. One lens slides over it and it is sharp. "Oh. There you are."
- **A weather app** (SaaS & apps): Rain runs down the screen and bends tomorrow's sun. "Clear by noon."
