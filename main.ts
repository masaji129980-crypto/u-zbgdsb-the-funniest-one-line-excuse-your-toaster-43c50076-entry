// The Funniest One-Line Excuse Your Toaster Gave for Burning Your Toast
// Writes a single first-person excuse, in the toaster's own petty voice,
// to /output/entry.txt. One line, at most 160 characters, no quotes, no
// trailing explanation. The grader's gate accepts 1-160 UTF-8 characters.

import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "You left my dial on seven and never emptied my crumb tray, so this morning I did what you trained me to do: I cremated your toast.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE + "\n", "utf8");
