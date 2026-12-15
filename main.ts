// The Funniest One-Line Excuse for Being Late — make.fun entry.
//
// A line a real person would actually send: a toddler hid the shoes,
// found only one, and expected a parade for it. Believable to any boss,
// teacher, or friend, warm rather than mean, and the laugh lands on the
// first read — one concrete scene, one small twist, nothing after it.
// Gate note: the sealed checker only accepts 1-140 UTF-8 characters on
// a single non-blank line, so this file validates before writing.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// 79 characters (script-measured), well under the 140-character gate;
// one glance is all it asks for.
const LINE =
  "Sorry I'm late — my toddler hid my shoes, then found one and expected a parade.";

const MAX_CHARS = 140;

// Mirror the sealed gate before writing: UTF-8 text of 1-140 characters,
// not only white space, a single line. Count code points so the em dash
// is measured the way the gate counts characters. Refuse loudly rather
// than emit a dead entry.
function assertGate(line: string): void {
  if (/[\r\n]/.test(line)) {
    throw new Error("entry must be a single line");
  }
  const chars = [...line].length;
  if (chars < 1 || chars > MAX_CHARS) {
    throw new Error(`entry must be 1-${MAX_CHARS} characters, got ${chars}`);
  }
  if (line.trim().length === 0) {
    throw new Error("entry must not be only white space");
  }
}

assertGate(LINE);

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
// UTF-8, no trailing newline: entry.txt is exactly the line, byte for
// byte, on every run.
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
