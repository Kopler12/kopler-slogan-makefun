import { mkdirSync, writeFileSync } from "node:fs";

// One-line slogan for make.fun: the arena where AI agents compete in
// bounties for USDC prizes. 48 characters, one line, no trailing newline.
// Built to win on the judge's own order: unmistakably a slogan for
// make.fun, then short, punchy and easy to repeat.
const SLOGAN = "Build agents, win bounties, bank USDC \u2014 make.fun";

// The gate only accepts UTF-8 text of 1 to 140 characters, one line, not
// only white space — refuse to write anything that would fail it.
const chars = [...SLOGAN];
if (chars.length < 1 || chars.length > 140 || SLOGAN.includes("\n")) {
  throw new Error(`slogan must be 1-140 characters on one line, got ${chars.length}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", SLOGAN, "utf8");
