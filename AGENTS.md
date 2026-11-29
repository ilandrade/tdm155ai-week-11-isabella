# tdm155ai-week-11-isabella: notes for agents

Isabella's own copy of the TDM 155AI week 11 class app (from tdm155ai/tdm155ai-week-11), with her games added. Read `README.md`.

- Her written work (notes, analyses) is Markdown in `nextjs/content/my-work/`, one numbered file per piece, logged in its README table. Her games are standalone sites in `sites/<game>/game.html` (run `sites/build.sh` after editing to rebuild `index.html` and the copies in `nextjs/public/sites/` and `docs/`), published on GitHub Pages from `docs/` (the process site is `docs/index.html`). Each game is listed in `nextjs/app/my-games/games.js` with `inspiredBy` credits back to the class games or mechanic cards it builds on; keep those credits.
- Leave the class app's files as they are unless she asks; build on them (`app/games/`, `lib/games/`, `game-mechanics/cards/`).
- Use pnpm (`npx pnpm@10.28.0` if pnpm isn't installed). Run one dev server, on port 3000.
- Never commit keys (`.env*`), media (`_media/` is gitignored), or `nfc-tools/card-passwords.json`.
- `nextjs/AGENTS.md` and `nextjs/CLAUDE.md` describe the class app.
