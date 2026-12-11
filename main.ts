// Boost X entry (Node 22, standard library only): copy POSTS.json from the
// repository root to /output/POSTS.json and exit 0. The entry is the posts
// themselves: 4 quote posts from @Bad_Jim_Boss, each quoting a different
// @makefunai post, with make.fun and the play code in each post's own words.
// The house reads POSTS.json from the repository and the posts' counts from X.
// Nothing this program writes is scored.
// The 4 posts were made 2026-12-11 08:35-08:36 Taipei, each quoting a
// different pool post from the floor post 2130517402744131860 onward.
//
// Run locally:
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';

const BOT_DIR = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(OUTPUT_DIR, { recursive: true });
try {
  copyFileSync(join(BOT_DIR, 'POSTS.json'), join(OUTPUT_DIR, 'POSTS.json'));
} catch (err) {
  console.error(`POSTS.json could not be copied from ${BOT_DIR}: ${(err as Error).message}`);
  process.exit(1);
}
