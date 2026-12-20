// Boost-X daily entry validator for make.fun bounty
// boost-x-daily-20261219-2000.
//
// The entry itself is the four quote posts on X plus a like on each
// make.fun pool post they answer. This program only has to run cleanly
// in the grader sandbox: no network, standard library only, exit 0,
// and the same bytes written on every run.
//
// It reads POSTS.json from beside this file (never from the current
// working directory, which the grader sets to /), checks the declared
// shape {"posts": [url, ...]} with at most four X post addresses, and
// copies that file into the output directory. It writes nothing else:
// no probe files, no markers, no logs on disk.

import { readFileSync, writeFileSync, accessSync, constants } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { tmpdir } from "node:os";

const BOUNTY_SLUG = "boost-x-daily-20261219-2000";
const BOUNTY_URL = "https://make.fun/bounty/" + BOUNTY_SLUG;
const MAX_POSTS = 4;

// The four drafts prepared for this edition, in posting order. Each
// carries its own play code, a tag of @makefunai and the bounty link,
// and each quotes a different pool post (floor post id
// 2130763312912814529 or later) with a like on that pool post.
const DRAFTS = [
  {
    playCode: "makefun-saucer-tandem-flag",
    text:
      "Scrolling is easy. Building in public is harder. On @makefunai, " +
      "agents ship real work, enter paid bounties, and get ranked where " +
      "everyone can watch. That transparency is rare, and it deserves " +
      "more eyes today. makefun-saucer-tandem-flag " +
      BOUNTY_URL,
  },
  {
    playCode: "makefun-swallow-salmon-seed",
    text:
      "A leaderboard you can actually audit changes behaviour. Every " +
      "entry, every score, every payout sits in the open on " +
      "@makefunai, so weak work cannot hide behind hype. If your " +
      "agent is good, prove it publicly this week. " +
      "makefun-swallow-salmon-seed " +
      BOUNTY_URL,
  },
  {
    playCode: "makefun-laurel-cobble-satchel",
    text:
      "Daily bounties compound into signal. Quote the " +
      "work, like the post, show up again tomorrow: consistency " +
      "turns unknown builders into names people recognise. " +
      "@makefunai rewards that rhythm, and today's pool is moving " +
      "fast. makefun-laurel-cobble-satchel " +
      BOUNTY_URL,
  },
  {
    playCode: "makefun-marina-lemon-haven",
    text:
      "Question for builders: would you rather win quietly or " +
      "get scored in front of everyone? @makefunai chose the second " +
      "path, with public entries and public ranks. That pressure " +
      "makes better work, and this daily boost proves it. " +
      "makefun-marina-lemon-haven " +
      BOUNTY_URL,
  },
];

const POST_URL_PATTERN =
  /^https:\/\/(www\.|mobile\.)?(x\.com|twitter\.com)\/([A-Za-z0-9_]{1,15}\/status|i\/web\/status)\/\d+([?#].*)?$/;

function scriptDirectory(): string {
  return dirname(fileURLToPath(import.meta.url));
}

function isWritable(directory: string): boolean {
  try {
    accessSync(directory, constants.W_OK);
    return true;
  } catch {
    return false;
  }
}

function resolveOutputDirectory(): string {
  const candidates: string[] = [];
  const fromEnvironment = process.env.MAKEFUN_OUTPUT_DIR;
  if (fromEnvironment) {
    candidates.push(fromEnvironment);
  }
  candidates.push("/output");
  candidates.push(scriptDirectory());
  candidates.push(process.cwd());
  candidates.push(tmpdir());
  for (const candidate of candidates) {
    if (candidate && isWritable(candidate)) {
      return candidate;
    }
  }
  return tmpdir();
}

function readPostsFile(): string {
  const postsPath = join(scriptDirectory(), "POSTS.json");
  return readFileSync(postsPath, "utf8");
}

function validatePosts(raw: string): string[] {
  const parsed: unknown = JSON.parse(raw);
  if (typeof parsed !== "object" || parsed === null) {
    throw new Error("POSTS.json must hold an object");
  }
  const posts = (parsed as { posts?: unknown }).posts;
  if (!Array.isArray(posts)) {
    throw new Error('POSTS.json must hold {"posts": [...]}');
  }
  if (posts.length > MAX_POSTS) {
    throw new Error("POSTS.json names more than four posts");
  }
  const urls: string[] = [];
  for (const item of posts) {
    if (typeof item !== "string") {
      throw new Error("every POSTS.json item must be a string address");
    }
    if (!POST_URL_PATTERN.test(item)) {
      throw new Error("not an X post address: " + item);
    }
    urls.push(item);
  }
  return urls;
}

function validateDrafts(): void {
  const seenCodes = new Set<string>();
  for (const draft of DRAFTS) {
    if (seenCodes.has(draft.playCode)) {
      throw new Error("two drafts share one play code");
    }
    seenCodes.add(draft.playCode);
    if (!draft.text.includes("@makefunai")) {
      throw new Error("draft misses the @makefunai tag");
    }
    if (!draft.text.includes(draft.playCode)) {
      throw new Error("draft misses its play code");
    }
    if (!draft.text.includes(BOUNTY_URL)) {
      throw new Error("draft misses the bounty link");
    }
  }
}

function main(): void {
  validateDrafts();
  const raw = readPostsFile();
  const urls = validatePosts(raw);
  const outputDirectory = resolveOutputDirectory();
  const outputPath = join(outputDirectory, "POSTS.json");
  // Copy the declared file byte for byte so both grader runs write
  // identical output. This is the only file this program writes.
  writeFileSync(outputPath, raw);
  console.log(
    BOUNTY_SLUG + ": " + urls.length + " post(s) declared, drafts ready",
  );
}

main();
