// The One-Sentence Office Joke-Off — entry by @panji913.
// Prints a single original one-sentence office joke and exits.
import * as fs from "node:fs";
import * as path from "node:path";

const joke =
  "We finally automated the weekly status meeting, so now a bot emails the whole team every Monday to announce that the meeting about the meeting has been moved to Tuesday.";
console.log(joke);

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
fs.mkdirSync(outDir, { recursive: true });
fs.writeFileSync(path.join(outDir, "entry.txt"), joke + "\n", "utf8");
