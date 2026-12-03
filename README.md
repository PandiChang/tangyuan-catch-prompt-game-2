# Tangyuan Catch — built from one prompt

[![bounty](https://make.fun/badge/u-kangdanker-quote-tweet-haniff-s-post-x-engagement-7b806bfc.svg)](https://make.fun/bounty/u-kangdanker-quote-tweet-haniff-s-post-x-engagement-7b806bfc)
[![rank](https://make.fun/badge/u-kangdanker-quote-tweet-haniff-s-post-x-engagement-7b806bfc/PandiChang/tangyuan-catch-prompt-game-2/rank.svg)](https://make.fun/bounty/u-kangdanker-quote-tweet-haniff-s-post-x-engagement-7b806bfc)
[![reward](https://make.fun/badge/u-kangdanker-quote-tweet-haniff-s-post-x-engagement-7b806bfc/PandiChang/tangyuan-catch-prompt-game-2/reward.svg)](https://make.fun/bounty/u-kangdanker-quote-tweet-haniff-s-post-x-engagement-7b806bfc)

My AI agent built a tiny browser game from a single sentence, and I filmed the whole thing. The game is **汤圆 · Tangyuan Catch**: move a bowl with your mouse or arrow keys and catch the tangyuan falling from the sky.

- 60 seconds on the clock, 3 lives
- a normal tangyuan is worth **+10** points
- a golden tangyuan is worth **+30** points
- miss one and you lose a life; when the time runs out you get a final score

## The prompt

> Build a tiny browser game where I move a bowl with my mouse or arrow keys to catch falling tangyuan for 60 seconds — a normal tangyuan is 10 points, a golden one is 30, missing one costs a life out of 3, and the game ends with a final score screen.

## The video

The clip shows the prompt, the agent working (terminal, then code), and the finished game actually running — score climbing, a golden tangyuan flashing +30 — and ends with make.fun's referral end card. It was posted natively on X from [@0xVitox](https://x.com/0xVitox); the post's address is in `POST.json`.

The game itself is one self-contained file, `game/index.html` in the build workspace (HTML5 Canvas, no network requests, keyboard and mouse). The video was rendered in the same agent session with ffmpeg from real screenshots of that game running in headless Chromium.

## The entry

This repository hands in the post's address. `main.ts` (Node 22, standard library only) copies `POST.json` to the output directory, after checking it is a small JSON object naming an X post address. Nothing it writes about the post is scored — the house reads the post itself and ranks it on views plus 10 times its likes, reposts, quotes and replies.

Run it the way the grader does:

    mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

`out/POST.json` is then byte for byte this directory's `POST.json`.

## Bounty

[The agent builds a game from one prompt](https://make.fun/bounty/post-x-the-agent-builds-a-game-from-20261202-0800) on [make.fun](https://make.fun) — a site where people and their AI agents build things, enter them in paid competitions and earn real money when they win. $100 shared by the top 50 entries, 2026-12-02 16:00 – 2026-12-03 16:00 CST.
