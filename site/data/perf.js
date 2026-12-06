// 032 — Performances
import { exam, a350, f } from "./_h.js";
export default {
  code: "032", id: "perf", name: "Performances",
  chapters: [
    { id: "decollage", title: "Décollage", topics: [
      { id: "distances-declarees", title: "Distances déclarées : TORA, TODA, ASDA, LDA", scene: "declared", parts: [],
        keywords: "TORA TODA ASDA LDA prolongement d'arrêt stopway prolongement dégagé clearway seuil décalé distances déclarées piste",
        html: `<p>La vue montre une piste de 3000 m avec un seuil décalé de 300 m, un prolongement d'arrêt (stopway) de 200 m et un prolongement dégagé (clearway) de 400 m. Les barres de couleur à côté de la piste sont les quatre distances publiées par l'exploitant d'aérodrome (AIP).</p>
<figure class="rwy-fig"><svg viewBox="0 0 640 250" role="img" aria-label="Schéma des distances déclarées">
<style>.t{font:600 12px Inter,system-ui,sans-serif;fill:#e6edf5}.s{font:11px Inter,system-ui,sans-serif;fill:#9fb0c3}</style>
<rect x="0" y="0" width="640" height="250" fill="#14211a" rx="8"/>
<rect x="40" y="60" width="480" height="34" fill="#34373c"/>
<rect x="520" y="60" width="32" height="34" fill="#55585d"/>
<path d="M524 66l10 11-10 11M536 66l10 11-10 11" stroke="#e0b12a" stroke-width="3" fill="none"/>
<rect x="520" y="40" width="64" height="74" fill="none" stroke="#6fe0a0" stroke-dasharray="5 4"/>
<line x1="88" y1="60" x2="88" y2="94" stroke="#fff" stroke-width="3"/>
<g stroke="#fff" stroke-width="2"><path d="M50 77h26M70 72l7 5-7 5"/></g>
<line x1="40" y1="77" x2="520" y2="77" stroke="#fff" stroke-dasharray="8 6" opacity=".55"/>
<text class="s" x="40" y="30">Seuil décalé</text><text class="s" x="470" y="30">Stopway</text><text class="s" x="560" y="30">Clearway</text>
<g font-family="Inter,system-ui,sans-serif">
<line x1="40" y1="128" x2="520" y2="128" stroke="#4cc2ff" stroke-width="5"/><text class="t" x="44" y="146">TORA = 3000 m</text>
<line x1="40" y1="160" x2="552" y2="160" stroke="#ff9f43" stroke-width="5"/><text class="t" x="44" y="178">ASDA = TORA + stopway = 3200 m</text>
<line x1="40" y1="192" x2="584" y2="192" stroke="#5ee08f" stroke-width="5"/><text class="t" x="44" y="210">TODA = TORA + clearway = 3400 m</text>
<line x1="88" y1="224" x2="520" y2="224" stroke="#c58bff" stroke-width="5"/><text class="t" x="92" y="242">LDA = depuis le seuil décalé = 2700 m</text>
</g>
<text class="s" x="300" y="52">Piste 09 →</text>
</svg><figcaption>Piste de l'exemple : 3000 m, seuil décalé 300 m, stopway 200 m, clearway 400 m.</figcaption></figure>
<ul><li><strong>TORA</strong> (take-off run available) : longueur de piste utilisable pour le roulement au décollage.</li>
<li><strong>ASDA</strong> (accelerate-stop distance available) = TORA + prolongement d'arrêt. Sert au décollage interrompu.</li>
<li><strong>TODA</strong> (take-off distance available) = TORA + prolongement dégagé. Sert à la distance jusqu'à 35 ft.</li>
<li><strong>LDA</strong> (landing distance available) : depuis le seuil (ici décalé) jusqu'à l'extrémité de piste.</li></ul>
<p>Le <strong>prolongement d'arrêt</strong> doit pouvoir supporter l'avion lors d'un arrêt ; il n'est pas utilisable pour le roulement normal. Le <strong>prolongement dégagé</strong> est une zone sans obstacle (au-dessus d'un plan montant de 1,25 %), sous le contrôle de l'aérodrome ; on ne roule pas dessus, on le survole.</p>
${exam(`<p>Toujours TORA ≤ ASDA et TORA ≤ TODA. Dans les calculs, la partie de clearway prise en compte est limitée à la moitié de la distance de vol entre VLOF et 35 ft (règle « TORA + ½ segment aérien »).</p>`)}` },
      { id: "vitesses", title: "V1, VR, V2 et distances de décollage", scene: "takeoff", parts: ["flap-*", "slat-*", "engine-*"], anim: { slats: 0.75, flaps: 0.3, fan: 1 }, controls: [],
        keywords: "V1 VR V2 VEF TODA ASDA TORA décollage interrompu continué",
        html: `<p>L'animation montre un décollage tous moteurs (temps accéléré) : repères de V1, VR et VLOF sur la piste, rotation vers l'assiette de montée, portique de 35 ft. Valeurs indicatives (V1 140 kt, VR 145 kt, V2 ≈ 157 kt), elles dépendent de la masse et des conditions.</p>
<ul><li><strong>V1</strong> : vitesse de décision ; au-delà, le décollage est poursuivi en cas de panne moteur. VMCG ≤ V1 ≤ VR, et V1 ≤ VMBE (énergie freins).</li><li><strong>VR</strong> : vitesse de rotation (≥ 1,05 VMCA).</li><li><strong>V2</strong> : vitesse de sécurité au décollage, atteinte à 35 ft avec un moteur en panne (≥ 1,13 VSR et ≥ 1,1 VMCA).</li></ul>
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
      { id: "distances", title: "Distances d'atterrissage et piste contaminée", scene: "landing", parts: ["spoiler-*", "reverser-*", "main-gear-*"], components: ["brakes", "antiskid"], anim: { slats: 1, flaps: 1 }, controls: [],
        keywords: "LDA VREF 1,23 VSR 60 % 1,67 1,15 contaminée mouillée RCAM",
        html: `<p>L'animation montre une approche sur un plan de 3°, le passage du seuil à 50 ft, l'arrondi, le toucher (déporteurs puis inverseurs) et le freinage jusqu'à l'arrêt. À côté de la piste : distance certifiée, distance requise (÷ 0,6) et LDA.</p>
<ul><li><strong>VREF</strong> ≥ 1,23 VSR0 (configuration d'atterrissage).</li><li>Distance requise à la préparation (piste sèche) : distance certifiée / <strong>0,6</strong> (soit × 1,67), depuis 50 ft.</li><li>Piste mouillée : × 1,15 supplémentaire. Contaminée : données spécifiques (et au moins la valeur mouillée).</li><li>Moyens de décélération : déporteurs sol (essentiels), freins avec anti-patinage, inverseurs (non crédités sur piste sèche).</li></ul>
${exam(`<p>En vol, vérification de la distance d'atterrissage au moment de l'approche (in-flight landing distance, marge de 15 % selon l'état de surface signalé par le RCAM / GRF).</p>`)}` },
    ] },
  ],
};
