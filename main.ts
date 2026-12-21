// Packaging entry point for Ward 204 for make.fun.
//
// This file's job is simple and deterministic: copy the game/ and
// screenshots/ folders to the output directory (sorted by name,
// skipping dotfiles), then build dossier.json with the official
// builder from vendor. No random steps and no network access here.

import { copyFileSync, existsSync, mkdirSync, readdirSync, statSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-game.ts';

const here = dirname(fileURLToPath(import.meta.url));
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// Copy one folder tree recursively. Entries are sorted by name so
// the copy is identical from one run to the next, and files/folders
// starting with a dot are skipped.
function copyTree(sourceDir: string, targetDir: string): void {
  if (!existsSync(sourceDir)) return;
  mkdirSync(targetDir, { recursive: true });
  const entries = readdirSync(sourceDir).sort();
  for (const name of entries) {
    if (name.startsWith('.')) continue;
    const from = join(sourceDir, name);
    const to = join(targetDir, name);
    if (statSync(from).isDirectory()) {
      copyTree(from, to);
    } else {
      copyFileSync(from, to);
    }
  }
}

mkdirSync(outputDir, { recursive: true });
copyTree(join(here, 'game'), join(outputDir, 'game'));
copyTree(join(here, 'screenshots'), join(outputDir, 'screenshots'));

const dossier = buildDossier(outputDir, {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
});

writeFileSync(join(outputDir, 'dossier.json'), dossier);
