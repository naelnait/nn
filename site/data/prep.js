// 033 — Préparation et suivi du vol
import { exam, a350 } from "./_h.js";
export default {
  code: "033", id: "prep", name: "Préparation du vol",
  chapters: [
    { id: "carburant", title: "Carburant", topics: [
      { id: "politique", title: "Calcul du carburant (politique EASA)", layers: ["carburant"], view: "top",
        keywords: "délestage roulage étape contingency 5 % dégagement réserve finale 30 min discrétionnaire",
        html: `<div class="tw"><table><thead><tr><th>Élément</th><th>Règle de base (CAT.OP.MPA.181, schéma standard)</th></tr></thead><tbody>
<tr><td>Roulage</td><td>Mise en route, roulage, APU</td></tr><tr><td>Étape (trip)</td><td>Décollage → atterrissage à destination</td></tr>
<tr><td>Contingence</td><td>En général 5 % du trip (avec un minimum, ex. 5 min d'attente à 1500 ft)</td></tr>
<tr><td>Dégagement</td><td>Remise des gaz → atterrissage au dégagement</td></tr>
<tr><td>Réserve finale</td><td><strong>30 min</strong> d'attente à 1500 ft au-dessus du terrain (réacteurs)</td></tr>
<tr><td>Supplémentaire / discrétionnaire</td><td>Selon besoin (EDTO, panne) / décision du commandant</td></tr></tbody></table></div>
<p>Le carburant minimal à l'atterrissage protège la réserve finale : si elle risque d'être entamée, annoncer « MINIMUM FUEL », puis « MAYDAY FUEL » si l'atterrissage se fera en dessous.</p>
${a350(`<p>Capacité ≈ 141 000 L ; masse convertie avec la densité réelle au chargement.</p>`)}` },
    ] },
    { id: "edto", title: "Long-courrier", topics: [
      { id: "edto", title: "EDTO / ETOPS et points critiques", parts: ["engine-*"], components: ["cargo-bottle"], layers: ["incendie"], view: "overview",
        keywords: "ETOPS EDTO 60 minutes temps de déroutement aérodrome adéquat point critique PNR ETP",
        html: `<p>Un bimoteur qui s'éloigne de plus de <strong>60 min</strong> (à vitesse monomoteur, air calme) d'un aérodrome adéquat doit être approuvé <strong>EDTO</strong> (ETOPS) : fiabilité moteur, systèmes, procédures, et carburant critique.</p>
<ul><li>Le temps de déroutement maximal approuvé dépend notamment de la capacité de l'extinction soute et des systèmes critiques.</li><li><strong>Point équitemps (ETP)</strong> : même temps pour rejoindre deux aérodromes ; il se déplace vers le vent.</li><li><strong>Point de non-retour (PNR)</strong> : dernier point permettant de revenir au départ avec les réserves.</li><li>Scénario de carburant critique : dépressurisation + panne moteur au point critique, descente vers 10 000 ft.</li></ul>
${a350(`<p>Conçu pour des approbations EDTO de longue durée (jusqu'à 370 min selon l'approbation).</p>`)}` },
    ] },
    { id: "plan", title: "Plan de vol", topics: [
      { id: "fpl", title: "Plan de vol OACI et NOTAM", parts: ["cockpit"], view: "cockpit",
        keywords: "FPL case 10 équipements PBN RVSM NOTAM dépôt 3 h",
        html: `<ul><li>Dépôt du plan de vol au moins 60 min avant le départ (jusqu'à 3 h avant pour les vols IFR soumis à la gestion des flux en Europe).</li><li>Case 10 : équipements (radio, navigation, surveillance) ; case 18 : PBN, RVSM, etc.</li><li>Dossier de vol : météo (TAF, METAR, cartes significatives, vents), NOTAM, performances, masse et centrage, carburant.</li></ul>` },
    ] },
  ],
};
