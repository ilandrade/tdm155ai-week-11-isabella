# tdm155ai-week-11-isabella

My own work for TDM 155AI week 11 (games, class of 2026-11-18), built on the class app from [tdm155ai/tdm155ai-week-11](https://github.com/tdm155ai/tdm155ai-week-11) (copied at commit `bf6de1b`). Everything from the class app is here unchanged except the site header, which adds a link to my work.

## My work

`/my-work` collects everything I make this week, written as Markdown in `nextjs/content/my-work/` (edit a file and refresh to see it):

- `/my-work`: what I did in class on November 18, step by step.
- `/my-work/01-game-mechanics-breakdown`: Subway Surfers, Mario Kart, Uno, and Just Dance broken into the class's mechanic cards, with a comparison table.
- `/my-work/02-my-two-games`: how Crimson Dash and Mic Drop work, and the mechanics each one is built from.

## Process site and GitHub Pages

**[https://ilandrade.github.io/tdm155ai-week-11-isabella/](https://ilandrade.github.io/tdm155ai-week-11-isabella/)** explains how the two games went from the class mechanics breakdown to finished sites, how they're built, and how I use the class NFC card (it links to my portfolio) to share my work at meetings. It's `docs/index.html`, with screenshots in `docs/img/`. GitHub Pages serves the `docs/` folder on `main`.

## My games

Each game is its own standalone site in `sites/<game>/`: `game.html` is the page, and `sites/build.sh` wraps it into an `index.html` you can open directly (and copies it to `nextjs/public/sites/`, so the class app serves it too, and to `docs/` for GitHub Pages). The links below are public. `/my-games` in the class app lists them, from `nextjs/app/my-games/games.js`.

| Route | What it does | File to edit |
| --- | --- | --- |
| [Crimson Dash](https://ilandrade.github.io/tdm155ai-week-11-isabella/crimson-dash/) | **Solo** runner from Harvard Yard to Boston Common: dodge tour groups, scooters and buses, grab coffee, finish missions to raise your multiplier. Keyboard or swipe. | `sites/crimson-dash/game.html` |
| [Mic Drop](https://ilandrade.github.io/tdm155ai-week-11-isabella/mic-drop/) | **Group** party game, 3–12 players, one phone, ballroom-show style: hum a real song, sing, name three, act or rhyme, pass the mic, and don't be holding it when the music stops. | `sites/mic-drop/game.html` |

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
