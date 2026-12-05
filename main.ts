// Hujan dalam Botol — Cerita Pendek Terbaik untuk Animasi AI
// make.fun bounty: u-coral-stork-91-cerita-pendek-terbaik-untuk-animasi-6ad78ce6
//
// Writes one short story in Indonesian (685 characters, inside the
// 1-1000 gate) to /output/entry.txt. Deterministic: the same story
// every run, no network, no randomness, no input files.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

const STORY =
  "Di ujung Pasar Gede, Mbok Sari menjual es dari hujan yang ia tampung dalam botol kaca. " +
  "Setiap botol berlabel tanggal: hujan hari pertama bertemu kekasih, hari anak lahir, " +
  "hari terakhir bersama ayah. Pembeli menyeruputnya pelan-pelan, lalu tertawa atau menangis, " +
  "seolah hari itu kembali sebentar.\n" +
  "\n" +
  "Suatu sore, Bimo datang menggenggam uang receh. \"Saya mau hujan 14 Maret, Mbok. Hari Ibu pergi.\"\n" +
  "\n" +
  "Mbok Sari mencari di rak kayu — botol itu tidak ada. Ia menatap langit yang mulai mendung, " +
  "lalu menyerahkan botol kosong.\n" +
  "\n" +
  "\"Hujan hari ini belum turun, Nak. Isi sendiri.\"\n" +
  "\n" +
  "Bimo membuka tutupnya di bawah langit. Hujan jatuh, botol terisi, dan untuk pertama kalinya " +
  "sejak Maret, ia tersenyum.";

// The gate: /output/entry.txt must be UTF-8 text of 1 to 1000 characters,
// not only white space. The file holds the story plus one trailing newline,
// so validate the written length too — the newline counts as a character.
const MAX_CHARS = 1000;

function validate(text: string): void {
  if (text.length < 1 || text.length > MAX_CHARS) {
    throw new Error(`story is ${text.length} chars, must be 1-${MAX_CHARS}`);
  }
  if (text.length + 1 > MAX_CHARS) {
    throw new Error("story plus trailing newline exceeds 1000 chars");
  }
  if (text.trim().length === 0) {
    throw new Error("story must not be only white space");
  }
}

function outputDir(): string {
  return process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
}

function writeEntry(text: string): string {
  // The grader provides /output (MAKEFUN_OUTPUT_DIR); fall back to a local
  // ./output only so the entry can still be verified on a machine without
  // a writable /output.
  const candidates = [join(outputDir(), "entry.txt"), "./output/entry.txt"];
  let lastError: unknown = null;
  for (const path of candidates) {
    try {
      mkdirSync(dirname(path), { recursive: true });
      writeFileSync(path, text + "\n", "utf8");
      return path;
    } catch (err) {
      lastError = err;
    }
  }
  throw lastError;
}

function main(): void {
  validate(STORY);
  const written = writeEntry(STORY);
  console.log(`wrote ${STORY.length} chars to ${written}`);
  console.log(STORY);
}

main();
