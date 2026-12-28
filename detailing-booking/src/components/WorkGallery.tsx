// Vraies réalisations du professionnel. Images préparées par scripts/work_photos.py.
import { useRef, useState } from 'react';
import avant from '../assets/work/jante-avant.webp';
import apres from '../assets/work/jante-apres.webp';
import montant from '../assets/work/montant.webp';
import polissage from '../assets/work/polissage.webp';
import brun from '../assets/work/brun.webp';
import mousse from '../assets/work/mousse.webp';
import lavage from '../assets/work/lavage.mp4';
import lavageImg from '../assets/work/lavage.webp';

/** Chaque image reçoit une largeur proportionnelle à son format : toutes celles d'une rangée ont la même hauteur. */
const ratio = (a: number) => ({ '--a': a }) as React.CSSProperties;

function Photo({ src, w, h, alt, text }: { src: string; w: number; h: number; alt: string; text: string }) {
  return <figure style={ratio(w / h)}><img src={src} width={w} height={h} loading="lazy" alt={alt} /><figcaption>{text}</figcaption></figure>;
}

function WashVideo() {
  const ref = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);
  const toggle = () => { const v = ref.current; if (!v) return; if (v.paused) v.play().catch(() => setPlaying(false)); else v.pause(); };
  return (
    <figure style={ratio(404 / 720)}>
      <div className="s-video">
        <video ref={ref} src={lavage} poster={lavageImg} width={404} height={720} muted loop playsInline preload="none"
               aria-label="Lavage du capot d'une Ferrari au gant, sans son" onPlay={() => setPlaying(true)} onPause={() => setPlaying(false)} />
        <button type="button" className="s-btn" onClick={toggle}>{playing ? 'Pause' : 'Lire'}</button>
      </div>
      <figcaption>Le capot d'une Ferrari, lavé au gant.</figcaption>
    </figure>
  );
}

export function WorkGallery({ children }: { children?: React.ReactNode }) {
  return (
    <section className="s-work" aria-labelledby="work-title"><div className="s-wrap">
      <h2 id="work-title">Quelques voitures, et une moto</h2>
      <div className="s-row first">
        <figure className="s-ba" style={ratio(1200 / 748)}>
          <div><span><img src={avant} width={600} height={748} loading="lazy" alt="Avant : jante de moto chromée, piquée et encrassée" /><i>Avant</i></span><span><img src={apres} width={600} height={748} loading="lazy" alt="Après : la même jante, propre et brillante" /><i>Après</i></span></div>
          <figcaption>La même jante de moto, avant et après.</figcaption>
        </figure>
        <Photo src={mousse} w={820} h={810} alt="Porsche 911 verte couverte de mousse, rincée au jet" text="Une 911 sous la mousse, au prélavage." />
      </div>
      <div className="s-row">
        <div className="s-pair">
          <Photo src={polissage} w={440} h={550} alt="Polissage de l'aile avant d'une Porsche bleue à la machine" text="Polissage d'une aile. Ça ne se fait pas en vitesse." />
          <Photo src={brun} w={700} h={875} alt="Aile arrière brune d'un cabriolet Porsche, reflets nets" text="Le même soin sur un cabriolet brun, terminé." />
        </div>
        <div className="s-pair">
          <Photo src={montant} w={520} h={840} alt="Deux panneaux noirs voisins : celui de gauche est net, celui de droite est couvert de micro-rayures" text="Regardez les deux panneaux noirs : le gauche est poli, le droit pas encore." />
          <WashVideo />
        </div>
      </div>
      <p className="s-help">Photos prises en atelier. Le polissage et les chromes ne sont pas compris dans les formules ci-dessus.</p>
      {children}
    </div></section>
  );
}
