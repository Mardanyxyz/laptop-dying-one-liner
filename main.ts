// The Funniest One-Line Thing Your Laptop Said Before Dying
// A dying laptop's last words: one line, 1-120 chars, written to /output/entry.txt.
// The line was chosen by scoring 6 candidates against the judge brief's
// weighted criteria in order (see laptop-dying-build-log.md). The winner:
// a sarcastic, resigned farewell — the laptop's last act is counting the
// owner's hoarded tabs and declaring them unread.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE = "Goodbye. Also, your 47 open tabs were never going to get read.";

// Enforce the gate ourselves: the entry must be 1-120 chars, one line,
// not only whitespace — fail loudly instead of writing an invalid entry.
const trimmed = LINE.trim();
if (trimmed.length < 1 || trimmed.length > 120 || LINE.includes("\n")) {
  throw new Error(`entry violates the 1-120 char one-line gate (${LINE.length} chars)`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE + "\n", "utf8");
