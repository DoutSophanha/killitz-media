---
name: killitz-media
description: Make a short commercial for the user's product, drawn completely in code, in one of thirty-three clean styles (dark studio, white studio, big type, swiss grid, clear glass, paper cut, soft clay, one line, close-up, dot field, one window, three inks, comic strip, pixel quest, shadow theatre, and ten for software: command line, bento grid, chat story, flow wires, old desktop, tiny city, chart ride, split screen, falling blocks, prompt bar; and eight that tell a story: paper collage, light box, pop-up book, paper fold, 3D people, big crowd, flip book, watercolor). Use it when someone asks for an ad, a commercial, a launch video, a promo, a teaser or a product video.
---

# Killitz Media

Thirty-three ad styles. Each one has a full prompt in `styles/<style>/PROMPT.md` and a finished example next to it.

**Some prompts are locked.** Their `PROMPT.md` says so. When `FULL-PROMPT.md` is in the same folder, read that one. When it isn't, show the user the three steps in `PROMPT.md` and let them paste the profile link themselves, or offer a style that is open. `kit/open.json` has the list of open ones.

## 1. Learn the product

Read the user's project: README, real screens, logo, colors, font. Fill in the product table from what you find. Ask only for what is missing and matters, in one message.

Every claim must be true. Never invent numbers, reviews, customers or features.

## 2. Pick a style

If the user named a style, use it. Otherwise choose one, say why in one sentence, and offer one other. If the user named a type of business, such as food or finance, look at "Ads by category" in `README.md` first.

| Style | Pick it for |
|---|---|
| `01-dark-studio` | Developer tools, tech products, launches |
| `02-white-studio` | Things you can hold |
| `03-big-type` | Events, sales, launches with nothing to film |
| `04-swiss-grid` | Travel, banks, museums, serious apps |
| `05-clear-glass` | Perfume, drinks, skincare, fresh and calm products |
| `06-paper-cut` | Food, books, children, charities |
| `07-soft-clay` | Insurance, health, anything boring or scary |
| `08-one-line` | Services and how something works |
| `09-close-up` | Apps and websites |
| `10-dot-field` | Data, AI, music, science |
| `11-one-window` | Charities, neighbours, delivery, a feeling |
| `12-three-inks` | Schools, books, things that grow with people |
| `13-comic-strip` | Snacks, games, jokes, young people |
| `14-pixel-quest` | Apps, developer tools, courses, launches |
| `15-shadow-theatre` | Travel, hotels, culture, stories from a place |
| `16-command-line` | Developer tools, hosting, APIs |
| `17-bento-grid` | SaaS with many features, "what's new" videos |
| `18-chat-story` | Support, AI helpers, booking, shops |
| `19-flow-wires` | Automation, integrations, payments |
| `20-old-desktop` | Office apps, "all in one" tools |
| `21-tiny-city` | Platforms, shop systems, banks |
| `22-chart-ride` | Analytics, sales, finance |
| `23-split-screen` | Anything that saves time |
| `24-falling-blocks` | Calendars, planning, storage |
| `25-prompt-bar` | AI products, search, assistants |
| `26-paper-collage` | Fashion, second-hand, music, museums |
| `27-light-box` | Bedtime, books, hotels, holiday ads |
| `28-pop-up-book` | Small businesses, banks, schools, anniversaries |
| `29-paper-fold` | Delivery, messages, travel |
| `30-3d-people` | Apps and services that change a person's day |
| `31-big-crowd` | Communities, crowdfunding, events |
| `32-flip-book` | Fitness, habits, schools, small beginnings |
| `33-watercolor` | Restaurants, tea, hotels, nature |

**For a story instead of a product ad,** look in `stories/README.md`: short prompts built on famous film tricks, ads, documentaries, true stories and social trends. Use prompt 3 in the `PROMPT.md` of a story, and the kit file `kit/story.js`.

**To edit clips that a person already has,** use prompt 4 of a documentary style, for example `stories/dark-case-file/PROMPT.md`.

## 3. Follow the prompt

Read only the `PROMPT.md` of that style, or its `FULL-PROMPT.md` if it is locked, and follow it from part 1 to part 10. It tells you when to stop and ask.

Look at `film.js` in the same folder when you need to see how something is done. The helpers it uses are in `kit/`. You may reuse this code. **Don't reuse the sample's brand, words or story.**

## 4. Before you say it is done

- Go through the checklist in part 9 with the finished files, not with the page.
- Look at pictures from both videos yourself.
- Say what you checked and what you couldn't, for example how the music sounds.
- Show the list of choices from part 10.

Leave the Killitz Media logo out of the user's ad. It only belongs to the samples.
