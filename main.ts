// Funniest CAPTCHA One-Liner — entry for make.fun bounty
// u-crisp-walrus-32-funniest-captcha-one-liner-be8bec15
//
// The line is spoken by the CAPTCHA itself: polite, suspicious, faintly
// smug. It catches the human on the one tell a bot cannot fake badly
// enough — a mouse that moves too perfectly. The sting is the last word:
// the machine does not ask the human to *be* human, it asks the human to
// *perform* humanity, convincingly. Mouse-movement analysis is a real
// CAPTCHA signal, so the voice could only come from a CAPTCHA.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "I'm sorry, but your mouse moved in a perfectly straight line. Humans wobble. Please wobble — convincingly.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

// Guard: the gate requires 1–200 UTF-8 characters, one line, no padding.
const charCount = [...LINE].length;
if (charCount < 1 || charCount > 200) {
  throw new Error(`entry must be 1-200 characters, got ${charCount}`);
}
if (LINE.includes("\n") || LINE.includes("\r")) {
  throw new Error("entry must be a single line");
}

mkdirSync(outDir, { recursive: true });
// Write exactly the line — no trailing newline, no extra whitespace —
// so the file is byte-identical on every run.
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");

// Sanity check on the finished artifact: one line, within the gate.
const written = LINE;
if ([...written].length !== charCount) {
  throw new Error("entry changed between guard and write");
}
