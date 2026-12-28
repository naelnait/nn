// Pages légales : mentions légales, confidentialité (et cookies), CGV.
// Le contenu décrit ce que le site fait réellement ; les informations de l'entreprise viennent des
// paramètres de l'espace pro (« Informations légales »). Base à faire relire par un professionnel du droit.
import { useEffect, useState, type ReactNode } from 'react';
import { backend } from '../lib/backend';
import type { PublicSettings } from '../lib/types';

export type LegalPage = 'mentions-legales' | 'confidentialite' | 'cgv';

function Fill({ v }: { v: string | undefined }) {
  return v && v.trim() ? <>{v}</> : <mark className="todo">[à compléter]</mark>;
}

export function LegalPageView({ page }: { page: LegalPage }) {
  const [s, setS] = useState<PublicSettings | null>(null);
  useEffect(() => { backend.getPublicConfig().then((c) => setS(c.settings), () => undefined); }, []);
  return (
    <div className="app">
      <main id="contenu" tabIndex={-1} className="app-main legal">
        <a className="link-back" href="#">← Retour à la réservation</a>
        {!s ? <p className="muted">Chargement…</p> : page === 'mentions-legales' ? <Mentions s={s} /> : page === 'confidentialite' ? <Privacy s={s} /> : <Terms s={s} />}
        <nav className="legal-nav" aria-label="Pages légales">
          <a href="#mentions-legales">Mentions légales</a> · <a href="#confidentialite">Confidentialité</a> · <a href="#cgv">CGV</a> · <a href="#credits">Crédits photos</a>
        </nav>
      </main>
    </div>
  );
}

function Section({ title, children }: { title: string; children: ReactNode }) {
  return <section><h2>{title}</h2>{children}</section>;
}

function Contact({ s }: { s: PublicSettings }) {
  return <>e-mail : <Fill v={s.email} /> · téléphone : <Fill v={s.phone} /></>;
}

function Mentions({ s }: { s: PublicSettings }) {
  return (
    <>
      <h1 className="title">Mentions légales</h1>
      <Section title="Éditeur du site">
        <p><Fill v={s.legal_name} /> — <Fill v={s.legal_form} /><br />
          Adresse : <Fill v={s.legal_address} /><br />
          SIRET : <Fill v={s.siret} /><br />
          TVA : <Fill v={s.vat_mention} /><br />
          Contact : <Contact s={s} /></p>
        <p>Directeur de la publication : <Fill v={s.publication_director} /></p>
      </Section>
      <Section title="Hébergement">
        <p>Site : Cloudflare, Inc., 101 Townsend Street, San Francisco, CA 94107, États-Unis — cloudflare.com.<br />
          Base de données des rendez-vous : Supabase, Inc. (serveurs situés dans l'Union européenne) — supabase.com.</p>
      </Section>
      <Section title="Propriété intellectuelle et photos">
        <p>Les photos de réalisations appartiennent au professionnel. Les photos de modèles proviennent de Wikimedia Commons, sous licence libre ; leurs auteurs et licences sont listés
          dans les <a href="#credits">crédits photos</a>. Les marques et modèles cités appartiennent à leurs titulaires et ne sont
          mentionnés que pour identifier le véhicule à nettoyer.</p>
      </Section>
    </>
  );
}

function Privacy({ s }: { s: PublicSettings }) {
  return (
    <>
      <h1 className="title">Politique de confidentialité</h1>
      <p className="subtitle">Version {s.terms_version}</p>
      <Section title="Responsable du traitement">
        <p><Fill v={s.legal_name} />, <Fill v={s.legal_address} /> — <Contact s={s} />.</p>
      </Section>
      <Section title="Données collectées et utilisation">
        <ul>
          <li><strong>Pour organiser et réaliser la prestation</strong> (exécution du contrat) : nom, téléphone, e-mail, adresse
            d'intervention et sa position géographique, marque, modèle et catégorie du véhicule, genre indiqué sur la carte grise
            si demandé, précisions saisies, date et heure du rendez-vous, prix.</li>
          <li><strong>Pour prouver l'accord sur les conditions de vente</strong> (obligation légale) : date d'acceptation des CGV, version
            acceptée, demande d'exécution avant la fin du délai de rétractation.</li>
          <li><strong>Pour éviter les abus</strong> (intérêt légitime) : le nombre de rendez-vous par téléphone et par e-mail est limité.</li>
        </ul>
        <p>Aucune donnée n'est vendue, ni utilisée pour de la publicité ou de la prospection.</p>
      </Section>
      <Section title="Durée de conservation">
        <p>Les rendez-vous sont effacés automatiquement {s.retention_years} ans après leur date. Les factures, si elles sont établies,
          sont conservées 10 ans (obligation comptable).</p>
      </Section>
      <Section title="Destinataires et prestataires">
        <ul>
          <li>Le professionnel uniquement, via son espace sécurisé (double authentification).</li>
          <li>Supabase, Inc. : hébergement de la base de données, serveurs dans l'Union européenne.</li>
          <li>Cloudflare, Inc. : hébergement et diffusion du site.</li>
          <li>Institut national de l'information géographique et forestière (IGN, Géoplateforme) : l'adresse saisie lui est envoyée
            pour proposer les adresses correspondantes.</li>
        </ul>
        <p>Supabase et Cloudflare sont des sociétés américaines. Les transferts éventuels hors de l'Union européenne sont encadrés par
          les garanties prévues par le RGPD (clauses contractuelles types de la Commission européenne ou certification
          « Data Privacy Framework »).</p>
      </Section>
      <Section title="Vos droits">
        <p>Vous pouvez demander l'accès à vos données, leur rectification, leur effacement, leur portabilité, ou vous opposer à leur
          traitement, en écrivant à <Fill v={s.email} />. Réponse sous un mois. En cas de désaccord, vous pouvez saisir la CNIL
          (cnil.fr).</p>
      </Section>
      <Section title="Cookies et traceurs">
        <p>Ce site ne dépose aucun cookie publicitaire ni de mesure d'audience, et ne charge aucun service tiers de suivi.
          Seul l'espace professionnel enregistre une session de connexion dans le navigateur du professionnel, indispensable à son
          fonctionnement. Aucun consentement n'est donc demandé.</p>
      </Section>
    </>
  );
}

function Terms({ s }: { s: PublicSettings }) {
  return (
    <>
      <h1 className="title">Conditions générales de vente</h1>
      <p className="subtitle">Version {s.terms_version}</p>
      <Section title="1. Objet">
        <p>Les présentes conditions s'appliquent aux prestations de nettoyage et de detailing de véhicules réservées sur ce site
          auprès de <Fill v={s.legal_name} /> (<Fill v={s.legal_form} />, SIRET <Fill v={s.siret} />), ci-après « le prestataire ».
          Elles sont acceptées par le client au moment de la réservation.</p>
      </Section>
      <Section title="2. Prestations et prix">
        <p>Le prix dépend de la formule choisie et de la catégorie du véhicule (moto, citadine, SUV, utilitaire), déterminée d'après la
          marque et le modèle indiqués. Les prix sont exprimés en euros, toutes taxes comprises (<Fill v={s.vat_mention} />).
          Pour une intervention à domicile, des frais de déplacement correspondant au carburant de l'aller-retour sont ajoutés.
          Le montant total est affiché avant la confirmation.</p>
        <p>Si le véhicule présenté ne correspond pas à celui déclaré (catégorie différente), le prix est ajusté au tarif de la
          catégorie réelle, après accord du client ; à défaut, le rendez-vous peut être annulé sans frais.</p>
      </Section>
      <Section title="3. Réservation">
        <p>La réservation est confirmée à l'écran dès sa validation. Le client s'engage à fournir des informations exactes
          (coordonnées, adresse, véhicule).</p>
      </Section>
      <Section title="4. Déroulement">
        <p>Le client rend le véhicule accessible à l'heure prévue, avec ses clés, et l'habitacle vidé des objets personnels.
          Pour une intervention à domicile, un point d'eau et une prise électrique à proximité sont souhaités.</p>
      </Section>
      <Section title="5. Paiement">
        <p>Le paiement s'effectue sur place, après la prestation. Aucun paiement n'est demandé en ligne.</p>
      </Section>
      <Section title="6. Annulation et modification">
        <p>Le client peut annuler ou déplacer son rendez-vous en contactant le prestataire : <Contact s={s} />.</p>
      </Section>
      <Section title="7. Droit de rétractation">
        <p>Le client consommateur dispose d'un délai de 14 jours à compter de la réservation pour se rétracter, sans motif
          (article L221-18 du Code de la consommation), en adressant au prestataire le formulaire ci-dessous ou toute déclaration
          dénuée d'ambiguïté.</p>
        <p>Si le client a expressément demandé que la prestation commence avant la fin de ce délai, il reste redevable du montant
          correspondant à la part déjà réalisée en cas de rétractation (article L221-25). Une prestation entièrement réalisée avant
          la fin du délai, à sa demande expresse et avec sa reconnaissance de la perte de ce droit, ne peut plus faire l'objet d'une
          rétractation (article L221-28).</p>
      </Section>
      <Section title="8. Réclamations et médiation">
        <p>Toute réclamation est à adresser au prestataire : <Contact s={s} />. En cas de désaccord, le client peut recourir
          gratuitement au médiateur de la consommation : <Fill v={s.mediator_name} /> — <Fill v={s.mediator_url} />.</p>
      </Section>
      <Section title="9. Droit applicable">
        <p>Les présentes conditions sont soumises au droit français.</p>
      </Section>
      <Section title="Formulaire de rétractation">
        <p className="form-box">À l'attention de <Fill v={s.legal_name} />, <Fill v={s.legal_address} />, <Fill v={s.email} /> :<br />
          Je vous notifie par la présente ma rétractation du contrat portant sur la prestation ci-dessous :<br />
          Réservée le : … · Rendez-vous prévu le : …<br />
          Nom du client : … · Adresse : …<br />
          Date et signature (en cas d'envoi sur papier) : …</p>
      </Section>
    </>
  );
}
