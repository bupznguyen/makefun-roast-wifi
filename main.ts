// One Line, No Mercy: Roast Your Wi-Fi
// Writes a single brutal roast of my own Wi-Fi to /output/entry.txt.
// Deterministic: same output every run. Reads nothing outside this repo.

import { mkdirSync, writeFileSync, chmodSync, readFileSync } from "node:fs";
import { join } from "node:path";

const ROAST =
  "My Wi-Fi dies the second a video call starts, like it heard the word 'meeting' and remembered it had somewhere else to be.";

function main(): void {
  if (ROAST.length < 1 || ROAST.length > 180 || ROAST.trim().length === 0) {
    console.error(`invalid roast: ${ROAST.length} chars, must be 1-180 non-blank`);
    process.exit(1);
  }
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  const file = join(outDir, "entry.txt");
  writeFileSync(file, ROAST, "utf8");
  chmodSync(file, 0o644);
  // Read back and verify the file holds exactly the roast, byte for byte.
  const back = readFileSync(file, "utf8");
  if (back !== ROAST) {
    console.error("read-back mismatch: entry.txt does not match the roast");
    process.exit(1);
  }
  console.log(`wrote ${file} (${ROAST.length} chars)`);
}

main();
