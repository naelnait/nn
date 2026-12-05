// 040 — Performances humaines et limitations
import { exam, a350 } from "./_h.js";
export default {
  code: "040", id: "fh", name: "Facteurs humains",
  chapters: [
    { id: "physiologie", title: "Physiologie", topics: [
      { id: "hypoxie", title: "Hypoxie et pressurisation", components: ["crew-mask", "pax-mask", "outflow"], layers: ["oxygene", "pneumatique"], view: "side",
        keywords: "hypoxie TUC temps de conscience utile altitude cabine pression partielle oxygène",
        html: `<p>La pression partielle d'oxygène diminue avec l'altitude (21 % d'une pression qui baisse) : l'oxygénation du sang chute. Symptômes insidieux : euphorie, altération du jugement, vision réduite, cyanose ; le sujet ne s'en rend souvent pas compte.</p>
<p><strong>Temps de conscience utile</strong> (TUC) indicatif : FL250 ≈ 3–5 min ; FL300 ≈ 1–2 min ; FL350 ≈ 30–60 s ; FL400 ≈ 15–20 s (réduit de moitié environ en décompression rapide ou à l'effort).</p>
${a350(`<p>Altitude cabine d'environ 6000 ft en croisière (au lieu de 8000 ft sur les générations précédentes) et humidité plus élevée : moins de fatigue sur long-courrier.</p>`)}
${exam(`<p>Première action en décompression : <strong>masque à oxygène</strong>, puis communication et descente d'urgence.</p>`)}` },
      { id: "desorientation", title: "Désorientation spatiale et illusions", parts: ["cockpit"], view: "cockpit",
        keywords: "oreille interne somatogravique leans illusion visuelle trou noir piste en pente",
        html: `<ul><li><strong>Somatogravique</strong> : une accélération forte (décollage, remise des gaz) donne une sensation de cabré ; risque de piquer vers le sol.</li><li><strong>Leans</strong> : après une inclinaison lente non perçue, le retour aux ailes horizontales donne une sensation d'inclinaison inverse.</li><li><strong>Coriolis</strong> : mouvement de tête pendant une rotation, désorientation violente.</li><li>Visuelles : piste montante → impression d'être trop haut (approche trop basse) ; piste plus large → impression d'être trop bas ; approche de nuit sans relief (« trou noir ») → approche trop basse.</li></ul>
<p>Parade : croire les instruments, procédures, contrôle croisé.</p>` },
    ] },
    { id: "psychologie", title: "Psychologie et CRM", topics: [
      { id: "crm", title: "CRM, conscience de la situation et automatismes", components: ["fms", "prim"], layers: ["commandes"], view: "cockpit",
        keywords: "CRM TEM erreurs menaces conscience de la situation complaisance automatisation surcharge",
        html: `<ul><li><strong>TEM</strong> (gestion des menaces et des erreurs) : anticiper les menaces, détecter et corriger les erreurs, éviter les états indésirables de l'avion.</li><li><strong>Conscience de la situation</strong> : percevoir, comprendre, anticiper.</li><li><strong>Automatismes</strong> : risque de complaisance, de perte de compétences manuelles, et de « surprise de mode ». Règle : choisir le niveau d'automatisation adapté, lire et annoncer le FMA.</li><li>Communication : briefings, annonces standard, assertivité (s'exprimer clairement face au commandant si la sécurité est en jeu).</li></ul>` },
      { id: "fatigue", title: "Fatigue, sommeil et décalage horaire", parts: ["cockpit", "fuselage"], view: "side",
        keywords: "rythme circadien jet lag repos contrôlé limitations temps de vol",
        html: `<p>Le rythme circadien (≈ 24 h) régule vigilance et température corporelle ; creux de vigilance entre 2 h et 6 h. Les vols long-courriers vers l'est perturbent plus que vers l'ouest (raccourcir la journée est plus difficile). Parades : stratégie de sommeil, repos contrôlé en poste selon procédures, équipages renforcés et couchettes de repos.</p>` },
    ] },
  ],
};
