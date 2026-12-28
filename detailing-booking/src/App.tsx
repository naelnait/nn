import { useEffect, useState } from 'react';
import { BookingPage } from './pages/Booking';
import { SimplePage } from './pages/Simple';
import { AdminPage } from './pages/Admin';
import { CreditsPage } from './pages/Credits';
import { VehicleCreditsPage } from './pages/VehicleCredits';
import { LegalPageView, type LegalPage } from './pages/Legal';
import { backend } from './lib/backend';

/** Version affichée au client : « simple » (3 écrans) ou, par défaut, « détaillée » (5 écrans). */
const SIMPLE = import.meta.env.VITE_VARIANT === 'simple';

type Route = 'booking' | 'admin' | 'credits' | LegalPage;
const LEGAL: LegalPage[] = ['mentions-legales', 'confidentialite', 'cgv'];

// Pages accessibles par le fragment d'adresse (#admin, #cgv…) ; l'espace pro aussi par /admin.
function currentRoute(): Route {
  const hash = window.location.hash.slice(1);
  if (window.location.pathname.replace(/\/+$/, '') === '/admin' || hash === 'admin') return 'admin';
  if (hash === 'credits') return 'credits';
  if ((LEGAL as string[]).includes(hash)) return hash as LegalPage;
  return 'booking';
}

export default function App() {
  const [route, setRoute] = useState<Route>(currentRoute);
  useEffect(() => {
    const onHash = () => { setRoute(currentRoute()); window.scrollTo(0, 0); };
    window.addEventListener('hashchange', onHash);
    return () => window.removeEventListener('hashchange', onHash);
  }, []);
  return (
    <>
      <a className="skip-link" href="#contenu" onClick={(e) => { e.preventDefault(); document.getElementById('contenu')?.focus(); }}>
        Aller au contenu
      </a>
      {backend.mode === 'demo' && (
        <div className="demo-banner">
          Version de test : les réservations restent dans ce navigateur.
          {route === 'admin' ? ' Identifiants : admin@demo.fr / demo' : ''}
        </div>
      )}
      {/* Reste monté pendant la lecture des pages légales : la saisie en cours n'est pas perdue */}
      {SIMPLE && <SimplePage hidden={route !== 'booking'} />}
      {route === 'admin' ? <AdminPage /> : route === 'credits' ? (SIMPLE ? <VehicleCreditsPage /> : <CreditsPage />) : route === 'booking' ? (SIMPLE ? null : <BookingPage />) : <LegalPageView page={route} />}
    </>
  );
}
