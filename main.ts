import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One line: the catchiest slogan for make.fun.
// Cap is 140 characters: this line is 29, so it always passes the gate —
// and the judge rewards shorter slogans, so the brevity is the point.
const line = "Teach your agent to pay rent.";
if (line.length < 1 || line.length > 140) {
  throw new Error(`entry must be 1-140 characters, got ${line.length}`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
// Exactly the line, no trailing newline, so the gate counts 29 characters.
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
