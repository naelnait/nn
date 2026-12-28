// Passage d'un écran à l'autre : fondu glissé du navigateur (View Transitions), sinon simple fondu CSS.
import { flushSync } from 'react-dom';

type Doc = Document & { startViewTransition?: (update: () => void) => unknown };

export const calm = () => matchMedia('(prefers-reduced-motion: reduce)').matches;

/** Applique `update` en une fois. `back` inverse le sens du glissement. */
export function moveTo(update: () => void, back = false): void {
  const doc = document as Doc;
  if (!doc.startViewTransition || calm() || document.hidden) { update(); return; }
  document.documentElement.dataset.dir = back ? 'back' : 'next';
  doc.startViewTransition(() => {
    flushSync(update);
    // Le navigateur anime déjà l'écran entier : pas de seconde animation à l'intérieur
    document.querySelector('.simple')?.getAnimations({ subtree: true }).forEach((a) => { if ('animationName' in a) a.finish(); });
  });
}
