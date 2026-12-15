import type { Booking, BookingInput, BookingResult, Closure, Interval, OpeningHour, PublicConfig, Service, ServicePrice, Settings, TravelQuote, VehicleCategory } from '../types';

/** État de connexion à l'espace pro : la double authentification (code TOTP) est obligatoire. */
export type AdminAuthState = 'signed-out' | 'mfa-enroll' | 'mfa-verify' | 'not-admin' | 'ok';

export interface Backend {
  mode: 'demo' | 'supabase';
  // Public
  getPublicConfig(): Promise<PublicConfig>;
  getBusy(from: Date, to: Date): Promise<Interval[]>;
  quoteTravel(lat: number, lon: number): Promise<TravelQuote>;
  createBooking(input: BookingInput, opts?: { admin?: boolean }): Promise<BookingResult>;
  /** Appelé à chaque changement de disponibilité (temps réel). Renvoie la fonction de désabonnement. */
  onAvailabilityChange(cb: () => void): () => void;
  // Admin
  signIn(email: string, password: string): Promise<void>;
  signOut(): Promise<void>;
  isAdmin(): Promise<boolean>;
  adminAuthState(): Promise<AdminAuthState>;
  /** Première connexion : crée le code à scanner dans une application d'authentification. */
  mfaEnroll(): Promise<{ factorId: string; qr: string; secret: string }>;
  /** Valide un code à 6 chiffres (factorId : celui de l'inscription, sinon le facteur déjà enregistré). */
  mfaVerify(code: string, factorId?: string): Promise<void>;
  /** Suppression définitive (demande RGPD). */
  deleteBooking(id: string): Promise<void>;
  listBookings(from: Date, to: Date): Promise<Booking[]>;
  cancelBooking(id: string): Promise<void>;
  listClosures(from: Date): Promise<Closure[]>;
  addClosure(start: Date, end: Date, reason: string): Promise<void>;
  deleteClosure(id: string): Promise<void>;
  getSettings(): Promise<Settings>;
  saveSettings(s: Settings): Promise<void>;
  listServices(): Promise<Service[]>;
  saveService(s: Service): Promise<void>;
  listVehicleCategories(): Promise<VehicleCategory[]>;
  listServicePrices(): Promise<ServicePrice[]>;
  saveServicePrices(list: ServicePrice[]): Promise<void>;
  listHours(): Promise<OpeningHour[]>;
  saveHours(hours: OpeningHour[]): Promise<void>;
}
