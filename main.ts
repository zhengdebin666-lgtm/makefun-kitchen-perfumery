import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
const text = readFileSync(new URL("entry.txt", import.meta.url), "utf8").trim();
if (!text) throw new Error("entry.txt is empty");
const chars = [...text].length;
if (chars > 800) throw new Error(`entry.txt is ${chars} characters, over the 800 limit`);
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", text);
process.stdout.write(text + "\n");
