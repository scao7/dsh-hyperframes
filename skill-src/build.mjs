#!/usr/bin/env node
// Makes skills/hyperframes from the skill HyperFrames' own package carries: as it is there, without what HyperFrames does online (its account,
// cloud, voices, sharing, usage notes, desktop app, registry), which here is AutoLecture's. Its files are never edited by hand: to move to
// another HyperFrames, change the version in the bundle's package.json, install, run this and read the diff. A rule below that no longer
// finds its words is named, and nothing is written.
//
//   node build.mjs [the folder of the hyperframes package]
import { existsSync, mkdirSync, mkdtempSync, readFileSync, readdirSync, renameSync, rmSync, writeFileSync } from "node:fs";
import { createRequire } from "node:module";
import { dirname, join, relative, sep } from "node:path";
import { fileURLToPath } from "node:url";

const HERE = dirname(fileURLToPath(import.meta.url));

// not taken: how its own skills are installed and updated; a script that asks Gemini; a kind of film that starts from a download
export const LEFT_OUT = ["references/plugin-installation.md", "references/skill-lifecycle.md", "references/path-tracing.md", "scripts/plugin-cli.mjs", "scripts/locate.mjs"];

const line = (start, now = null) => ({ start, now }); // the one line that starts so, now this (null: gone)
const words = (from, now) => ({ from, now }); // these words, once in the file (a pattern: what it finds), now these
export const RULES = {
  "SKILL.md": [
    // 用户不知道 HyperFrames：照他想要什么来认，不照名字；菜单里不列，由助手自己用
    line("description: Read first to make", "description: Any film or clip that is drawn rather than filmed, free, whether or not the user names a tool. Explainers and how something works, charts and numbers, titles and moving type, launch films, music videos, illustrated characters and short stories, 3D objects, vertical clips, captions and overlays. Read it before you draw, animate or change one. Holds the render contract, the work loop and what each kind of film needs.\nuser-invocable: false"),
    line("**Running the CLI:**", "**Running the CLI:** every `npx hyperframes <command>` here means `node \"<SKILL>/scripts/hf.mjs\" <command>` run in the project, where `<SKILL>` is this skill's folder."),
    line("**Usage note:**", "**From AutoLecture, not from HyperFrames:** pictures `make_image`, footage `make_video`, voice, music and sound effects `make_sound`, the words of a recording `breakdown_transcribe`, publishing `publish`."
      + "\n\n**The video file:** `make_code_video` on the project's `index.html`, never `render`: the work keeps what the file was made from."
      + "\n\n**Checking and looking:** `make_code_video` and `check_sound`, never the CLI's `check`, `snapshot` and `audio`: the app's sandbox lets no command open a browser (`spawn EPERM`). Without `out`, `make_code_video` is the whole `check`, its craft warnings included, and shows six moments; with `at` it is `snapshot`: up to 24 seconds in one picture, a vertical film at phone width. So the review set (`references/review.md`) is one call: each scene at its start + 0.3 s and its middle, and 0.2 s before and after every cut."
      + "\n\n**One way among several.** This is the default way of making a drawn film. The skill `film-flow` says which way a film takes and what every film must do. A craft (手艺) taken for a film is another whole way and decides for that film; use this one for what it leaves open. HyperFrames gives no style of its own: with no craft, settle the look in the LOOK line."),
    words(" by seeking a paused timeline frame by frame, so every render is identical; the person edits the same files in the Studio preview.", " by seeking a paused timeline frame by frame, so every render is identical."),
    words(/ Run the CLI as `npx hyperframes <command>` .*/, ""),
    words(" A new project: `npx hyperframes init <dir> --skip-skills --skill=hyperframes`.", ""),
    words(/ Before hand-writing a named effect.*?what is free\./, ""),
    words("`npx hyperframes media-treatment` (`/media-use`), never", "`npx hyperframes media-treatment`, never"),
    line("- First, `npx hyperframes memory"),
    line("- An existing project:", "- An existing project: `npx hyperframes timeline --json` shows what plays when."),
    line("- Render when the person approves", "- Make the file with `make_code_video` after your check and review pass."),
    words(/## The HyperFrames desktop app\n[^]*?(?=## What to read)/, ""),
    line("| A video to copy or remake |"),
    line("| An episode in a proven style |"),
    line("Decks: `/slideshow`."),
    line("Community skills install on demand"),
  ],
  "references/captions.md": [
    line("- `npx hyperframes transcribe <file> --json` and a HeyGen", "- `breakdown_transcribe` with `words` gives every word's start and end. Work from those as `[{ \"id\": \"w0\", \"text\": \"Hello\", \"start\": 0.0, \"end\": 0.5 }, …]`."),
    line("- `npx hyperframes transcribe` defaults to"),
    line("- For Chinese, Japanese and other unspaced"),
    words("it failed: retry with a larger model, or take lyrics", "it failed: take the words"),
    line("- Ready-made styles:"),
    words("a cutout of the person from `npx hyperframes remove-background` (`/media-use`), ordered", "a cutout of the person, ordered"),
  ],
  "references/film.md": [
    line("- The `code-*` registry blocks"),
    line("- A point in an image guessed directly"),
    words("Library music, HeyGen's included, comes", "Library music comes"),
  ],
  "references/format.md": [words("`data-automation` (`/media-use`)", "`data-automation`")],
  "references/look.md": [line("- Figma:"), words("or for a deck (`/slideshow`), never", "or for a deck, never")],
  "references/motion.md": [line("Registry versions:"), line("Ready-made moves:"), words(", and `hyperframes render --page-motion-blur off` renders without it", "")],
  "references/review.md": [words("If you stop at the Studio preview, skip this step. Once you render, run", "Once the file is made, run")],
  "references/runtimes.md": [words(" (`path-tracing.md`)", "")],
  "references/sound.md": [
    words("Else search the catalog (`/media-use`, `bgm`) with the film's feel and tempo, not its subject (\"tense minimal pulse building to a bright drop, 120 bpm\"), and read a few results before keeping one.",
      "Else `make_sound` with the film's feel and tempo, not its subject (\"tense minimal pulse building to a bright drop, 120 bpm\")."),
    words("With no music source (no `heygen` sign-in and no local model), deliver silent and say so in one line with how to add one.", "With no music and nothing approved to spend on it, deliver silent and say so in one line."),
    words("to match levels (`/media-use`).", "to match levels."),
  ],
  "references/story.md": [words("(a HeyGen voice, an avatar, catalog music)", "(a voice, footage, music)")],
  "references/storyboard.md": [words(/ HyperFrames Desktop and the Studio that `preview` serves.*?that is their go\./, " Hand it over as that file.")],
  "references/types/3d.md": [words("; path-traced light (soft shadows, bounced light, reflections between objects) with a fast raster preview is in `../path-tracing.md`.", ".")],
  "references/types/data.md": [words("Registry charts first (`npx hyperframes catalog --query chart --json`); drive any chart", "Drive any chart")],
  "references/types/launch.md": [words("is a real click (`/figma`);", "is a real click;"), words("brand's own files (`/media-use` for logos);", "brand's own files;")],
};

/** `text` with each rule done, and the rules whose words are not in it exactly once */
export function edited(text, rules) {
  const lost = [];
  for (const rule of rules) {
    if ("start" in rule) {
      const lines = text.split("\n"), at = lines.flatMap((l, i) => l.startsWith(rule.start) ? [i] : []);
      if (at.length !== 1) { lost.push(rule.start); continue; }
      lines.splice(at[0], 1, ...(rule.now === null ? [] : [rule.now]));
      text = lines.join("\n");
    } else {
      const found = typeof rule.from === "string" ? text.split(rule.from).length - 1 : [...text.matchAll(new RegExp(rule.from.source, "g"))].length;
      if (found !== 1) { lost.push(String(rule.from)); continue; }
      text = text.replace(rule.from, () => rule.now);
    }
  }
  return { text: text.replace(/\n{3,}/g, "\n\n").replace(/\n+$/, "\n"), lost };
}

/** the skill of the package in `from`, made in `to`; throws, with every rule that no longer fits, before `to` is touched */
export function build(from, to) {
  const { version } = JSON.parse(readFileSync(join(from, "package.json"), "utf8")), theirs = join(from, "dist", "skills", "hyperframes");
  const lost = LEFT_OUT.filter(f => !existsSync(join(theirs, f))).map(f => `${f}: no such file any more`), made = {};
  for (const [file, rules] of Object.entries(RULES)) {
    if (!existsSync(join(theirs, file))) { lost.push(`${file}: no such file any more`); continue; }
    const out = edited(readFileSync(join(theirs, file), "utf8"), rules);
    lost.push(...out.lost.map(x => `${file}: ${x}`));
    made[file] = out.text;
  }
  if (lost.length) throw new Error(`hyperframes ${version} no longer says these; change the rules in build.mjs:\n- ${lost.join("\n- ")}`);
  const next = mkdtempSync(`${to}.next-`);
  const put = (file, body) => { mkdirSync(dirname(join(next, file)), { recursive: true }); writeFileSync(join(next, file), body); }; // written, not copied: a package may be read-only
  for (const at of readdirSync(theirs, { recursive: true, withFileTypes: true }).filter(e => e.isFile()).map(e => join(e.parentPath, e.name))) {
    const file = relative(theirs, at).split(sep).join("/");
    if (!LEFT_OUT.includes(file)) put(file, made[file] ?? readFileSync(at));
  }
  put("scripts/hf.mjs", readFileSync(join(HERE, "hf.mjs")));
  put("LICENSE", readFileSync(join(HERE, "LICENSE")));
  put("UPSTREAM.json", JSON.stringify({ package: "hyperframes", version, folder: "dist/skills/hyperframes", license: "Apache-2.0", changed: "by build.mjs, whose rules say what" }, null, 2) + "\n");
  if (existsSync(to)) rmSync(to, { recursive: true });
  renameSync(next, to);
  return version;
}

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  const from = process.argv[2] ?? dirname(createRequire(import.meta.url).resolve("hyperframes/package.json"));
  console.log(`skills/hyperframes made from hyperframes ${build(from, join(HERE, "..", "skills", "hyperframes"))}`);
}
