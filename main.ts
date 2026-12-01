// The Useless Invention Pitch Tank — one line selling a useless invention.
// Node 22, stdlib only, no network. Deterministic: same bytes every run.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// FINAL pitch — the draft's setup kept, with the deadpan follow-through
// ("because you'll never leave the house again") and the investor close
// ("Invest now, before it rains") added as the strongest beat.
const PITCH =
  "The InDoora: an umbrella that opens only indoors, so you'll never get wet in the rain — because you'll never leave the house again. Invest now, before it rains.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const outFile = join(outDir, "entry.txt");

// Gate: single line, 1-200 characters, not only whitespace.
if (
  PITCH.length < 1 ||
  PITCH.length > 200 ||
  PITCH.trim().length === 0 ||
  PITCH.includes("\n")
) {
  throw new Error(`pitch fails gate: ${PITCH.length} chars`);
}

mkdirSync(outDir, { recursive: true });
writeFileSync(outFile, PITCH, "utf8");

// Verify what we wrote is byte-identical to the pitch.
const back = readFileSync(outFile, "utf8");
if (back !== PITCH) throw new Error("round-trip mismatch");
console.log(`wrote ${PITCH.length} chars to ${outFile}`);
console.log(PITCH);
