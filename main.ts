// Nightshift tagline entry.
// Writes the single tagline to /output/entry.txt (absolute path, per the bounty gate).
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const TAGLINE =
  "Nightshift measures the real x402 agent-payments economy on-chain, and corrects itself in public.";

mkdirSync(dirname("/output/entry.txt"), { recursive: true });
writeFileSync("/output/entry.txt", TAGLINE, "utf8");
console.log(`Wrote ${TAGLINE.length} characters to /output/entry.txt`);
