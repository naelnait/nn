// Véhicule 3D de la catégorie. `turn` : le client peut le faire pivoter (glisser, ou flèches du clavier).
import { useEffect, useRef, useState, type KeyboardEvent, type PointerEvent } from 'react';
import { vehicleLabel, vehicleSheet, vehicleStill } from '../lib/vehicles3d';

const FRAMES = 24, COLS = 6, ROWS = 4;
const wrap = (f: number) => ((f % FRAMES) + FRAMES) % FRAMES;

export function Vehicle3D({ category, turn }: { category: string | null; turn?: boolean }) {
  const still = vehicleStill(category);
  if (!category || !still) return null;
  return turn ? <Turntable key={category} category={category} still={still} /> : <div className="v3d"><img src={still} alt={vehicleLabel(category)} width={720} height={391} /></div>;
}

function Turntable({ category, still }: { category: string; still: string }) {
  const [frame, setFrame] = useState(0);
  const [ready, setReady] = useState(false);
  const drag = useRef<{ x: number; from: number } | null>(null);
  const intro = useRef(0);
  const sheet = vehicleSheet(category);

  // La vue fixe s'affiche d'abord ; la planche la remplace une fois décodée, avec un court pivot d'arrivée.
  useEffect(() => {
    if (!sheet) return;
    let live = true;
    const img = new Image();
    img.src = sheet;
    img.decode().then(() => {
      if (!live) return;
      setReady(true);
      if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
      const t0 = performance.now();
      const step = (t: number) => {
        const k = Math.min(1, (t - t0) / 900);
        setFrame(wrap(Math.round(-6 * (1 - k) ** 3)));
        if (k < 1) intro.current = requestAnimationFrame(step);
      };
      intro.current = requestAnimationFrame(step);
    }, () => {});
    return () => { live = false; cancelAnimationFrame(intro.current); };
  }, [sheet]);

  const down = (e: PointerEvent<HTMLDivElement>) => {
    cancelAnimationFrame(intro.current);
    e.currentTarget.setPointerCapture(e.pointerId);
    drag.current = { x: e.clientX, from: frame };
  };
  const move = (e: PointerEvent<HTMLDivElement>) => {
    if (drag.current) setFrame(wrap(drag.current.from - Math.round(((e.clientX - drag.current.x) / e.currentTarget.clientWidth) * FRAMES * 0.75)));
  };
  const up = () => { drag.current = null; };
  const key = (e: KeyboardEvent) => {
    const d = e.key === 'ArrowRight' || e.key === 'ArrowUp' ? 1 : e.key === 'ArrowLeft' || e.key === 'ArrowDown' ? -1 : 0;
    if (d) { e.preventDefault(); cancelAnimationFrame(intro.current); setFrame((f) => wrap(f + d)); }
  };
  const degrees = frame * (360 / FRAMES);
  return (
    <div className={`v3d turn${ready ? ' ready' : ''}`} role="slider" tabIndex={0} aria-label={`${vehicleLabel(category)}, vue à 360°`}
         aria-valuemin={0} aria-valuemax={345} aria-valuenow={degrees} aria-valuetext={`${degrees} degrés`}
         onPointerDown={down} onPointerMove={move} onPointerUp={up} onPointerCancel={up} onKeyDown={key}>
      <img src={still} alt="" width={720} height={391} draggable={false} />
      {ready && <span className="v3d-sheet" aria-hidden="true" style={{ backgroundImage: `url("${sheet}")`, backgroundPosition: `${((frame % COLS) / (COLS - 1)) * 100}% ${(Math.floor(frame / COLS) / (ROWS - 1)) * 100}%` }} />}
    </div>
  );
}
