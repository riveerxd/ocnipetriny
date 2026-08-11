#!/usr/bin/env node
/**
 * Set the bed's level by measurement and mux it into the render.
 *
 *   node scripts/mix.mjs
 *     audio/build/music.wav + ../docs/video/ocnipetriny-promo-silent.mp4
 *     -> ../docs/video/ocnipetriny-promo.mp4
 *
 * The level is set by measuring with `ebur128` and applying a *static* gain,
 * not by running `loudnorm` on the master. A dynamic normaliser pumps audibly
 * against a bed this quiet and this sparse, and pumping is the thing that makes
 * a promo sound amateur.
 *
 * The target is -23 LUFS, which is deliberately quiet: there is no narration
 * for this bed to sit under, it is the only audio in the video, and a bed mixed
 * to speech level competes with whatever the viewer already has playing. It
 * should be audible if you are listening for it and ignorable if you are not.
 *
 * The video stream is copied, never re-encoded - Remotion already wrote it at
 * the CRF and pixel format we want, and a second H.264 pass would only lose
 * detail in the blurred field.
 */
import { execFileSync, spawnSync } from "node:child_process";
import { existsSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const root = resolve(here, "..");

const MUSIC = join(root, "audio", "build", "music.wav");
const SILENT = resolve(root, "..", "docs", "video", "ocnipetriny-promo-silent.mp4");
const OUT = resolve(root, "..", "docs", "video", "ocnipetriny-promo.mp4");

const TARGET_LUFS = -23;

for (const [label, p] of [["music", MUSIC], ["video", SILENT]]) {
  if (!existsSync(p)) {
    console.error(`missing ${label}: ${p}`);
    console.error(label === "music" ? "run: npm run music" : "run: npm run render:silent");
    process.exit(1);
  }
}

/**
 * Measure integrated loudness with ebur128.
 *
 * spawnSync, not execFileSync: ffmpeg writes the ebur128 summary to stderr and
 * exits 0, and execFileSync only hands back stderr when the process *fails*.
 */
function measure(file) {
  const r = spawnSync(
    "ffmpeg",
    ["-hide_banner", "-nostats", "-i", file, "-af", "ebur128=framelog=quiet", "-f", "null", "-"],
    { encoding: "utf8" },
  );
  const out = `${r.stdout ?? ""}${r.stderr ?? ""}`;
  const all = out.match(/I:\s*(-?\d+(?:\.\d+)?)\s*LUFS/g);
  if (!all) throw new Error(`could not read integrated loudness from ebur128:\n${out.slice(-600)}`);
  return Number(all[all.length - 1].match(/(-?\d+(?:\.\d+)?)/)[1]);
}

const measured = measure(MUSIC);
const gainDb = TARGET_LUFS - measured;
console.log(`music measured ${measured.toFixed(2)} LUFS -> gain ${gainDb >= 0 ? "+" : ""}${gainDb.toFixed(2)} dB (target ${TARGET_LUFS})`);

execFileSync(
  "ffmpeg",
  [
    "-hide_banner", "-loglevel", "error", "-y",
    "-i", SILENT,
    "-i", MUSIC,
    "-filter_complex", `[1:a]volume=${gainDb.toFixed(2)}dB,alimiter=limit=0.94[a]`,
    "-map", "0:v:0", "-map", "[a]",
    "-c:v", "copy",
    "-c:a", "aac", "-b:a", "192k", "-ar", "48000", "-ac", "2",
    "-movflags", "+faststart",
    "-shortest",
    OUT,
  ],
  { stdio: "inherit" },
);

console.log(`wrote ${OUT}`);
