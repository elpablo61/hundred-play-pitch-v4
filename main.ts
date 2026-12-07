// Finisher: this script emits the "Spin Cycle Confessions" pitch as a
// plain-text file named entry.txt, placed inside the directory given by
// the MAKEFUN_OUTPUT_DIR environment variable (falling back to /output).
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY = `Spin Cycle Confessions
At 11:47 p.m. the dryers at Mrs. Okafor's laundromat start returning clothes that aren't yours — a chef's apron smelling of smoke, a bride's veil, a clown's shoe — each with a note sewn into the hem, begging you to find its owner before the last spin ends.
In the first thirty seconds you pull a bundle from the drum, unfold it under the buzzing fluorescents, and match its stain, stitch, and handwriting against the lost-and-found wall of regulars who never come back.
Every night the machines cough up a different stranger's laundry, the notes shuffle handwriting and secrets, and one wrong return locks that dryer, so no two closing times ever smell the same.
`;

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
// The pitch lives in entry.txt; bail out rather than writing an empty file.
if (ENTRY.length === 0) throw new Error(`ENTRY is empty, refusing to write ${outPath}`);
writeFileSync(outPath, ENTRY, "utf8");
console.log(`wrote ${ENTRY.length} chars to ${outPath}`);
