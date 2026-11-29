import Link from "next/link";
import { SiteFooter, SiteHeader } from "../../components/Chrome.jsx";
import HotPotatoHum from "./HotPotatoHum.jsx";
import "../../games/games.css";
import "../my-games.css";

export const metadata = {
  title: "Hot Potato Hum",
  description: "A party game for one phone and a circle of friends: do the prompt, pass the phone, and don't be holding it when the hidden fuse runs out.",
};

// The page is a frame; the game is HotPotatoHum.jsx, and the rules and prompt deck are in rules.js.
export default function HotPotatoHumPage() {
  return (
    <>
      <SiteHeader current="my-games" />
      <main id="main" className="game-shell">
        <nav className="breadcrumbs" aria-label="Breadcrumb"><Link href="/">Home</Link><span>/</span><Link href="/my-games">My games</Link><span>/</span><span>Hot Potato Hum</span></nav>
        <header className="game-heading">
          <p className="eyebrow">Group game · 3–12 players · one phone</p>
          <h1>Hot Potato Hum</h1>
          <p className="lede">The phone is the bomb. Hum the song, name three things, or act it out until the group says it counts, then pass it left fast. Nobody knows when the fuse runs out. Whoever&apos;s holding it loses a life.</p>
        </header>
        <HotPotatoHum />
        <aside className="game-notes">
          <h2>How to play</h2>
          <p>Sit in a circle and type everyone&apos;s name in seating order. Each round, the starting player lights the fuse. Whoever holds the phone does the prompt on screen: <strong>Hum it</strong> until someone guesses the song, <strong>Name 3</strong>, <strong>Act it</strong> out with no sounds, or say three words that <strong>Rhyme</strong>. When the group agrees it counts, tap <em>Done, pass it!</em> and hand the phone to the left. Everyone gets one skip per game. When it explodes, the holder loses a heart. Lose three and you&apos;re out. The last player standing wins.</p>
          <p>The fuse is a random length that gets shorter every round. The ticking speeds up at random too, so it can&apos;t tell you exactly when the bomb will go off.</p>
          <h2>The mechanics</h2>
          <p><Link href="/elements/mechanics/cards/06-timer-and-countdown">Timer</Link> with <Link href="/elements/mechanics/cards/14-hidden-information">hidden information</Link> (nobody sees the fuse), <Link href="/elements/mechanics/cards/08-real-time-pressure">real-time pressure</Link>, <Link href="/elements/mechanics/cards/11-escalation">escalation</Link> (shorter fuses each round), <Link href="/elements/mechanics/cards/07-turn-order">turn order</Link> (the phone goes around the circle), <Link href="/elements/mechanics/cards/04-lives-failure-and-retry">lives</Link>, <Link href="/elements/mechanics/cards/32-deck-building-and-the-draw">the draw</Link> (a shuffled prompt deck), <Link href="/elements/mechanics/cards/27-resource-management">resource management</Link> (one skip, so spend it wisely), and <Link href="/elements/mechanics/cards/24-the-spect-actor">the spect-actor</Link> (the people guessing are part of the game too: guessing fast helps get the bomb away from the holder).</p>
          <h2>Remake it</h2>
          <p>The rules and every prompt are in <code>nextjs/app/my-games/hot-potato-hum/rules.js</code>. Add your own prompts (inside jokes work best), change the number of lives, or make the fuse crueller.</p>
        </aside>
      </main>
      <SiteFooter />
    </>
  );
}
