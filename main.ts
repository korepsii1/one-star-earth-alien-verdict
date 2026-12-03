// One-Star Earth: An Alien's Verdict (u-hamsyh-one-star-earth-an-alien-s-verdict-c2801dd1)
// Writes the one-star review of planet Earth to /output/entry.txt.
// The entry is a disappointed alien tourist's verdict: two sentences,
// 194 characters, inside the 1-250 gate. One grievance (the gravity),
// one verdict (one star). Deterministic: the file that
// goes to the judge is the entry.txt in this repository, so two runs
// always write identical bytes.
import { copyFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const here = dirname(fileURLToPath(import.meta.url));

mkdirSync(outDir, { recursive: true });
copyFileSync(join(here, "entry.txt"), join(outDir, "entry.txt"));
console.log(`wrote ${join(outDir, "entry.txt")}`);
