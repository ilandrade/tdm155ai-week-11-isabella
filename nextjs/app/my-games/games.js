// My week 11 games. Each one is its own standalone site in sites/<slug>/ at the repo root
// (game.html is the page, build.sh wraps it as index.html and copies it to public/sites/<slug>/).
// siteUrl is the public GitHub Pages copy (docs/<slug>/). inspiredBy credits the mechanic cards it builds on.
const card = (n, slug, title, note) => ({ title: `${n} ${title}`, href: `/elements/mechanics/cards/${n}-${slug}`, note });

export const MY_GAMES = [
  {
    slug: "crimson-dash",
    title: "Crimson Dash",
    kind: "Solo",
    detail: "a solo runner. You're late for your 9am: sprint from Harvard Yard through the Square, over the Charles and down Comm Ave to Boston Common, dodging tour groups, scooters and buses and grabbing coffee.",
    siteUrl: "https://ilandrade.github.io/tdm155ai-week-11-isabella/crimson-dash/",
    inspiredBy: [
      { title: "My mechanics breakdown: Subway Surfers", href: "/my-work/01-game-mechanics-breakdown", note: "the endless-runner loop, missions and power-ups" },
      card("02", "core-loop", "Core loop", "dodge until you crash"),
      card("08", "real-time-pressure", "Real-time pressure", "the track never pauses"),
      card("11", "escalation", "Escalation", "the speed keeps climbing"),
      card("34", "movement-and-position", "Movement and position", "three lanes, jump or slide"),
      card("39", "location-play", "Location play", "a real route through Cambridge and Boston"),
      card("47", "quests-and-missions", "Quests and missions", "three missions raise the multiplier"),
      card("12", "chance", "Chance", "random umbrellas and coffee magnets"),
      card("50", "feedback", "Feedback", "chimes, shake, and a banner at every stop"),
    ],
  },
  {
    slug: "mic-drop",
    title: "Mic Drop",
    kind: "Group",
    detail: "a party game for 3–12 players and one phone. The phone is the mic: do the prompt (hum, sing, name three, act, rhyme), pass it left, and don't be holding it when the music cuts out.",
    siteUrl: "https://ilandrade.github.io/tdm155ai-week-11-isabella/mic-drop/",
    inspiredBy: [
      card("06", "timer-and-countdown", "Timer and countdown", "the song is the timer"),
      card("14", "hidden-information", "Hidden information", "nobody knows when it cuts"),
      card("07", "turn-order", "Turn order", "the mic goes around the circle"),
      card("11", "escalation", "Escalation", "shorter songs, faster beats"),
      card("04", "lives-failure-and-retry", "Lives", "three stars each"),
      card("24", "the-spect-actor", "The spect-actor", "the guessers drive the pace"),
      { title: "My mechanics breakdown: Uno", href: "/my-work/01-game-mechanics-breakdown", note: "turn order and a shuffled deck for the prompts" },
    ],
  },
];
