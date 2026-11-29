// Lane Dash: everything that makes the game, in one place. Change a number and play again.

export const rules = {
  lanes: 3,
  startSpeed: 300, // pixels per second at the start of a run
  speedUp: 9, // pixels per second added every second (escalation)
  maxSpeed: 820,
  jumpTime: 0.62, // seconds in the air
  slideTime: 0.62, // seconds sliding
  laneSwitchTime: 0.11, // seconds to move one lane
  rowGap: [260, 420], // distance between obstacle rows, shrinks as speed grows
  coinValue: 10,
  metresPerPixel: 0.05,
  powerUpChance: 0.07, // chance a row carries a power-up
  magnetTime: 8, // seconds
  shieldHits: 1,
};

// Obstacles. "pass" says how you get past one without changing lanes.
export const OBSTACLES = {
  hurdle: { pass: "jump", length: 26, label: "Hurdle: jump it" },
  bar: { pass: "slide", length: 26, label: "Low bar: slide under" },
  wall: { pass: null, length: 190, label: "Wall: change lanes" },
};

export const POWER_UPS = {
  magnet: { label: "Magnet", note: "pulls coins to you" },
  shield: { label: "Shield", note: "takes one hit" },
};

// The mission pool. Three are active at a time; finish all three to raise your multiplier for good.
// stat is what the run counts; goal is how many it needs in a single run.
export const MISSIONS = [
  { id: "coins-40", stat: "coins", goal: 40, text: "Collect 40 coins in one run" },
  { id: "coins-120", stat: "coins", goal: 120, text: "Collect 120 coins in one run" },
  { id: "jumps-15", stat: "jumps", goal: 15, text: "Jump 15 times" },
  { id: "slides-12", stat: "slides", goal: 12, text: "Slide 12 times" },
  { id: "metres-500", stat: "metres", goal: 500, text: "Run 500 m" },
  { id: "metres-1500", stat: "metres", goal: 1500, text: "Run 1500 m" },
  { id: "walls-20", stat: "walls", goal: 20, text: "Dodge 20 walls" },
  { id: "magnet-1", stat: "magnets", goal: 1, text: "Grab a magnet" },
  { id: "shield-save", stat: "saves", goal: 1, text: "Get saved by a shield" },
  { id: "close-10", stat: "close", goal: 10, text: "Make 10 close calls" },
  { id: "switch-60", stat: "switches", goal: 60, text: "Change lanes 60 times" },
  { id: "score-3000", stat: "score", goal: 3000, text: "Score 3000 in one run" },
];

export function pickMissions(exclude = [], count = 3) {
  const pool = MISSIONS.filter((m) => !exclude.includes(m.id));
  const picked = [];
  while (picked.length < count && pool.length) {
    picked.push(pool.splice(Math.floor(Math.random() * pool.length), 1)[0].id);
  }
  return picked;
}

export function missionById(id) {
  return MISSIONS.find((m) => m.id === id);
}

// One row of the track. At least one lane is always passable by running straight,
// so a run is never impossible, only fast.
export function makeRow(speed) {
  const lanes = Array.from({ length: rules.lanes }, (_, i) => i);
  const freeLane = lanes[Math.floor(Math.random() * lanes.length)];
  const hard = Math.min(1, (speed - rules.startSpeed) / (rules.maxSpeed - rules.startSpeed));
  const obstacles = [];
  for (const lane of lanes) {
    if (lane === freeLane) continue;
    if (Math.random() < 0.35 - hard * 0.2) continue; // emptier early on
    const roll = Math.random();
    const kind = roll < 0.38 ? "hurdle" : roll < 0.7 ? "bar" : "wall";
    obstacles.push({ lane, kind });
  }
  // Coins: a line down the free lane, or an arc over a hurdle.
  const coins = [];
  const coinLane = Math.random() < 0.7 ? freeLane : lanes[Math.floor(Math.random() * lanes.length)];
  const hasWall = obstacles.some((o) => o.lane === coinLane && o.kind === "wall");
  if (!hasWall) for (let i = 0; i < 5; i += 1) coins.push({ lane: coinLane, offset: -60 - i * 34 });
  let powerUp = null;
  if (Math.random() < rules.powerUpChance) {
    powerUp = { lane: freeLane, kind: Math.random() < 0.5 ? "magnet" : "shield" };
  }
  return { obstacles, coins, powerUp };
}

export function gapFor(speed) {
  const [far, near] = [rules.rowGap[1], rules.rowGap[0]];
  const t = Math.min(1, (speed - rules.startSpeed) / (rules.maxSpeed - rules.startSpeed));
  return far - (far - near) * t + Math.random() * 60;
}

export function scoreFor(metres, coins, multiplier) {
  return Math.floor((metres + coins * rules.coinValue) * multiplier);
}
