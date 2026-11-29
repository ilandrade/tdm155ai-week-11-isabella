"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { OBSTACLES, POWER_UPS, gapFor, makeRow, missionById, pickMissions, rules, scoreFor } from "./rules.js";

// The track is drawn on a canvas 360 x 600 (scaled to the screen); the menus are React on top of it.
const W = 360;
const H = 600;
const LANE_W = 100;
const LEFT = (W - LANE_W * rules.lanes) / 2;
const PLAYER_Y = 500;
const PLAYER_R = 20;
const laneX = (lane) => LEFT + LANE_W * lane + LANE_W / 2;
const SAVE_KEY = "laneDash.v1";

function loadSave() {
  const fresh = { best: 0, multiplier: 1, missions: pickMissions(), done: [] };
  try {
    const saved = JSON.parse(localStorage.getItem(SAVE_KEY) || "null");
    if (saved && Array.isArray(saved.missions) && saved.missions.every(missionById)) return { ...fresh, ...saved };
  } catch {}
  return fresh;
}

function writeSave(save) {
  try { localStorage.setItem(SAVE_KEY, JSON.stringify(save)); } catch {}
}

// Tiny sound effects from the Web Audio API, no files.
function makeSound() {
  let ctx = null;
  return (kind, muted) => {
    if (muted) return;
    try {
      ctx = ctx || new (window.AudioContext || window.webkitAudioContext)();
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      const now = ctx.currentTime;
      const tones = {
        coin: [1320, 1760, 0.08, "square", 0.05],
        jump: [380, 640, 0.14, "triangle", 0.12],
        slide: [300, 160, 0.14, "sawtooth", 0.06],
        power: [520, 1040, 0.3, "triangle", 0.12],
        mission: [660, 1320, 0.4, "square", 0.08],
        crash: [180, 40, 0.5, "sawtooth", 0.2],
      }[kind];
      const [from, to, length, type, volume] = tones;
      osc.type = type;
      osc.frequency.setValueAtTime(from, now);
      osc.frequency.exponentialRampToValueAtTime(to, now + length);
      gain.gain.setValueAtTime(volume, now);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + length);
      osc.connect(gain).connect(ctx.destination);
      osc.start(now);
      osc.stop(now + length);
    } catch {}
  };
}

function newRun() {
  return {
    t: 0, speed: rules.startSpeed, distance: 0, untilRow: 200,
    lane: 1, x: laneX(1), jump: 0, slide: 0, lastSwitch: -1,
    rows: [], coins: [], powerUps: [], particles: [], popups: [],
    magnet: 0, shield: 0, shake: 0, dead: 0,
    stats: { coins: 0, jumps: 0, slides: 0, metres: 0, walls: 0, magnets: 0, saves: 0, close: 0, switches: 0, score: 0 },
  };
}

export default function LaneDash() {
  const canvasRef = useRef(null);
  const runRef = useRef(null);
  const saveRef = useRef(null);
  const mutedRef = useRef(false);
  const soundRef = useRef(null);
  const [phase, setPhase] = useState("ready"); // ready | playing | over
  const [save, setSave] = useState(null);
  const [result, setResult] = useState(null);
  const [muted, setMuted] = useState(false);

  useEffect(() => {
    const loaded = loadSave();
    saveRef.current = loaded;
    setSave(loaded);
    soundRef.current = makeSound();
  }, []);

  useEffect(() => { mutedRef.current = muted; }, [muted]);

  const play = useCallback((kind) => soundRef.current?.(kind, mutedRef.current), []);

  const start = useCallback(() => {
    runRef.current = newRun();
    setResult(null);
    setPhase("playing");
  }, []);

  // Input: keyboard and swipes both call act().
  const act = useCallback((move) => {
    const run = runRef.current;
    if (!run || run.dead) return;
    if (move === "left" && run.lane > 0) { run.lane -= 1; run.stats.switches += 1; run.lastSwitch = run.t; }
    if (move === "right" && run.lane < rules.lanes - 1) { run.lane += 1; run.stats.switches += 1; run.lastSwitch = run.t; }
    if (move === "jump" && run.jump <= 0) { run.jump = rules.jumpTime; run.slide = 0; run.stats.jumps += 1; play("jump"); }
    if (move === "slide" && run.slide <= 0) { run.slide = rules.slideTime; run.jump = 0; run.stats.slides += 1; play("slide"); }
  }, [play]);

  useEffect(() => {
    function onKey(event) {
      const key = event.key.toLowerCase();
      if (phase !== "playing") {
        if ((key === " " || key === "enter") && save) { event.preventDefault(); start(); }
        return;
      }
      const move = { arrowleft: "left", a: "left", arrowright: "right", d: "right", arrowup: "jump", w: "jump", " ": "jump", arrowdown: "slide", s: "slide" }[key];
      if (move) { event.preventDefault(); act(move); }
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [act, phase, save, start]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    let startX = 0;
    let startY = 0;
    let tracking = false;
    const down = (e) => { tracking = true; startX = e.clientX; startY = e.clientY; };
    const up = (e) => {
      if (!tracking) return;
      tracking = false;
      const dx = e.clientX - startX;
      const dy = e.clientY - startY;
      if (Math.max(Math.abs(dx), Math.abs(dy)) < 24) return act("jump"); // a tap jumps
      if (Math.abs(dx) > Math.abs(dy)) act(dx < 0 ? "left" : "right");
      else act(dy < 0 ? "jump" : "slide");
    };
    canvas.addEventListener("pointerdown", down);
    window.addEventListener("pointerup", up);
    return () => { canvas.removeEventListener("pointerdown", down); window.removeEventListener("pointerup", up); };
  }, [act]);

  // Missions: check the active three against this run's stats.
  const checkMissions = useCallback((run) => {
    const current = saveRef.current;
    let changed = false;
    for (const id of current.missions) {
      const m = missionById(id);
      if (!current.done.includes(id) && run.stats[m.stat] >= m.goal) {
        current.done = [...current.done, id];
        run.popups.push({ text: `Mission done: ${m.text}`, life: 2.2, y: 160 });
        play("mission");
        changed = true;
      }
    }
    if (changed) writeSave(current);
  }, [play]);

  const endRun = useCallback((run) => {
    const current = saveRef.current;
    const score = run.stats.score;
    let levelled = false;
    const next = { ...current, best: Math.max(current.best, score) };
    if (next.missions.every((id) => next.done.includes(id))) {
      next.multiplier += 1;
      next.missions = pickMissions(next.missions);
      next.done = [];
      levelled = true;
    }
    writeSave(next);
    saveRef.current = next;
    setSave(next);
    setResult({ score, metres: Math.floor(run.stats.metres), coins: run.stats.coins, newBest: score > current.best, levelled, stats: run.stats, missions: current.missions, done: current.done });
    setPhase("over");
  }, []);

  // The game loop.
  useEffect(() => {
    if (phase !== "playing") return undefined;
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = W * dpr;
    canvas.height = H * dpr;
    let frame = 0;
    let last = performance.now();

    function step(dt) {
      const run = runRef.current;
      const mult = saveRef.current.multiplier;
      if (run.dead) {
        run.dead += dt;
        run.shake = Math.max(0, run.shake - dt);
        run.particles.forEach((p) => { p.x += p.vx * dt; p.y += p.vy * dt; p.life -= dt; });
        if (run.dead > 0.9) { endRun(run); return false; }
        return true;
      }
      run.t += dt;
      run.speed = Math.min(rules.maxSpeed, run.speed + rules.speedUp * dt);
      const move = run.speed * dt;
      run.distance += move;
      run.stats.metres = run.distance * rules.metresPerPixel;
      run.jump = Math.max(0, run.jump - dt);
      run.slide = Math.max(0, run.slide - dt);
      run.magnet = Math.max(0, run.magnet - dt);
      run.shake = Math.max(0, run.shake - dt);
      const targetX = laneX(run.lane);
      const laneStep = (LANE_W / rules.laneSwitchTime) * dt;
      run.x += Math.sign(targetX - run.x) * Math.min(Math.abs(targetX - run.x), laneStep);
      const playerLane = Math.round((run.x - LEFT - LANE_W / 2) / LANE_W);

      // New rows come in at the top.
      run.untilRow -= move;
      if (run.untilRow <= 0) {
        const row = makeRow(run.speed);
        for (const o of row.obstacles) run.rows.push({ ...o, y: -40, length: OBSTACLES[o.kind].length, threat: false });
        for (const c of row.coins) run.coins.push({ lane: c.lane, x: laneX(c.lane), y: -40 + c.offset, taken: false });
        if (row.powerUp) run.powerUps.push({ ...row.powerUp, y: -260 });
        run.untilRow = gapFor(run.speed);
      }

      // Obstacles: move, then check the player.
      for (const o of run.rows) {
        o.y += move;
        const top = o.y - o.length;
        if (o.lane === playerLane && top < PLAYER_Y && o.y > PLAYER_Y - 260) o.threat = true;
        const overlaps = o.lane === playerLane && top < PLAYER_Y + PLAYER_R - 4 && o.y > PLAYER_Y - PLAYER_R + 4;
        if (overlaps && !o.cleared) {
          const pass = OBSTACLES[o.kind].pass;
          const safe = (pass === "jump" && run.jump > 0.08) || (pass === "slide" && run.slide > 0.05);
          if (safe) {
            o.cleared = true;
          } else if (run.shield > 0) {
            run.shield -= 1;
            run.stats.saves += 1;
            o.gone = true;
            run.shake = 0.25;
            run.popups.push({ text: "Shield!", life: 1, y: PLAYER_Y - 60 });
            play("power");
          } else {
            run.dead = 0.0001;
            run.shake = 0.45;
            play("crash");
            for (let i = 0; i < 24; i += 1) {
              const a = Math.random() * Math.PI * 2;
              const s = 80 + Math.random() * 220;
              run.particles.push({ x: run.x, y: PLAYER_Y, vx: Math.cos(a) * s, vy: Math.sin(a) * s, life: 0.8, color: "#ff9bc9" });
            }
            return true;
          }
        }
        if (!o.counted && top > PLAYER_Y + PLAYER_R) {
          o.counted = true;
          if (o.threat && !o.gone) {
            if (o.kind === "wall") run.stats.walls += 1;
            else if (o.cleared) run.stats.close += 1;
          }
        }
      }
      run.rows = run.rows.filter((o) => !o.gone && o.y - o.length < H + 40);

      // Coins and the magnet.
      for (const c of run.coins) {
        c.y += move;
        if (c.taken) continue;
        const dx = run.x - c.x;
        const dy = PLAYER_Y - c.y;
        if (run.magnet > 0 && Math.abs(dy) < 260) { c.x += dx * Math.min(1, dt * 9); c.y += dy * Math.min(1, dt * 9); }
        if (Math.hypot(run.x - c.x, PLAYER_Y - c.y) < PLAYER_R + 10 && run.jump < rules.jumpTime * 0.85) {
          c.taken = true;
          run.stats.coins += 1;
          play("coin");
          for (let i = 0; i < 5; i += 1) run.particles.push({ x: c.x, y: c.y, vx: (Math.random() - 0.5) * 160, vy: -60 - Math.random() * 120, life: 0.4, color: "#ffd166" });
        }
      }
      run.coins = run.coins.filter((c) => !c.taken && c.y < H + 20);

      for (const p of run.powerUps) {
        p.y += move;
        if (!p.taken && p.lane === playerLane && Math.abs(p.y - PLAYER_Y) < PLAYER_R + 14) {
          p.taken = true;
          if (p.kind === "magnet") { run.magnet = rules.magnetTime; run.stats.magnets += 1; }
          else run.shield = Math.min(rules.shieldHits, run.shield + 1);
          run.popups.push({ text: `${POWER_UPS[p.kind].label}: ${POWER_UPS[p.kind].note}`, life: 1.4, y: PLAYER_Y - 70 });
          play("power");
        }
      }
      run.powerUps = run.powerUps.filter((p) => !p.taken && p.y < H + 30);

      run.particles.forEach((p) => { p.x += p.vx * dt; p.y += p.vy * dt; p.life -= dt; });
      run.particles = run.particles.filter((p) => p.life > 0);
      run.popups.forEach((p) => { p.life -= dt; p.y -= 20 * dt; });
      run.popups = run.popups.filter((p) => p.life > 0);

      run.stats.score = scoreFor(run.stats.metres, run.stats.coins, mult);
      checkMissions(run);
      return true;
    }

    function draw() {
      const run = runRef.current;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const shake = run.shake > 0 ? run.shake * 18 : 0;
      ctx.save();
      ctx.translate((Math.random() - 0.5) * shake, (Math.random() - 0.5) * shake);

      // Track.
      ctx.fillStyle = "#140f22";
      ctx.fillRect(-20, -20, W + 40, H + 40);
      for (let i = 0; i < rules.lanes; i += 1) {
        ctx.fillStyle = i % 2 ? "#1c1530" : "#191229";
        ctx.fillRect(LEFT + i * LANE_W, 0, LANE_W, H);
      }
      ctx.strokeStyle = "#3a2b4d";
      ctx.lineWidth = 2;
      ctx.setLineDash([22, 26]);
      ctx.lineDashOffset = -(run.distance % 48);
      for (let i = 1; i < rules.lanes; i += 1) {
        ctx.beginPath();
        ctx.moveTo(LEFT + i * LANE_W, 0);
        ctx.lineTo(LEFT + i * LANE_W, H);
        ctx.stroke();
      }
      ctx.setLineDash([]);
      ctx.fillStyle = "#65f5d2";
      ctx.fillRect(LEFT - 4, 0, 3, H);
      ctx.fillRect(LEFT + LANE_W * rules.lanes + 1, 0, 3, H);

      // Coins.
      for (const c of run.coins) {
        const wobble = Math.abs(Math.sin(run.t * 6 + c.y * 0.02));
        ctx.fillStyle = "#ffd166";
        ctx.beginPath();
        ctx.ellipse(c.x, c.y, 9 * (0.45 + wobble * 0.55), 9, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = "#b8860b";
        ctx.fillRect(c.x - 1, c.y - 4, 2, 8);
      }

      // Power-ups.
      for (const p of run.powerUps) {
        const x = laneX(p.lane);
        const pulse = 1 + Math.sin(run.t * 8) * 0.08;
        ctx.save();
        ctx.translate(x, p.y);
        ctx.scale(pulse, pulse);
        ctx.fillStyle = p.kind === "magnet" ? "#ff6b6b" : "#65f5d2";
        ctx.beginPath();
        ctx.arc(0, 0, 16, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = "#140f22";
        ctx.font = "800 16px Inter, system-ui, sans-serif";
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillText(p.kind === "magnet" ? "M" : "S", 0, 1);
        ctx.restore();
      }

      // Obstacles.
      for (const o of run.rows) {
        const x = LEFT + o.lane * LANE_W + 10;
        const w = LANE_W - 20;
        const top = o.y - o.length;
        if (o.kind === "hurdle") {
          ctx.fillStyle = "#65f5d2";
          ctx.fillRect(x, top + 8, w, 10);
          ctx.fillRect(x + 4, top, 6, o.length);
          ctx.fillRect(x + w - 10, top, 6, o.length);
        } else if (o.kind === "bar") {
          ctx.fillStyle = "#ffd166";
          ctx.fillRect(x - 6, top, w + 12, o.length);
          ctx.fillStyle = "#140f22";
          for (let s = 0; s < w + 12; s += 18) ctx.fillRect(x - 6 + s, top, 8, o.length);
          ctx.fillStyle = "rgba(255,209,102,.5)";
          ctx.font = "700 11px Inter, system-ui, sans-serif";
          ctx.textAlign = "center";
          ctx.fillText("▼ DUCK ▼", x + w / 2, top - 8);
        } else {
          const grad = ctx.createLinearGradient(0, top, 0, o.y);
          grad.addColorStop(0, "#7d2e68");
          grad.addColorStop(1, "#ff5fa2");
          ctx.fillStyle = grad;
          ctx.beginPath();
          ctx.roundRect(x, top, w, o.length, 10);
          ctx.fill();
          ctx.fillStyle = "rgba(20,15,34,.35)";
          for (let s = top + 18; s < o.y - 14; s += 34) ctx.fillRect(x + 12, s, w - 24, 14);
        }
      }

      // The runner: grows in a jump, flattens in a slide.
      const air = run.jump > 0 ? Math.sin((1 - run.jump / rules.jumpTime) * Math.PI) : 0;
      const scale = 1 + air * 0.45;
      ctx.fillStyle = "rgba(0,0,0,.4)";
      ctx.beginPath();
      ctx.ellipse(run.x, PLAYER_Y + PLAYER_R * 0.8, PLAYER_R * (1 - air * 0.3), 6, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.save();
      ctx.translate(run.x, PLAYER_Y - air * 26);
      if (run.slide > 0) ctx.scale(1.3, 0.5);
      else ctx.scale(scale, scale);
      if (!run.dead) {
        ctx.fillStyle = "#ff9bc9";
        ctx.beginPath();
        ctx.roundRect(-PLAYER_R, -PLAYER_R, PLAYER_R * 2, PLAYER_R * 2, 9);
        ctx.fill();
        ctx.fillStyle = "#2a0d24";
        ctx.fillRect(-9, -8, 5, 7);
        ctx.fillRect(4, -8, 5, 7);
        if (run.shield > 0) {
          ctx.strokeStyle = "#65f5d2";
          ctx.lineWidth = 3;
          ctx.beginPath();
          ctx.arc(0, 0, PLAYER_R + 8, 0, Math.PI * 2);
          ctx.stroke();
        }
      }
      ctx.restore();

      for (const p of run.particles) {
        ctx.globalAlpha = Math.max(0, p.life * 2);
        ctx.fillStyle = p.color;
        ctx.fillRect(p.x - 3, p.y - 3, 6, 6);
      }
      ctx.globalAlpha = 1;
      ctx.restore();

      // HUD.
      ctx.fillStyle = "rgba(20,15,34,.78)";
      ctx.fillRect(0, 0, W, 44);
      ctx.textBaseline = "middle";
      ctx.font = "800 20px Inter, system-ui, sans-serif";
      ctx.textAlign = "left";
      ctx.fillStyle = "#fff5eb";
      ctx.fillText(run.stats.score.toLocaleString(), 14, 22);
      ctx.font = "700 13px Inter, system-ui, sans-serif";
      ctx.fillStyle = "#ffd166";
      ctx.textAlign = "center";
      ctx.fillText(`● ${run.stats.coins}`, W / 2, 22);
      ctx.textAlign = "right";
      ctx.fillStyle = "#ff9bc9";
      ctx.fillText(`x${saveRef.current.multiplier}  ${Math.floor(run.stats.metres)} m`, W - 14, 22);
      if (run.magnet > 0) {
        ctx.fillStyle = "#ff6b6b";
        ctx.fillRect(0, 44, W * (run.magnet / rules.magnetTime), 3);
      }
      ctx.textAlign = "center";
      for (const p of run.popups) {
        ctx.globalAlpha = Math.min(1, p.life * 2);
        ctx.font = "800 15px Inter, system-ui, sans-serif";
        ctx.fillStyle = "#fff5eb";
        ctx.fillText(p.text, W / 2, p.y);
      }
      ctx.globalAlpha = 1;
    }

    function loop(now) {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      const going = step(dt);
      draw();
      if (going) frame = requestAnimationFrame(loop);
    }
    frame = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(frame);
  }, [phase, checkMissions, endRun, play]);

  const missionList = (ids, done, stats) => (
    <ul className="dash-missions">
      {ids.map((id) => {
        const m = missionById(id);
        const finished = done.includes(id);
        const progress = stats ? Math.min(m.goal, Math.floor(stats[m.stat] || 0)) : null;
        return (
          <li key={id} className={finished ? "done" : ""}>
            <span>{finished ? "✓" : "○"}</span> {m.text}
            {!finished && progress !== null && <em> ({progress}/{m.goal})</em>}
          </li>
        );
      })}
    </ul>
  );

  return (
    <div className="game-board dash">
      <div className="dash-stage">
        <canvas ref={canvasRef} className="dash-canvas" width={W} height={H} aria-label="Lane Dash track" />
        {phase !== "playing" && save && (
          <div className="dash-overlay">
            {phase === "ready" ? (
              <>
                <p className="eyebrow">Solo · endless runner</p>
                <h2>Lane Dash</h2>
                <p className="dash-best">Best {save.best.toLocaleString()} · Multiplier x{save.multiplier}</p>
                <h3>Missions</h3>
                {missionList(save.missions, save.done)}
                <button type="button" className="game-button" onClick={start}>Run (space)</button>
              </>
            ) : (
              <>
                <p className="eyebrow">{result.newBest ? "New best!" : "Crashed"}</p>
                <h2>{result.score.toLocaleString()}</h2>
                <p className="dash-best">{result.metres} m · {result.coins} coins · best {save.best.toLocaleString()}</p>
                {result.levelled && <p className="dash-level">All three missions done: multiplier is now x{save.multiplier}!</p>}
                <h3>{result.levelled ? "Last set" : "Missions"}</h3>
                {missionList(result.missions, result.done, result.stats)}
                <button type="button" className="game-button" onClick={start}>Run again (space)</button>
              </>
            )}
          </div>
        )}
      </div>
      <div className="dash-controls" aria-label="Touch controls">
        <button type="button" onClick={() => act("left")} aria-label="Left">←</button>
        <button type="button" onClick={() => act("jump")} aria-label="Jump">↑</button>
        <button type="button" onClick={() => act("slide")} aria-label="Slide">↓</button>
        <button type="button" onClick={() => act("right")} aria-label="Right">→</button>
      </div>
      <p className="game-message">Arrows or WASD: ← → change lanes, ↑ jump, ↓ slide. On a phone, swipe or use the buttons.</p>
      <button type="button" className="game-button quiet" onClick={() => setMuted((m) => !m)}>{muted ? "Sound off" : "Sound on"}</button>
    </div>
  );
}
