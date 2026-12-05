// 022 — Instrumentation
const box = (t, html, cls = "") => `<div class="box ${cls}"><span class="t">${t}</span>${html}</div>`;
const exam = (html) => box("À retenir pour l'examen", html, "exam");
const a350 = (html) => box("Sur l'A350-900", html, "a350");
const f = (s) => `<div class="formula">${s}</div>`;

export default {
  code: "022",
  id: "instruments",
  name: "Instrumentation",
  chapters: [
    {
      id: "anemobaro",
      title: "Instruments anémobarométriques",
      topics: [
        {
          id: "pitot-statique",
          title: "Circuit Pitot-statique et ADIRU",
          components: ["pitot", "static", "adm", "adiru", "aoa", "tat", "probe-heat"],
          layers: ["sondes"],
          view: "front",
          keywords: "pitot statique ADR ADC ADIRU obstruction drain",
          html: `<p>La sonde <strong>Pitot</strong> mesure la pression totale, les <strong>prises statiques</strong> la pression statique. Les modules ADM numérisent ces pressions ; la partie <strong>ADR</strong> de chaque ADIRU calcule vitesse, Mach, altitude, vitesse verticale, température.</p>
<h2>Pannes typiques</h2><div class="tw"><table><thead><tr><th>Obstruction</th><th>Anémomètre</th><th>Altimètre</th><th>Vario</th></tr></thead><tbody>
<tr><td>Pitot (drain ouvert)</td><td>Tend vers 0</td><td>Normal</td><td>Normal</td></tr>
<tr><td>Pitot + drain bouchés</td><td>Agit comme un altimètre (sur-indique en montée)</td><td>Normal</td><td>Normal</td></tr>
<tr><td>Statique</td><td>Sous-indique en montée, sur-indique en descente</td><td>Figé</td><td>Zéro</td></tr></tbody></table></div>
${a350(`<p>Trois ADIRU, sondes multiples comparées par les calculateurs ; une source aberrante est rejetée et l'équipage dispose de procédures « vitesse non fiable » (assiette et poussée de référence).</p>`)}`,
        },
        {
          id: "vitesses",
          title: "IAS, CAS, EAS, TAS et Mach",
          components: ["pitot", "static", "tat"],
          layers: ["sondes"],
          view: "front",
          keywords: "vitesse indiquée conventionnelle équivalente vraie compressibilité erreur de position",
          html: `<ul><li><strong>IAS</strong> : lue sur l'anémomètre.</li><li><strong>CAS</strong> = IAS corrigée des erreurs d'instrument et de <strong>position</strong> (implantation des prises).</li><li><strong>EAS</strong> = CAS corrigée de la <strong>compressibilité</strong> (EAS ≤ CAS, écart notable à grande vitesse et haute altitude).</li><li><strong>TAS</strong> = EAS × √(ρ0/ρ) : vitesse réelle par rapport à l'air ; environ +2 % par 1000 ft au-dessus de l'IAS.</li></ul>
${f("TAS = M × a    ;    a = 38,94·√T(K) kt")}
${exam(`<p>En montée à CAS constante, TAS et Mach augmentent ; à Mach constant, la CAS diminue. Ordre de vérification : I-C-E-T.</p>`)}`,
        },
        {
          id: "altimetre",
          title: "Altimétrie",
          components: ["static", "adiru"],
          layers: ["sondes"],
          view: "side",
          keywords: "QNH QFE QNE 1013 altitude pression erreur de température capsule",
          html: `<p>L'altimètre convertit la pression statique en altitude selon l'atmosphère type (ISA). Calage :</p>
<ul><li><strong>QNH</strong> : altitude au-dessus du niveau de la mer.</li><li><strong>QFE</strong> : hauteur au-dessus du terrain.</li><li><strong>1013,25 hPa</strong> (standard) : niveaux de vol.</li></ul>
<h2>Erreurs</h2><ul><li>Vers une basse pression avec un calage inchangé : l'altimètre <strong>sur-indique</strong> (« du haut vers le bas, attention en bas »).</li><li><strong>Air plus froid que l'ISA</strong> : l'avion est plus bas que l'altitude affichée (≈ 4 % par 10 °C d'écart) ; correction des altitudes minimales par grand froid.</li><li>Ordre de grandeur : 1 hPa ≈ 27–30 ft près du niveau de la mer.</li></ul>`,
        },
      ],
    },
    {
      id: "gyro",
      title: "Gyroscopie et références inertielles",
      topics: [
        {
          id: "irs",
          title: "Centrales inertielles (IRS)",
          components: ["adiru", "fms"],
          layers: ["sondes"],
          view: "front",
          keywords: "gyrolaser accéléromètre alignement dérive Schuler plateforme strapdown",
          html: `<p>Une centrale à composants liés (strapdown) contient des <strong>gyrolasers</strong> (effet Sagnac : deux faisceaux contrarotatifs dont la différence de fréquence mesure la rotation) et des <strong>accéléromètres</strong>. Par intégration : attitudes, cap vrai, vitesse sol, position.</p>
<ul><li><strong>Alignement</strong> au sol, avion immobile : la centrale détecte la verticale (gravité) et le nord vrai (rotation terrestre) ; la latitude est déterminée, la longitude doit être entrée (ou fournie par le GNSS).</li><li>La position <strong>dérive</strong> avec le temps (de l'ordre de 1 à 2 NM/h) : elle est recalée par le GNSS et les moyens radio dans le FMS.</li></ul>`,
        },
        {
          id: "compas",
          title: "Compas et cap",
          components: ["compass", "adiru"],
          layers: ["sondes"],
          view: "cockpit",
          keywords: "compas magnétique déviation déclinaison erreur de virage accélération",
          html: `<ul><li><strong>Déclinaison</strong> (variation) : nord vrai ↔ nord magnétique. <strong>Déviation</strong> : erreur due aux masses magnétiques de l'avion (carte de déviation).</li><li>Erreurs du compas magnétique (hémisphère nord) : en accélérant sur un cap est ou ouest, il indique un virage vers le nord ; en virage, il retarde en partant du nord et anticipe vers le sud.</li><li>Les centrales inertielles donnent le cap vrai ; le cap magnétique est calculé par une table de déclinaison (passage en cap vrai en régions polaires).</li></ul>`,
        },
      ],
    },
    {
      id: "systemes",
      title: "Systèmes d'affichage et de gestion",
      topics: [
        {
          id: "efis",
          title: "Écrans : PFD, ND, ECAM",
          parts: ["cockpit"],
          view: "cockpit",
          keywords: "PFD ND ECAM EWD SD affichage tête haute",
          html: `<ul><li><strong>PFD</strong> : horizon artificiel, vitesse (avec tendance, vitesses caractéristiques et bandes de protection), altitude, vitesse verticale, cap, modes du pilote automatique (FMA).</li><li><strong>ND</strong> : carte de navigation, route, météo radar, trafic TCAS, terrain.</li><li><strong>ECAM</strong> (Electronic Centralised Aircraft Monitoring) : paramètres moteurs, alarmes et procédures, synoptiques des systèmes.</li></ul>
${a350(`<p>Six grands écrans identiques et interchangeables, affichage tête haute (selon configuration), listes de vérification électroniques.</p>`)}`,
        },
        {
          id: "fms",
          title: "FMS, pilote automatique et automanette",
          components: ["fms", "prim", "mmr"],
          layers: ["sondes", "commandes"],
          view: "cockpit",
          keywords: "FMS pilote automatique directeur de vol automanette modes managé sélecté",
          html: `<ul><li><strong>FMS</strong> : base de données de navigation, plan de vol, calcul de position (IR/GNSS/DME), profil vertical, prédictions carburant, vitesses optimales (indice de coût).</li><li><strong>Directeur de vol</strong> : barres de guidage ; <strong>pilote automatique</strong> : exécute le guidage via les commandes de vol ; <strong>automanette</strong> : poussée ou vitesse.</li><li>Modes <strong>managés</strong> (guidage FMS) ou <strong>sélectés</strong> (valeurs choisies sur le FCU). Toujours lire et annoncer les changements du FMA.</li></ul>`,
        },
        {
          id: "alertes",
          title: "TAWS, TCAS, radioaltimètre",
          components: ["aess", "xpdr-ant", "radalt", "wxr"],
          layers: ["sondes"],
          view: "below",
          keywords: "GPWS EGPWS TCAS TA RA radioaltimètre mode S",
          html: `<ul><li><strong>Radioaltimètre</strong> : hauteur réelle jusqu'à ≈ 2500 ft (annonces, atterrissage automatique, GPWS).</li><li><strong>(E)GPWS / TAWS</strong> : modes de base (taux de descente, rapprochement du sol, perte d'altitude après décollage, configuration, descente sous le glide) + base de données terrain pour les alertes anticipées.</li><li><strong>TCAS II</strong> : interroge les transpondeurs voisins. <strong>TA</strong> (avis de trafic), puis <strong>RA</strong> (avis de résolution vertical) : on suit le RA même contre une clairance ATC, puis on en informe le contrôle.</li></ul>`,
        },
        {
          id: "enregistreurs",
          title: "Enregistreurs de vol",
          components: ["cvr", "fdr", "elt"],
          layers: ["sondes"],
          view: "tail",
          keywords: "CVR FDR boîtes noires ULB balise",
          html: `<p>Placés à l'arrière, zone la mieux préservée en cas d'accident : <strong>FDR</strong> (paramètres, au moins 25 h) et <strong>CVR</strong> (sons du poste, 25 h sur les avions récents). Coques résistant au choc, au feu et à l'immersion, balise sous-marine. L'ELT émet sur 406 MHz.</p>`,
        },
      ],
    },
  ],
};
