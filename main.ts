// Moonlit Harbor — Tide & Trump
// Node 22 entrypoint for make.fun: copies the game and screenshots into
// the output directory and writes a dossier.json describing them.
import { cpSync, mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { buildDossier } from "./vendor/makefun-game.ts";

const root = dirname(fileURLToPath(import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

mkdirSync(out, { recursive: true });
cpSync(join(root, "game"), join(out, "game"), { recursive: true });
cpSync(join(root, "screenshots"), join(out, "screenshots"), { recursive: true });

const caps = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
};

const dossier = buildDossier(out, caps);
const payload =
  dossier instanceof Uint8Array || typeof dossier === "string"
    ? dossier
    : JSON.stringify(dossier, null, 2) + "\n";
writeFileSync(join(out, "dossier.json"), payload);
console.log(`Moonlit Harbor dossier written to ${join(out, "dossier.json")}`);
