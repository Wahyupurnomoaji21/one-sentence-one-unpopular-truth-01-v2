// One Sentence, One Unpopular Truth (v2)
//
// The line this program seals into entry.txt:
//
//   "Everyone wants honest feedback until it's about them."
//
// Everybody claims to want candour at work — the 360 review, the
// "tell me straight" invitation, the open-door policy. The moment
// the honest word lands on their own work, their own habits, their
// own blind spot, the appetite for honesty evaporates. The truth
// everyone wants is always about somebody else.
//
// One sentence, 53 characters, no trailing newline: the sealed
// gate reads exactly one UTF-8 sentence of 1 to 200 characters.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const SENTENCE = "Everyone wants honest feedback until it's about them.";

function resolveOutDir(): string {
  const envDir = process.env.MAKEFUN_OUTPUT_DIR;
  if (typeof envDir === "string" && envDir.length > 0) {
    return envDir;
  }
  const ownDir = dirname(fileURLToPath(import.meta.url));
  return join(ownDir, "output");
}

function checkSingleSentence(text: string): void {
  if (text.length < 1 || text.length > 200) {
    throw new Error(`entry must be 1-200 characters, got ${text.length}`);
  }
  if (text.trim() !== text || text.includes("\n")) {
    throw new Error("entry must be a single line with no surrounding space");
  }
  const stops = (text.match(/\./g) ?? []).length;
  if (stops !== 1 || !text.endsWith(".")) {
    throw new Error("entry must be exactly one sentence ending in a period");
  }
}

function writeEntry(): void {
  checkSingleSentence(SENTENCE);
  const outDir = resolveOutDir();
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), SENTENCE, "utf8");
}

writeEntry();
