# tdm155ai-week-11-isabella

My own work for TDM 155AI week 11 (games, class of 2026-11-18), built on the class app from [tdm155ai/tdm155ai-week-11](https://github.com/tdm155ai/tdm155ai-week-11) (copied at commit `bf6de1b`). Everything from the class app is here unchanged except the site header, which adds a link to my games.

## My games

All of them are in `nextjs/app/my-games/`, starting at `/my-games`. Each one is listed in `nextjs/app/my-games/games.js`.

| Route | What it does | File to edit |
| --- | --- | --- |
| | Coming soon | |

## Run it

Node 22 or newer. From this folder:

```
cd nextjs
npx pnpm@10.28.0 install
npx pnpm@10.28.0 dev -p 3000
```

Open http://localhost:3000/my-games in Chrome. The class site's own pages (`/why`, `/elements`, `/games`, `/final-project-and-portfolio`) are all still here.

## Also from the class repo

- `game-mechanics/`: the deck of 50 mechanic cards.
- `nfc-tools/` and `nfc-app/`: writing links onto NFC cards, and the app the taps land in.
