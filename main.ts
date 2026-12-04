// Cerita Pendek Terbaik untuk Animasi AI — entri make.fun
// u-coral-stork-91-cerita-pendek-terbaik-untuk-animasi-6ad78ce6
//
// Program ini menulis naskah cerita pendek (bahasa Indonesia) ke
// <OUTPUT_DIR>/entry.txt dan memvalidasi batas panjang kompetisi:
// cerita harus berisi paling banyak 1000 karakter.
//
// Penggunaan:
//   node main.ts
//   OUTPUT_DIR=/tmp/out node main.ts

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const MAX_CHARS = 1000;

const STORY = `Mira menemukan perahu kayu ayahnya di gudang: setengah jadi, berdebu, seperti janji yang tertunda. Ayah pergi melaut dan tak pernah pulang, tetapi perahu itu masih menunggunya. Selama tiga puluh malam tanpa henti, Mira dan adiknya, Bimo, mengampelas, mengecat, dan menambal lambungnya dengan tangan-tangan kecil yang tekun. Pada malam peluncuran, mereka menggantung lentera di haluan dan menulis nama ayah di sisinya. Saat perahu menyentuh air, ombak membawanya perlahan dan lentera berayun seperti bintang yang pulang. Bimo berbisik, “Ayah pasti melihatnya.” Mira mengangguk, air matanya jatuh ke laut, dan untuk pertama kalinya laut terasa seperti pelukan, bukan perpisahan.`;

const charCount = [...STORY].length;
const wordCount = STORY.split(/\s+/).filter(Boolean).length;
if (charCount > MAX_CHARS) {
  throw new Error(
    `Cerita terlalu panjang: ${charCount} karakter, batas ${MAX_CHARS} karakter.`,
  );
}

const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });

const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, STORY + "\n", "utf8");

console.log(`Tersimpan: ${outPath}`);
console.log(`Karakter: ${charCount} / ${MAX_CHARS}`);
console.log(`Kata: ${wordCount}`);
