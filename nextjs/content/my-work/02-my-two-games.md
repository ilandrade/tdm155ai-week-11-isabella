---
title: "My two games"
description: "Crimson Dash, a solo runner from Harvard Yard to Boston Common, and Mic Drop, a party game for one phone: how they play and the mechanics behind them."
---

I built two games this week. One is for playing alone and one is for a group. Each is its own small website, so anyone can play from a link on a laptop or a phone.

## Crimson Dash (solo)

[Play Crimson Dash](https://ilandrade.github.io/tdm155ai-week-11-isabella/crimson-dash/) · source in `sites/crimson-dash/`

You're late for your 9am. Run out of Harvard Yard, through Harvard Square, over the Charles on Weeks Bridge, down Comm Ave, across Boston Common and onto the Freedom Trail. After that it loops back through every stop, faster. Each stop has its own scenery and its own obstacles: tour groups in the Yard, scooters and buses in the Square, geese and a run club on the bridge, moving trucks on Comm Ave, snowbanks on the Common, trolleys on the Freedom Trail. Things on the ground get jumped, overhead things get slid under, and big blocks mean changing lanes. Coffee cups are the coins.

It comes from my [Subway Surfers breakdown](01-game-mechanics-breakdown.md). I kept what makes that game hard to put down and set it somewhere I know.

- **Core loop ([02](/elements/mechanics/cards/02-core-loop)):** dodge until you crash, then run again right away.
- **Real-time pressure and escalation ([08](/elements/mechanics/cards/08-real-time-pressure), [11](/elements/mechanics/cards/11-escalation)):** the speed climbs every second, and obstacles come closer together.
- **Movement and position ([34](/elements/mechanics/cards/34-movement-and-position)):** only three lanes and two moves.
- **Location play ([39](/elements/mechanics/cards/39-location-play)):** the route is real, so how far you got means something ("I made it to the Charles"). The page keeps a route map that fills in the farthest stop you've reached.
- **Missions and progression ([47](/elements/mechanics/cards/47-quests-and-missions), [48](/elements/mechanics/cards/48-levels-and-progression)):** three missions at a time, like "Cross the Charles" or "Grab 40 coffees". Finishing all three raises your score multiplier for good.
- **Chance ([12](/elements/mechanics/cards/12-chance)):** umbrellas (one free crash, because it's Boston) and coffee magnets turn up at random.
- **Feedback ([50](/elements/mechanics/cards/50-feedback)):** a "Now entering" banner at every stop, coffee chimes, a screen shake when you crash.

Every row of obstacles has at least one lane you can run straight through, so the game is never unfair, only fast.

## Mic Drop (group)

[Play Mic Drop](https://ilandrade.github.io/tdm155ai-week-11-isabella/mic-drop/) · source in `sites/mic-drop/`

A party game for 3 to 12 people and one phone, styled like a ballroom dance show: midnight blue and gold, a spinning mirror ball, judges' scorecards for the standings, and a burst of sequins when someone gets caught. It's musical chairs crossed with karaoke. The phone is the mic, and a beat plays while it goes around the circle. Whoever holds it does the card on screen:

- **Hum this:** a real song (52 of them, from "Dancing Queen" and "Boogie Wonderland" to "Espresso" and "Sweet Caroline"). Only the holder sees the title and hums it until someone names it.
- **Hum it:** a theme, like "a song from a Disney movie" or "a song you'd hear at Fenway". Real examples rotate under the card ("Let It Go", "Under the Sea", ...) for anyone who's stuck.
- **Sing it:** sing a line with a given word in it, with rotating real examples ("Girl on Fire", "Material Girl", ...).
- **Name three, act it, rhyme.**

When the group agrees it counts, they tap Pass and hand it left. At a random moment the record scratches and the music stops. Whoever is holding the mic loses a star. Lose three and you're out. The last player standing takes the mirror ball.

- **Timer with hidden information ([06](/elements/mechanics/cards/06-timer-and-countdown), [14](/elements/mechanics/cards/14-hidden-information)):** the song is the timer, and nobody knows how long it is. The beat sometimes drops out for half a bar and comes back, so everyone panics without knowing if it's really over.
- **Escalation ([11](/elements/mechanics/cards/11-escalation)):** every round the song gets shorter and the beat gets faster.
- **Turn order ([07](/elements/mechanics/cards/07-turn-order)):** the mic goes around the circle, like play goes around in Uno.
- **The draw ([32](/elements/mechanics/cards/32-deck-building-and-the-draw)):** prompts come from a shuffled deck, so none repeat until the deck runs out.
- **Lives ([04](/elements/mechanics/cards/04-lives-failure-and-retry)) and resource management ([27](/elements/mechanics/cards/27-resource-management)):** three stars each and one skip per game.
- **The spect-actor ([24](/elements/mechanics/cards/24-the-spect-actor)):** the people guessing matter as much as the person humming. Guessing fast gets the mic away from your friend, and sometimes toward you.

The music is made in the browser (drums and a bass line from the Web Audio API), so there are no song files.

## Remaking them

Each game is one HTML file, `sites/<game>/game.html`. The rules are at the top of its script: speeds, the route and its obstacles, and the missions for Crimson Dash; lives, skips, song lengths, tempo, the song list, and every prompt with its examples for Mic Drop. After changing one, run `sites/build.sh` to rebuild the standalone `index.html`.
