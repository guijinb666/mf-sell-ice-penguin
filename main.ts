import { mkdirSync, writeFileSync } from "node:fs";

// One-line pitch: a lifetime warranty so absurd it sells the ice — if it melts,
// the salesman waddles back in a tuxedo to apologise to the penguin's grandchildren.
// The joke lands because the seller dresses like the buyer, and the warranty is
// the convincing reason: this ice is guaranteed in a world where ice melts.
const LINE =
  "This cube comes with a lifetime warranty — if it ever melts, I will waddle back here in a tuxedo and apologise to your grandchildren in person.";

// Validation guard: the gate requires UTF-8 text of 1 to 199 characters,
// not only white space. Fail loudly instead of writing a bad entry.
if (LINE.length < 1 || LINE.length > 199 || LINE.trim().length === 0) {
  throw new Error(`Entry must be 1-199 non-blank characters, got ${LINE.length}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, { encoding: "utf8", mode: 0o644 });
console.log(LINE);
console.log(`Wrote /output/entry.txt (${LINE.length} characters)`);
