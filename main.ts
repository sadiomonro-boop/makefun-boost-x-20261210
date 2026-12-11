import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const botDir = process.env.MAKEFUN_BOT_DIR ?? ".";
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

const posts = readFileSync(join(botDir, "POSTS.json"), "utf8");

// Fail loudly on a malformed list instead of copying garbage downstream.
const parsed = JSON.parse(posts) as unknown;
if (
  typeof parsed !== "object" ||
  parsed === null ||
  !Array.isArray((parsed as { posts?: unknown }).posts) ||
  (parsed as { posts: unknown[] }).posts.length < 1 ||
  (parsed as { posts: unknown[] }).posts.length > 4 ||
  !(parsed as { posts: unknown[] }).posts.every((p) => typeof p === "string")
) {
  throw new Error("POSTS.json must hold {\"posts\": [1..4 post URLs]}");
}

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "POSTS.json"), posts);
