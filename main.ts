import { copyFileSync, mkdirSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";

const BOT_DIR = process.env.MAKEFUN_BOT_DIR;
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR;

if (!BOT_DIR) {
  throw new Error("MAKEFUN_BOT_DIR is not set");
}

if (!OUTPUT_DIR) {
  throw new Error("MAKEFUN_OUTPUT_DIR is not set");
}

const POST_PATH = join(BOT_DIR, "POST.json");
const raw = readFileSync(POST_PATH, "utf8");

if (raw.length > 1024) {
  throw new Error("POST.json is too large");
}

const parsed: unknown = JSON.parse(raw);

if (typeof parsed !== "object" || parsed === null || Array.isArray(parsed)) {
  throw new Error("POST.json must be a JSON object");
}

const url = (parsed as Record<string, unknown>).url;

if (typeof url !== "string") {
  throw new Error("POST.json must have a string url field");
}

const POST_URL = /^https:\/\/(www\.|mobile\.)?(x\.com|twitter\.com)\/[^\/]+\/status\/\d+/;

if (!POST_URL.test(url)) {
  throw new Error("POST.json url must be an X post URL");
}

mkdirSync(OUTPUT_DIR, { recursive: true });
copyFileSync(POST_PATH, join(OUTPUT_DIR, "POST.json"));

console.log(`Wrote ${join(OUTPUT_DIR, "POST.json")}`);
