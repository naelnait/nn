// 021 — Connaissances générales aéronef (AGK)
const box = (t, html, cls = "") => `<div class="box ${cls}"><span class="t">${t}</span>${html}</div>`;
const exam = (html) => box("À retenir pour l'examen", html, "exam");
const a350 = (html) => box("Sur l'A350-900", html, "a350");
const q = (question, answer) => `<details class="q"><summary>${question}</summary><p>${answer}</p></details>`;

export default {
  code: "021",
  id: "agk",
  name: "Connaissances générales aéronef",
  chapters: [
    {
      id: "structure",
      title: "Structure et cellule",
      topics: [
        {
          id: "fuselage",
          title: "Fuselage et matériaux",
          parts: ["fuselage", "belly-fairing", "cabin-windows"],
          view: "side",
          keywords: "semi-monocoque cadres lisses composite carbone CFRP pressurisation",
          html: `<p>Le fuselage est une structure <strong>semi-monocoque</strong> : le revêtement travaille (il reprend cisaillement et pression), raidi par des <strong>cadres</strong> (circulaires, ils gardent la forme et reprennent les charges concentrées) et des <strong>lisses</strong> (longitudinales, elles stabilisent le revêtement contre le flambage et reprennent la flexion).</p>
<h2>Charges</h2><ul><li><strong>Pressurisation</strong> : la pression différentielle met le revêtement en tension (contrainte circonférentielle σ = Δp·R/e, deux fois la contrainte longitudinale). Chaque vol est un cycle de fatigue.</li><li><strong>Flexion</strong> : le fuselage est une poutre posée sur l'aile ; extrados en traction, intrados en compression en vol.</li><li><strong>Torsion</strong> : braquage de la direction, rafales latérales.</li></ul>
<h2>Philosophies de conception</h2><ul><li><strong>Safe-life</strong> : pièce remplacée avant une durée de vie calculée (ex. jambes de train).</li><li><strong>Fail-safe</strong> : chemins d'effort multiples, la rupture d'un élément ne compromet pas la structure.</li><li><strong>Damage tolerance</strong> : on admet des fissures et on les détecte par inspections avant qu'elles atteignent une taille critique (cas des structures primaires modernes).</li></ul>
${a350(`<p>Environ <strong>53 % de la masse structurale</strong> en matériaux composites (fibre de carbone / époxy, CFRP) : panneaux de fuselage, caisson de voilure, empennages. Avantages : masse, tenue en fatigue, absence de corrosion, ce qui autorise une humidité cabine plus élevée. Contraintes : détection des dommages par impact (peu visibles), réparations spécifiques, protection foudre par grillage métallique noyé dans la peau.</p>`)}
${exam(`<ul><li>Cadres = forme + charges concentrées ; lisses = stabilité du revêtement.</li><li>Contrainte circonférentielle = 2 × contrainte longitudinale dans un cylindre pressurisé.</li><li>Safe-life / fail-safe / damage tolerance.</li></ul>`)}
${q("Pourquoi les hublots sont-ils arrondis ?", "Un angle vif concentre les contraintes (facteur de concentration élevé), ce qui amorce des fissures de fatigue sous les cycles de pressurisation.")}`,
        },
        {
          id: "voilure",
          title: "Voilure : caisson, longerons, réservoirs",
          parts: ["wing-*"],
          view: "wing",
          layers: ["carburant"],
          keywords: "longeron nervure caisson wet wing allègement flexion",
          html: `<p>L'aile est construite autour d'un <strong>caisson</strong> : longeron avant, longeron arrière, panneaux d'extrados et d'intrados raidis, fermés par des <strong>nervures</strong> qui donnent le profil et répartissent les charges. Bord d'attaque et bord de fuite portent les gouvernes et hypersustentateurs.</p>
<h2>Efforts</h2><ul><li>En vol, la portance fléchit l'aile vers le haut : extrados en <strong>compression</strong>, intrados en <strong>traction</strong>.</li><li>Le carburant et les moteurs placés sur l'aile s'opposent à cette flexion : c'est l'<strong>allègement de voilure</strong> (wing bending relief). D'où une <strong>masse maximale sans carburant (MZFW)</strong> : au-delà, la charge dans le fuselage fléchirait trop l'emplanture.</li><li>Le moteur en avant de l'aile sert aussi de masse anti-flottement (flutter).</li></ul>
<p>Le caisson est étanche et sert de <strong>réservoir intégral</strong> (wet wing).</p>
${a350(`<p>Aile en composite, envergure 64,75 m, extrémités recourbées (sharklet / winglet intégré) pour réduire la traînée induite. La courbure de l'aile s'adapte en croisière en braquant légèrement volets et ailerons (variable camber).</p>`)}
${exam(`<ul><li>Extrados comprimé, intrados tendu en vol.</li><li>MZFW : limite liée à la flexion à l'emplanture.</li><li>Carburant consommé d'abord au centre pour garder l'allègement de voilure.</li></ul>`)}`,
        },
        {
          id: "empennages",
          title: "Empennages",
          parts: ["ths-*", "elevator-*", "fin", "rudder"],
          view: "tail",
          keywords: "plan horizontal réglable dérive stabilisateur",
          html: `<p>Le <strong>plan horizontal</strong> assure l'équilibre et la stabilité en tangage ; il produit en général une force <strong>déportante</strong> (vers le bas) car le centre de gravité est en avant du foyer. Sur les avions de ligne il est <strong>réglable</strong> (THS, trimmable horizontal stabiliser) : on compense en changeant son incidence, les gouvernes de profondeur restent proches du neutre, ce qui préserve leur efficacité et réduit la traînée.</p>
<p>La <strong>dérive</strong> assure la stabilité de route (girouette) et porte la gouverne de direction. Son dimensionnement est fixé par le cas de panne moteur au décollage : contrer le moment de lacet de la poussée dissymétrique à la vitesse minimale de contrôle (VMCG, VMCA).</p>
${a350(`<p>Plan horizontal réglable entraîné par vérin à vis, deux gouvernes de profondeur, une gouverne de direction. Empennages en composite.</p>`)}
${exam(`<p>Plus le centre de gravité est arrière, plus la déportance de l'empennage diminue : traînée réduite, mais stabilité réduite.</p>`)}`,
        },
        {
          id: "portes",
          title: "Portes, issues et hublots",
          parts: ["doors", "cargo-doors", "cabin-windows"],
          components: ["slide"],
          layers: ["oxygene"],
          view: "side",
          keywords: "porte type A toboggan armé désarmé bouchon plug door évacuation 90 secondes",
          html: `<p>Les portes passagers sont des <strong>portes bouchon</strong> (plug doors) : plus grandes que leur ouverture, la pression cabine les plaque sur leur cadre. Pour s'ouvrir, elles se soulèvent puis pivotent vers l'extérieur. Il est donc impossible de les ouvrir avec une pression différentielle significative.</p>
<h2>Toboggans</h2><p>En mode <strong>armé</strong>, la barre de toboggan est accrochée au plancher : l'ouverture de la porte déploie et gonfle le toboggan automatiquement (bouteille de gaz et aspiration d'air). En mode <strong>désarmé</strong> (au parking), la porte s'ouvre normalement. Les portes de soute, non pressurisées vers l'intérieur, s'ouvrent vers l'extérieur et sont verrouillées par crochets surveillés.</p>
<h2>Certification</h2><p>Démonstration d'<strong>évacuation complète en 90 secondes</strong>, avec la moitié des issues disponibles, de nuit.</p>
${a350(`<p>Quatre paires de portes passagers de type A, portes de soute avant et arrière, soute vrac. Hublots de grande dimension (structure composite).</p>`)}
${exam(`<ul><li>Porte bouchon : la pression cabine la maintient fermée.</li><li>Armé = toboggan déployé à l'ouverture.</li><li>90 s, 50 % des issues.</li></ul>`)}`,
        },
        {
          id: "charges",
          title: "Charges, facteurs de charge et fatigue",
          parts: ["wing-*", "fuselage"],
          view: "overview",
          keywords: "facteur de charge limite extrême 2,5 1,5 flutter fatigue",
          html: `<p>Le <strong>facteur de charge</strong> n = portance / poids. Les avions de transport (CS-25) sont certifiés pour un facteur de charge <strong>limite</strong> de <strong>+2,5 g</strong> volets rentrés (+2,0 g volets sortis) et <strong>−1 g</strong> (0 g volets sortis).</p>
<ul><li><strong>Charge limite</strong> : maximale attendue en service, sans déformation permanente.</li><li><strong>Charge extrême</strong> = limite × <strong>1,5</strong> (coefficient de sécurité) : la structure doit la supporter au moins 3 s sans rupture.</li></ul>
<h2>Flottement (flutter)</h2><p>Couplage aéroélastique entre flexion, torsion et braquage des gouvernes, divergent au-delà d'une vitesse critique. Prévenu par la rigidité, l'équilibrage massique des gouvernes, la position des moteurs, et en limitant la vitesse (VMO/MMO).</p>
<h2>Fatigue</h2><p>Dégradation sous charges répétées bien inférieures à la charge de rupture (cycles de pressurisation, rafales, atterrissages). Le nombre de cycles, plus que les heures, gouverne la vie des structures pressurisées.</p>
${exam(`<p>+2,5 / −1 g (lisse), +2 / 0 g (volets sortis) ; extrême = 1,5 × limite.</p>`)}`,
        },
      ],
    },
    {
      id: "commandes",
      title: "Commandes de vol",
      topics: [
        {
          id: "fbw",
          title: "Commandes électriques (fly-by-wire) et lois",
          parts: ["cockpit"],
          components: ["prim", "sidestick", "acc-sensor"],
          layers: ["commandes"],
          view: "cockpit",
          keywords: "loi normale alternée directe protections mini-manche PRIM SEC",
          html: `<p>Avec les commandes électriques, le mini-manche ne déplace pas les gouvernes : il transmet un <strong>ordre électrique</strong> à des calculateurs, qui commandent les servocommandes en fonction de lois de pilotage et des capteurs (vitesses, incidence, assiettes, accélérations).</p>
<h2>Lois de pilotage (philosophie Airbus)</h2><div class="tw"><table><thead><tr><th>Loi</th><th>Tangage</th><th>Roulis</th><th>Protections</th></tr></thead><tbody>
<tr><td><strong>Normale</strong></td><td>Ordre = facteur de charge (n), compensation automatique</td><td>Ordre = taux de roulis</td><td>Assiette, inclinaison, facteur de charge, grande incidence (alpha prot / alpha max), survitesse</td></tr>
<tr><td><strong>Alternée</strong></td><td>Facteur de charge, compensation auto</td><td>Direct</td><td>Réduites ou perdues (alarme de décrochage active)</td></tr>
<tr><td><strong>Directe</strong></td><td>Braquage proportionnel au manche</td><td>Direct</td><td>Aucune ; compensation manuelle</td></tr></tbody></table></div>
<p>Avantages : masse, protections du domaine de vol, stabilité artificielle, allègement des charges de rafale. Exigences : redondance (calculateurs de technologies différentes : PRIM et SEC), alimentations multiples, ségrégation des câblages.</p>
${a350(`<p>Calculateurs primaires et secondaires (PRIM / SEC) ; mini-manches couplés électroniquement (ordres additionnés, bouton de priorité). Lois et protections de la famille Airbus.</p>`)}
${exam(`<ul><li>Loi normale : n en tangage, taux de roulis en roulis.</li><li>Directe : déflexion ∝ manche, pas de protection.</li><li>Dissimilarité matérielle et logicielle contre les pannes de mode commun.</li></ul>`)}`,
        },
        {
          id: "roulis",
          title: "Roulis : ailerons et spoilers",
          parts: ["aileron-*", "spoiler-3-*", "spoiler-4-*", "spoiler-5-*", "spoiler-6-*", "spoiler-7-*"],
          components: ["servo-ail", "servo-spoiler"],
          view: "wingRear",
          loop: "roll",
          controls: ["aileron"],
          keywords: "lacet inverse aileron intérieur extérieur spoiler gauchissement",
          html: `<p>Pour incliner à droite, l'aileron droit <strong>monte</strong> (moins de portance) et l'aileron gauche <strong>descend</strong> (plus de portance). Les <strong>spoilers</strong> de l'aile basse sortent en complément : ils détruisent de la portance et ajoutent de la traînée du bon côté.</p>
<h2>Lacet inverse</h2><p>L'aile haute, dont l'aileron est baissé, produit plus de portance donc plus de traînée induite : le nez part vers l'extérieur du virage. Remèdes : ailerons différentiels, ailerons Frise, spoilers (traînée sur l'aile basse), coordination à la direction (automatique en fly-by-wire).</p>
<h2>Ailerons intérieurs et extérieurs</h2><p>À grande vitesse, un aileron extérieur peut <strong>tordre</strong> l'aile au point d'inverser son effet (inversion d'aileron). On réduit ou neutralise l'aileron extérieur à grande vitesse et on utilise l'intérieur, placé là où l'aile est plus rigide, avec les spoilers.</p>
${a350(`<p>Par aile : 2 ailerons et 7 spoilers ; le roulis utilise les ailerons et les spoilers 3 à 7. Les ailerons intérieurs s'abaissent avec les volets (droop) pour prolonger l'hypersustentation.</p>`)}
${exam(`<ul><li>Aileron baissé = aile haute = traînée induite accrue = lacet inverse.</li><li>Spoilers en roulis sur l'aile basse uniquement.</li></ul>`)}`,
        },
        {
          id: "tangage",
          title: "Tangage : profondeur et plan réglable (THS)",
          parts: ["elevator-*", "ths-*"],
          components: ["servo-elev", "ths-jack"],
          view: "tail",
          loop: "pitch",
          controls: ["elevator", "ths"],
          keywords: "trim compensation vérin à vis no-back profondeur",
          html: `<p>La gouverne de profondeur modifie la portance de l'empennage horizontal : braquée vers le haut, elle augmente la déportance, le nez monte.</p>
<p>Le <strong>THS</strong> compense : il prend en charge l'effort d'équilibre permanent pour que la profondeur reste proche du neutre. Il est entraîné par un <strong>vérin à vis</strong> (vis à billes) avec un frein irréversible (« no-back ») qui empêche les efforts aérodynamiques de le déplacer.</p>
<h2>Réglage au décollage</h2><p>Le THS est calé selon le <strong>centrage</strong> : centrage avant → plus de cabré nécessaire. Un calage erroné peut rendre la rotation difficile ou trop vive.</p>
<h2>Panne de compensation (runaway)</h2><p>Sur les avions à commandes classiques, un emballement du trim impose des actions immédiates (couper l'alimentation). En fly-by-wire Airbus, la compensation est automatique en loi normale et alternée ; en loi directe elle redevient manuelle.</p>
${exam(`<ul><li>THS = compensation en tangage, réglé au décollage selon le centrage.</li><li>Vis à billes + no-back.</li></ul>`)}`,
        },
        {
          id: "lacet",
          title: "Lacet : gouverne de direction",
          parts: ["rudder", "fin"],
          components: ["servo-rud"],
          view: "tail",
          loop: "yaw",
          controls: ["rudder"],
          keywords: "direction amortisseur de lacet roulis hollandais limiteur débattement",
          html: `<p>La direction crée un moment de lacet. Usages : décollage et atterrissage par vent de travers, panne moteur, coordination des virages.</p>
<h2>Limitation de débattement</h2><p>Un grand braquage à grande vitesse surchargerait la dérive : le débattement maximal <strong>diminue avec la vitesse</strong> (limiteur). Les inversions rapides de direction (« rudder reversals ») peuvent dépasser les charges de calcul, même sous VA : à proscrire.</p>
<h2>Amortisseur de lacet (yaw damper)</h2><p>Les avions à aile en flèche sont sujets au <strong>roulis hollandais</strong>, oscillation couplée lacet-roulis. L'amortisseur de lacet braque automatiquement la direction pour l'amortir, et coordonne les virages.</p>
${exam(`<ul><li>Roulis hollandais : stabilité latérale (dièdre effectif) forte devant la stabilité de route.</li><li>Débattement de direction réduit quand la vitesse augmente.</li></ul>`)}`,
        },
        {
          id: "hypersustentateurs",
          title: "Becs, droop nose et volets",
          parts: ["slat-*", "droop-nose-*", "flap-*", "flap-track-*"],
          components: ["pcu-flap", "pcu-slat", "wtb", "flap-act"],
          layers: ["commandes"],
          view: "wingRear",
          anim: { slats: 1, flaps: 1 },
          controls: ["flaps"],
          keywords: "volets becs configuration CONF 1 2 3 FULL charnière abaissée ADHF Krueger fente",
          html: `<p>Les hypersustentateurs augmentent le <strong>CL max</strong> pour réduire les vitesses de décollage et d'atterrissage.</p>
<h2>Bord de fuite : volets</h2><ul><li>Volet de courbure simple, puis à fente, puis Fowler : le volet Fowler recule (surface accrue) et s'abaisse (courbure accrue) en ouvrant une fente qui réénergise la couche limite.</li><li>Effet : CL max ↑, mais incidence de décrochage ↓ et traînée ↑ ; moment piqueur.</li></ul>
<h2>Bord d'attaque : becs</h2><p>Les becs (slats) s'avancent et s'abaissent en ouvrant une fente : l'écoulement reste attaché jusqu'à une incidence plus forte. CL max ↑ et <strong>incidence de décrochage ↑</strong>. Le <strong>droop nose</strong> est un bord d'attaque basculant sans fente, utilisé près du fuselage.</p>
<h2>Entraînement et protections</h2><p>Une unité motrice centrale (PCU) entraîne becs et volets des deux ailes par des <strong>arbres de torsion</strong>, ce qui garantit la symétrie. Les freins de bout d'arbre (WTB) bloquent la transmission en cas d'asymétrie, de survitesse ou de mouvement non commandé. Des vitesses limites (VFE) protègent la structure.</p>
${a350(`<p>Par aile : 1 droop nose intérieur, 6 becs, 2 volets à <strong>charnière abaissée</strong> (ADHF, advanced dropped hinge flap) : le volet tourne autour d'une charnière placée sous l'intrados, mécanisme simple et carénages réduits ; les spoilers s'abaissent (droop) pour ajuster la fente. Configurations 0, 1, 1+F, 2, 3, FULL.</p>`)}
${exam(`<ul><li>Volets : CL max ↑, αdécrochage ↓. Becs : CL max ↑, αdécrochage ↑.</li><li>Asymétrie → WTB.</li></ul>`)}`,
        },
        {
          id: "aerofreins",
          title: "Aérofreins et déporteurs sol",
          parts: ["spoiler-*"],
          components: ["servo-spoiler"],
          view: "wing",
          anim: { spoilers: 1 },
          controls: ["spoilers"],
          keywords: "speedbrake ground spoilers armement atterrissage",
          html: `<p>En vol, les spoilers utilisés en <strong>aérofreins</strong> augmentent la traînée pour descendre ou décélérer, avec une légère perte de portance (vitesse de décrochage ↑).</p>
<p>Au sol, les <strong>déporteurs sol</strong> (ground spoilers) sortent en grand : ils détruisent la portance, transfèrent le poids sur les roues et rendent les freins efficaces. Armés avant l'atterrissage, ils sortent automatiquement au toucher (compression des amortisseurs, roues en rotation) ou à la mise des inverseurs ; ils sortent aussi en cas de décollage interrompu.</p>
${exam(`<p>Sans déporteurs sol, la distance d'atterrissage augmente fortement : le poids reste porté par l'aile et le freinage est peu efficace.</p>`)}`,
        },
      ],
    },
    {
      id: "hydraulique",
      title: "Hydraulique",
      topics: [
        {
          id: "architecture",
          title: "Architecture 2H + 2E",
          layers: ["hydraulique"],
          components: ["edp", "emp", "hyd-res", "eha", "priority", "fire-sov"],
          view: "overview",
          keywords: "vert jaune 5000 psi EDP pompe électrique EHA EBHA",
          html: `<p>Un circuit hydraulique transmet une puissance par un fluide quasi incompressible : une petite pression sur une grande surface donne une grande force (F = p·S), sans liaison mécanique longue.</p>
<h2>Architecture A350</h2><ul><li>Deux circuits indépendants, <strong>vert</strong> (moteur 1) et <strong>jaune</strong> (moteur 2), à <strong>5000 psi</strong> (≈ 345 bar), contre 3000 psi sur la génération précédente : à force égale, actionneurs et tuyauteries plus petits et plus légers.</li><li>Chaque circuit : deux pompes entraînées par moteur (EDP), une pompe électrique, un réservoir pressurisé, filtres, accumulateurs.</li><li>Deux réseaux électriques de pilotage (<strong>2E</strong>) : des actionneurs électro-hydrostatiques (EHA, EBHA) remplacent le troisième circuit hydraulique. Une panne hydraulique totale laisse le pilotage.</li></ul>
<a class="figure-link" href="pages/hydraulique.html" target="_blank" rel="noopener">Figure interactive du circuit hydraulique de base<small>Réservoir, pompe, filtre, clapets, accumulateur, distributeur, vérin : mettez la pompe en marche et manœuvrez le vérin (ouvre une nouvelle page).</small></a>
${exam(`<ul><li>Les fluides phosphate-ester (Skydrol) : résistants au feu, corrosifs pour peaux et peintures.</li><li>Réservoirs pressurisés pour éviter la cavitation des pompes.</li><li>Valve de priorité : protège l'alimentation des commandes de vol.</li></ul>`)}`,
        },
        {
          id: "composants",
          title: "Pompes, clapets, filtres et accumulateurs",
          layers: ["hydraulique"],
          components: ["edp", "hp-filter", "hyd-relief", "hyd-acc", "hyd-sensors", "hyd-hx", "ground-hyd"],
          view: "gear",
          keywords: "pompe à pistons axiaux plateau clapet de surpression accumulateur azote filtre colmatage",
          html: `<h2>Pompes</h2><p>Pompe à <strong>pistons axiaux à cylindrée variable</strong> : un plateau incliné règle la course des pistons. Le régulateur réduit l'inclinaison quand la pression atteint la valeur nominale : débit adapté à la demande, pression constante. L'EDP peut être <strong>désaccouplée</strong> du moteur en vol (réaccouplement au sol).</p>
<h2>Clapets et valves</h2><ul><li><strong>Anti-retour</strong> : passage dans un seul sens.</li><li><strong>Surpression (relief)</strong> : renvoie au retour au-delà d'un seuil.</li><li><strong>Priorité</strong> : coupe les consommateurs secondaires quand la pression baisse.</li><li><strong>Coupe-feu</strong> : isole l'alimentation de la pompe d'un moteur en feu.</li><li><strong>Distributeurs / servovalves</strong> : dirigent le fluide vers une chambre du vérin.</li></ul>
<h2>Filtres</h2><p>Haute pression, drain de carter et retour ; indicateur de colmatage (ΔP) et clapet de dérivation qui garantit le débit même filtre colmaté.</p>
<h2>Accumulateurs</h2><p>Azote préchargé séparé du fluide (piston ou membrane) : absorbe les pointes, fournit un débit d'appoint et une réserve (frein de parc). Précharge vérifiée circuit dépressurisé.</p>
${exam(`<ul><li>Précharge accumulateur lue circuit hydraulique à 0.</li><li>Case drain : sa température / pollution révèle l'usure de pompe.</li></ul>`)}`,
        },
      ],
    },
    {
      id: "train",
      title: "Train d'atterrissage",
      topics: [
        {
          id: "architecture",
          title: "Architecture, sortie et rentrée",
          parts: ["main-gear-*", "nose-gear"],
          components: ["mlg-shock", "mlg-ret", "uplock", "downlock", "gear-door", "nlg-shock"],
          layers: ["train"],
          view: "gear",
          loop: "gear",
          controls: ["gear"],
          keywords: "oléopneumatique sortie par gravité free fall verrou bas trois vertes",
          html: `<p>Train tricycle : deux trains principaux à <strong>bogie de 4 roues</strong> et un train avant à 2 roues orientables.</p>
<h2>Amortisseur oléopneumatique</h2><p>L'azote sert de ressort, l'huile laminée à travers des orifices dissipe l'énergie. La compression des amortisseurs donne l'information <strong>air/sol</strong> à de nombreux systèmes (déporteurs, inverseurs, pressurisation…).</p>
<h2>Manœuvre</h2><p>Séquence : trappes ouvertes, déverrouillage, vérins de relevage, verrouillage, trappes fermées. Indication : train sorti verrouillé (vert), en transit (rouge). En secours, <strong>sortie par gravité</strong> (free fall) : déverrouillage des trappes et des verrous haut, les trains descendent sous leur poids et sous l'effet de l'écoulement, les contrefiches se verrouillent par ressorts.</p>
${exam(`<ul><li>Sortie par gravité = sans hydraulique ; les trains ne peuvent pas être rentrés ensuite.</li><li>Sécurité anti-rentrée au sol par le signal air/sol.</li></ul>`)}`,
        },
        {
          id: "freinage",
          title: "Freinage, anti-patinage et freinage automatique",
          parts: ["main-gear-*"],
          components: ["brakes", "antiskid", "brake-valve", "tpis"],
          layers: ["train"],
          view: "gear",
          keywords: "antiskid autobrake carbone température frein de parc RTO",
          html: `<p>Freins <strong>carbone</strong> multidisques sur chaque roue des trains principaux : légers, ils supportent de très hautes températures (énergie de décollage interrompu).</p>
<h2>Anti-patinage</h2><p>Le calculateur compare la vitesse de chaque roue à la vitesse de référence de l'avion ; si une roue décélère trop vite (début de blocage), la pression de freinage de cette roue est relâchée. Objectif : rester au <strong>glissement optimal</strong> (~10–15 %) où le coefficient de frottement est maximal, éviter l'éclatement des pneus.</p>
<h2>Freinage automatique</h2><p>Atterrissage : décélération présélectionnée ou point d'arrêt sur piste (brake to vacate). <strong>RTO</strong> : freinage maximal automatique si le décollage est interrompu au-delà d'une vitesse donnée.</p>
<h2>Températures</h2><p>Les freins chauds limitent la rotation suivante : ils peuvent faire fondre les fusibles thermiques des jantes (dégonflage contrôlé) ; refroidissement nécessaire avant décollage.</p>
${exam(`<ul><li>Aquaplanage : V ≈ 9·√P (P en psi, V en kt) pour l'aquaplanage dynamique, pneu en rotation.</li><li>Pneus gonflés à l'azote (inerte, pas d'humidité).</li></ul>`)}`,
        },
        {
          id: "orientation",
          title: "Orientation de la roue avant",
          parts: ["nose-gear"],
          components: ["nws"],
          view: "gear",
          keywords: "nosewheel steering volant tiller palonnier shimmy",
          html: `<p>Commande par volant de roulage (grand débattement à basse vitesse) et par le palonnier (faible débattement, utilisé au décollage et à l'atterrissage). Actionneur hydraulique commandé électriquement ; le débattement diminue avec la vitesse.</p>
<p>Un <strong>amortisseur de shimmy</strong> évite les oscillations de la roue. Un dispositif de déconnexion permet le remorquage par tracteur sans contrainte sur le système.</p>`,
        },
      ],
    },
    {
      id: "carburant",
      title: "Carburant",
      topics: [
        {
          id: "reservoirs",
          title: "Réservoirs et mise à l'air",
          parts: ["wing-*"],
          layers: ["carburant"],
          components: ["fqi-probe", "vent-naca", "drain", "fuel-temp"],
          view: "top",
          keywords: "réservoir central voilure vent surge capacité 141000 jauge capacitive",
          html: `<p>Réservoirs intégraux dans le caisson de voilure et le caisson central, réservoirs de mise à l'air libre en bout d'aile.</p>
<h2>Jaugeage</h2><p>Sondes <strong>capacitives</strong> : la capacité dépend de la hauteur immergée ; le calculateur convertit en <strong>masse</strong> grâce à la densité mesurée. C'est la masse qui compte pour la performance (énergie, centrage).</p>
<h2>Température</h2><p>Jet A-1 : point de congélation ≤ <strong>−47 °C</strong>. En croisière longue très froide, on surveille la température du carburant (descente ou accélération pour réchauffer par échauffement cinétique).</p>
${a350(`<p>Capacité ≈ <strong>141 000 L</strong> (≈ 110 t). Pas de réservoir de trim dans l'empennage.</p>`)}
${exam(`<ul><li>Masse = volume × densité (ex. 0,8 kg/L).</li><li>Ordre d'utilisation : centre d'abord (allègement de voilure).</li></ul>`)}`,
        },
        {
          id: "alimentation",
          title: "Alimentation des moteurs et intercommunication",
          layers: ["carburant"],
          components: ["boost-pump", "lp-valve", "xfeed-valve", "hp-pump", "fmu", "fcoc", "apu-fuel"],
          view: "engine",
          keywords: "pompe de gavage booster LP valve crossfeed aspiration gravity feed déséquilibre fuite",
          html: `<p>Chaîne d'alimentation : <strong>pompes de gavage</strong> (immergées, électriques) → <strong>vanne LP</strong> (coupe-feu au longeron) → pompe BP puis <strong>HP moteur</strong> → échangeur huile/carburant → <strong>doseur (FMU)</strong> → injecteurs.</p>
<ul><li>Les pompes de gavage préviennent la cavitation et la vaporisation en altitude. En leur absence, l'alimentation par <strong>aspiration</strong> (suction feed) reste possible mais limitée en altitude.</li><li>L'<strong>intercommunication</strong> (crossfeed) permet d'alimenter un moteur depuis l'autre côté (déséquilibre, panne de pompes).</li><li><strong>Fuite</strong> : un écart entre carburant consommé + restant et carburant au départ doit faire suspecter une fuite ; ne pas utiliser l'intercommunication avant de l'avoir localisée.</li></ul>
${exam(`<p>La vanne LP se ferme avec le bouton FIRE ; la vanne HP (dans le FMU) avec l'interrupteur moteur.</p>`)}`,
        },
        {
          id: "ravitaillement",
          title: "Ravitaillement",
          layers: ["carburant"],
          components: ["refuel-coupling", "refuel-valve"],
          view: "wing",
          keywords: "sous pression gravité présélection mise à la masse",
          html: `<p>Ravitaillement <strong>sous pression</strong> par un raccord unique : quantité présélectionnée, répartition automatique, fermeture des vannes de remplissage à la quantité voulue ou au niveau haut. Précautions : mise à la masse (électricité statique), pas de radar météo au sol, procédures si passagers à bord (issues désarmées dégagées, pompiers selon réglementation).</p>`,
        },
      ],
    },
    {
      id: "electricite",
      title: "Électricité",
      topics: [
        {
          id: "generation",
          title: "Génération : VFG, APU, groupe de parc",
          layers: ["electrique"],
          components: ["vfg", "gcu", "apu-gen", "ext-pwr"],
          view: "engine",
          keywords: "alternateur fréquence variable 230 V IDG CSD excitation tension",
          html: `<p>Les alternateurs produisent du courant alternatif triphasé. La fréquence f = (nombre de paires de pôles × vitesse) / 60 dépend du régime.</p>
<ul><li>Génération classique : <strong>IDG</strong> (entraînement à vitesse constante + générateur) → 115 V / <strong>400 Hz</strong> fixe.</li><li>Génération moderne : <strong>VFG</strong> entraîné directement → fréquence variable (≈ 360–800 Hz), plus simple et plus fiable ; les équipements sont conçus pour l'accepter.</li></ul>
<p>Le <strong>GCU</strong> régule la tension (via l'excitation) et protège : surtension, sous-tension, fréquence, défaut différentiel. Deux sources alternatives ne sont pas mises en parallèle si elles ne sont pas synchronisées ; en fréquence variable, chaque générateur alimente sa propre barre (pas de parallélisation).</p>
${a350(`<p>Quatre VFG de <strong>230 V AC</strong> (deux par moteur), générateur APU, prises de parc 115 V AC 400 Hz, éolienne de secours (RAT). Le 230 V divise par deux l'intensité à puissance égale : câbles plus légers.</p>`)}
${exam(`<ul><li>P = U·I·cos φ ; puissance apparente en kVA.</li><li>Désaccouplement d'un IDG/VFG : définitif en vol.</li></ul>`)}`,
        },
        {
          id: "distribution",
          title: "Conversion, distribution et protections",
          layers: ["electrique"],
          components: ["atru", "sspc", "static-inv", "bat"],
          view: "front",
          keywords: "TRU ATRU convertisseur statique barres disjoncteurs SSPC 28 V DC",
          html: `<ul><li><strong>TRU</strong> : transformateur-redresseur, AC → 28 V DC (avionique, commandes).</li><li><strong>ATRU</strong> : autotransformateur-redresseur, 230 V AC → ±270 V DC (actionneurs électriques, moteurs de forte puissance).</li><li><strong>Convertisseur statique</strong> : DC batterie → AC de secours.</li></ul>
<p>Les <strong>barres</strong> sont hiérarchisées : principales, essentielles (alimentées en secours), batterie et barre batterie « chaude » (toujours alimentée). Le <strong>délestage</strong> coupe des consommateurs non essentiels (offices) quand une source manque.</p>
<p>Protections : fusibles, disjoncteurs thermiques et magnétiques, contrôleurs électroniques de puissance (SSPC). Un disjoncteur déclenché en vol ne se réarme qu'une fois, sauf procédure contraire, et jamais pour un circuit carburant.</p>
${exam(`<p>Batteries : Ni-Cd (emballement thermique), plomb, lithium-ion (surveillance renforcée). Capacité en Ah.</p>`)}`,
        },
        {
          id: "secours",
          title: "Secours : RAT et batteries",
          layers: ["electrique"],
          components: ["rat-gen", "bat", "static-inv"],
          view: "below",
          keywords: "ram air turbine éolienne secours essentiel batterie",
          html: `<p>Si toutes les sources principales sont perdues, les batteries alimentent les barres essentielles pendant la transition, puis l'éolienne de secours (RAT) se déploie automatiquement et entraîne un générateur. L'équipage dispose alors des commandes de vol, d'instruments de base, d'une radio et de la navigation essentielle.</p>
<p>Le RAT a besoin de vitesse ; à basse vitesse (fin d'approche), l'alimentation peut revenir aux batteries.</p>
${a350(`<p>Énergie de secours électrique (architecture 2H+2E) : le RAT entraîne un générateur ; pilotage assuré par des actionneurs électriques. Position du RAT simplifiée sur le modèle.</p>`)}`,
        },
      ],
    },
    {
      id: "pneumatique",
      title: "Pneumatique, conditionnement, pressurisation",
      topics: [
        {
          id: "prelevement",
          title: "Prélèvement d'air moteur",
          layers: ["pneumatique"],
          components: ["ip-check", "hp-valve", "prsov", "opv", "precooler", "fav", "xbleed", "leak-loop", "bmc", "hp-ground"],
          view: "engine",
          keywords: "bleed air IP HP precooler crossbleed fuite",
          html: `<p>L'air est prélevé sur le compresseur : <strong>étage intermédiaire</strong> en fonctionnement normal, <strong>étage HP</strong> quand le régime est bas (vanne HP ouverte, clapet IP fermé par la contre-pression). Il est ensuite régulé en pression (<strong>PRSOV</strong>), protégé contre la surpression (<strong>OPV</strong>) et refroidi dans le <strong>prérefroidisseur</strong> par l'air de soufflante (vanne FAV).</p>
<p>Utilisateurs : conditionnement et pressurisation, antigivrage voilure et nacelles, démarrage moteur, pressurisation des réservoirs hydrauliques et d'eau.</p>
<p>Des boucles de détection de surchauffe surveillent les gaines : une fuite d'air chaud (≈ 200 °C) dans l'aile ou le mât est dangereuse ; l'isolement est automatique.</p>
${exam(`<ul><li>Prélever de l'air augmente la consommation et l'EGT, et réduit la poussée disponible.</li><li>Crossbleed fermé en normal.</li></ul>`)}`,
        },
        {
          id: "conditionnement",
          title: "Groupes de conditionnement (packs)",
          layers: ["pneumatique"],
          components: ["pack-fcv", "pack-hx", "pack-acm", "pack-wx", "ram-door", "mixer", "recirc-fan", "hot-prv", "trim-valve", "lp-ground", "avionics-vent"],
          view: "below",
          keywords: "air cycle machine bootstrap turbine détente séparateur d'eau trim air recirculation",
          html: `<p>Cycle à air « bootstrap » : air prélevé → <strong>échangeur primaire</strong> → <strong>compresseur</strong> de l'ACM (il s'échauffe) → <strong>échangeur principal</strong> → séparation d'eau → <strong>turbine</strong> (détente : forte chute de température ; elle entraîne le compresseur et le ventilateur) → mélangeur.</p>
<p>Le mélangeur reçoit aussi l'air cabine <strong>recyclé</strong> et filtré (HEPA). La température de chaque zone est affinée par les vannes d'<strong>air de compensation</strong> (trim air) : les packs fournissent l'air pour la zone la plus froide, l'air chaud est ajouté aux autres.</p>
${exam(`<ul><li>La turbine de l'ACM produit le froid par détente.</li><li>Pack valve fermée au démarrage moteur et sur FIRE.</li></ul>`)}`,
        },
        {
          id: "pressurisation",
          title: "Pressurisation",
          layers: ["pneumatique"],
          components: ["cpc", "outflow", "safety-valve"],
          view: "side",
          keywords: "altitude cabine différentiel outflow valve soupape vario cabine",
          html: `<p>L'air entre à débit sensiblement constant ; la pression cabine est réglée par l'ouverture des <strong>vannes de sortie</strong> (outflow valves) : fermer = pression ↑ = altitude cabine ↓.</p>
<ul><li><strong>Altitude cabine</strong> maximale réglementaire en fonctionnement normal : <strong>8000 ft</strong>.</li><li>Pression différentielle maximale limitée par la structure ; soupapes de sécurité positive et négative.</li><li>Vario cabine confortable : environ +500 ft/min en montée, −300 ft/min en descente.</li><li>Alarme altitude cabine excessive vers 9550–10 000 ft ; masques passagers vers 14 000 ft.</li></ul>
${a350(`<p>Altitude cabine d'environ 6000 ft en croisière : la structure composite tolère un différentiel plus élevé, ce qui améliore le confort (moins d'hypoxie légère, moins de fatigue).</p>`)}
${exam(`<p>Décompression explosive : durée inférieure à 0,5 s, plus rapide que la décompression des poumons. Mesures immédiates : masques, descente d'urgence.</p>`)}`,
        },
      ],
    },
    {
      id: "givrage",
      title: "Protection contre le givre et la pluie",
      topics: [
        {
          id: "antigivrage",
          title: "Antigivrage voilure et nacelles",
          layers: ["antigivrage"],
          components: ["wai-valve", "eai-valve", "piccolo", "ice-det"],
          view: "wing",
          keywords: "antigivrage dégivrage air chaud piccolo boots détection de givre",
          html: `<ul><li><strong>Antigivrage</strong> (anti-ice) : empêche la formation de glace (fonctionnement continu, air chaud ou électrique).</li><li><strong>Dégivrage</strong> (de-ice) : élimine périodiquement la glace formée (boudins pneumatiques sur avions à hélices).</li></ul>
<p>Sur les avions à réaction : air chaud prélevé sur les moteurs envoyé dans les <strong>becs extérieurs</strong> par des tubes perforés (piccolo), et dans la <strong>lèvre d'entrée d'air</strong> des nacelles. Les vannes d'antigivrage nacelle restent ouvertes si leur commande électrique est perdue.</p>
<p>Le <strong>détecteur de givre</strong> (sonde vibrante) signale l'accrétion. Conditions givrantes : TAT ≤ +10 °C au sol et au décollage (SAT en vol) avec humidité visible.</p>
${exam(`<ul><li>Antigivrage moteur avant d'entrer en conditions givrantes ; voilure dès accrétion (ou selon procédure).</li><li>Utiliser l'antigivrage augmente consommation et EGT.</li></ul>`)}`,
        },
        {
          id: "sondes-pare-brise",
          title: "Pare-brise et sondes chauffés",
          layers: ["antigivrage"],
          components: ["wshld", "probe-heat", "pitot", "aoa", "tat", "static", "drain-mast"],
          view: "front",
          keywords: "window heat probe heat pitot chauffage pluie hydrophobe",
          html: `<p>Pare-brise chauffés électriquement (film conducteur) : antigivrage, désembuage et <strong>résistance aux impacts d'oiseaux</strong> (le verre chaud est plus souple). Contre la pluie : revêtement hydrophobe et essuie-glaces.</p>
<p>Sondes Pitot, incidence, TAT et prises statiques chauffées automatiquement : une sonde Pitot givrée fausse la vitesse (bouchée avec drain ouvert → vitesse ↓ ; drain aussi bouché → la vitesse se comporte comme un altimètre).</p>`,
        },
      ],
    },
    {
      id: "moteurs",
      title: "Moteurs",
      topics: [
        {
          id: "turbofan",
          title: "Turbofan triple corps (Trent XWB-84)",
          parts: ["engine-*", "fan-*", "pylon-*"],
          components: ["core", "speed", "egt", "vib", "agb"],
          layers: ["moteur"],
          view: "engine",
          anim: { fan: 1 },
          controls: ["fan"],
          keywords: "taux de dilution N1 N2 N3 poussée soufflante compresseur turbine combustion",
          html: `<p>Le turbofan accélère une grande masse d'air un peu (soufflante) plutôt qu'une petite masse beaucoup : <strong>meilleur rendement propulsif</strong>, moins de bruit. Poussée F = ṁ·(Vsortie − Ventrée).</p>
<h2>Triple corps</h2><p>Trois arbres concentriques : <strong>BP</strong> (soufflante + turbine BP, régime N1), <strong>IP</strong> (compresseur + turbine IP, N2), <strong>HP</strong> (compresseur + turbine HP, N3). Chaque attelage tourne à sa vitesse optimale, ce qui réduit le nombre d'étages.</p>
<h2>Cycle de Brayton</h2><p>Compression (adiabatique) → combustion à pression quasi constante → détente dans les turbines → éjection. Paramètres surveillés : régimes, température des gaz turbine (<strong>TGT/EGT</strong>), débit carburant, huile, vibrations.</p>
${a350(`<p>Rolls-Royce Trent XWB-84 : 84 000 lbf de poussée, soufflante de ≈ 3 m de diamètre (22 aubes), taux de dilution ≈ 9,3.</p>`)}
${exam(`<ul><li>Poussée ↓ quand température ou altitude ↑ (densité ↓).</li><li>Moteur flat-rated : poussée constante jusqu'à une température limite.</li></ul>`)}`,
        },
        {
          id: "fadec",
          title: "Régulation FADEC et carburant moteur",
          components: ["fadec", "fmu", "hp-pump", "fcoc", "vsv", "bleed-handling"],
          layers: ["moteur"],
          view: "engine",
          keywords: "FADEC EEC deux canaux pompage VSV décharge protections",
          html: `<p>Le <strong>FADEC</strong> (Full Authority Digital Engine Control) régule entièrement le moteur : débit carburant, calage des aubes de stator variables (VSV), vannes de décharge, démarrage, allumage, inverseurs, protections (survitesse, température).</p>
<ul><li>Calculateur à <strong>deux canaux</strong> (actif / secours), alimenté par un alternateur dédié.</li><li>Prévention du <strong>pompage</strong> (décollement des aubes du compresseur, inversion de l'écoulement) : VSV et vannes de décharge en transitoires.</li><li>Échangeur huile/carburant : réchauffe le carburant (cristaux de glace) et refroidit l'huile.</li></ul>`,
        },
        {
          id: "demarrage",
          title: "Démarrage et allumage",
          components: ["ats", "sav", "igniters", "xbleed", "apu-bleed"],
          layers: ["moteur", "pneumatique"],
          view: "engine",
          keywords: "démarreur pneumatique démarrage chaud bloqué hung start allumage continu",
          html: `<p>Séquence automatique : vanne de démarrage ouverte → le démarreur pneumatique (air de l'APU, de l'autre moteur ou d'un groupe de sol) entraîne l'arbre HP → allumage puis injection carburant au régime adéquat → accélération → coupure démarreur au régime prévu → ralenti stabilisé.</p>
<h2>Anomalies</h2><ul><li><strong>Démarrage chaud</strong> (hot start) : EGT excessive.</li><li><strong>Démarrage bloqué</strong> (hung start) : régime stabilisé sous le ralenti.</li><li><strong>Pas d'allumage</strong> (no light-off) : ventilation pour évacuer le carburant.</li></ul>
<p>Allumage continu en pluie forte, turbulence, givrage, décollage et atterrissage sur piste contaminée selon procédures.</p>`,
        },
        {
          id: "inverseurs",
          title: "Inverseurs de poussée",
          parts: ["reverser-*", "engine-*"],
          components: ["rev-act"],
          layers: ["moteur"],
          view: "engine",
          anim: { reverser: 1, fan: 1 },
          controls: ["reverser"],
          keywords: "reverse capot coulissant grilles cascades verrouillage",
          html: `<p>Sur un turbofan à fort taux de dilution, l'inverseur agit sur le <strong>flux secondaire</strong> : le capot recule, des volets obstruent la veine froide et l'air est renvoyé vers l'avant à travers des <strong>grilles</strong> (cascades).</p>
<p>Efficacité maximale à grande vitesse ; on le réduit en fin de roulage (vers 70 kt) pour éviter la réingestion de gaz et de débris. Plusieurs verrous indépendants empêchent un déploiement en vol ; la sortie n'est possible qu'au sol (signal air/sol, manettes au ralenti).</p>
${exam(`<p>Les inverseurs ne sont pas pris en compte dans les distances d'atterrissage certifiées sur piste sèche.</p>`)}`,
        },
        {
          id: "huile",
          title: "Lubrification",
          components: ["oil-tank", "oil-sensors"],
          layers: ["moteur"],
          view: "engine",
          keywords: "huile pression température consommation détecteur de limaille",
          html: `<p>Circuit en boucle : réservoir → pompe de pression → filtre → paliers et boîtier d'accessoires → pompes de récupération → désaéreur → refroidissement (échangeur huile/carburant) → réservoir.</p>
<p>Surveillance : pression, température, quantité, colmatage des filtres, <strong>détecteurs magnétiques</strong> de limaille. Le niveau se contrôle peu après l'arrêt (l'huile retourne ensuite dans les carters).</p>`,
        },
      ],
    },
    {
      id: "apu",
      title: "APU",
      topics: [
        {
          id: "apu",
          title: "Groupe auxiliaire de puissance",
          parts: ["apu"],
          components: ["apu-core", "apu-ecb", "apu-bleed", "apu-inlet", "apu-starter", "apu-gen", "apu-fuel"],
          layers: ["pneumatique", "electrique"],
          view: "tail",
          keywords: "APU démarrage arrêt automatique enveloppe air électricité",
          html: `<p>Petite turbine à gaz à <strong>régime constant</strong> en cône arrière. Elle fournit au sol l'électricité et l'air (conditionnement, démarrage moteurs) sans groupe de parc, et sert de source de secours en vol.</p>
<ul><li>Démarrage électrique (batteries ou réseau), volet d'entrée d'air ouvert au préalable.</li><li>Arrêts automatiques : survitesse, feu (au sol), température, perte de pression d'huile…</li><li>Domaine : altitudes de démarrage et d'utilisation limitées ; prélèvement d'air limité en altitude.</li></ul>`,
        },
      ],
    },
    {
      id: "incendie",
      title: "Protection incendie",
      topics: [
        {
          id: "detection",
          title: "Détection feu et fumée",
          components: ["fire-loop-eng", "fire-loop-apu", "smoke-cargo", "smoke-lav", "smoke-avio"],
          layers: ["incendie"],
          view: "below",
          keywords: "boucle détection résistance capacitance eutectique fumée optique",
          html: `<p>Détection feu moteur et APU par <strong>boucles continues</strong> doublées (A et B) : élément dont la résistance ou la capacité change avec la température, ou boucle pneumatique (gaz qui se dilate). Logique ET (les deux boucles) pour éviter les fausses alarmes, OU si une boucle est en panne.</p>
<p>Fumée : détecteurs <strong>optiques</strong> (diffusion de la lumière) ou à ionisation dans les soutes, toilettes et soute avionique.</p>
<h2>Classes de feu</h2><div class="tw"><table><tbody><tr><td>A</td><td>Solides (papier, tissu)</td><td>Eau, halon</td></tr><tr><td>B</td><td>Liquides inflammables</td><td>Halon, CO₂, poudre — jamais d'eau</td></tr><tr><td>C</td><td>Gaz</td><td>Couper l'alimentation</td></tr><tr><td>D</td><td>Métaux</td><td>Poudre spéciale</td></tr><tr><td>Électrique</td><td>Équipements sous tension</td><td>Halon, CO₂ ; couper l'alimentation</td></tr></tbody></table></div>`,
        },
        {
          id: "extinction",
          title: "Extinction",
          components: ["fire-bottle-eng", "fire-bottle-apu", "cargo-bottle"],
          layers: ["incendie"],
          view: "engine",
          keywords: "bouteille extincteur squib bouton fire décharge soute halon",
          html: `<p>Feu moteur : le bouton <strong>FIRE</strong> isole le moteur (vannes carburant LP, hydraulique, prélèvement, générateurs) et arme les extincteurs ; la décharge (<strong>DISCH</strong>) percute la tête de la bouteille par une cartouche pyrotechnique. Deux bouteilles par moteur, la seconde si le feu persiste.</p>
<p>Soutes : décharge initiale à haut débit puis débit réduit pour maintenir la concentration pendant le temps de déroutement (déterminant pour les vols long-courriers et EDTO).</p>`,
        },
      ],
    },
    {
      id: "secours",
      title: "Oxygène et équipements de secours",
      topics: [
        {
          id: "oxygene",
          title: "Oxygène équipage et passagers",
          components: ["crew-o2", "crew-mask", "pax-mask"],
          layers: ["oxygene"],
          view: "side",
          keywords: "masque pose rapide dilueur 100 % surpression chute automatique 14000 ft",
          html: `<ul><li><strong>Équipage</strong> : oxygène gazeux haute pression ; masques à pose rapide (moins de 5 s) ; régulateur <strong>dilueur à la demande</strong> (N = mélange, 100 %, EMERGENCY = surpression contre la fumée).</li><li><strong>Passagers</strong> : chute automatique des masques quand l'altitude cabine dépasse ~14 000 ft ; il faut tirer le masque pour lancer le débit. Durée suffisante pour la descente d'urgence.</li><li>Oxygène thérapeutique et bouteilles portables pour l'équipage de cabine.</li></ul>
${exam(`<p>Ne jamais graisser un raccord d'oxygène : risque d'inflammation spontanée (huile + oxygène sous pression).</p>`)}`,
        },
        {
          id: "evacuation",
          title: "Évacuation et éclairage de secours",
          parts: ["doors"],
          components: ["slide", "emer-light", "elt"],
          layers: ["oxygene", "feux"],
          view: "side",
          keywords: "toboggan radeau ELT éclairage de secours balisage",
          html: `<p>Toboggans (certains utilisables comme radeaux), éclairage de secours autonome et balisage au plancher, balise de détresse (ELT 406 MHz), gilets, extincteurs portables, haches, cagoules anti-fumée (PBE), trousses de secours.</p>`,
        },
      ],
    },
    {
      id: "feux",
      title: "Feux extérieurs",
      topics: [
        {
          id: "feux",
          title: "Feux de navigation, anticollision et phares",
          layers: ["feux"],
          view: "top",
          keywords: "navigation rouge vert blanc strobe beacon phares atterrissage logo",
          html: `<div class="tw"><table><thead><tr><th>Feu</th><th>Couleur / position</th><th>Usage</th></tr></thead><tbody>
<tr><td>Navigation</td><td>Rouge gauche, vert droite (110°), blanc arrière (140°)</td><td>Permanent sous tension</td></tr>
<tr><td>Anticollision (beacon)</td><td>Rouge à éclats, dessus/dessous</td><td>Avant mise en route, jusqu'à l'arrêt moteurs</td></tr>
<tr><td>Éclats (strobes)</td><td>Blanc, bouts d'aile et queue</td><td>Sur piste et en vol</td></tr>
<tr><td>Atterrissage</td><td>Blanc, vers l'avant</td><td>Décollage, et en dessous du FL100</td></tr>
<tr><td>Roulage / décollage, virage</td><td>Train avant, latéraux</td><td>Roulage, bretelles</td></tr>
<tr><td>Logo, inspection voilure</td><td>Empennage, fuselage</td><td>Identification, contrôle du givrage</td></tr></tbody></table></div>`,
        },
      ],
    },
  ],
};
