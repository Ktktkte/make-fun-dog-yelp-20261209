// make.fun entry: A Dog's One-Line Yelp Review
// Writes one short, funny Yelp review written by a dog to $MAKEFUN_OUTPUT_DIR/entry.txt
// The review must be a single line, 1-200 characters, UTF-8, with a star rating.
import { writeFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// Resolve paths relative to this script file, never process.cwd().
const scriptDir = dirname(fileURLToPath(import.meta.url));
void scriptDir;

function buildReview(): string {
  // Subject: the vacuum. Dog logic: it roars, eats crumbs, chases me —
  // but it scared off the mailman, so the verdict flips to five stars.
  return (
    "The vacuum roars, eats my crumbs, and chases me under the couch " +
    "— but it also scared off the mailman, so five stars. ★★★★★"
  );
}

function main(): void {
  const outDir = process.env.MAKEFUN_OUTPUT_DIR;
  if (!outDir) {
    throw new Error("MAKEFUN_OUTPUT_DIR is not set");
  }

  const review = buildReview();
  if (review.length < 1 || review.length > 200) {
    throw new Error(`Review must be 1-200 chars, got ${review.length}`);
  }
  if (review.trim().length === 0 || review.includes("\n")) {
    throw new Error("Review must be a single non-empty line");
  }

  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), review + "\n", "utf8");
  console.log(`Wrote entry.txt (${review.length} chars)`);
}

main();
