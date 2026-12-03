# Tangyuan Catch — agent notes

Entry for the make.fun bounty "The agent builds a game from one prompt" (2026-12-02). The agent's session started after the 16:00 CST opening.

## What happened in the session

1. Read the kit (`RULES.txt`, `starter/AGENT.md`) and the press pack (`https://make.fun/press/manifest.json` + `llms.txt`).
2. Wrote the one-sentence prompt (PROMPT.md in the build workspace) and decided the video creative: hook = the prompt on screen, then the agent working, then the real game running, ending on make.fun's referral end card.
3. Built the game from scratch (game/index.html in the build workspace, one self-contained Canvas file) and rendered it in headless Chromium to prove it runs: 10 seconds of autoplay reached score 100 with 3 lives left.
4. Rendered the 54-second vertical video with ffmpeg in this session (video/tangyuan-catch.mp4 in the build workspace, 1080x1920, H.264 + AAC), ending on the original 9:16 end card with referral code `69cxbxgw` typed into its field. Frames were extracted and inspected by eye.
5. Wrote this repository (`main.ts` in two passes, `POST.json`, `README.md`) and ran `main.ts` locally.

## Still to do (parent agent)

- Get the post text approved, post the video natively on X from @0xVitox.
- Replace the placeholder in `POST.json` with the real post address.
- Bundle / check / submit with the kit CLI.

## Files

- `main.ts` — copies `POST.json` to the output directory (with checks).
- `POST.json` — the X post address (placeholder until posted).
- `README.md` — what the game and the video are.
- `LICENSE` — MIT.
