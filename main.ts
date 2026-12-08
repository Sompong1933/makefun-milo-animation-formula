// Milo Animation Formula — writes the scene-locked formula to /output/entry.txt
// Run: node main.ts   (OUTPUT_DIR env overrides the output dir, default /output)
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY = `MILO FORMULA: paste LOCK verbatim each scene; change only [ACTION]/[SHOT].
LOCK: Milo, same orange tabby every shot: ginger coat, cream chest/belly, white paws, pink nose, big green eyes, round ears, short tail dark tip; chubby kitten head 1/3 body; palette #E87A2E/#F5D9A8/#2B1B12. Rain never stops; lantern hum+glow constant.
SOUND: rain hiss -18dB, lantern hum -24dB 60Hz, sparse piano+strings, no dialogue, meow S3 only.
WORKFLOW: 1) seed 7 + Milo front/side ref; 2) Kling 2.1, 16:9, 24fps, 5s/scene, cfg 0.65, motion 5; 3) Topaz upscale 4K, denoise 0.2; 4) DaVinci teal-shadow/orange-highlight grade, grain 8%; 5) reject shots where eyes/coat differ.
SCENES: S1 wet street, wide, Milo enters left, rain streaks; S2 alley, low angle, lantern glow far; S3 Milo finds lantern, close-up, hum rises; S4 lantern lit, golden rim light, Milo silhouette; S5 glow fills frame, slow push-in, rain softens, end on glow.
CAMERA: handheld 35mm, shallow DOF, blue rain vs warm lantern light.`;

const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
console.log(`wrote ${[...ENTRY].length} chars to ${join(outDir, "entry.txt")}`);
