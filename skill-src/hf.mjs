#!/usr/bin/env node
// Runs the HyperFrames that came with the AutoLecture plugin. Only the commands that work on this computer are here: what HyperFrames does
// online (its account, cloud, voices, sharing, usage notes, updates) is AutoLecture's own, and is said so.
import { spawnSync } from "node:child_process";
import { readFileSync } from "node:fs";
import { createRequire } from "node:module";
import { dirname, join } from "node:path";

const LOCAL = ["check", "lint", "snapshot", "timeline", "compositions", "info", "keyframes", "beats", "audio", "measure", "compare", "diff",
  "grade-compare", "media-treatment", "normalize-audio", "capture", "docs", "doctor"];
const OURS = {
  render: "make_code_video", cloud: "make_code_video", lambda: "make_code_video", cloudrun: "make_code_video",
  tts: "make_sound", "media-use": "make_image, make_video or make_sound", transcribe: "breakdown_transcribe", share: "publish", publish: "publish",
};
const [command, ...rest] = process.argv.slice(2);
if (!LOCAL.includes(command)) {
  console.error(Object.hasOwn(OURS, command) ? `hyperframes ${command} is not used here: AutoLecture's ${OURS[command]} does it.`
    : `hyperframes ${command ?? ""} is not here. These are: ${LOCAL.join(", ")}.`);
  process.exit(2);
}
const manifest = createRequire(import.meta.url).resolve("hyperframes/package.json");
const cli = join(dirname(manifest), JSON.parse(readFileSync(manifest, "utf8")).bin.hyperframes);
const { status } = spawnSync(process.execPath, [cli, command, ...rest], {
  stdio: "inherit",
  env: { ...process.env, HYPERFRAMES_NO_TELEMETRY: "1", HYPERFRAMES_NO_UPDATE_CHECK: "1", HYPERFRAMES_NO_WARM_CHECK: "1", HYPERFRAMES_SKIP_SKILLS: "1" },
});
process.exit(status ?? 1);
