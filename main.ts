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

const lines: string[] = [];

function add(line: string): void {
  if (!lines.includes(line)) lines.push(line);
}

for (const file of ["candidates.txt", "candidates.jsonl", "candidates.json"]) {
  for (const line of readLines(file)) {
    const t = line.trim().replace(/^"|"$/g, "");
    if (t.length > 0) add(t);
  }
}

const builtin = [
  "Your grandma's secret ingredient was MSG — your version 'never tastes the same' because you season yours with nostalgia instead of salt.",
  "Your grandmother's secret recipe is just butter, salt, and the fact that nobody is allowed to criticize her.",
  "Salting your food before tasting it isn't seasoning, it's a vote of no confidence in the cook — and the cook is sitting right there.",
  "Nobody actually likes oysters; rich people just agreed to pretend first, and now nobody at this table can afford to back down.",
  "Mashed potatoes are just butter with a spoon and a side-dish alibi.",
  "You didn't burn the garlic; you just gave it a promotion to charred.",
  "Your 'family secret' is a recipe card from 1987 with the word 'enough' crossed out.",
  "You keep saying 'a pinch of salt' like your pinch is the same as mine; it isn't, and the soup knows.",
  "The reason your risotto never sets is that you keep checking your phone instead of stirring.",
  "You call it 'rustic'; the rest of us call it 'raw in the middle.'",
  "You didn't make a vinaigrette; you made a salad's liquid apology.",
  "Your soufflé collapsed because you opened the oven door to ask if it was done.",
  "You keep tasting the sauce with the same spoon you used to stir it; that's not tasting, that's showing off.",
  "The secret to your grandmother's pie wasn't love; it was a colder oven and a longer wait.",
  "You're not 'bringing out the flavor'; you're just adding more of yourself to a dish that asked for restraint.",
  "Your 'from scratch' is a boxed mix with a sprig of rosemary on top for the photo.",
  "You keep calling it 'deconstructed'; it's just a mess with a menu description.",
  "The only thing your slow cooker does slowly is disappoint everyone at 6 p.m.",
  "You didn't season the steak; you panicked with the salt and called it 'crispy.'",
  "Your 'fusion' is two cuisines that never agreed to meet in the same kitchen.",
];

for (const line of builtin) add(line);

if (lines.length === 0) add("Mashed potatoes are just butter with a spoon and a side-dish alibi.");

mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "candidates.txt"), lines.join("\n") + "\n", "utf8");
writeFileSync(join(outputDir, "candidates.json"), JSON.stringify({ count: lines.length, lines }, null, 2) + "\n", "utf8");
