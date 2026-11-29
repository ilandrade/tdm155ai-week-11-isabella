import Link from "next/link";
import { SiteFooter, SiteHeader } from "../../components/Chrome.jsx";
import LaneDash from "./LaneDash.jsx";
import "../../games/games.css";
import "../my-games.css";

export const metadata = {
  title: "Lane Dash",
  description: "A solo three-lane runner: jump, slide and switch lanes as the track speeds up, and finish missions to raise your multiplier.",
};

// The page is a frame; the game is LaneDash.jsx, and every number that shapes it is in rules.js.
export default function LaneDashPage() {
  return (
    <>
      <SiteHeader current="my-games" />
      <main id="main" className="game-shell">
        <nav className="breadcrumbs" aria-label="Breadcrumb"><Link href="/">Home</Link><span>/</span><Link href="/my-games">My games</Link><span>/</span><span>Lane Dash</span></nav>
        <header className="game-heading">
          <p className="eyebrow">Solo game · real-time pressure, escalation, missions</p>
          <h1>Lane Dash</h1>
          <p className="lede">Three lanes, and the track never stops. Jump the cyan hurdles, slide under the yellow bars, and change lanes around the pink walls. It speeds up until you crash. The only question is how far you get.</p>
        </header>
        <LaneDash />
        <aside className="game-notes">
          <h2>How it plays</h2>
          <p><strong>Score</strong> is metres run plus ten per coin, times your multiplier. <strong>Missions:</strong> three are active at a time. Finish all three, across as many runs as you need, and your multiplier goes up by one for good (it&apos;s saved in this browser). <strong>Power-ups</strong> turn up at random: M is a magnet that pulls coins in for 8 seconds, and S is a shield that takes one hit.</p>
          <p>One lane in every row is always clear if you run straight, so no run is ever impossible. It just gets faster.</p>
          <h2>The mechanics</h2>
          <p>I built it from my <Link href="/my-work/01-game-mechanics-breakdown">mechanics breakdown</Link> of endless runners: <Link href="/elements/mechanics/cards/02-core-loop">core loop</Link> (dodge until you crash), <Link href="/elements/mechanics/cards/08-real-time-pressure">real-time pressure</Link> and <Link href="/elements/mechanics/cards/11-escalation">escalation</Link> (the speed keeps climbing), <Link href="/elements/mechanics/cards/34-movement-and-position">movement and position</Link> (only three lanes and two moves), <Link href="/elements/mechanics/cards/04-lives-failure-and-retry">failure and retry</Link> (one hit ends a run, and the next one starts instantly), <Link href="/elements/mechanics/cards/47-quests-and-missions">missions</Link> and <Link href="/elements/mechanics/cards/48-levels-and-progression">progression</Link> (the multiplier), <Link href="/elements/mechanics/cards/12-chance">chance</Link> (power-ups), and <Link href="/elements/mechanics/cards/50-feedback">feedback</Link> (coin chimes, screen shake, particles).</p>
          <h2>Remake it</h2>
          <p>Every number is in <code>nextjs/app/my-games/lane-dash/rules.js</code>: the starting speed, how fast it speeds up, jump length, how often power-ups appear, and the mission list. Try more lanes, a slower start, or your own missions.</p>
        </aside>
      </main>
      <SiteFooter />
    </>
  );
}
