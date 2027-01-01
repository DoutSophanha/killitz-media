---
name: Pixel Quest
line: A tiny old video game where the customer is the hero.
good: apps, developer tools, courses, games, launches, team products
skip: luxury, food, health, older audiences who never played
sample: Killitz Media
about: this project
category: SaaS & apps
learned: Coca-Cola "Video Game" (2006): a tough game hero does kind things, and the whole city changes
---
## Feeling

Playful and clever. It feels like a game from a shelf, but it tells a real story.

- **The customer is the hero. The product is what they pick up.**
- Every thing the hero takes makes the world better. *Why: you see what each feature is for.*
- The boss at the end is the real enemy, such as a deadline or a mess. The hero wins by being nice or smart, not with a sword.

## Look

| | |
|---|---|
| The hero and the brand | Violet `#6e3ff3` |
| Night sky, top to bottom | `#1b1147` `#3f2590` `#8557ea` `#ff9ecb` `#ffc7a8` |
| Ground | `#3ddc97` on dark `#120b26` |
| Things to take | Yellow `#ffe66b`, blue `#3fb8ff`, pink `#ff7ab8` |
| The angry boss | `#ff4d5e`, and green when it is happy |
| Font | Your own letters, 5 by 7 pixels |

- **One pixel size for everything.** The game is 384 × 216, made exactly five times bigger with no smoothing. *Why: two sizes of pixels look fake at once.*
- About sixteen colors. Mix two colors with a checkered row, not with a gradient.
- Start on an empty white page. The colors arrive with the first thing the hero takes.
- Words are in a dark box with a white line, like in an old adventure game.

## Movement

- 140 beats per minute, and the game runs at 30 pictures per second.
- The hero runs in two drawings. The world moves, the hero stays.
- New colors spread out from the hero in big square steps.
- Letters arrive one by one.
- Far things move slowly, near things move fast.

## Story

| Time | What we see | Words | Sound |
|---|---|---|---|
| 0–1.75 s | An empty white page. A tiny hero runs. | "[HOW IT STARTS WITHOUT YOU]." ("EVERY AD STARTS EMPTY.") | Short, lonely notes |
| 1.75–3 s | The hero takes [FEATURE 1]. The sky gets color. | "+[FEATURE 1]" | A prize sound, drums start |
| 3–4.25 s | [FEATURE 2]. A city grows. | "THEN YOU PICK THINGS UP." | A prize sound, one step higher |
| 4.25–5 s | [FEATURE 3]. The ground dances to the music. | "+[FEATURE 3]" | The full tune |
| 5–6.35 s | The boss: [THE CUSTOMER'S ENEMY], big and angry | "OH NO. THE [ENEMY]!" | Low, ticking |
| 6.35–7.5 s | The hero gives it [SOMETHING NICE]. It smiles. | "IT ONLY WANTED [THAT]." | One pop, a happy run of notes |
| 7.5–8.3 s | A star flies out and fills the screen | | A long rise |
| 8.3–12 s | The logo builds itself from pixels | "[WHAT TO DO NOW]", and "PRESS START" blinks | The winning tune |

**6 seconds:** one thing to take, the boss, the logo.
**30 seconds:** three small levels, and the boss comes back as a friend.

## Sound

An old game console: short square notes, a bass that jumps between low and high, small drums. A minor at the start, F major at the end. Every thing the hero takes plays the same three notes, each time a little higher.

## Build

- Draw on a small canvas first. Then copy it to the big one with `imageSmoothingEnabled = false`.
- Round every position to a whole pixel.
- Write the hero as rows of letters, one letter for each color. It is easy to read and to change.
- Turn your logo into pixels once: draw it small, then keep each pixel that is more than half full.
- Only the signature at the very end is drawn sharp.

## Check

- [ ] All pixels have the same size
- [ ] You can see what each thing is when it is 2 cm wide
- [ ] Every word stays long enough to read
- [ ] The hero never fights

## Avoid

- Characters, sounds or levels from real games
- Blur, glow and smooth gradients
- Lives, points and bars all over the screen
- Flashing the full screen

## More ads

- **A language course** (Education & culture): The hero opens doors with new words, and the last door speaks back. "Say it. It opens."
- **A walking app** (Health & fitness): The hero's map only grows when you walk. "Go and see the next screen."
- **An invoice tool** (Finance): A dragon sleeps on unpaid bills. The hero sends one polite note, and it gives them back. "Paid. No swords."
