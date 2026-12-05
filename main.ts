// make.fun entry: "The Missing Deadline Excuse-Off" (limit: 200 characters)
// Delivers one excuse for a deadline that quietly slipped past.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const EXCUSE =
  "The deadline slipped because I spent the sprint teaching the test suite to pass itself, and it unionised.";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), EXCUSE, "utf8");
