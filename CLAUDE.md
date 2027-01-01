# Pippy Moon video kit
Paper cut-out stories for toddlers (ages 1-5), for the YouTube channel @PippyMoon. Tagline: "Tiny stories and poems made of paper!"
This repository is PUBLIC: never put emails, private details, keys or anything about the owner in it.

## Make one video
1. `git pull`, then `bash kit/setup.sh` (installs the voices).
2. Read `STORIES.md`. Pick the next idea, or invent one. Never repeat a plot, title or opening that is in the log.
3. Create `stories/YYYY-MM-DD-slug/story.json` and `scene.js`. Study the two existing stories first: `little-lost-star` (full) and `happy-new-year` (Short).
4. `bash kit/build.sh stories/<folder> audio` makes voices and timing (`build/tl.json`).
5. `bash kit/build.sh stories/<folder> preview`, then LOOK at `build/sheet.jpg` and `build/s_thumb.jpg`. Fix overlaps, cut-off characters, covered faces, captions touching characters, empty scenes, stray pieces. Also render stills at key moments: `node kit/render.js stories/<folder> still 12.5 20`. Repeat until clean.
6. `bash kit/build.sh stories/<folder> video` renders and runs `kit/check.py`. It must say CHECKS PASSED.
7. `python3 kit/details.py stories/<folder>` writes the text to copy. Full stories: put chapters (from `build/tl.json`, first one 0:00) in the description.
8. Update the log in `STORIES.md` (and remove the used idea), commit only source files to `main` and push. Videos are not committed: GitHub releases are not available to these sessions.
9. Send `build/video.mp4`, `build/thumbnail.jpg` and `build/subtitles.srt` to the owner with SendUserFile. The owner uploads by hand.

## Format
- `short`: 1080x1920, 20-45 s, one scene, one simple idea. `scene.js` uses `viewV()` first and `frameV()` last; visible world is x 656..1264, y 0..1080. Keep the bottom 100 and right edge free of text.
- `full`: 1920x1080, 2.5-3.5 minutes, 8-11 scenes, ends with a title card "The End".
- Voices in `kit/audio.py`: n narrator, p Pippy, s Twinkle, t turtle, c crab, w Bo. Lines are `[who, text, pause after]`. Leave 1-2 s after a question or count so a child can answer.
- `TL.scenes[i].l[j]` has `s`, `e` (seconds) and `env` (loudness, for mouths). Time every action to these, never to fixed seconds.
- Helpers: `kit/base.js`, `kit/paper.js` (pippy, star, turtle, whale, crab, shell, sea, sky, waves, strip, paper, txt), `kit/vertical.js`. New characters: build them from `paper()` shapes with the same round white eyes, blush and small smile. If reusable, add them to `kit/paper.js`.

## Characters
- Pippy: small yellow fish, orange spots, pink fins, red bobble hat with blue band. Kind and curious.
- Bo: very big blue whale. Gentle, slow.
- Twinkle: little star. Turtle: green shell with yellow spots. Crab: red, says "click, clack".
- The turtle's and crab's names are not confirmed by the owner: call them "Turtle" and "Crab".

## Story rules
- One small problem, two or three tries, a warm ending. Simple words, short sentences, gentle repetition, one thing to join in with (count, wave, breathe, colours, shapes, sounds).
- Nothing frightening, violent, unsafe to copy, commercial, religious or political. No medical or safety claims. No brands, real people, existing songs or other people's characters.
- Use a different setting, helper, lesson and opening from the last seven videos. Each must be a real new story, not a template with words swapped.
- Honest titles, at most 100 characters, with one phrase parents search for. Shorts end with #shorts.
