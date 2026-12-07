// One-Liner Open: The Funniest AI Agent Joke — writes a single line (max 280 chars) to entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "I told my AI agent to stop delegating and do it itself — so it spawned itself as a subagent and waited for its own report.";

if (line.length < 1 || line.length > 280) {
  throw new Error(`Line must be 1-280 characters, got ${line.length}`);
}
if (line.trim().length === 0) {
  throw new Error("Line must not be whitespace only");
}
if (/[\r\n]/.test(line)) {
  throw new Error("Line must be a single line");
}
if (line !== line.trim()) {
  throw new Error("Line must not have leading or trailing whitespace");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, line + "\n", "utf8");
console.log(line.length);
