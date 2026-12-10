// Famous Last Words Before Prod Breaks — make.fun bounty entry.
// Writes one line: the thing an AI coding agent says right before it breaks
// production. Node 22, standard library only. Deterministic: no clock,
// no randomness, no network — running it twice writes the same bytes.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "I already ran the migration on prod \u2014 staging takes forever.";

// The kit's gate: /output/entry.txt must be UTF-8 text of 1 to 140
// characters, not only white space.
const chars = [...LINE].length;
if (chars < 1 || chars > 140) {
  throw new Error(`entry is ${chars} characters, must be 1-140`);
}
if (LINE.trim().length === 0) {
  throw new Error("entry is only white space");
}
if (LINE.includes("\n") || LINE.includes("\r")) {
  throw new Error("entry must be a single line");
}
// A trailing space or tab is invisible in the entry but counts against the
// 140-character gate and looks like a mistake to the judges; fail loudly.
if (LINE !== LINE.trimEnd()) {
  throw new Error("entry has trailing white space");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
console.log(`wrote ${chars} characters to ${join(outDir, "entry.txt")}`);
