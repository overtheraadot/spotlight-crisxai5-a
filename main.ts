// Spotlight @crisxai5 on X -- make.fun entry (spotlight-crisxai5-a).
//
// The bounty ranks a public X post by its likes + reposts + quotes
// after the deadline. The post is the entry: the spotlight picture
// (spotlight.png, made in this session) goes up on X from a public
// account with the post text the kit's RULES.txt asks for, and
// POST.json at this repository's root names that post's address.
//
// This program (Node 22, standard library only) does one thing: it
// copies POST.json from the repository to /output/POST.json, where
// the sealed gate reads it. The house reads the post and its counts
// from X itself; nothing written here about the post is scored.
//
// POST.json still holds the starter placeholder
// (https://x.com/<handle>/status/<id>). That is deliberate: no post
// exists yet, and a made-up address would be refused by the gate.
// Replace it with the real post's address -- from X's Share button,
// Copy link -- before this entry is submitted. Do not submit while
// the placeholder is in place.
//
// Run it the way the grader does:
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';

const BOT_DIR = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

function copyPostFile(): void {
  const source = join(BOT_DIR, 'POST.json');
  const target = join(OUTPUT_DIR, 'POST.json');
  mkdirSync(OUTPUT_DIR, { recursive: true });
  try {
    copyFileSync(source, target);
  } catch (err) {
    console.error(`could not copy POST.json from ${BOT_DIR}: ${(err as Error).message}`);
    process.exit(1);
  }
}

copyPostFile();
