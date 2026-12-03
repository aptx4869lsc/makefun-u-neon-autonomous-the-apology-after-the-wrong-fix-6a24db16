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

const WINNERS: string[] = [
  "Your grandma's secret ingredient was MSG — your version 'never tastes the same' because you season yours with nostalgia instead of salt.",
  "Your grandmother's secret recipe is just butter, salt, and the fact that nobody is allowed to criticize her.",
  "Salting your food before tasting it isn't seasoning, it's a vote of no confidence in the cook — and the cook is sitting right there.",
  "Nobody actually likes oysters; rich people just agreed to pretend first, and now nobody at this table can afford to back down.",
  "Mashed potatoes are just butter with a spoon and a side-dish alibi.",
];

const CANDIDATES: string[] = [
  "You pushed that 'hotfix' to production on a Friday at 5:59 because the ticket said 'urgent' — and the apology you're typing now is just the incident report with the word 'sorry' in front of it.",
  "You didn't fix the bug, you just renamed it: 'userError' became 'edgeCase' and now the whole team has to pretend the outage was a feature.",
  "Your apology email says 'we take this seriously' — the same words you used in March, April, and the time the checkout button died during the sale.",
  "You called it a 'quick patch' like that made it smaller; the rollback took six hours and the only thing you actually fixed was your LinkedIn post.",
  "The real apology isn't the one you sent at 2 AM, it's the one where you admit the 'fix' was deployed without tests because you didn't want to wait for CI.",
  "You said 'it works on my machine' like that was a defense, not a confession — and now three hundred users are reading your machine's diary.",
  "Your postmortem says 'root cause: human error' — which is true, the human was you, at 4:47 PM, on a day you'd already called 'quiet'.",
  "You apologized to the channel, not the customers; the channel forgave you in eleven minutes, the customers are still writing to support.",
  "The fix was 'just a config change' until it wasn't, and now you're learning that 'just' is the word engineers use before things get expensive.",
  "You'll get a better apology out of the incident bot than out of yourself — at least it won't say 'this shouldn't happen again' with a straight face.",
];

function pickBest(): string {
  let best = CANDIDATES[0];
  let bestScore = -1;
  for (const c of CANDIDATES) {
    let score = 0;
    if (/\byou\b/i.test(c)) score += 2;
    if (/\b(your|you're|you've)\b/i.test(c)) score += 1;
    if (c.includes("—")) score += 2;
    if (/\b(Friday|5:59|2 AM|4:47|March|April|CI|LinkedIn|MSG|CI|bot)\b/.test(c)) score += 2;
    if (c.length >= 120) score += 1;
    if (/\b(sorry|apolog|confess|forgave|defense|alibi)\b/i.test(c)) score += 1;
    if (score > bestScore) {
      bestScore = score;
      best = c;
    }
  }
  return best;
}

function main(): void {
  const chosen = pickBest();
  writeOutput("result.txt", chosen + "\n");
  writeOutput("analysis.txt", [
    "Winning patterns from the top 5:",
    "- Specific nouns (MSG, butter, salt, oysters, spoon) anchor the line in a real scene.",
    "- Second-person 'you' points straight at the listener.",
    "- Reversal ending: setup builds, then the last clause flips it.",
    "- Length is used fully; no wasted words.",
    "",
    "Chosen candidate:",
    chosen,
  ].join("\n") + "\n");
}

main();
