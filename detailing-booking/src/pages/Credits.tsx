// Crédits des photos de véhicules (obligatoires pour les licences CC BY et CC BY-SA).
import { PHOTO_CREDITS } from '../lib/carImages';
import { displayBrand, displayModel } from '../lib/vehicles';

const CATEGORY_NAMES: Record<string, string> = {
  citadine: 'Citadine (photo de catégorie)', suv: 'SUV (photo de catégorie)',
  utilitaire: 'Utilitaire (photo de catégorie)', moto: 'Moto (photo de catégorie)',
};

export function CreditsPage() {
  const list = [...PHOTO_CREDITS].sort((a, b) => a.slug.localeCompare(b.slug));
  return (
    <div className="app">
      <main id="contenu" tabIndex={-1} className="app-main credits">
        <a className="link-back" href="#">← Retour à la réservation</a>
        <h1 className="title">Crédits photos</h1>
        <p className="subtitle">
          Les photos de véhicules proviennent de Wikimedia Commons et sont publiées par leurs auteurs sous licence libre.
          Elles ont été détourées, passées en noir et blanc et recadrées ; chaque image modifiée reste sous la licence de l'original.
        </p>
        {list.length === 0 && <p className="muted">Aucune photo pour le moment.</p>}
        <ul className="credit-list">
          {list.map((c) => (
            <li key={c.slug}>
              <strong>{c.model?.brand ? `${displayBrand(c.model.brand)} ${displayModel(c.model.model)}` : CATEGORY_NAMES[c.model?.model ?? ''] ?? c.slug}</strong>
              <span>Photo : {c.author || 'auteur non indiqué'} · <a href={c.license_url || undefined} target="_blank" rel="noreferrer">{c.license}</a></span>
              <a href={c.source} target="_blank" rel="noreferrer">Voir l'original</a>
            </li>
          ))}
        </ul>
      </main>
    </div>
  );
}
