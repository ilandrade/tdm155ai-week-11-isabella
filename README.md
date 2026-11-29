# tdm155ai-week-11-isabella

My own work for TDM 155AI week 11 (games, class of 2026-11-18), built on the class app from [tdm155ai/tdm155ai-week-11](https://github.com/tdm155ai/tdm155ai-week-11) (copied at commit `bf6de1b`). Everything from the class app is here unchanged except the site header, which adds a link to my work.

## My work

`/my-work` collects everything I make this week, written as Markdown in `nextjs/content/my-work/` (edit a file and refresh to see it):

- `/my-work`: what I did in class on November 18, step by step.
- `/my-work/01-game-mechanics-breakdown`: Subway Surfers, Mario Kart, Uno, and Just Dance broken into the class's mechanic cards, with a comparison table.
- `/my-work/02-my-two-games`: how Lane Dash and Hot Potato Hum work, and the mechanics each one is built from.

## My games

All of them are in `nextjs/app/my-games/`, starting at `/my-games`. Each one is listed in `nextjs/app/my-games/games.js`.

| Route | What it does | File to edit |
| --- | --- | --- |
| `/my-games/lane-dash` | **Lane Dash** (solo): a three-lane runner. Jump, slide and switch lanes as it speeds up. Missions raise your multiplier. Keyboard or swipe. | `lane-dash/rules.js` |
| `/my-games/hot-potato-hum` | **Hot Potato Hum** (group, 3–12 players, one phone): do the prompt, pass the phone, and don't be holding it when the hidden fuse runs out. | `hot-potato-hum/rules.js` |

## Run it

Node 22 or newer. From this folder:

```
cd nextjs
npx pnpm@10.28.0 install
npx pnpm@10.28.0 dev -p 3000
```

Open http://localhost:3000/my-work in Chrome. The class site's own pages (`/why`, `/elements`, `/games`, `/final-project-and-portfolio`) are all still here.

## Also from the class repo

- `game-mechanics/`: the deck of 50 mechanic cards.
- `nfc-tools/` and `nfc-app/`: writing links onto NFC cards, and the app the taps land in.
