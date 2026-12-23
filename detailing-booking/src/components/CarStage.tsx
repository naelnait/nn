// Photo de la voiture en haut d'écran, avec fondu quand le modèle change.
import { useEffect, useRef, useState } from 'react';

interface Props {
  src: string | null;
  label?: string;
  sub?: string;
  size?: 'lg' | 'sm';
  dark?: boolean;
}

export function CarStage({ src, label, sub, size = 'lg', dark }: Props) {
  const [layers, setLayers] = useState<{ src: string; id: number }[]>(src ? [{ src, id: 0 }] : []);
  const counter = useRef(1);
  useEffect(() => {
    if (!src) return;
    setLayers((l) => (l.length && l[l.length - 1].src === src ? l : [...l.slice(-1), { src, id: counter.current++ }]));
  }, [src]);
  if (!layers.length) return null;
  return (
    <figure className={`car-stage ${size}${dark ? ' dark' : ''}`}>
      <div className="car-stage-frame">
        {layers.map((l, i) => (
          <img key={l.id} src={l.src} alt={label ?? ''} className={i === layers.length - 1 ? 'in' : 'out'}
               onAnimationEnd={() => i < layers.length - 1 && setLayers((x) => x.filter((y) => y.id !== l.id))} />
        ))}
        <span className="car-stage-floor" aria-hidden="true" />
      </div>
      {(label || sub) && (
        <figcaption>
          {label && <strong>{label}</strong>}
          {sub && <span>{sub}</span>}
        </figcaption>
      )}
    </figure>
  );
}
