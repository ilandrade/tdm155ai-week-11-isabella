import Link from "next/link";
import { SiteFooter, SiteHeader } from "../components/Chrome.jsx";
import { MY_GAMES } from "./games.js";
import "../games/games.css";

export const metadata = { title: "My games" };

export default function MyGames() {
  return (
    <>
      <SiteHeader current="my-games" />
      <main id="main" className="game-shell">
        <nav className="breadcrumbs" aria-label="Breadcrumb"><Link href="/">Home</Link><span>/</span><span>My games</span></nav>
        <header className="game-heading">
          <p className="eyebrow">Games · my own set</p>
          <h1>My games</h1>
          <p className="lede">The mechanics I build this week, each with a page to play it from.</p>
        </header>
        {MY_GAMES.length ? (
          <ul className="game-notes">
            {MY_GAMES.map((g) => (
              <li key={g.slug}><Link href={`/my-games/${g.slug}`}>{g.title}</Link>: {g.detail}</li>
            ))}
          </ul>
        ) : (
          <p className="game-notes">No games yet. Coming soon.</p>
        )}
        <aside className="game-notes">
          <h2>Where the inspiration came from</h2>
          <p>This set builds on the TDM 155AI week 11 class app (games, 2026-11-18): the <Link href="/games">Building games</Link> section, the <Link href="/elements">Elements</Link> of a game, and the deck of 50 mechanic cards.</p>
        </aside>
      </main>
      <SiteFooter />
    </>
  );
}
