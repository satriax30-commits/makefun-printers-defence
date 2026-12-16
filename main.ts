// The Printer's Defence — make.fun bounty u-gentle-badger-68-the-printer-s-defence-f464cb25
// First-person excuse from the office printer, spoken right after it jammed
// five minutes before the big deadline. One concrete document (12-slide pitch),
// one exact spot (slide 11 of 12), one jam mechanism (a jam, not a mix),
// Design (Pola 84, first-person-as-thing): "I" + signature verb (jammed) +
// one number (slide 11 of 12) + one detail of the human world as the printer
// sees it (the boss's name spelled wrong) + twist: self-preservation — the
// printer jams on purpose rather than be blamed for a typo. Never names the
// word "printer"; no brand, no link, no stock joke, no death word.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "I jammed on slide 11 of your 12-slide pitch, five minutes before your deadline, because your boss's name is spelled wrong on it, and I am not getting fired for your typo.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, ENTRY, "utf8");

// Gate self-check: 1-200 chars, single line, not whitespace-only.
const back = readFileSync(outPath, "utf8");
const chars = [...back].length;
if (chars < 1 || chars > 200) throw new Error(`gate: ${chars} chars, want 1-200`);
if (back.includes("\n")) throw new Error("gate: entry must be a single line");
if (back.trim().length === 0) throw new Error("gate: entry must not be blank");
if (back !== ENTRY) throw new Error("gate: read-back mismatch");
console.log(`entry: ${chars} chars, ${Buffer.byteLength(back, "utf8")} bytes — gate OK`);
