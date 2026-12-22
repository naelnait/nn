// 032 — Performances
import { exam, a350, f, q, quiz } from "./_h.js";
export default {
  code: "032", id: "perf", name: "Performances",
  chapters: [
    { id: "bases", title: "Notions générales et théorie", topics: [
      { id: "generalites", title: "Classes de performances, brut et net, facteurs d'influence", parts: ["wing-*", "engine-*"], view: "overview",
        keywords: "classe A B C performances brutes nettes marge de sécurité altitude-pression altitude-densité masse température vent pente piste mouillée contaminée facteurs 50 % 150 % vent",
        html: `<h2>Classes de performances</h2>
<div class="tw"><table><tbody>
<tr><td><strong>Classe A</strong></td><td>Avions multimoteurs à turbopropulseurs avec plus de 9 sièges passagers ou plus de 5 700 kg, et tous les avions multimoteurs à turboréacteurs. Certification CS-25 : la panne du moteur critique est prise en compte à tout moment du décollage.</td></tr>
<tr><td><strong>Classe B</strong></td><td>Avions à hélices de 9 sièges passagers ou moins et de 5 700 kg ou moins (CS-23). Une panne moteur au décollage n'est pas forcément couverte.</td></tr>
<tr><td>Classe C</td><td>Avions à moteurs à pistons de plus de 9 sièges ou de plus de 5 700 kg.</td></tr></tbody></table></div>
<h2>Brut, net et facteurs</h2>
<ul><li><strong>Performances brutes</strong> : performances moyennes démontrées en essais, sans marge.</li>
<li><strong>Performances nettes</strong> : performances brutes diminuées d'une marge (par exemple une pente réduite de 0,8 % pour un bimoteur au décollage) pour couvrir la dispersion entre avions, l'usure et la technique de pilotage. On les utilise pour le franchissement d'obstacles.</li>
<li>Les <strong>coefficients réglementaires</strong> (1,15 ; 1,67…) s'appliquent aux distances. Si une question demande une distance « requise », il faut appliquer les facteurs ; si elle demande la distance réelle, non.</li>
<li><strong>Vent</strong> : on ne retient que <strong>50 % de la composante de face</strong> et l'on majore de <strong>150 % la composante arrière</strong> (classe A : déjà intégré dans les abaques du constructeur ; classe B : à appliquer si l'abaque ne le fait pas).</li></ul>
<h2>Effet des paramètres</h2>
<div class="tw"><table><thead><tr><th>Paramètre ↑</th><th>Effet</th></tr></thead><tbody>
<tr><td>Masse</td><td>Vitesses de décollage et d'atterrissage ↑, distances ↑, pente de montée ↓, plafond ↓</td></tr>
<tr><td>Altitude-pression, température (donc altitude-densité)</td><td>Densité ↓ : poussée ↓ et TAS ↑ pour une même IAS → distances ↑, pentes ↓</td></tr>
<tr><td>Vent de face</td><td>Distances au sol ↓, pente sol ↑ ; le taux de montée n'est pas modifié</td></tr>
<tr><td>Pente de piste montante</td><td>Décollage plus long, arrêt plus court ; à l'atterrissage, distance ↓</td></tr>
<tr><td>Piste mouillée ou contaminée</td><td>Freinage ↓ : distances d'arrêt ↑ ; contaminant épais : traînée d'accélération ↑</td></tr>
<tr><td>Volets</td><td>Vitesses et distances de roulement ↓, mais traînée ↑ et pente de montée ↓</td></tr></tbody></table></div>
<p><strong>Altitude-pression</strong> : altitude lue avec 1013,25 hPa. <strong>Altitude-densité</strong> : altitude-pression corrigée de l'écart de température à l'atmosphère standard (environ 120 ft par °C). C'est elle qui gouverne les performances.</p>
${exam(`<ul><li>Classe A : tous les multiréacteurs ; classe B : hélices ≤ 9 sièges et ≤ 5 700 kg.</li><li>Net = brut − marge ; obstacles = trajectoire nette.</li><li>Vent : 50 % face, 150 % arrière.</li></ul>`)}
${quiz(
  q("Un turbopropulseur bimoteur de 8 sièges et 5 600 kg : quelle classe de performances ?", "Classe B (avion à hélices, 9 sièges ou moins et 5 700 kg ou moins)."),
  q("Le vent de face réel est de 20 kt. Quelle valeur retient-on pour le calcul ?", "10 kt (50 % de la composante de face)."),
)}` },
      { id: "theorie", title: "Théorie : courbes de traînée, vitesses caractéristiques, montée et descente", parts: ["wing-*", "engine-*"], view: "side",
        keywords: "courbe de traînée puissance nécessaire VMD VMP Vx Vy pente de montée (T-D)/W taux de montée vitesse ascensionnelle réacteur hélice second régime plafond absolu de service autonomie distance franchissable plané finesse descente Mach constant IAS constante",
        html: `<h2>Courbes de traînée et de puissance</h2>
<ul><li><strong>Traînée totale</strong> = traînée induite (diminue avec la vitesse) + traînée parasite (augmente avec le carré de la vitesse). Son minimum est à <strong>VMD</strong>, vitesse de finesse maximale.</li>
<li><strong>Puissance nécessaire</strong> = traînée × TAS. Son minimum, <strong>VMP</strong>, est inférieur à VMD.</li>
<li>Sous VMD, on est au <strong>second régime</strong> (côté arrière de la courbe) : pour ralentir il faut plus de poussée ; la vitesse est instable, il faut piloter la vitesse à la poussée.</li>
<li>Masse ↑ : la courbe se déplace vers le haut et la droite (VMD plus élevée). Volets et train sortis : traînée parasite ↑, VMD plus basse.</li></ul>
<h2>Montée</h2>
${f(`sin γ ≈ pente = (T − D) / W   ·   taux de montée = pente × TAS = (T − D) · V / W`)}
<div class="tw"><table><thead><tr><th></th><th>Avion à réaction (poussée ≈ constante)</th><th>Avion à hélice (puissance ≈ constante)</th></tr></thead><tbody>
<tr><td><strong>Vx</strong> (pente max, franchissement d'obstacles)</td><td>VMD (excédent de poussée maximal)</td><td>Inférieure à VMD, proche de VMP</td></tr>
<tr><td><strong>Vy</strong> (taux max)</td><td>Supérieure à VMD (excédent de puissance maximal)</td><td>VMD</td></tr>
<tr><td>Autonomie max (temps)</td><td>VMD (débit carburant minimal)</td><td>VMP</td></tr>
<tr><td>Distance franchissable max</td><td>≈ 1,32 VMD (V/D maximal)</td><td>VMD</td></tr></tbody></table></div>
<ul><li>On a toujours Vx &lt; Vy. Avec l'altitude, Vx (en IAS) augmente un peu, Vy diminue ; elles se rejoignent au <strong>plafond absolu</strong>.</li>
<li><strong>Plafond absolu</strong> : taux de montée nul. <strong>Plafond pratique</strong> (de service) : taux de montée encore égal à 100 ft/min (les compagnies retiennent souvent 300 ft/min pour les avions à réaction).</li>
<li>La pente maximale n'est obtenue qu'en air calme ; le vent de face augmente la pente par rapport au sol (meilleur franchissement d'obstacles) sans changer le taux de montée.</li>
<li>Montée à IAS constante : la TAS augmente, le Mach aussi. Au-dessus de l'<strong>altitude de conjonction</strong> (crossover), on poursuit à Mach constant, ce qui fait baisser l'IAS.</li>
<li>Panne d'un moteur sur bimoteur : poussée divisée par deux, mais l'<strong>excédent de poussée</strong> diminue de plus de 50 % (la traînée augmente : dérapage, braquage de direction). Vx et Vy baissent.</li></ul>
<h2>Descente et plané</h2>
<ul><li>Pente de plané minimale à VMD (finesse maximale) ; elle ne dépend pas de la masse, mais la vitesse correspondante augmente avec la masse.</li>
<li>Vent de face : voler un peu plus vite que VMD pour maximiser la distance par rapport au sol ; vent arrière : un peu moins vite.</li>
<li>Descente à <strong>Mach constant</strong> : l'IAS augmente en descendant (attention à VMO). À <strong>IAS constante</strong> : traînée constante, pente sensiblement constante.</li>
<li>Descente continue (CDA) : l'avion reste haut plus longtemps, moteurs au ralenti : moins de bruit et de carburant.</li></ul>
${exam(`<ul><li>Réacteur : Vx = VMD, Vy > VMD, distance max ≈ 1,32 VMD.</li><li>Hélice : Vy = VMD, autonomie max = VMP.</li><li>Pente = (T − D)/W ; taux = pente × TAS.</li><li>Vent : change la pente sol, pas le taux de montée.</li></ul>`)}
${quiz(
  q("Un avion à réaction doit franchir un obstacle proche après le décollage. À quelle vitesse monter ?", "À Vx, qui correspond pour un réacteur à VMD (excédent de poussée maximal)."),
  q("Un avion monte à 10 % de pente avec une vitesse sol de 150 kt. Quel est son taux de montée approximatif ?", "Environ 1 500 ft/min (pente × vitesse sol : 0,10 × 150 kt × 101,3 ft/min par kt ≈ 1 520 ft/min)."),
  q("Pourquoi l'excédent de poussée diminue-t-il de plus de moitié après une panne sur un bimoteur ?", "La poussée est divisée par deux, mais la traînée augmente (moteur arrêté, braquage de la gouverne de direction, dérapage)."),
)}` },
    ] },
    { id: "decollage", title: "Décollage", topics: [
      { id: "distances-declarees", title: "Distances déclarées : TORA, TODA, ASDA, LDA", scene: "declared", parts: [],
        keywords: "TORA TODA ASDA LDA prolongement d'arrêt stopway prolongement dégagé clearway seuil décalé distances déclarées piste équilibrée balanced field",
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
<p>Le <strong>prolongement d'arrêt</strong> a la largeur de la piste et doit pouvoir supporter l'avion lors d'un arrêt ; il n'est pas utilisable pour le roulement normal. Le <strong>prolongement dégagé</strong> est une zone sans obstacle (au-dessus d'un plan montant de 1,25 %), sous le contrôle de l'aérodrome, d'au moins 500 ft (152 m) de large ; on ne roule pas dessus, on le survole. La longueur de prolongement dégagé prise en compte ne dépasse pas la moitié de la TORA.</p>
<h2>Piste équilibrée</h2>
<ul><li>Sans prolongement d'arrêt ni prolongement dégagé, ASDA = TODA = TORA : la piste est dite <strong>équilibrée</strong>.</li>
<li>Augmenter V1 allonge la distance d'accélération-arrêt et raccourcit la distance de décollage (on continue plus tôt). La <strong>V1 équilibrée</strong> est celle pour laquelle ces deux distances sont égales ; elle donne la longueur de piste requise la plus faible en cas de panne moteur (distance de piste équilibrée).</li>
<li>Avec un <strong>prolongement d'arrêt</strong> (ASDA &gt; TODA) : on peut choisir une V1 plus élevée. Avec un <strong>prolongement dégagé</strong> (TODA &gt; ASDA) : V1 plus basse, mais masse de décollage plus élevée possible.</li></ul>
${exam(`<p>Toujours TORA ≤ ASDA et TORA ≤ TODA. Dans les calculs, la partie de clearway prise en compte est limitée à la moitié de la distance de vol entre VLOF et 35 ft (règle « TORA + ½ segment aérien »).</p>`)}
${quiz(
  q("Une piste n'a ni stopway ni clearway. Que vaut V1 pour la masse maximale autorisée par la piste ?", "La V1 équilibrée, pour laquelle la distance d'accélération-arrêt est égale à la distance de décollage avec un moteur en panne."),
  q("Quel effet a une augmentation de V1 sur l'ASD et la TOD ?", "L'ASD augmente et la TOD (un moteur en panne) diminue."),
)}` },
      { id: "vitesses", title: "V1, VR, V2 et distances de décollage", scene: "takeoff", parts: ["flap-*", "slat-*", "engine-*"], anim: { slats: 0.75, flaps: 0.3, fan: 1 }, controls: [],
        keywords: "V1 VR V2 VEF VMCG VMCA VMU VLOF VMBE VFTO TOD TOR ASD piste sèche mouillée 15 ft 35 ft 1,15 décollage interrompu continué",
        html: `<p>L'animation montre un décollage tous moteurs (temps accéléré) : repères de V1, VR et VLOF sur la piste, rotation vers l'assiette de montée, portique de 35 ft. Valeurs indicatives (V1 140 kt, VR 145 kt, V2 ≈ 157 kt), elles dépendent de la masse et des conditions.</p>
<h2>Les vitesses</h2>
<div class="tw"><table><tbody>
<tr><td><strong>VMCG</strong></td><td>Vitesse minimale de contrôle au sol : panne du moteur critique, contrôle par la seule gouverne de direction (sans roulette de nez), écart latéral ≤ 30 ft</td></tr>
<tr><td><strong>VMCA</strong></td><td>Vitesse minimale de contrôle en vol : inclinaison ≤ 5° du côté du moteur en marche ; au plus 1,13 VSR</td></tr>
<tr><td><strong>VEF</strong></td><td>Vitesse à laquelle on suppose la panne du moteur critique ; VEF ≥ VMCG</td></tr>
<tr><td><strong>V1</strong></td><td>Vitesse de décision : vitesse maximale à laquelle le pilote peut commencer l'arrêt, et vitesse minimale à laquelle il peut poursuivre après une panne à VEF. VMCG ≤ V1 ≤ VR et V1 ≤ VMBE</td></tr>
<tr><td><strong>VR</strong></td><td>Vitesse de rotation : VR ≥ V1 et ≥ 1,05 VMCA ; permet d'atteindre V2 à 35 ft</td></tr>
<tr><td><strong>VMU</strong></td><td>Vitesse minimale de décollage (queue au sol) ; VLOF ≥ 1,1 VMU tous moteurs, 1,05 VMU un moteur en panne</td></tr>
<tr><td><strong>VLOF</strong></td><td>Vitesse de décollage des roues</td></tr>
<tr><td><strong>V2</strong></td><td>Vitesse de sécurité au décollage, atteinte à 35 ft un moteur en panne : ≥ 1,13 VSR (réacteurs, turbopropulseurs bi et trimoteurs ; 1,08 VSR pour les quadriturbopropulseurs) et ≥ 1,1 VMCA</td></tr>
<tr><td><strong>VMBE</strong></td><td>Vitesse maximale d'énergie freins : au-delà, les freins ne peuvent absorber l'énergie d'un arrêt</td></tr>
<tr><td><strong>VTIRE</strong></td><td>Vitesse maximale des pneus</td></tr>
<tr><td><strong>VFTO</strong></td><td>Vitesse finale de décollage, en configuration lisse : ≥ 1,18 VSR</td></tr></tbody></table></div>
<h2>Distances de classe A</h2>
<ul><li><strong>Distance de décollage</strong> (TOD) : la plus grande de la distance jusqu'à 35 ft avec panne à VEF, et de 1,15 × la distance tous moteurs jusqu'à 35 ft. Elle doit être ≤ TODA.</li>
<li><strong>Roulement</strong> (TOR) : si un prolongement dégagé existe, jusqu'au point situé à mi-chemin entre VLOF et 35 ft (même règle des 1,15 pour tous moteurs). Elle doit être ≤ TORA.</li>
<li><strong>Distance accélération-arrêt</strong> (ASD) : accélération jusqu'à VEF, reconnaissance jusqu'à V1, puis l'équivalent de 2 s à V1, et arrêt complet ; la plus grande des valeurs tous moteurs et un moteur en panne. Freinage supposé commencer à V1. Doit être ≤ ASDA. Les inverseurs ne sont crédités que sur piste mouillée ou contaminée.</li>
<li>Piste <strong>mouillée</strong> : la hauteur de fin de décollage un moteur en panne est réduite à <strong>15 ft</strong> (au lieu de 35 ft) ; V1 est souvent plus basse.</li>
<li>Les facteurs (masse, altitude, température, vent, pente) font varier ces distances ; la masse maximale au décollage est la plus faible des masses limitées par la piste, la montée, les obstacles, les pneus, l'énergie freins et les structures.</li></ul>
${exam(`<ul><li>VMCG ≤ VEF &lt; V1 ≤ VR ; V1 ≤ VMBE.</li><li>V2 ≥ 1,13 VSR et ≥ 1,1 VMCA ; VR ≥ 1,05 VMCA.</li><li>TOD = max(OEI, 1,15 × AEO).</li><li>Piste mouillée : 15 ft.</li></ul>`)}
${quiz(
  q("Pourquoi V1 ne peut-elle pas être inférieure à VMCG ?", "Si un moteur tombe en panne et que le pilote poursuit, il doit pouvoir garder le contrôle sur la piste avec la seule gouverne de direction, ce qui exige d'être au-dessus de VMCG."),
  q("La distance de décollage un moteur en panne vaut 2 400 m ; tous moteurs 2 000 m. Quelle est la TOD retenue ?", "2 400 m (1,15 × 2 000 = 2 300 m, inférieur à 2 400 m)."),
  q("Sur piste mouillée, à quelle hauteur se termine la distance de décollage un moteur en panne ?", "15 ft."),
)}` },
      { id: "configuration", title: "Choix de configuration, poussée réduite et masse maximale", parts: ["flap-*", "slat-*"], view: "wingRear", anim: { slats: 0.85, flaps: 0.5 }, controls: ["flaps"],
        keywords: "CONF 1+F 2 3 flex température assumée derate poussée réduite 25 % masse maximale au décollage limitations piste montée obstacles freins pneus structure PLTOM",
        html: `<h2>Configuration</h2>
<p>Plus de volets : vitesses et distances de roulement ↓, mais pente de montée ↓ (traînée). Piste courte → configuration plus braquée ; obstacles lointains ou piste longue → configuration moins braquée pour la montée. Un obstacle lointain est mieux franchi avec peu de volets (meilleure pente), un obstacle proche avec plus de volets (décollage plus court).</p>
<h2>Poussée réduite</h2>
<ul><li><strong>Température assumée (FLEX)</strong> : on calcule la poussée pour une température fictive plus élevée que l'ambiante, tant que les performances restent suffisantes. Réduction au plus de <strong>25 %</strong> de la poussée maximale de décollage. La poussée maximale (TOGA) peut être sélectionnée à tout moment. Les vitesses de contrôle restent celles de la poussée maximale.</li>
<li><strong>Derate</strong> : poussée de décollage réduite certifiée comme une limite à part entière. On ne peut pas revenir à TOGA en cas de panne (les vitesses ont été calculées avec une VMCG plus basse). Intérêt : VMCG plus faible, donc V1 plus basse et masse plus élevée sur piste courte ou contaminée ; autorisé sur piste contaminée, contrairement à la FLEX (admise en général sur piste mouillée si les données de performance la couvrent, interdite sur piste contaminée).</li>
<li>Avantages : moins d'usure, d'EGT et de coûts d'entretien.</li></ul>
<h2>Masse maximale au décollage</h2>
<p>La masse retenue est la plus faible de :</p>
<ul><li>la masse maximale structurale ;</li>
<li>la masse limitée par la <strong>piste</strong> (TOD, TOR, ASD) ;</li>
<li>la masse limitée par la <strong>montée</strong> (pentes minimales des segments) ;</li>
<li>la masse limitée par les <strong>obstacles</strong> (trajectoire nette) ;</li>
<li>les masses limitées par l'énergie des freins (VMBE) et la vitesse des pneus ;</li>
<li>la masse permettant de respecter la masse maximale à l'atterrissage à destination (après consommation du carburant prévu).</li></ul>
${a350(`<p>Configurations de décollage 1+F, 2 ou 3 selon la piste et les obstacles ; les calculs de performances (vitesses, poussée réduite) sont faits avec l'outil de performances de l'exploitant puis saisis dans le FMS.</p>`)}
${exam(`<ul><li>FLEX : TOGA toujours disponible ; réduction ≤ 25 % ; interdite en général sur piste contaminée.</li><li>Derate : pas de retour à TOGA ; VMCG plus basse ; utilisable sur piste contaminée.</li><li>Masse de décollage = minimum de toutes les limitations.</li></ul>`)}
${quiz(
  q("Pourquoi le derate peut-il permettre une masse plus élevée sur une piste courte et glissante ?", "Il réduit la VMCG, ce qui permet une V1 plus basse ; l'arrêt sur la piste glissante est alors plus court."),
  q("Après une panne moteur au décollage en poussée FLEX, peut-on afficher TOGA ?", "Oui : la poussée maximale reste disponible à tout moment avec la température assumée."),
)}` },
      { id: "obstacles", title: "Trajectoire de décollage et franchissement d'obstacles", parts: ["engine-*", "wing-*"], view: "side",
        keywords: "trajectoire de décollage nette brute 35 ft 0,8 % 0,9 % 1 % aire de prise en compte des obstacles 90 m 0,125 D 60 m demi-envergure 300 m 600 m 900 m inclinaison 15° 25° 400 ft hauteur d'accélération 1500 ft",
        html: `<ul><li>La <strong>trajectoire de décollage</strong> commence à l'arrêt et se termine à 1 500 ft au-dessus de la surface de décollage, ou à la fin de la transition en configuration de route à VFTO, le plus haut des deux.</li>
<li>La <strong>trajectoire nette</strong> (pente brute diminuée de <strong>0,8 %</strong> pour un bimoteur, 0,9 % pour un trimoteur, 1 % pour un quadrimoteur) doit passer à au moins <strong>35 ft</strong> au-dessus de tous les obstacles de l'aire de prise en compte.</li>
<li>La panne du moteur critique est supposée à VEF. La hauteur d'accélération (début de la rentrée des volets) est d'au moins 400 ft.</li></ul>
<h2>Aire de prise en compte des obstacles</h2>
<ul><li>Demi-largeur au départ : <strong>90 m</strong> (ou 60 m + demi-envergure si l'envergure est inférieure à 60 m), augmentée de <strong>0,125 × D</strong>, D étant la distance parcourue depuis l'extrémité de la TODA (ou de la TOD si un virage commence avant).</li>
<li>Demi-largeur maximale : <strong>300 m</strong> si le changement de route ne dépasse pas 15° et si la précision de navigation est suffisante, 600 m sinon ; 600 m et 900 m si le changement de route dépasse 15°.</li></ul>
<h2>Virages</h2>
<ul><li>Pas d'inclinaison avant 50 ft (ou la demi-envergure si elle est supérieure).</li>
<li>Jusqu'à 400 ft : 15° au maximum. Au-dessus : 25° au maximum (inclinaison intermédiaire possible avec approbation).</li>
<li>Un virage augmente la vitesse de décrochage et la traînée : la pente diminue, il faut en tenir compte dans le calcul.</li></ul>
${exam(`<ul><li>Net = brut − 0,8 % (bimoteur) ; marge 35 ft.</li><li>90 m + 0,125 D ; max 300 / 600 m (≤ 15°), 600 / 900 m (> 15°).</li><li>Fin de trajectoire : 1 500 ft.</li></ul>`)}
${quiz(
  q("À 2 000 m de la fin de la TODA, quelle est la demi-largeur de l'aire de prise en compte (avion de plus de 60 m d'envergure) ?", "90 + 0,125 × 2 000 = 340 m ; plafonnée à 300 m si la route change de moins de 15° avec une navigation précise, sinon 340 m (jusqu'à 600 m)."),
  q("Un bimoteur a une pente brute de 3,0 %. Quelle pente nette sert au franchissement des obstacles ?", "2,2 % (3,0 − 0,8)."),
)}` },
      { id: "classe-b", title: "Avions de classe B : décollage et atterrissage", parts: ["wing-*", "engine-*"], view: "overview",
        keywords: "classe B CS-23 hauteur d'écran 50 ft TODR 1,25 1,3 1,15 herbe 1,2 1,3 pente 5 % par 1 % atterrissage 70 % 1,43 mouillée 1,15 VREF 1,3 VSO inclinaison panne moteur",
        html: `<h2>Décollage</h2>
<ul><li>Hauteur d'écran : <strong>50 ft</strong>. Les performances sont celles du décollage tous moteurs (la panne n'est pas forcément couverte).</li>
<li>Sans prolongement : distance de décollage × <strong>1,25</strong> ≤ TORA.</li>
<li>Avec prolongement d'arrêt ou dégagé : distance × 1,25 ≤ TORA, × <strong>1,3</strong> ≤ ASDA, × <strong>1,15</strong> ≤ TODA.</li>
<li>Herbe sèche : × <strong>1,2</strong> ; herbe mouillée : × <strong>1,3</strong> ; piste en dur mouillée : × 1,0.</li>
<li>Pente montante : + <strong>5 % par 1 %</strong> de pente ; aucun crédit pour une pente descendante.</li>
<li>Vent : 50 % de face, 150 % arrière.</li>
<li>Inclinaison après le décollage : 0° sous 50 ft (ou la demi-envergure), 25° au plus au-dessus.</li></ul>
<h2>Montée</h2>
<ul><li>Pente minimale de montée au décollage tous moteurs : 4 %. En route, un moteur en panne : pente nette = pente brute − 0,5 %.</li>
<li>Pour un multimoteur, montée un moteur en panne : la vitesse de meilleure montée sur un moteur (VYSE) est inférieure à VY, la consommation spécifique augmente et l'excédent de poussée diminue de plus de 50 %.</li>
<li>Calcul jusqu'à la base des nuages tous moteurs (pente × 0,77), puis un moteur en panne au-dessus.</li></ul>
<h2>Atterrissage</h2>
<ul><li>Atterrissage depuis 50 ft en <strong>70 %</strong> de la LDA (× 1,43).</li>
<li>Piste mouillée : × <strong>1,15</strong> ; herbe : × 1,15 ; pente descendante : + 5 % par 1 % ; aucun crédit pour la pente montante.</li>
<li>VREF ≥ 1,3 VSO (classe B) ; en classe A, 1,23 VSR0.</li></ul>
<h2>Hélices</h2>
<ul><li>Hélice à <strong>pas fixe</strong> : au décollage, l'angle d'attaque des pales diminue avec la vitesse, la traction diminue.</li>
<li>Hélice à <strong>vitesse constante</strong> : la traction diminue moins vite, le régime reste constant.</li></ul>
${exam(`<ul><li>Classe B : 50 ft ; TORA ×1,25, ASDA ×1,3, TODA ×1,15.</li><li>Herbe 1,2 / 1,3 ; pente +5 % par 1 %.</li><li>Atterrissage : 70 % de la LDA ; mouillée ×1,15.</li></ul>`)}
${quiz(
  q("La distance de décollage brute est de 600 m sur herbe sèche avec une pente montante de 2 %. Quelle distance requise comparer à la TORA ?", "600 × 1,2 × 1,10 × 1,25 = 990 m."),
  q("La distance d'atterrissage brute est de 500 m sur piste mouillée. Quelle LDA faut-il ?", "500 / 0,7 × 1,15 ≈ 821 m."),
)}` },
    ] },
    { id: "montee", title: "Montée, croisière et descente", topics: [
      { id: "segments", title: "Segments de montée (classe A)", parts: ["engine-*", "main-gear-*"], view: "side", anim: { gear: 0 }, controls: ["gear"],
        keywords: "segments de montée premier second troisième final 2,4 % 2,7 % 3 % 1,2 % pente brute nette 35 ft 400 ft 1500 ft rentrée du train volets VFTO limitation montée",
        html: `<p>Les pentes sont celles de la trajectoire <strong>brute</strong>, un moteur en panne, sans effet de sol.</p>
<div class="tw"><table><thead><tr><th>Segment</th><th>Configuration</th><th>Bimoteur</th><th>Trimoteur</th><th>Quadrimoteur</th></tr></thead><tbody>
<tr><td>1er</td><td>De VLOF à la rentrée complète du train ; volets de décollage, poussée de décollage, vitesse de VLOF à V2</td><td>&gt; 0 %</td><td>0,3 %</td><td>0,5 %</td></tr>
<tr><td><strong>2e</strong></td><td>Train rentré, volets de décollage, poussée de décollage, V2 ; jusqu'à 400 ft au moins</td><td><strong>2,4 %</strong></td><td>2,7 %</td><td>3,0 %</td></tr>
<tr><td>3e</td><td>Accélération en palier (ou presque) et rentrée des volets</td><td colspan="3">Accélération disponible au moins équivalente à 1,2 / 1,5 / 1,7 %</td></tr>
<tr><td>Final</td><td>Lisse, poussée maximale continue, VFTO, jusqu'à 1 500 ft</td><td>1,2 %</td><td>1,5 %</td><td>1,7 %</td></tr></tbody></table></div>
<ul><li>Le <strong>2e segment</strong> est souvent limitatif : il fixe la <strong>masse limitée par la montée</strong> (indépendante de la longueur de piste et du vent, puisque la pente est mesurée par rapport à l'air).</li>
<li>Sur l'abaque de montée, la courbe présente une cassure : à basse température, la poussée est limitée par la pression (régime plat) ; au-delà de la température de régime plat, par la température.</li>
<li>Le temps de décollage en poussée maximale est limité (en général 5 min, 10 min en cas de panne) : il fixe la durée maximale du 3e segment et donc la hauteur maximale d'accélération.</li>
<li>Franchissement d'obstacles : trajectoire <strong>nette</strong> = brute − 0,8 % (bimoteur), au moins 35 ft au-dessus des obstacles.</li></ul>
${exam(`<ul><li>2e segment : 2,4 / 2,7 / 3,0 % ; final : 1,2 / 1,5 / 1,7 %.</li><li>Masse limitée montée : indépendante du vent.</li><li>Accélération ≥ 400 ft ; fin à 1 500 ft.</li></ul>`)}
${quiz(
  q("Pourquoi la masse limitée par la montée ne dépend-elle pas du vent ?", "Les pentes réglementaires sont mesurées par rapport à la masse d'air ; le vent ne change que la pente par rapport au sol."),
  q("Quelle est la pente brute minimale du second segment pour un quadrimoteur ?", "3,0 %."),
)}` },
      { id: "croisiere", title: "Croisière, plafond et indice de coût", parts: ["wing-*", "engine-*"], view: "top",
        keywords: "distance spécifique NM/kg consommation spécifique MRC LRC 99 % indice de coût CI altitude optimale montée par paliers step climb plafond de tremblement marge 1,3 g coin du cercueil conjonction croisière à Mach constant",
        html: `<h2>Définitions</h2>
<ul><li><strong>Distance spécifique</strong> (SR, en NM/kg) = TAS / débit carburant. Elle augmente avec l'altitude (jusqu'à l'optimum) et diminue quand la masse augmente ou la température augmente.</li>
<li><strong>Consommation spécifique</strong> (SFC) : débit carburant par unité de poussée (réacteur) ou de puissance (moteur à pistons).</li>
<li><strong>Autonomie spécifique</strong> = 1 / débit carburant (heures par kg) ; elle ne dépend pas du vent.</li></ul>
<h2>Vitesses de croisière</h2>
<ul><li><strong>MRC</strong> (maximum range cruise) : distance spécifique maximale ; pour un réacteur, environ 1,32 VMD.</li>
<li><strong>LRC</strong> (long range cruise) : vitesse plus élevée (de l'ordre de 3 à 5 %) pour seulement <strong>1 % de distance spécifique en moins</strong> ; bon compromis.</li>
<li><strong>Indice de coût</strong> (CI) = coût du temps (équipage, entretien, location) / coût du carburant. CI 0 = MRC (carburant minimal) ; CI maximal = vitesse maximale (temps minimal). Le FMS calcule la vitesse « ECON ».</li>
<li>Vent de face : il faut voler un peu plus vite pour maximiser la distance par rapport au sol ; vent arrière : un peu moins vite.</li></ul>
<h2>Altitude de croisière</h2>
<ul><li>L'<strong>altitude optimale</strong> (distance spécifique maximale) augmente quand la masse diminue : en brûlant du carburant, l'avion doit monter, d'où les <strong>montées par paliers</strong> (step climbs), en général par 2 000 ou 4 000 ft selon les niveaux disponibles.</li>
<li>Voler 2 000 ft sous l'optimum coûte quelques % de carburant ; au-dessus de l'optimum, l'écart à la limite de tremblement se réduit.</li>
<li>L'<strong>altitude maximale</strong> est la plus basse de : l'altitude maximale certifiée, l'altitude où la montée résiduelle tombe à 300 ft/min (limite de poussée), et l'altitude donnant une marge de <strong>1,3 g</strong> avant le tremblement (protection en virage et en turbulence).</li>
<li>« <strong>Coin du cercueil</strong> » : à très haute altitude, la vitesse de tremblement à basse vitesse et le Mach de tremblement se rapprochent ; le plafond aérodynamique est atteint quand ils se confondent.</li>
<li>Croisière à Mach constant : sous l'altitude optimale, le Mach de LRC diminue quand l'altitude baisse.</li></ul>
${exam(`<ul><li>SR = TAS / FF.</li><li>LRC = 99 % de la SR de la MRC, plus rapide.</li><li>CI 0 = MRC.</li><li>Altitude optimale ↑ quand la masse ↓.</li><li>Marge de tremblement 1,3 g.</li></ul>`)}
${quiz(
  q("Un avion vole à 480 kt de TAS avec un débit de 6 000 kg/h. Quelle est sa distance spécifique ?", "0,08 NM/kg (480 / 6 000), soit 80 NM par tonne."),
  q("Que signifie un indice de coût nul ?", "On ne s'intéresse qu'au coût du carburant : l'avion vole à la vitesse de distance franchissable maximale (MRC)."),
)}` },
      { id: "panne-route", title: "Panne moteur en route, descente et dérive", parts: ["engine-*", "wing-*"], view: "side",
        keywords: "panne moteur en route descente en dérive drift down trajectoire nette 1,1 % 1,4 % 1,6 % 2000 ft 1000 ft 5 NM vidange carburant vitesse de dérive altitude de stabilisation dépressurisation relief",
        html: `<h2>Exigences</h2>
<ul><li>Après une panne moteur en route, l'avion descend jusqu'à l'altitude où la poussée restante équilibre la traînée : c'est la <strong>descente en dérive</strong> (drift-down), à la vitesse de finesse maximale (environ VMD) pour descendre le moins vite possible.</li>
<li>Calculs sur la trajectoire <strong>nette</strong> : pente brute diminuée de <strong>1,1 %</strong> (bimoteur), 1,4 % (trimoteur), 1,6 % (quadrimoteur).</li>
<li>La trajectoire nette doit passer à au moins <strong>2 000 ft</strong> au-dessus du relief et des obstacles pendant la descente, et 1 000 ft en palier, dans un couloir de 5 NM de part et d'autre de la route (10 NM si la précision de navigation est insuffisante). Elle doit avoir une pente positive à 1 500 ft au-dessus de l'aérodrome où l'on prévoit d'atterrir.</li>
<li>Pour le calcul, on retient : l'altitude, la température, la masse au début de la dérive. On suppose la panne au point le plus défavorable. La vidange de carburant peut être prise en compte (si elle est prévue par une procédure).</li></ul>
<h2>Pratique</h2>
<ul><li>Sur les tableaux d'altitude de stabilisation, la température est prise en compte : au-dessus de ISA + 10 °C, on utilise une masse équivalente plus élevée.</li>
<li>Les tableaux de dérive supposent souvent le conditionnement d'air coupé ou réduit, et l'antigivrage selon les conditions.</li>
<li>Sur une route en région montagneuse, on prépare des points de décision et des routes d'évitement (escape routes) pour les cas de panne moteur ou de dépressurisation.</li>
<li>Sur bimoteur long-courrier, les vols éloignés d'un aérodrome sont encadrés par les règles EDTO (voir Préparation du vol).</li></ul>
${exam(`<ul><li>Net en route : 1,1 / 1,4 / 1,6 %.</li><li>2 000 ft en descente, 1 000 ft en palier, ± 5 NM.</li><li>Dérive à la vitesse de finesse max.</li></ul>`)}
${quiz(
  q("Quelle marge verticale la trajectoire nette doit-elle respecter pendant une descente en dérive ?", "2 000 ft au-dessus du relief et des obstacles dans le couloir latéral."),
  q("Pourquoi descend-on à la vitesse de finesse maximale après une panne moteur en croisière ?", "Pour avoir la traînée minimale : la pente de descente est la plus faible, l'avion reste plus longtemps haut et se stabilise à l'altitude la plus élevée possible."),
)}` },
    ] },
    { id: "atterrissage", title: "Atterrissage", topics: [
      { id: "distances", title: "Distances d'atterrissage et exigences de montée", scene: "landing", parts: ["spoiler-*", "reverser-*", "main-gear-*"], components: ["brakes", "antiskid"], anim: { slats: 1, flaps: 1 }, controls: [],
        keywords: "LDA VREF 1,23 VSR0 60 % 70 % 1,67 1,43 1,15 mouillée contaminée 50 ft montée en approche 2,1 % montée à l'atterrissage 3,2 % masse maximale à l'atterrissage préparation en vol 15 % pente 2 %",
        html: `<p>L'animation montre une approche sur un plan de 3°, le passage du seuil à 50 ft, l'arrondi, le toucher (déporteurs puis inverseurs) et le freinage jusqu'à l'arrêt. À côté de la piste : distance certifiée, distance requise (÷ 0,6) et LDA.</p>
<h2>Distances (classe A)</h2>
<ul><li><strong>VREF</strong> ≥ 1,23 VSR0 (configuration d'atterrissage).</li>
<li>Distance certifiée : depuis 50 ft au-dessus du seuil jusqu'à l'arrêt complet, sur piste sèche, sans inverseurs.</li>
<li>Distance requise à la préparation : distance certifiée dans <strong>60 %</strong> de la LDA pour les avions à réaction (× 1,67), <strong>70 %</strong> pour les turbopropulseurs (× 1,43).</li>
<li>Piste mouillée : distance requise sèche × <strong>1,15</strong> (soit × 1,92 pour un réacteur). Contaminée : la plus grande de la distance requise mouillée et de la distance sur contaminant × 1,15.</li>
<li>On vérifie la piste en service (vent prévu) et la piste la plus favorable en air calme ; la masse au départ est limitée pour que la masse prévue à l'arrivée respecte ces conditions, à destination et au dégagement.</li>
<li>Pentes de piste au-delà de ± 2 % : données particulières.</li>
<li>Moyens de décélération : déporteurs sol (essentiels), freins avec anti-patinage, inverseurs (non crédités sur piste sèche).</li></ul>
<h2>Exigences de montée</h2>
<ul><li><strong>Montée en approche</strong> (remise des gaz un moteur en panne, volets d'approche, train rentré) : pente minimale <strong>2,1 %</strong> (bimoteur), 2,4 % (tri), 2,7 % (quadri).</li>
<li><strong>Montée à l'atterrissage</strong> (atterrissage interrompu tous moteurs, configuration d'atterrissage, train sorti) : <strong>3,2 %</strong>.</li>
<li>Ces exigences fixent une masse maximale à l'atterrissage limitée par la montée, importante sur les aérodromes chauds et élevés.</li></ul>
<h2>En vol</h2>
<p>Avant l'approche, l'équipage vérifie la distance d'atterrissage avec l'état de piste annoncé (code RWYCC du GRF) : la distance d'atterrissage réelle, majorée de <strong>15 %</strong>, doit rester inférieure à la LDA.</p>
${exam(`<ul><li>VREF ≥ 1,23 VSR0.</li><li>60 % (réacteur), 70 % (turbopropulseur) ; mouillée × 1,15.</li><li>Montée en approche 2,1 % (bimoteur) ; montée à l'atterrissage 3,2 %.</li><li>En vol : marge de 15 %.</li></ul>`)}
${quiz(
  q("La distance d'atterrissage certifiée d'un réacteur est de 1 500 m. Quelle LDA faut-il sur piste mouillée ?", "1 500 / 0,6 × 1,15 = 2 875 m."),
  q("Quelle configuration correspond à l'exigence de montée en approche ?", "Un moteur en panne, volets en position d'approche, train rentré, poussée de remise des gaz."),
)}` },
      { id: "contaminee", title: "Pistes mouillées et contaminées, aquaplanage", parts: ["main-gear-*"], components: ["brakes", "antiskid", "tpis"], view: "gear",
        keywords: "piste sèche humide mouillée contaminée 3 mm neige fondante neige mouillée glace traînée de contaminant aquaplanage 9√P 7,7√P pression des pneus RCAM RWYCC GRF épaisseur maximale 13 mm derate FLEX interdite",
        html: `<h2>États de surface</h2>
<div class="tw"><table><tbody>
<tr><td>Sèche</td><td>Ni humide ni contaminée</td></tr>
<tr><td>Mouillée</td><td>Surface recouverte d'humidité visible ou d'eau jusqu'à 3 mm</td></tr>
<tr><td>Contaminée</td><td>Plus de 25 % de la surface (dans la longueur et la largeur utilisées) couverte d'eau stagnante, de neige fondante, de neige, de glace ou de givre au-delà des seuils (par exemple plus de 3 mm d'eau)</td></tr></tbody></table></div>
<p>L'état de piste est communiqué selon le format <strong>GRF</strong> : code d'état de piste <strong>RWYCC</strong> de 6 (sèche) à 0 (glace mouillée, pas de freinage) pour chaque tiers de piste. Le freinage se dégrade dans l'ordre : neige compactée, glace, glace mouillée.</p>
<h2>Effets</h2>
<ul><li>Freinage réduit : distances d'arrêt plus longues (ASD et distance d'atterrissage).</li>
<li>Contaminants épais (eau, neige fondante, neige mouillée) : <strong>traînée de déplacement et de projection</strong>, qui augmente avec la vitesse jusqu'au début de l'aquaplanage puis diminue ; l'accélération est plus faible, la TOD augmente.</li>
<li>Les projections peuvent endommager l'avion ou être ingérées par les moteurs. L'épaisseur maximale admise au décollage est fixée par le constructeur (souvent de l'ordre de 13 mm d'eau ou de neige fondante).</li>
<li>V1 plus basse sur contaminé (arrêt plus difficile) ; la <strong>VMCG</strong> peut devenir limitative car le contrôle directionnel est dégradé. Le <strong>derate</strong> abaisse la VMCG ; la poussée réduite par température assumée n'est en général pas autorisée.</li>
<li>Les données sont dans le manuel d'exploitation (partie B) et le manuel de vol.</li></ul>
<h2>Aquaplanage</h2>
<ul><li>Dynamique : le pneu est soulevé par une couche d'eau. Vitesse d'apparition, P étant la pression des pneus en psi :
${f(`roue en rotation (décollage) : VP ≈ 9 √P   ·   roue non en rotation (toucher) : VP ≈ 7,7 √P`)}</li>
<li>Visqueux : fine pellicule d'eau sur une surface lisse ou souillée (gomme), possible à faible vitesse.</li>
<li>Gomme dévulcanisée : roue bloquée, la chaleur vaporise l'eau.</li>
<li>Parades : toucher ferme, déporteurs et inverseurs rapidement, freinage avec anti-patinage, piste rainurée.</li></ul>
${exam(`<ul><li>Mouillée ≤ 3 mm ; contaminée > 25 % de la surface.</li><li>Aquaplanage : 9 √P (rotation), 7,7 √P (sans rotation).</li><li>Derate autorisé sur contaminé ; FLEX en général interdite.</li></ul>`)}
${quiz(
  q("Des pneus sont gonflés à 196 psi. Vers quelle vitesse l'aquaplanage dynamique peut-il commencer au toucher ?", "7,7 × √196 = 7,7 × 14 ≈ 108 kt."),
  q("Pourquoi l'accélération au décollage diminue-t-elle sur neige fondante ?", "À cause de la traînée de déplacement et de projection du contaminant par les roues."),
)}` },
    ] },
  ],
};
