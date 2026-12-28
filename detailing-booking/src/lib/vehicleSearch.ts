// Recherche en un seul champ : « 208 », « clio », « golf 7 gti », « mercedes a 180 ».
import { CAR_BRANDS, canonicalBrand, displayBrand, displayModel, modelsOf, resolveVehicle, vehicleKey } from './vehicles';

export interface VehicleHit {
  brand: string;
  model: string;
  label: string;
}

const norm = (s: string) => vehicleKey(s).replace(/[-.]/g, ' ').replace(/\s+/g, ' ').trim();
const hit = (brand: string, model: string): VehicleHit => ({ brand, model, label: `${displayBrand(brand)} ${displayModel(model)}` });

const ALL = CAR_BRANDS.flatMap((b) => modelsOf(b.key).map((m) => {
  const h = hit(b.key, m.key);
  return { h, model: norm(m.key), words: norm(h.label).split(' ') };
}));

/** Marque en tête (éventuellement en plusieurs mots ou en variante), puis modèle avec finition libre. */
function withBrand(text: string): VehicleHit | null {
  const w = vehicleKey(text).split(' ');
  for (let n = Math.min(3, w.length - 1); n >= 1; n--) {
    const brand = w.slice(0, n).join(' ');
    if (!canonicalBrand(brand)) continue;
    const r = resolveVehicle(brand, w.slice(n).join(' '));
    if (r) return hit(r.brand, r.model);
  }
  return null;
}

/** Suggestions, la plus probable en premier : modèle exact, puis début de modèle, puis tous les mots reconnus. */
export function searchVehicles(text: string, limit = 6): VehicleHit[] {
  const q = norm(text);
  if (!q) return [];
  const tokens = q.split(' ');
  const rank = (x: (typeof ALL)[number]) =>
    x.model === q ? 0 : x.model.startsWith(q) ? 1 : tokens.every((t) => x.words.some((w) => w.startsWith(t))) ? 2 : 9;
  const found = ALL.map((x) => ({ x, r: rank(x) })).filter((y) => y.r < 9).sort((a, b) => a.r - b.r).map((y) => y.x.h);
  if (found.length) return found.slice(0, limit);
  const direct = withBrand(text);
  if (direct) return [direct];
  // Finition après le modèle, sans marque : « golf 7 gti »
  for (let n = tokens.length - 1; n >= 1; n--) {
    const m = tokens.slice(0, n).join(' ');
    const list = m.length >= 2 ? ALL.filter((x) => x.model === m).map((x) => x.h) : [];
    if (list.length) return list.slice(0, limit);
  }
  return [];
}

/** Véhicule reconnu sans ambiguïté dans une saisie validée au clavier ou en quittant le champ, sinon null. */
export function certainVehicle(text: string): VehicleHit | null {
  const q = norm(text);
  if (!q) return null;
  const same = ALL.filter((x) => norm(x.h.label) === q || x.model === q);
  if (same.length) return same.length === 1 ? same[0].h : null;
  const list = searchVehicles(text, 2);
  return list.length === 1 ? list[0] : null;
}
