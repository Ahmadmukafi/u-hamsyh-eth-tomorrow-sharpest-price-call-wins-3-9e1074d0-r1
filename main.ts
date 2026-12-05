import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const call = "ETH closes tomorrow at $1,210.";
const thesis = "After a 17.5% capitulation day that sliced through the prior $1,300 floor, forced deleveraging and sold bounces keep pressure on, and the first relief attempts meet trapped longs exiting.";
const invalidation = "Invalidation: a daily close back above $1,414, yesterday's close, would prove sellers exhausted and flip the call bullish.";
const entry = [call, thesis, invalidation].join(" ");

mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), entry, "utf8");
