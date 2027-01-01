---
name: Dark Studio
line: Solid, glossy things in a dark room, with one colored light.
good: apps, developer tools, tech products, launches
skip: food, children, health
sample: Killitz
about: a real product by the makers of this project
category: SaaS & apps
learned: Honda "Cog" (2003), which takes a car apart to show how well its parts work together
---
## Feeling

Sure of itself, calm and a little dramatic. Like a product launch in a dark hall.

- **One object, one light, one sentence.** *Why: in the dark, people look where the light is. Two lights split the attention.*
- **Take the product apart.** Show the pieces it is made of. *Why: pieces you can count are easier to believe than big words.*
- My real screens and my real logo are the 3D objects. Never generic shapes.

## Look

| | |
|---|---|
| Background | Almost black with a little of the main color in it: `#0b0714` for violet |
| Light | One soft glow of the main color behind the object: `#7540fa` |
| Light version, for one important word | `#b09bff` |
| Words | White, Geist SemiBold, letter spacing -0.035em |
| All other color | Only from the product's own screens |

- Objects are thick slabs with real edges and round corners, slightly glossy, with soft shadows.
- The lens is narrow, about 26°. *Why: a wide lens makes products look like toys.*
- Only bright edges glow. Put a dark fade behind the captions so they are always easy to read.
- The name is made of solid 3D letters: white on the front, main color on the sides.

## Movement

- 120 beats per minute. Every cut and every hit lands on a beat (0.5 seconds).
- The camera never stops. It slides along the wall, goes straight at the object, then walks around to its side.
- Things arrive fast and settle softly. Use `expo.out` to arrive and `power2.in` to leave.
- The pieces move apart along one line, toward the camera, with the same space between them. *Why: it stays one object in your head.*

## Story

| Time | What we see | Words | Sound |
|---|---|---|---|
| 0–3 s | The camera slides along a wall of beautiful cards. They are what the customer wants. | "You see [WHAT THEY WANT]." | A soft chord, a quiet pulse |
| 3–5.3 s | One card comes forward. Four corners grab it. The others fall back. | "[THE ONE ACTION]." | A whoosh, one click |
| 5.3–7.6 s | The camera walks around it. The card comes apart into its pieces, and small tags name the real values. | "[WHAT YOU REALLY GET]." | Four small pops, a rising sound |
| 7.6–8 s | Everything is pulled into one point | | Silence |
| 8–12 s | **The drop.** The logo turns to the front and the name flies in behind it. | "[SLOGAN]" | A deep hit, then the full beat |

**6 seconds:** the card comes forward, comes apart, then the logo.
**30 seconds:** start with the problem (4 s), then take apart three things instead of one, 5 seconds each.

## Sound

Dark and warm, then wide open. Four chords, one per bar: Dm9, B♭maj9, Fmaj9, Cadd9. Soft pads and a quiet plucked pattern at first. A rising sound, then **half a second of silence before the drop**. After it: kick on every beat, clap on 2 and 4, deep bass.

## Build

- Use three.js. Draw each screen on a canvas and put it on the front of a slab.
- Make the soft shadow by moving the light a little in each of the moments you average.
- Light the scene with a few large glowing panels, so the glossy edges have something to reflect.

## Check

- [ ] You can name every piece when the object is apart
- [ ] The logo ends facing the front, and is never stretched

## Avoid

- More than one glow color, or a rainbow gradient
- Floating shapes that are not part of the product
- Glowing text

## More ads

- **A code editor** (SaaS & apps): A file comes forward and splits into its changes. One of them clicks back into place. "Ship the small fix."
- **Headphones** (Beauty & shopping): They come apart into cushion, speaker and battery, then close around the name. "Hear every layer."
- **A bank card** (Finance): The card turns, its chip lifts out, and the last three payments hang behind it. "Know where it went."
