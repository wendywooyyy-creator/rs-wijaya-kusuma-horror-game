// Titik masuk pengemasan RS Wijaya Kusuma untuk make.fun.
//
// Tugas berkas ini sederhana dan deterministik: salin folder game/
// dan screenshots/ ke direktori keluaran (urut nama, lewati dotfile),
// lalu bangun dossier.json memakai pembangun resmi dari vendor.
// Tidak ada langkah acak dan tidak ada akses jaringan di sini.

import { copyFileSync, existsSync, mkdirSync, readdirSync, statSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-game.ts';

const here = dirname(fileURLToPath(import.meta.url));
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// Salin satu pohon folder secara rekursif. Entri diurutkan menurut
// nama supaya hasil salinan selalu sama dari satu jalan ke jalan
// berikutnya, dan berkas/folder yang diawali titik dilewati.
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
