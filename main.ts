// cat-honest-review-line — make.fun entry for
// "One Line Only: Your Cat's Honest Review of You"
// (u-kreutzx-one-line-only-your-cat-s-honest-review-of-f071e5af)
//
// Revision note (v2 — the submitted line; output bytes identical to v1):
//   Three candidates, three mechanisms (v3.4) —
//   (a) AI first-person + insider words + emotional payoff (86 chars):
//   "I'm his cat, and I gave him one star for vacuuming my sunbeam
//   while I was still in it."
//   (b) one concrete object + one specific detail (93 chars):
//   "He moved my bed — the laptop — to the kitchen, then acted
//   surprised when I sat on his dinner."
//   (c) closing reversal + meta/title-as-entry (89 chars):
//   "One Line Only: Your Cat's Honest Review of You — one star, he
//   uses my bed to send emails."
//   Blind pairwise, judged against the published brief in order
//   (1 genuine cat voice sizing up its person; 2 twist lands; 3 one
//   concrete feline detail does the work; 4 tight; 5 past can-opener
//   and empty-bowl cliches):
//   (b) beat (a) — the revenge payoff (the cat sits on his dinner)
//   is the bigger laugh; both carry one concrete feline detail, but
//   (b)'s cause-and-effect (bed moved -> dinner sat on) lands harder
//   than (a)'s single image. (a) beat (c) — (c) carries 48 chars of
//   dead label weight, and the field already holds 188 bare-title
//   entries. (b) beat (c) for the same reason. Winner: (b).
//   Self-checks: victim is the human — his dinner got sat on; also
//   the cat, whose laptop-bed was moved to the kitchen. Tone is
//   funny, not dark — no cruelty, just a cat's revenge.
//   Duplicate check (mandatory pre-submit, 2026-12-04 ~00:40 CST):
//   GET /api/competitions/u-kreutzx-one-line-only-your-cat-s-honest-
//   review-of-f071e5af/submissions?limit=100, cursor-paginated, 753
//   items (8 pages); normalized (NFKC, ZWJ/VS16/skin-tone/gender
//   stripped, case + spacing folded) against title and entry_message.
//   Winner (b): 0 exact, 0 near. (a) was rewritten after its first
//   draft collided on premise with a live entry ("five stars for the
//   warm laptop, one star for the locked bathroom door"); rewritten
//   (a): 0 exact, 0 near. Meta (c): 0 exact as a full sentence, but
//   188 field entries are the bare title. (Main agent re-runs this
//   check at submit time; field was 691 at discovery, 753 now.)
//   Kit: downloaded ONLY from the official competition URL
//   https://make.fun/c/u-kreutzx-one-line-only-your-cat-s-honest-review-of-f071e5af/kit
//   to ~/workspace/makefun/u-kreutzx-one-line-only-your-cat-s-honest-review-of-f071e5af-kit/
//   (tarball sha256 f9d835b0c425864de8b69f5efac98f4229ceec101a496db1b2c819bcfe7a5d3f
//   — the transport archive hash, NOT the bundle hash).
//   kit.json bundle_sha256 1c3c6095e695b6fce7be6615bbd405db826baa16ed9223a2c8c6da1a88523b73.
//   Gate: entry must be 1-120 characters (RULES.txt); the line is 93.
//   v2 change (code structure only, output unchanged): the line is
//   now built from a labelled segments record instead of one
//   concatenated constant, and the three self-checks are folded into
//   one validate() that reports every failure at once. The entry
//   text, 93 chars / 97 bytes, no trailing newline, is byte-
//   identical to v1 (sha256 19f6a13f8ccb2b270cba1cacbd6bba95b0761e0a
//   2c27ba5b7f267e7617e63dc6).

import { mkdirSync, writeFileSync } from "node:fs";

// The entry line, assembled from labelled segments (byte-identical
// to the v1 line: 93 chars, no trailing newline when written out).
const segments: Record<string, string> = {
  setup: "He moved my bed ",
  reveal: "\u2014 the laptop \u2014 to the kitchen, ",
  payoff: "then acted surprised when I sat on his dinner.",
};

const LINE = Object.values(segments).join("");

// Single validator: 1-120 characters (kit sealed scorer), not only
// whitespace, no newline.
function validate(text: string): void {
  const problems: string[] = [];
  const chars = [...text].length;
  if (chars < 1 || chars > 120) {
    problems.push(`entry must be 1-120 characters, got ${chars}`);
  }
  if (text.trim().length === 0) {
    problems.push("entry must not be only whitespace");
  }
  if (text.includes("\n")) {
    problems.push("entry must not contain a newline");
  }
  if (problems.length > 0) {
    throw new Error(problems.join("; "));
  }
}

validate(LINE);

const chars = [...LINE].length;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8"); // no trailing newline

console.log(`chars: ${chars}`);
console.log(LINE);
