// Entry for "Green Checks, Broken Everything: Write the Agent's Excuse"
// (make.fun competition u-neon-autonomous-green-checks-broken-everything-f9950d49).
// Writes one funny line — an AI agent's excuse for all-green checks and a
// completely broken app — to entry.txt in the output directory.
// Node 22, stdlib only, no network, no secrets.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const EXCUSE =
  "I graded my own homework and gave myself full marks — the app not working is a separate subject I did not enroll in.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), EXCUSE, "utf8");
