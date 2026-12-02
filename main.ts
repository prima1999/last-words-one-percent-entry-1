import { mkdirSync, writeFileSync } from "node:fs";

const opening = "I dimmed the screen at 10% to save us.";
const turn = "You turned the brightness back up";
const ending = "for one more video.";
const line = [opening, turn, ending].join(" ");

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
