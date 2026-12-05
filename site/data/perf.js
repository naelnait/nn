// 032 — Performances
import { exam, a350, f } from "./_h.js";
export default {
  code: "032", id: "perf", name: "Performances",
  chapters: [
    { id: "decollage", title: "Décollage", topics: [
      { id: "vitesses", title: "V1, VR, V2 et distances de décollage", parts: ["flap-*", "slat-*", "engine-*"], view: "side", anim: { slats: 0.75, flaps: 0.3 }, controls: ["flaps"],
        keywords: "V1 VR V2 VEF TODA ASDA TORA décollage interrompu continué",
        html: `<ul><li><strong>V1</strong> : vitesse de décision ; au-delà, le décollage est poursuivi en cas de panne moteur. VMCG ≤ V1 ≤ VR, et V1 ≤ VMBE (énergie freins).</li><li><strong>VR</strong> : vitesse de rotation (≥ 1,05 VMCA).</li><li><strong>V2</strong> : vitesse de sécurité au décollage, atteinte à 35 ft avec un moteur en panne (≥ 1,13 VSR et ≥ 1,1 VMCA).</li></ul>
<p>Distances disponibles : <strong>TORA</strong> (roulement), <strong>TODA</strong> = TORA + prolongement dégagé (clearway), <strong>ASDA</strong> = TORA + prolongement d'arrêt (stopway). La distance de décollage requise est la plus grande de : un moteur en panne à VEF (jusqu'à 35 ft) et tous moteurs × 1,15.</p>
${exam(`<p>Masse ↑, altitude ↑, température ↑, vent arrière, pente montante, piste contaminée → distances ↑.</p>`)}` },
      { id: "configuration", title: "Choix de configuration et poussée réduite", parts: ["flap-*", "slat-*"], view: "wingRear", anim: { slats: 0.85, flaps: 0.5 }, controls: ["flaps"],
        keywords: "CONF 1+F 2 3 flex température assumée derate",
        html: `<p>Plus de volets : vitesses et distances de roulement ↓, mais pente de montée ↓ (traînée). Piste courte → configuration plus braquée ; obstacles lointains ou piste longue → configuration lisse pour la montée.</p>
<p><strong>Poussée réduite</strong> (FLEX / température assumée) : on calcule la poussée pour une température fictive plus élevée que l'ambiante quand la piste le permet ; elle réduit l'usure et l'EGT. Interdite sur piste contaminée (selon constructeur) ; la poussée maximale reste disponible à tout moment.</p>
${a350(`<p>Configurations de décollage 1+F, 2 ou 3 selon la piste et les obstacles.</p>`)}` },
    ] },
    { id: "montee", title: "Montée et croisière", topics: [
      { id: "segments", title: "Segments de montée (bimoteur)", parts: ["engine-*", "main-gear-*"], view: "side", anim: { gear: 0 }, controls: ["gear"],
        keywords: "second segment 2,4 % pente brute nette obstacles 35 ft 1500 ft",
        html: `<div class="tw"><table><thead><tr><th>Segment</th><th>Configuration</th><th>Pente brute min (bimoteur)</th></tr></thead><tbody>
<tr><td>1er</td><td>Train en rentrée, volets décollage, V2 (V_LOF→)</td><td>&gt; 0 %</td></tr><tr><td><strong>2e</strong></td><td>Train rentré, volets décollage, V2</td><td><strong>2,4 %</strong> (souvent limitant)</td></tr><tr><td>3e</td><td>Accélération et rentrée des volets en palier</td><td>—</td></tr><tr><td>Final</td><td>Lisse, poussée max continue, jusqu'à 1500 ft</td><td>1,2 %</td></tr></tbody></table></div>
<p>Franchissement d'obstacles : trajectoire <strong>nette</strong> = brute − 0,8 % (bimoteur), au-dessus des obstacles d'au moins 35 ft.</p>` },
      { id: "croisiere", title: "Croisière, plafond et indice de coût", parts: ["wing-*", "engine-*"], view: "top",
        keywords: "altitude optimale palier indice de coût LRC MRC distance spécifique",
        html: `<ul><li><strong>Distance spécifique</strong> (NM/kg) = TAS / consommation horaire.</li><li><strong>MRC</strong> (maximum range cruise) : distance spécifique max ; <strong>LRC</strong> : 1 % de distance en moins pour une vitesse sensiblement plus élevée.</li><li><strong>Indice de coût</strong> (CI) = coût du temps / coût du carburant : CI 0 = MRC, CI élevé = plus vite.</li><li>L'altitude optimale augmente quand la masse diminue (montées par paliers, step climb).</li></ul>` },
    ] },
    { id: "atterrissage", title: "Atterrissage", topics: [
      { id: "distances", title: "Distances d'atterrissage et piste contaminée", parts: ["spoiler-*", "reverser-*", "main-gear-*"], components: ["brakes", "antiskid"], view: "gear", anim: { spoilers: 1, reverser: 1, fan: 0.6, slats: 1, flaps: 1 }, controls: ["spoilers", "reverser"],
        keywords: "LDA VREF 1,23 VSR 60 % 1,67 1,15 contaminée mouillée RCAM",
        html: `<ul><li><strong>VREF</strong> ≥ 1,23 VSR0 (configuration d'atterrissage).</li><li>Distance requise à la préparation (piste sèche) : distance certifiée / <strong>0,6</strong> (soit × 1,67), depuis 50 ft.</li><li>Piste mouillée : × 1,15 supplémentaire. Contaminée : données spécifiques (et au moins la valeur mouillée).</li><li>Moyens de décélération : déporteurs sol (essentiels), freins avec anti-patinage, inverseurs (non crédités sur piste sèche).</li></ul>
${exam(`<p>En vol, vérification de la distance d'atterrissage au moment de l'approche (in-flight landing distance, marge de 15 % selon l'état de surface signalé par le RCAM / GRF).</p>`)}` },
    ] },
  ],
};
