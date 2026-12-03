import { readFileSync, writeFileSync, mkdirSync, existsSync } from "node:fs";
import { join } from "node:path";

const inputDir = process.env.MAKEFUN_INPUT_DIR ?? "/input";
const outputDir = "/output";

const lines: string[] = [];

function readLines(file: string): string[] {
  const p = join(inputDir, file);
  if (!existsSync(p)) return [];
  return readFileSync(p, "utf8")
    .split(/\r?\n/)
    .map((l) => l.trim())
    .filter((l) => l.length > 0);
}

const candidates: string[] = [
  "You fixed the bug I never reported, then apologized for the bug I did.",
  "Your hotfix shipped at 2 a.m. and the apology arrived in the changelog.",
  "I said 'it's broken' and you heard 'it's on fire' — so you fixed the fire.",
  "You apologized for the outage you caused by apologizing for the outage.",
  "The rollback worked, the apology didn't, and now we have two problems.",
  "You fixed the typo in the error message and left the error.",
  "Your fix was so fast the apology arrived before the bug did.",
  "I filed the ticket about the apology; you fixed the ticket about the bug.",
  "You deployed the apology to production and rolled back the fix.",
  "The bug was in the apology, so your fix made it worse.",
];

const inputLines = [...readLines("input.txt"), ...readLines("lines.txt")];

if (inputLines.length > 0) {
  lines.push(...inputLines.slice(0, 10));
} else {
  lines.push(...candidates);
}

mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "result.txt"), lines.join("\n") + "\n");
