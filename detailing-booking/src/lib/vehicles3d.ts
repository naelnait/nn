// Véhicules 3D génériques, un par catégorie de prix : voir scripts/render_vehicles.py et scripts/pack_vehicles.py.
import credits from '../data/vehicles3d.json';

const FILES = import.meta.glob('../assets/vehicles/*.webp', { eager: true, query: '?url', import: 'default' }) as Record<string, string>;
const url = (name: string): string | undefined => FILES[`../assets/vehicles/${name}.webp`];

/** Vue fixe (trois quarts avant) de la catégorie. */
export const vehicleStill = (category: string | null) => (category && url(category)) || null;
/** Planche de 24 vues, 6 colonnes sur 4 lignes, un pas de 15° par vue. */
export const vehicleSheet = (category: string) => url(`${category}-360`) ?? null;

export const VEHICLE_CREDITS = credits;
export const vehicleLabel = (category: string) => credits.find((c) => c.category === category)?.label ?? 'Véhicule';
