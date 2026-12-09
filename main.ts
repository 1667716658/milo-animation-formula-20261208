import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
const entry = [
  "SHEET (paste unchanged): Milo, round ginger tabby, pale chin/belly/socks, triple brow marks, nicked left ear, honey eyes, jade collar, brass bell; ribbed amber lantern, black cap, warm heart. Ink wash, slate rain, honey highlights, 16:9/24fps.",
  "RECIPE: sheet + one verb phrase + camera note + guardrail: keep silhouette/markings, add nobody, no lettering, rain slanting left, puddles mirroring glow.",
  "PIPELINE: model sheet, keyframe stills (identity .85, style .7); approve stills, animate 5s clips, seed 7701, guidance 6.5, motion .35, pinned first/last stills; upscale 1080p, one grade. Drift in marks/collar/bell: reject, reroll seed+1.",
  "AUDIO: rain -18dB, one far thunderclap, lantern drone 120Hz/-24dB rising with brightness, piano C-E-G fixed pulse, bell only with pawsteps, no speech.",
  "BEATS: 1 wide wet lane, Milo enters left. 2 alley close-up, ears swivel to drone. 3 puddle mirror betrays light. 4 nose-bump; radiance swells, rain thins. 5 resting by lantern, hold glow, fade on drone+piano.",
].join("\n");
const cap = 1000;
if (entry.length > cap) throw new Error(`entry ${entry.length} exceeds ${cap}`);
const dir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(dir, { recursive: true });
writeFileSync(join(dir, "entry.txt"), entry + "\n", "utf8");
console.log(`entry.txt written (${entry.length}/${cap} characters)`);
