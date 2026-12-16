import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry = `THE 3-LINE PROOF SWAP — any product, 5 blanks, 60 seconds.

SUBJECT (pick 1; <5 words):
1) [FirstName], fewer [pain]? e.g. "Maya, fewer no-shows?"
2) [Company] + [trigger in 2 words]
3) Saw [trigger] — one idea
4) [Peer]'s [result] for [Company]?

EMAIL:
Hi [FirstName] — saw [trigger: launch/hire/post + date; never "noticed your company"]. That means [pain in their words: "reps re-typing orders at 11pm"]. [Peer: same size/industry] used [product] for [proof: number+time, e.g. 31% fewer no-shows in 6 weeks], by [mechanism, ~6 words].

Worth seeing how? Reply "send" for the 2-minute teardown — no call, no deck. "Not now" closes the loop.
— [Your name]
P.S. Wrong owner? Name who owns [pain]; I'll never bug you again.

FOLLOW-UP (day 3, new value — never "bumping"):
Subject: made this for [Company]
[FirstName], built you [1-page checklist/calculator/teardown]: how [peer] went [before] to [after]. Send it, or park till [next trigger]?

RULE: No trigger + no proof = don't send.`;

/* Cold Email Formula: The 3-Line Proof Swap (986 chars, under the 1000 cap). */
const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry, "utf8");
