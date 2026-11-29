import Link from "next/link";
import { SiteFooter, SiteHeader } from "../components/Chrome.jsx";
import { MY_GAMES } from "./games.js";
import "../games/games.css";
import "./my-games.css";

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
          <p className="lede">Two games I built this week, each its own site: one to play on your own, and one for a group with a single phone.</p>
        </header>
        {MY_GAMES.length ? (
          <ul className="my-game-list">
            {MY_GAMES.map((g) => (
              <li key={g.slug}>
                <p className="eyebrow">{g.kind}</p>
                <h2><a href={g.siteUrl} target="_blank" rel="noreferrer">{g.title}</a></h2>
                <p>{g.title} is {g.detail}</p>
                <p className="my-game-credits">Built from: {g.inspiredBy.map((c, i) => (
                  <span key={c.href + c.title}>{i ? ", " : ""}<Link href={c.href}>{c.title}</Link></span>
                ))}</p>
                <div className="my-game-actions">
                  <a className="game-button" href={g.siteUrl} target="_blank" rel="noreferrer">Play {g.title}</a>
                  <a className="game-button quiet" href={`/sites/${g.slug}/index.html`}>Open the local copy</a>
                </div>
              </li>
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
