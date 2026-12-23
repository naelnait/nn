// Photos de profil détourées (noir et blanc) des véhicules : voir scripts/car_images.py.
import index from '../data/car_images.json';
import credits from '../data/car_credits.json';

/** Fichiers d'images, résolus par Vite (fichiers optimisés en production, intégrés dans la page de test). */
const FILES = import.meta.glob('../assets/cars/*.webp', { eager: true, query: '?url', import: 'default' }) as Record<string, string>;

const SRC: Record<string, string> = {};
for (const [path, url] of Object.entries(FILES)) SRC[path.replace(/^.*\/(.+)\.webp$/, '$1')] = url;

const BY_MODEL: Record<string, string> = {};
for (const [slug, v] of Object.entries(index as Record<string, { brand: string | null; model: string }>)) {
  if (v.brand) BY_MODEL[`${v.brand}|${v.model}`] = slug;
}

export interface CarImage {
  src: string;
  /** true : photo du modèle exact ; false : photo représentative de la catégorie. */
  exact: boolean;
}

/** Photo du modèle reconnu, sinon de sa catégorie, sinon d'une citadine. */
export function carImage(brand: string | null, model: string | null, category: string | null): CarImage | null {
  const exactSlug = brand && model ? BY_MODEL[`${brand}|${model}`] : undefined;
  if (exactSlug && SRC[exactSlug]) return { src: SRC[exactSlug], exact: true };
  const cat = category && SRC[`cat-${category}`] ? `cat-${category}` : 'cat-citadine';
  return SRC[cat] ? { src: SRC[cat], exact: false } : null;
}

export function categoryImage(category: string): string | null {
  return SRC[`cat-${category}`] ?? null;
}

export interface PhotoCredit {
  source: string;
  author: string;
  license: string;
  license_url: string;
  changes: string;
}

export const PHOTO_CREDITS = Object.entries(credits as Record<string, PhotoCredit>).map(([slug, c]) => ({
  slug,
  model: (index as Record<string, { brand: string | null; model: string }>)[slug],
  ...c,
}));
