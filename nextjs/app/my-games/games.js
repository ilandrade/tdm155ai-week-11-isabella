// My week 11 games. One entry per game, with its folder in app/my-games/<slug>/.
// inspiredBy credits the class games or mechanic cards it builds on (title, href, note).
const card = (n, slug, title, note) => ({ title: `${n} ${title}`, href: `/elements/mechanics/cards/${n}-${slug}`, note });

export const MY_GAMES = [
  {
    slug: "lane-dash",
    title: "Lane Dash",
    kind: "Solo",
    detail: "a solo three-lane runner. Jump, slide and switch lanes as the track speeds up, and finish missions to raise your multiplier.",
    inspiredBy: [
      { title: "My mechanics breakdown: Subway Surfers", href: "/my-work/01-game-mechanics-breakdown", note: "the endless-runner loop, missions and power-ups" },
      card("02", "core-loop", "Core loop", "dodge until you crash"),
      card("08", "real-time-pressure", "Real-time pressure", "the track never pauses"),
      card("11", "escalation", "Escalation", "the speed keeps climbing"),
      card("34", "movement-and-position", "Movement and position", "three lanes, jump or slide"),
      card("47", "quests-and-missions", "Quests and missions", "three missions raise the multiplier"),
      card("12", "chance", "Chance", "random magnets and shields"),
      card("50", "feedback", "Feedback", "chimes, shake and particles"),
    ],
  },
  {
    slug: "hot-potato-hum",
    title: "Hot Potato Hum",
    kind: "Group",
    detail: "a party game for 3–12 players and one phone. Do the prompt, pass it on, and don't be holding it when the hidden fuse runs out.",
    inspiredBy: [
      card("06", "timer-and-countdown", "Timer and countdown", "the fuse"),
      card("14", "hidden-information", "Hidden information", "nobody knows when it blows"),
      card("07", "turn-order", "Turn order", "the phone goes around the circle"),
      card("11", "escalation", "Escalation", "shorter fuses each round"),
      card("04", "lives-failure-and-retry", "Lives", "three hearts each"),
      card("24", "the-spect-actor", "The spect-actor", "the guessers drive the pace"),
      { title: "My mechanics breakdown: Uno", href: "/my-work/01-game-mechanics-breakdown", note: "turn order and a shuffled deck for the prompts" },
    ],
  },
];
