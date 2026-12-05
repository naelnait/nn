// 070 — Procédures opérationnelles
import { exam, a350 } from "./_h.js";
export default {
  code: "070", id: "ops", name: "Procédures opérationnelles",
  chapters: [
    { id: "hiver", title: "Opérations par temps froid", topics: [
      { id: "degivrage", title: "Dégivrage et antigivrage au sol", parts: ["wing-*", "ths-*", "fin"], layers: ["antigivrage"], view: "top",
        keywords: "fluide type I II IV holdover time concept de l'avion propre one step two step",
        html: `<p><strong>Concept de l'avion propre</strong> : décollage interdit avec givre, neige ou glace sur les surfaces critiques (aile, empennages, gouvernes).</p>
<ul><li>Fluide <strong>type I</strong> (chauffé, peu visqueux) : dégivre, faible protection.</li><li>Types <strong>II et IV</strong> (épaissis) : protection prolongée ; ils s'écoulent au décollage au-delà d'une vitesse.</li><li><strong>Une étape</strong> (fluide chaud dilué) ou <strong>deux étapes</strong> (dégivrage puis antigivrage dans les 3 min).</li><li><strong>Durée de protection</strong> (holdover time) comptée depuis le début de la dernière application ; au-delà, inspection ou nouveau traitement.</li></ul>
<p>Pendant le traitement : prélèvement d'air (packs) coupé ou selon procédure, APU selon constructeur, pour éviter les vapeurs de glycol en cabine.</p>` },
    ] },
    { id: "urgences", title: "Situations anormales", topics: [
      { id: "evacuation", title: "Évacuation d'urgence", parts: ["doors"], components: ["slide", "emer-light"], layers: ["oxygene", "feux"], view: "side",
        keywords: "évacuation toboggan armé 90 secondes issue feu moteur",
        html: `<p>Décision du commandant ; arrêt complet, frein de parc, moteurs coupés (boutons FIRE si nécessaire), annonce d'évacuation. L'équipage de cabine évalue chaque issue (feu, eau, obstacle) avant ouverture ; toboggans armés.</p>
<p>Certification de l'avion : 90 s avec la moitié des issues ; en exploitation, la rapidité dépend de la discipline des passagers (sans bagages).</p>` },
      { id: "depressurisation", title: "Dépressurisation et descente d'urgence", components: ["crew-mask", "pax-mask", "outflow", "safety-valve"], layers: ["oxygene", "pneumatique"], view: "side",
        anim: { speedbrake: 1 }, controls: ["spoilers"],
        keywords: "descente d'urgence aérofreins MMO VMO 10000 ft masques 7700",
        html: `<ol><li>Masques à oxygène, communication établie.</li><li>Descente d'urgence : virage hors de route si nécessaire, poussée ralentie, <strong>aérofreins</strong>, vitesse élevée (jusqu'à MMO/VMO si la structure est intacte, réduite si dommages).</li><li>Vers <strong>10 000 ft</strong> ou l'altitude minimale de sécurité si plus élevée ; transpondeur 7700, MAYDAY.</li></ol>` },
      { id: "feu-moteur", title: "Feu moteur en vol", parts: ["engine-*"], components: ["fire-loop-eng", "fire-bottle-eng", "lp-valve", "fire-sov"], layers: ["incendie"], view: "engine",
        keywords: "feu moteur bouton FIRE décharge agent 30 secondes",
        html: `<p>Après la phase critique (contrôle de l'avion, au-dessus d'une hauteur de sécurité) : manette du moteur en feu au ralenti, interrupteur moteur sur OFF, bouton <strong>FIRE</strong> (isolement carburant, hydraulique, prélèvement, génération), décharge de l'agent 1 (après un délai selon procédure), agent 2 si le feu persiste après 30 s. Atterrissage dès que possible.</p>
${a350(`<p>Bouton FIRE par moteur et APU, deux agents par moteur.</p>`)}` },
    ] },
    { id: "speciales", title: "Opérations spéciales", topics: [
      { id: "lvo", title: "Opérations par faible visibilité", components: ["ils-ant", "radalt", "mmr"], layers: ["sondes"], view: "front",
        keywords: "LVP CAT II CAT III RVR DH alert height fail operational",
        html: `<p>Approbation de l'exploitant, de l'avion et de l'équipage ; procédures LVP actives à l'aérodrome (zones sensibles ILS protégées). CAT III : atterrissage automatique avec système « fail-passive » (une panne désengage sans manœuvre intempestive) ou « fail-operational » (une panne n'empêche pas l'atterrissage automatique).</p>` },
    ] },
  ],
};
