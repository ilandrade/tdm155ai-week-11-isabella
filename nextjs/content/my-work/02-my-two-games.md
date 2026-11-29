---
title: "My two games"
description: "Lane Dash, a solo runner, and Hot Potato Hum, a party game for one phone: how they play and the mechanics behind them."
---

I built two games this week. One is for playing alone and one is for a group. Both run in the browser, so anyone can play them from a link, on a laptop or a phone.

## Lane Dash (solo)

[Play Lane Dash](/my-games/lane-dash)

An endless runner on three lanes. Cyan hurdles have to be jumped. Yellow bars have to be slid under. Pink walls block the whole lane, so you have to change lanes. The track keeps speeding up until you crash.

It comes straight from my [Subway Surfers breakdown](01-game-mechanics-breakdown.md). I kept the parts that make that game hard to put down and dropped the rest (no shop, no characters).

- **Core loop ([02](/elements/mechanics/cards/02-core-loop)):** dodge until you crash, then run again right away.
- **Real-time pressure and escalation ([08](/elements/mechanics/cards/08-real-time-pressure), [11](/elements/mechanics/cards/11-escalation)):** the speed climbs every second and obstacles come closer together.
- **Movement and position ([34](/elements/mechanics/cards/34-movement-and-position)):** only three lanes and two moves, so every choice is quick.
- **Missions and progression ([47](/elements/mechanics/cards/47-quests-and-missions), [48](/elements/mechanics/cards/48-levels-and-progression)):** three missions at a time, like "Jump 15 times" or "Dodge 20 walls". Finishing all three raises your score multiplier for good. This gives you a reason to play one more run even after a bad one.
- **Chance ([12](/elements/mechanics/cards/12-chance)):** magnets and shields turn up at random.
- **Feedback ([50](/elements/mechanics/cards/50-feedback)):** coin chimes, a screen shake when you crash, and particles.

One design rule I added: every row has at least one lane you can get through by running straight. So the game is never unfair, only fast.

## Hot Potato Hum (group)

[Play Hot Potato Hum](/my-games/hot-potato-hum)

A party game for 3 to 12 people with one phone. The phone is a bomb with a hidden fuse. Whoever holds it does the prompt on screen: hum a song until someone guesses it, name three things, act something out, or say three rhymes. When the group agrees it counts, they pass the phone left. When it explodes, the holder loses a heart. The last player with hearts wins.

- **Timer with hidden information ([06](/elements/mechanics/cards/06-timer-and-countdown), [14](/elements/mechanics/cards/14-hidden-information)):** nobody can see the fuse. The ticking speeds up at random, so you can't tell exactly when it will blow.
- **Escalation ([11](/elements/mechanics/cards/11-escalation)):** the fuse gets shorter every round.
- **Turn order ([07](/elements/mechanics/cards/07-turn-order)):** the phone goes around the circle, like play goes around in Uno.
- **The draw ([32](/elements/mechanics/cards/32-deck-building-and-the-draw)):** prompts come from a shuffled deck, so none repeat until the deck runs out.
- **Lives ([04](/elements/mechanics/cards/04-lives-failure-and-retry)) and resource management ([27](/elements/mechanics/cards/27-resource-management)):** three hearts each and one skip per game.
- **The spect-actor ([24](/elements/mechanics/cards/24-the-spect-actor)):** the people guessing matter as much as the person humming. Guessing fast gets the bomb away from your friend, and sometimes toward you.

The fun is mostly social. The phone only keeps time and hands out prompts. The group judges, laughs, and panics.

## Remaking them

Each game keeps its rules in one file, `rules.js`, in its folder under `nextjs/app/my-games/`. For Lane Dash that's the speeds, jump length, power-up chance, and the mission list. For Hot Potato Hum it's the lives, skips, fuse lengths, and every prompt. Changing a number there changes the game.
