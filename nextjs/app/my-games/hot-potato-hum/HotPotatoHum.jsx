"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { KINDS, fuseFor, makeDeck, rules } from "./rules.js";

// Web Audio for the tick and the boom, so there are no sound files.
function makeAudio() {
  let ctx = null;
  const get = () => (ctx = ctx || new (window.AudioContext || window.webkitAudioContext)());
  return {
    unlock() { try { get().resume(); } catch {} },
    tick(high) {
      try {
        const c = get();
        const osc = c.createOscillator();
        const gain = c.createGain();
        const now = c.currentTime;
        osc.type = "square";
        osc.frequency.value = high ? 1500 : 1100;
        gain.gain.setValueAtTime(0.06, now);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.05);
        osc.connect(gain).connect(c.destination);
        osc.start(now);
        osc.stop(now + 0.05);
      } catch {}
    },
    boom() {
      try {
        const c = get();
        const length = c.sampleRate * 1.2;
        const buffer = c.createBuffer(1, length, c.sampleRate);
        const data = buffer.getChannelData(0);
        for (let i = 0; i < length; i += 1) data[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / length, 2.5);
        const src = c.createBufferSource();
        const filter = c.createBiquadFilter();
        const gain = c.createGain();
        filter.type = "lowpass";
        filter.frequency.value = 900;
        gain.gain.value = 0.9;
        src.buffer = buffer;
        src.connect(filter).connect(gain).connect(c.destination);
        src.start();
      } catch {}
    },
  };
}

export default function HotPotatoHum() {
  const [phase, setPhase] = useState("setup"); // setup | ready | live | boom | winner
  const [names, setNames] = useState(["", "", ""]);
  const [players, setPlayers] = useState([]); // { name, lives, skips, passes }
  const [holder, setHolder] = useState(0);
  const [round, setRound] = useState(1);
  const [prompt, setPrompt] = useState(null);
  const [passes, setPasses] = useState(0);
  const [loser, setLoser] = useState(null);
  const [error, setError] = useState("");
  const [muted, setMuted] = useState(false);

  const deckRef = useRef([]);
  const fuseRef = useRef(0);
  const startRef = useRef(0);
  const audioRef = useRef(null);
  const mutedRef = useRef(false);

  useEffect(() => { audioRef.current = makeAudio(); }, []);
  useEffect(() => { mutedRef.current = muted; }, [muted]);

  const draw = useCallback(() => {
    if (!deckRef.current.length) deckRef.current = makeDeck();
    return deckRef.current.pop();
  }, []);

  const nextAlive = useCallback((list, from) => {
    for (let step = 1; step <= list.length; step += 1) {
      const i = (from + step) % list.length;
      if (list[i].lives > 0) return i;
    }
    return from;
  }, []);

  function startGame() {
    const clean = names.map((n) => n.trim()).filter(Boolean);
    if (clean.length < rules.minPlayers) return setError(`You need at least ${rules.minPlayers} players.`);
    if (new Set(clean.map((n) => n.toLowerCase())).size !== clean.length) return setError("Two players have the same name.");
    setError("");
    deckRef.current = makeDeck();
    setPlayers(clean.map((name) => ({ name, lives: rules.lives, skips: rules.skipsPerPlayer, passes: 0 })));
    setHolder(Math.floor(Math.random() * clean.length));
    setRound(1);
    setPhase("ready");
  }

  function lightFuse() {
    audioRef.current?.unlock();
    fuseRef.current = fuseFor(round) * 1000;
    startRef.current = performance.now();
    setPasses(0);
    setLoser(null);
    setPrompt(draw());
    setPhase("live");
  }

  // The tick: steady, with random bursts of fast ticking, so the sound can't tell you exactly when it goes off.
  useEffect(() => {
    if (phase !== "live") return undefined;
    let timer = 0;
    let fast = 0;
    const tick = () => {
      const elapsed = performance.now() - startRef.current;
      if (elapsed >= fuseRef.current) {
        if (!mutedRef.current) audioRef.current?.boom();
        try { navigator.vibrate?.([300, 80, 300]); } catch {}
        setPhase("boom");
        return;
      }
      if (fast <= 0 && Math.random() < 0.06) fast = 6 + Math.floor(Math.random() * 10);
      const late = elapsed / fuseRef.current > 0.75 && Math.random() < 0.5;
      const quick = fast > 0 || late;
      if (fast > 0) fast -= 1;
      if (!mutedRef.current) audioRef.current?.tick(quick);
      timer = setTimeout(tick, quick ? 160 : 420);
    };
    timer = setTimeout(tick, 420);
    return () => clearTimeout(timer);
  }, [phase]);

  // When it goes off, whoever is holding the phone loses a life.
  useEffect(() => {
    if (phase !== "boom") return;
    const updated = players.map((p, i) => (i === holder ? { ...p, lives: p.lives - 1 } : p));
    setPlayers(updated);
    setLoser({ name: updated[holder].name, out: updated[holder].lives === 0 });
    // Runs once per explosion; players and holder are read as they were when it went off.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [phase]);

  function pass() {
    setPlayers((list) => list.map((p, i) => (i === holder ? { ...p, passes: p.passes + 1 } : p)));
    setHolder((h) => nextAlive(players, h));
    setPasses((n) => n + 1);
    setPrompt(draw());
  }

  function skip() {
    if (players[holder].skips <= 0) return;
    setPlayers((list) => list.map((p, i) => (i === holder ? { ...p, skips: p.skips - 1 } : p)));
    setPrompt(draw());
  }

  function nextRound() {
    const alive = players.filter((p) => p.lives > 0);
    if (alive.length <= 1) return setPhase("winner");
    setHolder((h) => nextAlive(players, h));
    setRound((r) => r + 1);
    setPhase("ready");
  }

  function rematch() {
    setNames(players.map((p) => p.name));
    setPhase("setup");
  }

  const hearts = (n) => "♥".repeat(Math.max(0, n)) + "♡".repeat(Math.max(0, rules.lives - n));
  const standings = (
    <ul className="hph-standings">
      {players.map((p, i) => (
        <li key={p.name} className={`${p.lives === 0 ? "out" : ""} ${i === holder && phase !== "winner" ? "holder" : ""}`}>
          <span>{p.name}</span><span className="hph-hearts" aria-label={`${p.lives} lives`}>{hearts(p.lives)}</span>
        </li>
      ))}
    </ul>
  );

  return (
    <div className={`game-board hph hph-${phase}`}>
      {phase === "setup" && (
        <div className="hph-panel">
          <p className="eyebrow">Group · {rules.minPlayers}–{rules.maxPlayers} players · one phone</p>
          <h2>Who's playing?</h2>
          <p className="game-message">Sit in a circle. The phone goes around clockwise, in this order.</p>
          <div className="hph-names">
            {names.map((name, i) => (
              <div key={i} className="hph-name-row">
                <input
                  value={name}
                  placeholder={`Player ${i + 1}`}
                  maxLength={18}
                  aria-label={`Player ${i + 1} name`}
                  onChange={(e) => setNames((list) => list.map((n, j) => (j === i ? e.target.value : n)))}
                />
                {names.length > rules.minPlayers && (
                  <button type="button" className="hph-remove" aria-label={`Remove player ${i + 1}`} onClick={() => setNames((list) => list.filter((_, j) => j !== i))}>×</button>
                )}
              </div>
            ))}
          </div>
          {names.length < rules.maxPlayers && (
            <button type="button" className="game-button quiet" onClick={() => setNames((list) => [...list, ""])}>+ Add player</button>
          )}
          {error && <p className="hph-error">{error}</p>}
          <button type="button" className="game-button hph-big" onClick={startGame}>Start</button>
        </div>
      )}

      {phase === "ready" && (
        <div className="hph-panel">
          <p className="eyebrow">Round {round}</p>
          <h2>{players[holder].name} starts</h2>
          <p className="game-message">The fuse is hidden, and it gets shorter every round. Do your prompt, then pass the phone left as fast as you can.</p>
          {standings}
          <button type="button" className="game-button hph-big" onClick={lightFuse}>Light the fuse</button>
        </div>
      )}

      {phase === "live" && prompt && (
        <div className="hph-live">
          <div className="hph-potato" aria-hidden="true">💣</div>
          <p className="hph-turn">{players[holder].name}</p>
          <div className={`hph-card kind-${prompt.kind}`}>
            <p className="hph-kind">{KINDS[prompt.kind].label}</p>
            <p className="hph-prompt">{prompt.text}</p>
            <p className="hph-how">{KINDS[prompt.kind].how}</p>
          </div>
          <button type="button" className="game-button hph-pass" onClick={pass}>Done, pass it! →</button>
          <button type="button" className="game-button quiet" disabled={players[holder].skips <= 0} onClick={skip}>
            Skip prompt ({players[holder].skips} left)
          </button>
          <p className="game-message">Passes this round: {passes}</p>
        </div>
      )}

      {phase === "boom" && loser && (
        <div className="hph-panel">
          <div className="hph-explosion" aria-hidden="true">💥</div>
          <h2>BOOM!</h2>
          <p className="hph-loser">{loser.name} {loser.out ? "is out!" : "loses a life."}</p>
          {standings}
          <button type="button" className="game-button hph-big" onClick={nextRound}>
            {players.filter((p) => p.lives > 0).length <= 1 ? "See the winner" : "Next round"}
          </button>
        </div>
      )}

      {phase === "winner" && (
        <div className="hph-panel">
          <div className="hph-explosion" aria-hidden="true">🏆</div>
          <p className="eyebrow">After {round} rounds</p>
          <h2>{players.find((p) => p.lives > 0)?.name} wins!</h2>
          <p className="game-message">Most passes: {[...players].sort((a, b) => b.passes - a.passes)[0].name} ({[...players].sort((a, b) => b.passes - a.passes)[0].passes})</p>
          {standings}
          <div className="game-actions">
            <button type="button" className="game-button" onClick={rematch}>Play again</button>
          </div>
        </div>
      )}

      <button type="button" className="game-button quiet hph-mute" onClick={() => setMuted((m) => !m)}>{muted ? "Sound off" : "Sound on"}</button>
    </div>
  );
}
