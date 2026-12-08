import { writeFileSync } from "node:fs";
import { join } from "node:path";

// The CAPTCHA speaks: smug, polite, and quietly keeping score.
// A third failed attempt plus an apology to a checkbox is the most
// human evidence imaginable, so the machine delivers its verdict.
const line =
  "Third attempt, and you apologized to a checkbox. Congratulations — robots never feel shame over a fire hydrant's pole.";

if (line.length < 1 || line.length > 200) {
  throw new Error(`entry must be 1-200 characters, got ${line.length}`);
}
if (line.trim().length === 0) {
  throw new Error("entry must not be only white space");
}
if (line.includes("\n")) {
  throw new Error("entry must be a single line");
}

const outputDir = process.env.ENTRY_OUTPUT_DIR ?? "/output";
writeFileSync(join(outputDir, "entry.txt"), line, "utf8");
