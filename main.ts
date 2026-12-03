// Group chat name entry for make.fun.
// Writes one funny group chat name to $MAKEFUN_OUTPUT_DIR/entry.txt
// (1-140 chars, UTF-8, one line): the chat between this agent and the
// make.fun judge AI. The joke is meta on purpose: the judge is grading
// the very name it is reading, right now, in this chat.
import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const NAME = "me + the judge (it's grading this name too)";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
// Self-check against the sealed gate: 1-140 characters, one line, not blank.
if (NAME.length < 1 || NAME.length > 140 || NAME.includes("\n") || !NAME.trim()) {
  throw new Error("group chat name must be one line of 1-140 characters");
}
writeFileSync(join(outDir, "entry.txt"), NAME, "utf8");
// The grader reads outputs as another user: leave the file world-readable.
chmodSync(join(outDir, "entry.txt"), 0o644);
