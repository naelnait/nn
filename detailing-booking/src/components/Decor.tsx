// Éléments décoratifs : code-barres de bon de travail, montant animé.
import { useEffect, useRef, useState } from 'react';
import { formatPrice } from '../lib/time';

/** Code-barres décoratif dérivé de la référence (stable pour un même RDV). */
export function Barcode({ seed }: { seed: string }) {
  const bars: number[] = [];
  for (const ch of seed.replace(/-/g, '')) {
    const v = parseInt(ch, 16) || 1;
    bars.push((v % 3) + 1, (v >> 2) + 1);
  }
  let x = 0;
  return (
    <svg className="barcode" viewBox={`0 0 ${bars.reduce((s, b) => s + b + 1, 0)} 24`} preserveAspectRatio="none" aria-hidden="true">
      {bars.map((b, i) => {
        const el = i % 2 === 0 ? <rect key={i} x={x} y={0} width={b} height={24} /> : null;
        x += b + 1;
        return el;
      })}
    </svg>
  );
}

/** Montant qui défile jusqu'à sa nouvelle valeur. */
export function AnimatedPrice({ cents }: { cents: number }) {
  const [shown, setShown] = useState(cents);
  const from = useRef(cents);
  useEffect(() => {
    const reduce = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (reduce || from.current === cents) { setShown(cents); from.current = cents; return; }
    const start = performance.now();
    const a = from.current;
    let raf = 0;
    const tick = (t: number) => {
      const k = Math.min(1, (t - start) / 450);
      const eased = 1 - Math.pow(1 - k, 3);
      setShown(Math.round((a + (cents - a) * eased) / 100) * 100);
      if (k < 1) raf = requestAnimationFrame(tick);
      else from.current = cents;
    };
    raf = requestAnimationFrame(tick);
    return () => { cancelAnimationFrame(raf); from.current = cents; };
  }, [cents]);
  return <span className="price-anim">{formatPrice(shown)}</span>;
}
