// 081 — Principes du vol (avion)
const box = (t, html, cls = "") => `<div class="box ${cls}"><span class="t">${t}</span>${html}</div>`;
const exam = (html) => box("À retenir pour l'examen", html, "exam");
const a350 = (html) => box("Sur l'A350-900", html, "a350");
const f = (s) => `<div class="formula">${s}</div>`;

export default {
  code: "081",
  id: "pof",
  name: "Principes du vol",
  chapters: [
    {
      id: "portance",
      title: "Écoulement et portance",
      topics: [
        {
          id: "bernoulli",
          title: "Pression dynamique et théorème de Bernoulli",
          parts: ["wing-*"],
          components: ["pitot", "static"],
          view: "wing",
          keywords: "pression statique dynamique totale continuité densité",
          html: `<p>Pour un écoulement subsonique stationnaire, sans frottement et incompressible, l'énergie se conserve le long d'une ligne de courant :</p>
${f("p + ½·ρ·V² = constante = pression totale")}
<p><strong>½ρV²</strong> est la <strong>pression dynamique</strong> q. Là où l'écoulement accélère (rétrécissement, extrados), la pression statique baisse. L'<strong>équation de continuité</strong> (ρ·S·V = constante) relie section et vitesse.</p>
<p>Application directe : la sonde Pitot mesure la pression totale, la prise statique la pression statique ; leur différence est q, d'où la vitesse indiquée.</p>
${exam(`<ul><li>Pression dynamique = ½ρV² ; doubler V quadruple q.</li><li>Densité : ρ = P/(R·T) ; ρ0 = 1,225 kg/m³ au niveau de la mer ISA.</li></ul>`)}`,
        },
        {
          id: "portance",
          title: "Équation de la portance",
          parts: ["wing-*"],
          overlays: ["forces"],
          view: "overview",
          keywords: "CL coefficient surface alaire incidence équilibre vol rectiligne",
          html: `${f("L = ½·ρ·V²·S·CL")}
<p>La portance dépend de la densité (altitude, température), du carré de la vitesse, de la surface alaire et du <strong>coefficient de portance</strong> CL, fonction de l'<strong>incidence</strong>, de la forme du profil et de la configuration (becs, volets).</p>
<p>En palier stabilisé : <strong>L = W</strong> et <strong>T = D</strong>. À masse constante, si la vitesse diminue, il faut augmenter CL donc l'incidence ; la vitesse minimale correspond à CL max (décrochage).</p>
<p>La portance naît de la différence de pression entre intrados et extrados ; l'aile dévie l'air vers le bas (<strong>déflexion</strong>, downwash), ce qui équivaut, par la quantité de mouvement, à une force vers le haut.</p>
${a350(`<p>Surface alaire ≈ 443 m². À la masse maximale au décollage (283 t), la charge alaire dépasse 600 kg/m².</p>`)}
${exam(`<ul><li>Pour une même portance en EAS/IAS constante, l'incidence ne dépend pas de l'altitude.</li><li>Masse ×2 → vitesse à incidence constante ×√2.</li></ul>`)}`,
        },
        {
          id: "profil",
          title: "Profil, incidence et distribution de pression",
          parts: ["wing-*", "slat-*", "flap-*"],
          view: "wingRear",
          keywords: "corde cambrure épaisseur incidence assiette centre de poussée foyer bord d'attaque",
          html: `<ul><li><strong>Corde</strong> : segment bord d'attaque → bord de fuite. <strong>Cambrure</strong> : écart de la ligne moyenne à la corde. <strong>Épaisseur relative</strong> : épaisseur max / corde.</li><li><strong>Incidence</strong> (α) : angle entre la corde et le vent relatif ; ≠ <strong>assiette</strong> (angle avec l'horizon) ; assiette = incidence + pente.</li><li><strong>Centre de poussée</strong> : point d'application de la résultante ; il avance quand l'incidence augmente (profil cambré).</li><li><strong>Foyer</strong> (centre aérodynamique, ≈ 25 % de corde en subsonique) : point où le moment de tangage ne varie pas avec l'incidence.</li></ul>
<p>Sur l'extrados, la dépression est maximale près du bord d'attaque ; elle contribue à environ deux tiers de la portance.</p>
${a350(`<p>Profils supercritiques : extrados aplati qui retarde et affaiblit l'onde de choc en croisière à Mach 0,85 ; cambrure arrière (« aft loading »).</p>`)}`,
        },
        {
          id: "couche-limite",
          title: "Couche limite",
          parts: ["wing-*"],
          view: "wing",
          keywords: "laminaire turbulente transition décollement Reynolds gradient de pression",
          html: `<p>Mince couche où la vitesse passe de 0 (contact avec la paroi) à la vitesse de l'écoulement extérieur.</p>
<ul><li><strong>Laminaire</strong> : faible frottement, mais faible énergie près de la paroi, décolle facilement.</li><li><strong>Turbulente</strong> : frottement plus fort, mais plus d'énergie, résiste mieux au <strong>gradient de pression adverse</strong> (pression qui remonte vers le bord de fuite).</li><li>Le <strong>décollement</strong> de la couche limite à forte incidence provoque le décrochage.</li></ul>
<p>Moyens de contrôle : fentes (becs, volets à fente), générateurs de tourbillons (vortex generators) qui ramènent de l'énergie vers la paroi.</p>
${f("Re = ρ·V·L / μ")}`,
        },
      ],
    },
    {
      id: "trainee",
      title: "Traînée",
      topics: [
        {
          id: "parasite",
          title: "Traînée de profil (parasite)",
          parts: ["fuselage", "engine-*", "main-gear-*", "nose-gear"],
          overlays: ["forces"],
          view: "front",
          anim: { gear: 1 },
          controls: ["gear"],
          keywords: "frottement forme interférence ∝ V²",
          html: `<p>Somme de la traînée de <strong>frottement</strong> (couche limite), de <strong>forme</strong> (sillage, pression) et d'<strong>interférence</strong> (jonctions aile/fuselage, mâts). Elle croît comme <strong>V²</strong>.</p>
${f("D = ½·ρ·V²·S·CD")}
<p>Train sorti, volets sortis, aérofreins : la traînée parasite augmente fortement. Les carénages (karman aile/fuselage, carénages de rails de volets) réduisent la traînée d'interférence.</p>`,
        },
        {
          id: "induite",
          title: "Traînée induite et tourbillons marginaux",
          parts: ["wing-*"],
          overlays: ["vortex"],
          view: "tail",
          keywords: "tourbillon marginal allongement winglet downwash turbulence de sillage effet de sol",
          html: `<p>L'air contourne l'extrémité d'aile de l'intrados (surpression) vers l'extrados (dépression) : il se forme des <strong>tourbillons marginaux</strong> et une déflexion vers le bas (<strong>downwash</strong>) qui incline la portance locale vers l'arrière. La composante arrière est la traînée induite.</p>
${f("CDi = CL² / (π·A·e)")}
<ul><li>Elle est maximale à <strong>basse vitesse</strong> (CL élevé) et varie comme 1/V².</li><li>Elle diminue avec l'<strong>allongement</strong> A = b²/S et grâce aux <strong>winglets</strong>.</li><li>Masse ↑ → CL ↑ → traînée induite ↑.</li><li><strong>Effet de sol</strong> (à moins d'une envergure du sol) : tourbillons atténués, traînée induite ↓, l'avion « flotte ».</li></ul>
${exam(`<p>Turbulence de sillage la plus forte : avion <strong>lourd, lent, lisse</strong> (CL élevé, sans volets). L'A350 est classé « Heavy » (catégorie B en RECAT-EU).</p>`)}`,
        },
        {
          id: "polaire",
          title: "Polaire, finesse et vitesses caractéristiques",
          parts: ["wing-*"],
          overlays: ["forces"],
          view: "side",
          keywords: "finesse max Vmd Vmp polaire L/D vitesse de plus grande autonomie distance",
          html: `<p>Traînée totale = parasite (∝ V²) + induite (∝ 1/V²). Elle est minimale quand les deux sont égales : <strong>Vmd</strong> (minimum drag), qui correspond à la <strong>finesse maximale</strong> L/D max.</p>
<ul><li><strong>Finesse</strong> = L/D = CL/CD ; en plané, distance = hauteur × finesse.</li><li>Sous Vmd : second régime, instabilité de vitesse (une perte de vitesse augmente la traînée).</li><li><strong>Vmp</strong> (puissance minimale) < Vmd : autonomie maximale d'un avion à hélice. Pour un réacteur, l'autonomie max est vers Vmd et la distance franchissable max vers 1,32 Vmd.</li></ul>
${exam(`<p>La finesse maximale ne dépend pas de la masse (seule la vitesse qui l'obtient change, ∝ √masse). En plané, vent de face : distance sol ↓.</p>`)}`,
        },
      ],
    },
    {
      id: "decrochage",
      title: "Décrochage et hypersustentation",
      topics: [
        {
          id: "decrochage",
          title: "Décrochage",
          parts: ["wing-*"],
          components: ["aoa"],
          view: "wing",
          keywords: "incidence critique CLmax Vs facteur de charge centrage stick shaker buffeting flèche bout d'aile",
          html: `<p>Le décrochage survient à l'<strong>incidence critique</strong>, quelle que soit la vitesse : la couche limite décolle, CL chute, la traînée augmente.</p>
${f("Vs = √( 2·W / (ρ·S·CLmax) )  ;  Vs en virage = Vs · √n")}
<ul><li><strong>Masse ↑</strong> → Vs ↑ (√W). <strong>Facteur de charge</strong> ↑ → Vs ↑ (√n) : à 60° d'inclinaison, n = 2, Vs × 1,41.</li><li><strong>Centrage avant</strong> → déportance ↑ → portance demandée ↑ → Vs ↑.</li><li>Becs et volets → CLmax ↑ → Vs ↓. Givre sur le bord d'attaque → CLmax ↓ et incidence critique ↓.</li><li>Aile en <strong>flèche</strong> : tendance à décrocher d'abord en bout d'aile → perte d'efficacité des ailerons et cabré (le centre de poussée avance). Remèdes : vrillage (washout), becs, cloisons, générateurs de tourbillons.</li></ul>
<h2>Avertissements</h2><p>Vibrations aérodynamiques (buffet), alarme de décrochage, vibreur de manche ; sur Airbus en loi normale, les protections d'incidence empêchent d'atteindre l'incidence de décrochage.</p>
${exam(`<p>Récupération : <strong>réduire l'incidence</strong> (piquer) en priorité, puis ailes horizontales, puis poussée selon le besoin. Ne jamais tenter de garder l'altitude au détriment de l'incidence.</p>`)}`,
        },
        {
          id: "hypersustentation",
          title: "Effets des becs et des volets",
          parts: ["slat-*", "droop-nose-*", "flap-*"],
          view: "wingRear",
          anim: { slats: 1, flaps: 1 },
          controls: ["flaps"],
          keywords: "CLmax incidence de décrochage moment piqueur courbe CL alpha",
          html: `<div class="tw"><table><thead><tr><th></th><th>Volets (bord de fuite)</th><th>Becs (bord d'attaque)</th></tr></thead><tbody>
<tr><td>CL max</td><td>↑</td><td>↑</td></tr><tr><td>Incidence de décrochage</td><td>↓</td><td>↑</td></tr><tr><td>CL à incidence donnée</td><td>↑ (courbe décalée vers le haut)</td><td>≈ inchangé (courbe prolongée)</td></tr><tr><td>Traînée</td><td>↑ (forte aux grands braquages)</td><td>↑</td></tr><tr><td>Moment de tangage</td><td>Piqueur</td><td>Faible</td></tr></tbody></table></div>
<p>Au décollage : braquage modéré (bon CL max, traînée limitée pour la montée). À l'atterrissage : braquage maximal (vitesse minimale, traînée utile pour la pente). Sortir les volets à vitesse constante donne une assiette plus faible (meilleure visibilité).</p>
${a350(`<p>Configurations 1, 1+F, 2, 3, FULL. Le droop nose et les becs s'abaissent, les volets à charnière abaissée reculent et descendent ; les ailerons intérieurs s'abaissent avec eux.</p>`)}`,
        },
      ],
    },
    {
      id: "stabilite",
      title: "Stabilité et contrôle",
      topics: [
        {
          id: "longitudinale",
          title: "Stabilité longitudinale et centrage",
          parts: ["ths-*", "elevator-*"],
          overlays: ["forces"],
          view: "side",
          keywords: "foyer centre de gravité marge statique point neutre déportance centrage avant arrière",
          html: `<p>Un avion est stable en tangage si, après une perturbation, il revient vers son incidence d'équilibre. Condition : le <strong>centre de gravité en avant du point neutre</strong> (foyer de l'avion complet). La distance entre les deux est la <strong>marge statique</strong>.</p>
<div class="tw"><table><thead><tr><th>Centrage</th><th>Avant</th><th>Arrière</th></tr></thead><tbody>
<tr><td>Stabilité</td><td>↑</td><td>↓ (nulle au point neutre)</td></tr><tr><td>Effort / braquage de profondeur</td><td>↑ (rotation, arrondi plus difficiles)</td><td>↓ (risque de surpilotage)</td></tr><tr><td>Déportance d'empennage</td><td>↑</td><td>↓</td></tr><tr><td>Vs et consommation</td><td>↑</td><td>↓</td></tr></tbody></table></div>
<p>Limite avant : autorité de profondeur (arrondi, rotation). Limite arrière : stabilité minimale et efficacité de contrôle.</p>
${exam(`<p>Le centrage arrière améliore les performances (moins de traînée de compensation) mais réduit la stabilité.</p>`)}`,
        },
        {
          id: "laterale",
          title: "Stabilité latérale et de route",
          parts: ["fin", "rudder", "wing-*"],
          view: "front",
          keywords: "dièdre flèche aile basse haute dérive roulis hollandais spirale",
          html: `<ul><li><strong>Stabilité de route</strong> (lacet) : la dérive agit comme l'empennage d'une girouette.</li><li><strong>Stabilité latérale</strong> (roulis) : en dérapage, l'aile côté vent gagne de la portance et relève l'avion. Facteurs : <strong>dièdre</strong>, <strong>flèche</strong>, aile haute (effet de quille). Facteur inverse : aile basse.</li></ul>
<h2>Couplages</h2><ul><li><strong>Roulis hollandais</strong> : stabilité latérale trop forte devant la stabilité de route ; oscillation lacet-roulis (amortisseur de lacet).</li><li><strong>Instabilité spirale</strong> : stabilité de route trop forte devant la stabilité latérale ; l'avion part lentement en spirale engagée.</li></ul>`,
        },
        {
          id: "commandes",
          title: "Gouvernes, compensation et équilibrage",
          parts: ["aileron-*", "elevator-*", "rudder", "ths-*"],
          view: "overview",
          loop: "primaries",
          keywords: "équilibrage aérodynamique massique tab compensation charnière moment",
          html: `<p>Une gouverne braquée modifie la cambrure locale de la surface. L'effort est lié au <strong>moment de charnière</strong>.</p>
<ul><li><strong>Équilibrage aérodynamique</strong> : avancer une partie de la gouverne devant la charnière (bec débordant), tabs d'asservissement.</li><li><strong>Équilibrage massique</strong> : centre de gravité de la gouverne ramené sur la charnière contre le flottement.</li><li><strong>Compensation</strong> : tab de trim (avions légers) ou plan horizontal réglable (avions de ligne).</li></ul>
<p>Sur avion à servocommandes irréversibles (et a fortiori fly-by-wire), aucun effort aérodynamique ne remonte au manche : la sensation est artificielle (ressorts, ou lois de pilotage).</p>`,
        },
      ],
    },
    {
      id: "grande-vitesse",
      title: "Vol à grande vitesse",
      topics: [
        {
          id: "mach",
          title: "Mach, onde de choc et Mach critique",
          parts: ["wing-*"],
          view: "top",
          keywords: "nombre de Mach vitesse du son Mcrit onde de choc buffet MMO",
          html: `${f("M = TAS / a   ;   a = 38,94·√T (kt, T en K)")}
<p>La vitesse du son ne dépend que de la <strong>température</strong> ; elle diminue avec l'altitude jusqu'à la tropopause.</p>
<ul><li><strong>Mach critique</strong> : Mach de vol auquel l'écoulement atteint localement Mach 1 sur l'extrados.</li><li>Au-delà, une <strong>onde de choc</strong> se forme : derrière elle, la pression remonte brutalement, la couche limite peut décoller (<strong>buffet</strong> haute vitesse), la traînée augmente fortement (traînée d'onde).</li><li>Le centre de poussée recule : tendance à piquer (<strong>Mach tuck</strong>), compensée automatiquement (Mach trim).</li></ul>
${exam(`<p>À Mach constant, en montée, la TAS diminue (température ↓) jusqu'à la tropopause puis reste constante.</p>`)}`,
        },
        {
          id: "fleche",
          title: "Aile en flèche et profil supercritique",
          parts: ["wing-*"],
          view: "top",
          keywords: "flèche Mach critique décrochage en bout d'aile supercritique",
          html: `<p>Seule la composante de vitesse <strong>perpendiculaire au bord d'attaque</strong> (V·cos Λ) détermine le comportement transsonique : la flèche <strong>augmente le Mach critique</strong>.</p>
<p>Inconvénients : CL max réduit, pente de la courbe CL(α) réduite, écoulement transversal vers le bout d'aile qui épaissit la couche limite et favorise le <strong>décrochage en bout d'aile</strong>, roulis hollandais.</p>
<p>Le <strong>profil supercritique</strong> (extrados plat, cambrure arrière) retarde l'apparition et réduit l'intensité du choc : on peut garder moins de flèche ou plus d'épaisseur (structure plus légère, plus de carburant).</p>
${a350(`<p>Mach de croisière typique 0,85 ; MMO 0,89.</p>`)}`,
        },
        {
          id: "coffin",
          title: "Domaine de vol et « coffin corner »",
          parts: ["wing-*"],
          view: "overview",
          keywords: "buffet basse vitesse haute vitesse plafond aérodynamique VMO MMO marge 1,3 g",
          html: `<p>Avec l'altitude, la vitesse de décrochage (en TAS) et le buffet basse vitesse augmentent, tandis que le Mach de buffet haute vitesse est atteint plus tôt : les deux limites se rejoignent au <strong>plafond aérodynamique</strong> (coffin corner).</p>
<p>On garde une marge contre le buffet correspondant à un facteur de charge de <strong>1,3 g</strong> (soit environ 40° d'inclinaison) pour choisir le niveau de croisière maximal.</p>
<p>Limites de vitesse : <strong>VMO</strong> (pression dynamique, structure) en basse altitude, <strong>MMO</strong> (effets de compressibilité) en haute altitude ; le passage se fait à l'altitude de transition VMO/MMO.</p>`,
        },
      ],
    },
    {
      id: "mecanique",
      title: "Mécanique du vol",
      topics: [
        {
          id: "virage",
          title: "Virage et facteur de charge",
          parts: ["aileron-*", "spoiler-*"],
          overlays: ["forces"],
          view: "front",
          loop: "roll",
          keywords: "inclinaison facteur de charge rayon taux de virage taux standard",
          html: `${f("n = 1 / cos φ    ;    R = V² / (g·tan φ)    ;    ω = g·tan φ / V")}
<ul><li>30° → n = 1,15 ; 45° → 1,41 ; 60° → 2.</li><li>Rayon ∝ V² : à inclinaison constante, doubler la vitesse quadruple le rayon.</li><li>Taux standard (rate one) : 3°/s, soit 360° en 2 min ; inclinaison ≈ TAS/10 + 7 (kt, °).</li></ul>
<p>En virage, la portance inclinée doit équilibrer le poids (composante verticale) et fournir la force centripète (composante horizontale) : il faut augmenter l'incidence, donc la traînée, et la vitesse de décrochage croît comme √n.</p>`,
        },
        {
          id: "montee-descente",
          title: "Montée, descente et plané",
          parts: ["engine-*"],
          overlays: ["forces"],
          view: "side",
          keywords: "pente excès de poussée taux de montée Vx Vy plané finesse",
          html: `${f("sin γ = (T − D) / W      taux de montée = V·(T − D) / W")}
<ul><li><strong>Pente</strong> maximale : excès de poussée maximal (Vx). <strong>Taux</strong> maximal : excès de puissance maximal (Vy &gt; Vx).</li><li>Masse ↑, altitude ↑, température ↑ : pente et taux ↓.</li><li>Panne moteur sur bimoteur : la poussée est divisée par deux mais la traînée augmente (dissymétrie, braquage de direction) ; l'excès de poussée chute de bien plus de 50 %.</li><li>Plané : pente = 1/finesse ; meilleure distance à la vitesse de finesse max (plus élevée si l'avion est plus lourd, mais même distance sans vent).</li></ul>`,
        },
        {
          id: "panne-moteur",
          title: "Panne moteur et vitesses minimales de contrôle",
          parts: ["engine-*", "rudder", "fin"],
          view: "top",
          controls: ["rudder"],
          keywords: "VMCG VMCA dissymétrie dérapage inclinaison 5 degrés moteur critique",
          html: `<p>Un moteur en panne crée un <strong>moment de lacet</strong> (poussée dissymétrique + traînée du moteur arrêté), contré par la direction. Son efficacité dépend de la vitesse :</p>
<ul><li><strong>VMCG</strong> : vitesse minimale de contrôle au sol, à la direction seule (sans train avant), écart latéral ≤ 30 ft.</li><li><strong>VMCA</strong> : en vol, avec au plus <strong>5°</strong> d'inclinaison du côté du moteur vif.</li></ul>
<p>Facteurs qui augmentent VMC : poussée élevée (température et altitude faibles), centrage arrière (bras de levier de la dérive réduit), masse faible (pour VMCA, moins d'aide de l'inclinaison).</p>
${exam(`<p>V1 ≥ VMCG ; VR ≥ 1,05 VMCA ; V2 ≥ 1,1 VMCA.</p>`)}`,
        },
      ],
    },
  ],
};
