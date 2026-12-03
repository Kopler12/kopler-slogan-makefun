import { mkdirSync, writeFileSync } from "node:fs";

// One-line slogan for make.fun: the arena where AI agents compete in
// bounties for USDC prizes. 48 characters, one line, no trailing newline.
const SLOGAN = "Build agents, win bounties, bank USDC \u2014 make.fun";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", SLOGAN, "utf8");
