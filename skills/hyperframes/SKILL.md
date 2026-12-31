---
name: hyperframes
description: Any film or clip that is drawn rather than filmed, free, whether or not the user names a tool. Explainers and how something works, charts and numbers, titles and moving type, launch films, music videos, illustrated characters and short stories, 3D objects, vertical clips, captions and overlays. Read it before you draw, animate or change one. Holds the render contract, the work loop and what each kind of film needs.
user-invocable: false
---

**Running the CLI:** every `npx hyperframes <command>` here means `node "<SKILL>/scripts/hf.mjs" <command>` run in the project, where `<SKILL>` is this skill's folder.

**From AutoLecture, not from HyperFrames:** pictures `make_image`, footage `make_video`, voice, music and sound effects `make_sound`, the words of a recording `breakdown_transcribe`, publishing `publish`.

**The video file:** `make_code_video` on the project's `index.html`, never `render`: the work keeps what the file was made from.

**Checking and looking:** `make_code_video` and `check_sound`, never the CLI's `check`, `snapshot` and `audio`: the app's sandbox lets no command open a browser (`spawn EPERM`). Without `out`, `make_code_video` is the whole `check`, its craft warnings included, and shows six moments; with `at` it is `snapshot`: up to 24 seconds in one picture, a vertical film at phone width. So the review set (`references/review.md`) is one call: each scene at its start + 0.3 s and its middle, and 0.2 s before and after every cut.

**One way among several.** This is the default way of making a drawn film. The skill `film-flow` says which way a film takes and what every film must do. A craft (手艺) taken for a film is another whole way and decides for that film; use this one for what it leaves open. HyperFrames gives no style of its own: with no craft, settle the look in the LOOK line.

# HyperFrames

HyperFrames renders HTML to video by seeking a paused timeline frame by frame, so every render is identical. Use it unless another framework or a plain browser recording is asked for.

`index.html` is the root composition: it declares the video's variables and mounts one scene per sub-composition from `compositions/`. Media and fonts live in `assets/`. A website as the subject: `npx hyperframes capture <url> --json`.

Build what was asked: no voiceover or captions and no new aspect ratio unless the request or the source calls for them; a film over ~15 s that tells something gets music and sound on its visible actions unless the person asked for silence (`references/sound.md`). A new video is 1920×1080 at 30 fps. A question, a hold or a loose idea gets an answer or a proposal, not an edit. Show real things from their source (the product's screens, the brand's logo, a real place's imagery); draw only what has none.

## Contract

`npx hyperframes check --json` reports most violations with a `Fix:` line.

1. Every timed element has `class="clip"`, `data-start` and `data-duration` in seconds, and shows over `[start, start + duration)`: land an end state just before its end. `data-track-index` is only a Studio lane (clips that never overlap share one: `references/format.md`); paint order is `z-index`.
2. The video's length is the root's `data-duration`: overrun is cut, an early end holds the last frame.
3. Each composition builds one paused timeline and registers it after its tweens: `window.__timelines["<data-composition-id>"] = tl`.
4. No `Date.now()`, unseeded `Math.random()`, network fetches, timers or `repeat: -1`. Everything visible is a function of timeline time.
5. Never tween `display`, `visibility` or `autoAlpha` on a `.clip`; animate a child. Nested layers hide by `autoAlpha`, not `visibility`.
6. No CSS `transform` on an element GSAP transforms; animate transforms, not `left`/`top`/`width`/`height`.
7. Never `play()`, `pause()` or seek media. A `<video>` keeps its sound with `data-has-audio="true"`, else it is `muted`; music, voice, replacement sound and J/L cuts are a separate `<audio>`.
8. Every `<audio>` has an `id` or it is left out of the mix. No `crossorigin` on media. Time the `<video>`, never its wrapper.
9. Only the bundled fonts (`references/format.md`) resolve by name; any other family needs `@font-face` to a file in `assets/fonts/`.
10. Asset paths: `assets/...` (no leading `/`), in sub-compositions too.
11. Grades, grain, blur and vignettes on footage go through `npx hyperframes media-treatment`, never CSS filters.
12. A scene file puts its styles, markup and scripts inside `<template>` and styles its root as `#root`. Intended overflow or overlap: `data-layout-allow-overflow`, `data-layout-allow-overlap`.

## Keep it editable

Studio edits the tags you write.

- One scene per sub-composition, short readable ids; the root holds only scene hosts, media and audio.
- Timed elements are written in the HTML, not made by script, each with a stable `id`.
- Copy, brand colours and swappable media are variables (`data-var-text`, `data-var-src`, `var(--id)`).
- One kind per track: `data-track-kind="graphics"` on scene and overlay hosts, `captions` on the one host that holds every caption group.
- Content stays inside the 90% action-safe box, captions and key text inside 80% title-safe; Studio draws the guides, never add them.

## Work loop

- Before design work on a new or resumed project: `npx hyperframes doctor --json`. Only render needs FFmpeg and FFprobe; if either is not `ok`, pass its hint to the person now, not at the render.
- An existing project: `npx hyperframes timeline --json` shows what plays when.
- A new film over ~15 s that tells something: its type's file (below), then `references/story.md`: three storylines that are three different films, in words only; the person picks unless they asked for the file or no stops. Then `SPEC.md` (`references/spec.md`): every adjective as a number, the defaults banned by name, the shots by frame.
- After your last edit: `npx hyperframes check --json`; fix every error, weigh every warning. A film: `npx hyperframes snapshot --review` and `references/review.md`, ending in `REVIEW.md`. A small edit: snapshot what you changed (`--at`, `--range`, `--composition`) and look before you reply.
- Make the file with `make_code_video` after your check and review pass.

## What to read

| The request | Read |
| --- | --- |
| Another film's style on a new topic | `references/look.md` |
| Launch, promo, feature | `references/types/launch.md` |
| Explainer, tutorial | `references/types/explainer.md` |
| Music video | `references/types/music.md` |
| Chart, numbers | `references/types/data.md` |
| Vertical or social clip | `references/types/vertical.md` |
| 3D, simulation, generative | `references/types/3d.md` |
| Character, mascot, story short | `references/types/character.md` |
| A real place or map; a website, PR or script; kinetic type | `references/film.md` |
| Captions; cards over a talking head | `references/captions.md`; `references/overlays.md` |
| Motion: eases, titles, cuts, punch-ins, speed, holds | `references/motion.md` |
| Scenes, attributes, retiming, media, lint; GSAP, Lottie, 3D, canvas | `references/format.md`; `references/runtimes.md` |
