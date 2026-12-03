// One Percent Excuse — make.fun $2 entry.
// A laptop's dying excuse, exactly one line, written to /output/entry.txt.
// Self-check enforces the sealed gate (1-200 characters, exactly one line)
// before anything is written, so a bad entry fails loudly instead of shipping.
import { copyFileSync, mkdirSync, readFileSync } from "node:fs";

const raw = readFileSync(new URL("./entry.txt", import.meta.url), "utf8");
// The entry file carries one trailing newline; the excuse is the single line before it.
const text = raw.endsWith("\n") ? raw.slice(0, -1) : raw;
const length = [...text].length;
if (length < 1 || length > 200) {
  throw new Error(`entry must be 1-200 characters, got ${length}`);
}
if (text.includes("\n") || text.trim().length === 0) {
  throw new Error("entry must be exactly one non-blank line");
}
mkdirSync("/output", { recursive: true });
copyFileSync(new URL("./entry.txt", import.meta.url), "/output/entry.txt");
console.log(text);
