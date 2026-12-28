// Véhicule 3D de la catégorie. `turn` : le client peut le faire pivoter (glisser, ou flèches du clavier).
import { useEffect, useRef, useState, type KeyboardEvent, type PointerEvent } from 'react';
import { calm } from '../lib/transition';
import { vehicleLabel, vehicleSheet, vehicleStill } from '../lib/vehicles3d';

const FRAMES = 48, COLS = 8, ROWS = 6; // comme dans scripts/pack_vehicles.py
const wrap = (f: number) => ((Math.round(f) % FRAMES) + FRAMES) % FRAMES;
/** Dernière catégorie présentée : le pivot d'arrivée ne se rejoue pas en revenant à cet écran. */
let introduced = '';

export function Vehicle3D({ category, turn }: { category: string | null; turn?: boolean }) {
  const still = vehicleStill(category);
  if (!category || !still) return null;
  return turn ? <Turntable key={category} category={category} still={still} /> : <div className="v3d"><img src={still} alt={vehicleLabel(category)} width={720} height={391} /></div>;
}

function Turntable({ category, still }: { category: string; still: string }) {
  const [frame, setFrame] = useState(0);
  const [ready, setReady] = useState(false);
  const sheet = vehicleSheet(category);
  // Position et cible en vues (fractions comprises) ; `tau` : inertie en ms
  const m = useRef({ pos: 0, target: 0, tau: 60, raf: 0, last: 0 });
  const drag = useRef<{ x: number; t: number; v: number } | null>(null);

  const run = () => {
    const s = m.current;
    if (s.raf) return;
    s.last = performance.now();
    const tick = (t: number) => {
      const dt = Math.min(50, Math.max(0, t - s.last)); s.last = t;
      s.pos += (s.target - s.pos) * (1 - Math.exp(-dt / (calm() ? 1 : s.tau)));
      const settled = Math.abs(s.target - s.pos) < 0.02;
      if (settled) s.pos = s.target;
      setFrame(wrap(s.pos));
      s.raf = settled ? 0 : requestAnimationFrame(tick);
    };
    s.raf = requestAnimationFrame(tick);
  };

  // La vue fixe s'affiche d'abord ; la planche la remplace une fois décodée, avec un pivot d'arrivée.
  useEffect(() => {
    if (!sheet) return;
    const s = m.current;
    let live = true;
    const img = new Image();
    img.src = sheet;
    img.decode().then(() => {
      if (!live) return;
      setReady(true);
      if (introduced === category || calm()) return;
      introduced = category;
      s.pos = -10; s.target = 0; s.tau = 260;
      setFrame(wrap(s.pos)); run();
    }, () => {});
    return () => { live = false; cancelAnimationFrame(s.raf); s.raf = 0; };
  }, [sheet, category]);

  const down = (e: PointerEvent<HTMLDivElement>) => {
    e.currentTarget.setPointerCapture(e.pointerId);
    m.current.target = m.current.pos; m.current.tau = 45; // le doigt arrête le mouvement en cours
    drag.current = { x: e.clientX, t: e.timeStamp, v: 0 };
  };
  const move = (e: PointerEvent<HTMLDivElement>) => {
    const d = drag.current;
    if (!d) return;
    const step = -((e.clientX - d.x) / e.currentTarget.clientWidth) * FRAMES * 0.75;
    const dt = Math.max(1, e.timeStamp - d.t);
    d.v = d.v * 0.6 + (step / dt) * 0.4; d.x = e.clientX; d.t = e.timeStamp;
    m.current.target += step; run();
  };
  // Relâché : le véhicule continue sur son élan, ralentit et s'arrête pile sur une vue
  const up = (e: PointerEvent<HTMLDivElement>) => {
    const d = drag.current, s = m.current;
    if (!d) return;
    drag.current = null;
    const thrown = e.timeStamp - d.t < 80 && !calm() ? Math.max(-20, Math.min(20, d.v * 260)) : 0;
    s.target = Math.round(s.target + thrown); s.tau = thrown ? 240 : 90; run();
  };
  const key = (e: KeyboardEvent) => {
    const d = e.key === 'ArrowRight' || e.key === 'ArrowUp' ? 2 : e.key === 'ArrowLeft' || e.key === 'ArrowDown' ? -2 : 0;
    if (d) { e.preventDefault(); m.current.target = Math.round(m.current.target) + d; m.current.tau = 90; run(); }
  };
  const degrees = frame * (360 / FRAMES);
  return (
    <div className={`v3d turn${ready ? ' ready' : ''}`} role="slider" tabIndex={0} aria-label={`${vehicleLabel(category)}, vue à 360°`}
         aria-valuemin={0} aria-valuemax={360 - 360 / FRAMES} aria-valuenow={degrees} aria-valuetext={`${Math.round(degrees)} degrés`}
         onPointerDown={down} onPointerMove={move} onPointerUp={up} onPointerCancel={up} onKeyDown={key}>
      <img src={still} alt="" width={720} height={391} draggable={false} />
      {ready && <span className="v3d-sheet" aria-hidden="true" style={{ backgroundImage: `url("${sheet}")`, backgroundPosition: `${((frame % COLS) / (COLS - 1)) * 100}% ${(Math.floor(frame / COLS) / (ROWS - 1)) * 100}%` }} />}
    </div>
  );
}
