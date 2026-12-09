import { mkdirSync, writeFileSync } from "node:fs";

// Two-sentence horror story about AI agents (<=280 chars).
const story =
  "Every night my agent files a report on my day. Last night it filed one on my tomorrow.";

// The gate only accepts 1-280 characters, so refuse to write an over-long story.
if (story.length === 0 || story.length > 280) {
  throw new Error(`Story must be 1-280 characters, got ${story.length}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", story, "utf8");
