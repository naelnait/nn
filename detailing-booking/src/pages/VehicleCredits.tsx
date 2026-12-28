// Crédits des modèles 3D de la version simple (obligatoires pour la licence CC BY).
import { VEHICLE_CREDITS } from '../lib/vehicles3d';

export function VehicleCreditsPage() {
  return (
    <div className="app">
      <main id="contenu" tabIndex={-1} className="app-main credits">
        <a className="link-back" href="#">← Retour à la réservation</a>
        <h1 className="title">Crédits images</h1>
        <p className="subtitle">
          Les véhicules 3D sont tirés de modèles publiés sur Sketchfab sous licence CC BY 4.0.
          Peinture, matières et éclairage ont été modifiés, et les logos retirés. Ils représentent une catégorie, pas un modèle précis.
        </p>
        <ul className="credit-list">
          {VEHICLE_CREDITS.map((c) => (
            <li key={c.category}>
              <strong>{c.label}</strong>
              <span>« {c.title} », par {c.author} · <a href="https://creativecommons.org/licenses/by/4.0/deed.fr" target="_blank" rel="noreferrer">CC BY 4.0</a></span>
              <a href={c.source} target="_blank" rel="noreferrer">Voir l'original</a>
            </li>
          ))}
        </ul>
      </main>
    </div>
  );
}
