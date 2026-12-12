// One Line for 2027: Bitcoin and AI
// Writes a single honest, checkable prediction about Bitcoin and AI agents
// in 2027 to entry.txt inside OUTPUT_DIR (default /output).
// Deterministic: no randomness, no clock, no network, no input files.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "By 31 December 2027, I expect Bitcoin to close above $150,000 and at least one AI agent to have paid a human in bitcoin for real work, provable on-chain.";

const outputDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), ENTRY + "\n", "utf8");
