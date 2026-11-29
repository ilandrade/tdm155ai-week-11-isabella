// Hot Potato Hum: the rules and the prompt deck. Change a number or add prompts and play again.

export const rules = {
  minPlayers: 3,
  maxPlayers: 12,
  lives: 3,
  skipsPerPlayer: 1,
  // The hidden fuse, in seconds: a random length between min and max.
  // Each round both shrink by shrinkPerRound, down to the floor (escalation).
  fuse: { min: 25, max: 45, shrinkPerRound: 3, floorMin: 8, floorMax: 18 },
};

export function fuseFor(round) {
  const { min, max, shrinkPerRound, floorMin, floorMax } = rules.fuse;
  const lo = Math.max(floorMin, min - shrinkPerRound * (round - 1));
  const hi = Math.max(floorMax, max - shrinkPerRound * (round - 1));
  return lo + Math.random() * (hi - lo);
}

// Four kinds of prompt. The holder does it out loud; the group decides when it counts, then the phone moves on.
export const KINDS = {
  hum: { label: "Hum it", how: "Hum until someone guesses the song. No words!" },
  name: { label: "Name 3", how: "Say three. No repeats from earlier in the game." },
  act: { label: "Act it", how: "Act it out, no sounds, until someone guesses." },
  rhyme: { label: "Rhyme", how: "Say three words that rhyme with it." },
};

export const PROMPTS = [
  // Hum it
  ["hum", "A song from a Disney movie"],
  ["hum", "Happy Birthday, but sad"],
  ["hum", "A Christmas song"],
  ["hum", "A song by Taylor Swift"],
  ["hum", "A TV show theme"],
  ["hum", "A song from a musical"],
  ["hum", "A national anthem"],
  ["hum", "A song everyone dances to at weddings"],
  ["hum", "A nursery rhyme"],
  ["hum", "A video game tune"],
  ["hum", "A song from the 2000s"],
  ["hum", "A movie theme with no words"],
  ["hum", "The last song you listened to"],
  ["hum", "A song with a famous dance"],
  ["hum", "Something by Beyoncé"],
  ["hum", "A song from a car commercial or ad"],
  // Name 3
  ["name", "Pizza toppings"],
  ["name", "Things in a backpack"],
  ["name", "Animals that live in the ocean"],
  ["name", "Harvard buildings"],
  ["name", "Breakfast foods"],
  ["name", "Things that are yellow"],
  ["name", "Superheroes"],
  ["name", "Board games"],
  ["name", "Countries in South America"],
  ["name", "Ice cream flavours"],
  ["name", "Things you find at the beach"],
  ["name", "Famous duos"],
  ["name", "Apps on your phone"],
  ["name", "Words that start with Z"],
  ["name", "Olympic sports"],
  ["name", "Things that are cold"],
  ["name", "Cartoon characters"],
  ["name", "Musical instruments"],
  ["name", "Things you say to a dog"],
  ["name", "Excuses for being late"],
  // Act it
  ["act", "A penguin"],
  ["act", "Brushing your teeth"],
  ["act", "Riding a roller coaster"],
  ["act", "A cat that sees a cucumber"],
  ["act", "Taking a selfie"],
  ["act", "A chef on a cooking show"],
  ["act", "Stepping on a Lego"],
  ["act", "A robot running out of battery"],
  ["act", "Parallel parking"],
  ["act", "A T. rex making a bed"],
  ["act", "Walking a very big dog"],
  ["act", "Opening a gift you don't like"],
  ["act", "A flamingo"],
  ["act", "Surfing"],
  // Rhyme
  ["rhyme", "Cake"],
  ["rhyme", "Light"],
  ["rhyme", "Bear"],
  ["rhyme", "Snow"],
  ["rhyme", "Phone"],
  ["rhyme", "Game"],
  ["rhyme", "Bee"],
  ["rhyme", "Boat"],
  ["rhyme", "Hum"],
  ["rhyme", "Star"],
  ["rhyme", "Spoon"],
  ["rhyme", "Dance"],
];

// Draw from a shuffled deck so nothing repeats until every prompt has come up.
export function makeDeck() {
  const deck = PROMPTS.map(([kind, text]) => ({ kind, text }));
  for (let i = deck.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [deck[i], deck[j]] = [deck[j], deck[i]];
  }
  return deck;
}
