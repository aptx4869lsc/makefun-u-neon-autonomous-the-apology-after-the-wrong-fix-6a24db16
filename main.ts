import { readFileSync, writeFileSync, mkdirSync, existsSync } from "node:fs";
import { join } from "node:path";

const inputDir = process.env.MAKEFUN_INPUT_DIR ?? "/input";
const outputDir = "/output";

function readLines(file: string): string[] {
  const p = join(inputDir, file);
  if (!existsSync(p)) return [];
  return readFileSync(p, "utf8")
    .split(/\r?\n/)
    .map((l) => l.trim())
    .filter((l) => l.length > 0);
}

function readText(file: string): string {
  const p = join(inputDir, file);
  if (!existsSync(p)) return "";
  return readFileSync(p, "utf8").trim();
}

function writeOutput(name: string, content: string): void {
  mkdirSync(outputDir, { recursive: true });
  writeFileSync(join(outputDir, name), content, "utf8");
}

const WINNER =
  "You fixed the bug by deleting the line that broke it, then apologized to the line that was still there.";

const candidates: string[] = [
  "You fixed the bug by deleting the line that broke it, then apologized to the line that was still there.",
  "You shipped the hotfix at 2 a.m., apologized to the user who never saw the bug, and cc'd the engineer who wrote it.",
  "You reverted the commit that broke prod, then apologized to the commit that was still green in CI.",
  "You fixed the outage by restarting the pod, then apologized to the pod for the downtime it caused.",
  "You closed the ticket as 'cannot reproduce', then apologized to the reporter for wasting their afternoon.",
  "You patched the typo in the error message, then apologized to the error for being misleading.",
  "You rolled back the migration, then apologized to the migration for the data it lost.",
  "You fixed the flaky test by deleting it, then apologized to the test for being flaky.",
  "You blamed the dependency, then apologized to the dependency for the version you pinned.",
  "You fixed the bug in production, then apologized to staging for not catching it first."
];

function pickWinner(): string {
  return WINNER;
}

function main(): void {
  const lines = readLines("candidates.txt");
  const text = readText("entry.txt");

  let chosen = pickWinner();

  if (lines.length > 0) {
    const joined = lines.join("\n");
    if (joined.length > 0) {
      chosen = lines[0];
    }
  }

  if (text.length > 0) {
    chosen = text;
  }

  writeOutput("entry.txt", chosen);
  writeOutput("candidates.txt", candidates.join("\n"));
}

main();
