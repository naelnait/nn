// 062 — Radionavigation
import { exam, a350, f } from "./_h.js";
export default {
  code: "062", id: "radionav", name: "Radionavigation",
  chapters: [
    { id: "moyens", title: "Moyens radio", topics: [
      { id: "vor-dme", title: "VOR et DME", components: ["vor-ant", "dme-ant", "mmr"], layers: ["sondes"], view: "tail",
        keywords: "VOR radiale 108 117,95 MHz DME distance oblique 1 GHz cône de silence",
        html: `<ul><li><strong>VOR</strong> (108–117,95 MHz) : compare la phase d'un signal de référence et d'un signal variable tournant ; donne la <strong>radiale</strong> (relèvement magnétique depuis la station). Portée optique ; cône de silence au-dessus.</li><li><strong>DME</strong> (UHF ≈ 960–1215 MHz) : mesure du temps aller-retour interrogation/réponse → <strong>distance oblique</strong> ; erreur maximale à la verticale (indique la hauteur en NM).</li></ul>
${f("Portée optique (NM) ≈ 1,23 × (√h_avion + √h_station), h en ft")}` },
      { id: "ils", title: "ILS et approches de précision", components: ["ils-ant", "mmr", "radalt"], layers: ["sondes"], view: "front",
        keywords: "localizer glide 3° marqueurs catégories CAT I II III autoland",
        html: `<ul><li><strong>Localizer</strong> (108,1–111,95 MHz, décimales impaires) : axe de piste par comparaison de deux lobes modulés à 90 et 150 Hz.</li><li><strong>Glide</strong> (329–335 MHz, apparié) : plan de descente ≈ <strong>3°</strong> ; faux plans au-dessus (premier vers 6°).</li><li>Catégories : CAT I (DH ≥ 200 ft), CAT II (100 ft), CAT III (atterrissage automatique, RVR réduite).</li></ul>
<p>À 3°, la hauteur sur le plan ≈ 300 ft/NM ; vitesse verticale ≈ vitesse sol × 5.</p>
${a350(`<p>Récepteurs multimodes (ILS, GLS, GNSS) ; atterrissage automatique certifié pour les opérations de faible visibilité.</p>`)}` },
      { id: "gnss", title: "GNSS et navigation fondée sur les performances", components: ["gnss-ant", "mmr", "fms"], layers: ["sondes"], view: "top",
        keywords: "GPS GNSS RAIM SBAS EGNOS PBN RNAV RNP LPV",
        html: `<ul><li>Position par mesure de pseudo-distances sur au moins <strong>4 satellites</strong> (3 dimensions + horloge).</li><li><strong>RAIM</strong> : contrôle d'intégrité par le récepteur (5 satellites pour détecter une erreur, 6 pour l'exclure).</li><li><strong>SBAS</strong> (EGNOS) : corrections et intégrité → approches LPV ; GBAS → GLS.</li><li><strong>PBN</strong> : RNAV x (précision x NM 95 % du temps) ; RNP x = RNAV + surveillance et alerte de performance à bord.</li></ul>` },
      { id: "radar", title: "Radar primaire, secondaire et radar de bord", components: ["wxr", "xpdr-ant", "radalt"], layers: ["sondes"], view: "front",
        keywords: "radar primaire SSR mode A C S radar météo radioaltimètre",
        html: `<ul><li><strong>Radar primaire</strong> : écho passif de l'avion (distance par temps aller-retour).</li><li><strong>Radar secondaire</strong> (SSR) : interrogation 1030 MHz, réponse du transpondeur 1090 MHz (code mode A, altitude mode C, données mode S).</li><li>À bord : radar météo (bande X, ≈ 9,3 GHz), radioaltimètre (4,2–4,4 GHz).</li></ul>` },
    ] },
  ],
};
