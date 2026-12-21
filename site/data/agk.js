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
      id: "eclatees",
      title: "Vues éclatées",
      topics: [
        {
          id: "avion",
          title: "Vue éclatée de l'avion complet",
          explode: "aircraft",
          keywords: "vue éclatée tronçon fuselage aile moteur empennage train sous-ensemble assemblage",
          html: "<p>L'avion est démonté en ses <strong>grands sous-ensembles</strong>, tels qu'ils sont fabriqués séparément puis réunis sur la chaîne d'assemblage final :</p><ul><li><strong>Fuselage</strong> en cinq tronçons : pointe avant et poste, fuselage avant, fuselage central (il porte le caisson central de voilure et les trains principaux), fuselage arrière, cône arrière qui supporte l'empennage. Les cadres de jonction sont visibles aux coupes.</li><li><strong>Ailes</strong> : le caisson structural, avec les becs (et le bec basculant intérieur) sortis vers l'avant, volets et ailerons vers l'arrière, spoilers vers le haut.</li><li><strong>Moteurs</strong> écartés sous l'aile puis démontés suivant leur axe : lèvre et entrée d'air, soufflante, capots, inverseur, générateur de gaz, tuyère ; le mât reste au-dessus.</li><li><strong>Empennages</strong> : plan horizontal réglable et gouvernes de profondeur, dérive et gouverne de direction, APU en pointe arrière.</li><li><strong>Atterrisseurs</strong> et <strong>carénage ventral</strong>.</li></ul><p>Numérotation des tronçons indicative. Les puces de couleur restent utilisables : avec un seul système affiché, le bouton Vue éclatée sort ses équipements.</p>",
        },
        {
          id: "hydraulique",
          title: "Vue éclatée : Hydraulique",
          layers: ["hydraulique"],
          explode: "hydraulique",
          keywords: "vue éclatée hydraulique 5000 psi EDP pompe accumulateur EHA EBHA vert jaune",
          html: "<p>Deux circuits indépendants, <strong>vert</strong> (moteur n°1) et <strong>jaune</strong> (moteur n°2), à <strong>5000 psi</strong>. Chaîne de lecture de la planche : <strong>génération</strong> (pompes entraînées par moteur, pompes électriques), <strong>stockage et conditionnement</strong> (réservoirs pressurisés, filtres, accumulateurs, échangeurs refroidis par le carburant), <strong>protection</strong> (clapets de surpression, valves de priorité, vannes coupe-feu) puis <strong>utilisateurs</strong>.</p><p>La troisième source n'est pas un circuit hydraulique : ce sont les actionneurs <strong>électro-hydrostatiques (EHA/EBHA)</strong>, alimentés électriquement, qui contiennent leur propre pompe et leur propre fluide (architecture 2H + 2E).</p><p class=\"muted small\">Dans la vue 3D : l'avion passe en transparence, le réseau du système reste à sa place et chaque équipement est sorti sur une planche au-dessus de l'avion, rangé du nez vers la queue. Un trait le relie à son emplacement (point de couleur). Cliquer un équipement ouvre sa fiche ; « Remonter » ou le bouton Vue éclatée remet tout en place. Chaque équipement est un écorché : carter coupé en deux, pièces internes et fluide animés en temps réel, et les canalisations du réseau sont ouvertes pour montrer le fluide qui y circule.</p>",
        },
        {
          id: "carburant",
          title: "Vue éclatée : Carburant",
          layers: ["carburant"],
          explode: "carburant",
          keywords: "vue éclatée carburant réservoir pompe gavage vanne LP intercommunication ravitaillement jaugeage",
          html: "<p>Trois réservoirs dans le caisson de voilure (deux d'aile, un central). La planche suit le trajet du carburant : <strong>ravitaillement</strong> (raccord sous pression, vannes de remplissage), <strong>stockage et mesure</strong> (sondes de quantité et de température, purges d'eau, mise à l'air NACA avec pare-flammes), puis <strong>alimentation</strong> (pompes de gavage, vanne d'intercommunication, vannes basse pression coupe-feu vers chaque moteur, ligne APU).</p><p>À retenir : la vanne LP est la frontière entre le circuit avion et le moteur ; elle se ferme par le bouton FIRE ou par le sélecteur ENG MASTER.</p><p class=\"muted small\">Dans la vue 3D : l'avion passe en transparence, le réseau du système reste à sa place et chaque équipement est sorti sur une planche au-dessus de l'avion, rangé du nez vers la queue. Un trait le relie à son emplacement (point de couleur). Cliquer un équipement ouvre sa fiche ; « Remonter » ou le bouton Vue éclatée remet tout en place. Chaque équipement est un écorché : carter coupé en deux, pièces internes et fluide animés en temps réel, et les canalisations du réseau sont ouvertes pour montrer le fluide qui y circule.</p>",
        },
        {
          id: "electrique",
          title: "Vue éclatée : Électrique",
          layers: ["electrique"],
          explode: "electrique",
          keywords: "vue éclatée électrique VFG GCU ATRU batterie RAT générateur APU distribution",
          html: "<p>Réseau <strong>alternatif à fréquence variable</strong> (230 V, 360-800 Hz) : quatre <strong>générateurs VFG</strong> (deux par moteur), chacun piloté par sa <strong>GCU</strong>, plus le générateur APU et les prises de parc. La planche montre ensuite la <strong>conversion</strong> (ATRU/TRU pour le continu 28 V, convertisseur statique), le <strong>stockage</strong> (batteries) et la <strong>distribution</strong> (centres primaire et secondaire).</p><p>Secours : l'éolienne <strong>RAT</strong> sort automatiquement en cas de perte totale des générateurs et alimente les barres essentielles.</p><p class=\"muted small\">Dans la vue 3D : l'avion passe en transparence, le réseau du système reste à sa place et chaque équipement est sorti sur une planche au-dessus de l'avion, rangé du nez vers la queue. Un trait le relie à son emplacement (point de couleur). Cliquer un équipement ouvre sa fiche ; « Remonter » ou le bouton Vue éclatée remet tout en place. Chaque équipement est un écorché : carter coupé en deux, pièces internes et fluide animés en temps réel, et les canalisations du réseau sont ouvertes pour montrer le fluide qui y circule.</p>",
        },
        {
          id: "pneumatique",
          title: "Vue éclatée : Pneumatique, conditionnement et APU",
          layers: ["pneumatique"],
          explode: "pneumatique",
          keywords: "vue éclatée pneumatique prélèvement bleed HP PRSOV precooler pack ACM pressurisation outflow APU",
          html: "<p>La planche regroupe trois ensembles qui se suivent physiquement : <strong>prélèvement moteur</strong> (clapet d'étage intermédiaire, vanne HP, PRSOV, OPV, prérefroidisseur et vanne d'air de soufflante, crossbleed, détection de fuite), <strong>conditionnement</strong> (vanne de débit pack, échangeurs, machine à cycle à air, séparateur d'eau, mélangeur, recirculation et filtres HEPA, air chaud de compensation par zone) et <strong>pressurisation</strong> (contrôleurs, vannes de sortie d'air, soupapes de sécurité).</p><p>L'APU, source d'air et d'électricité au sol, figure avec sa vanne de prélèvement et son volet d'entrée d'air.</p><p class=\"muted small\">Dans la vue 3D : l'avion passe en transparence, le réseau du système reste à sa place et chaque équipement est sorti sur une planche au-dessus de l'avion, rangé du nez vers la queue. Un trait le relie à son emplacement (point de couleur). Cliquer un équipement ouvre sa fiche ; « Remonter » ou le bouton Vue éclatée remet tout en place. Chaque équipement est un écorché : carter coupé en deux, pièces internes et fluide animés en temps réel, et les canalisations du réseau sont ouvertes pour montrer le fluide qui y circule.</p>",
        },
        {
          id: "antigivrage",
          title: "Vue éclatée : Protection contre le givre",
          layers: ["antigivrage"],
          explode: "antigivrage",
          keywords: "vue éclatée antigivrage dégivrage piccolo nacelle détecteur givre pare-brise sondes",
          html: "<p>Deux techniques : l'<strong>air chaud prélevé</strong> pour les becs de voilure (vannes d'antigivrage voilure, tubes piccolo) et les entrées d'air moteur (vannes d'antigivrage nacelle), et le <strong>chauffage électrique</strong> pour le pare-brise, les sondes et les mâts de vidange. Les détecteurs de givre informent l'équipage.</p><p>À retenir : on parle d'<strong>antigivrage</strong> quand on empêche la glace de se former (protection continue), de <strong>dégivrage</strong> quand on l'élimine une fois formée.</p><p class=\"muted small\">Dans la vue 3D : l'avion passe en transparence, le réseau du système reste à sa place et chaque équipement est sorti sur une planche au-dessus de l'avion, rangé du nez vers la queue. Un trait le relie à son emplacement (point de couleur). Cliquer un équipement ouvre sa fiche ; « Remonter » ou le bouton Vue éclatée remet tout en place. Chaque équipement est un écorché : carter coupé en deux, pièces internes et fluide animés en temps réel, et les canalisations du réseau sont ouvertes pour montrer le fluide qui y circule.</p>",
        },
        {
          id: "incendie",
          title: "Vue éclatée : Protection incendie",
          layers: ["incendie"],
          explode: "incendie",
          keywords: "vue éclatée incendie détection boucle extincteur halon soute APU fumée",
          html: "<p>Chaque zone associe une <strong>détection</strong> et une <strong>extinction</strong> : moteurs (doubles boucles de détection, deux extincteurs par moteur), APU (détection, extincteur, arrêt automatique au sol), soutes (détecteurs de fumée, extincteurs à décharge rapide puis à débit d'entretien), toilettes et avionique.</p><p>À retenir : deux boucles de détection par zone moteur, logique « ET » pour éviter les fausses alarmes, « OU » si une boucle est en panne.</p><p class=\"muted small\">Dans la vue 3D : l'avion passe en transparence, le réseau du système reste à sa place et chaque équipement est sorti sur une planche au-dessus de l'avion, rangé du nez vers la queue. Un trait le relie à son emplacement (point de couleur). Cliquer un équipement ouvre sa fiche ; « Remonter » ou le bouton Vue éclatée remet tout en place. Chaque équipement est un écorché : carter coupé en deux, pièces internes et fluide animés en temps réel, et les canalisations du réseau sont ouvertes pour montrer le fluide qui y circule.</p>",
        },
        {
          id: "commandes",
          title: "Vue éclatée : Commandes de vol",
          layers: ["commandes"],
          explode: "commandes",
          keywords: "vue éclatée commandes de vol fly-by-wire PRIM SEC servocommande THS PCU WTB mini-manche",
          html: "<p>Commandes électriques (<strong>fly-by-wire</strong>) : les ordres des <strong>mini-manches et palonniers</strong> partent vers les calculateurs <strong>PRIM et SEC</strong>, qui commandent les <strong>servocommandes</strong> de chaque gouverne (ailerons, spoilers, profondeur, direction) et le <strong>vérin à vis du THS</strong>. Les becs et volets sont mus par des <strong>unités motrices (PCU)</strong> qui entraînent des arbres de transmission, protégés par des <strong>freins de bout d'arbre (WTB)</strong> en cas d'asymétrie.</p><p>Les capteurs de position et accéléromètres ferment la boucle des lois de pilotage.</p><p class=\"muted small\">Dans la vue 3D : l'avion passe en transparence, le réseau du système reste à sa place et chaque équipement est sorti sur une planche au-dessus de l'avion, rangé du nez vers la queue. Un trait le relie à son emplacement (point de couleur). Cliquer un équipement ouvre sa fiche ; « Remonter » ou le bouton Vue éclatée remet tout en place. Chaque équipement est un écorché : carter coupé en deux, pièces internes et fluide animés en temps réel, et les canalisations du réseau sont ouvertes pour montrer le fluide qui y circule.</p>",
        },
        {
          id: "train",
          title: "Vue éclatée : Train d'atterrissage",
          layers: ["train"],
          explode: "train",
          keywords: "vue éclatée train atterrissage amortisseur oléopneumatique uplock frein carbone anti-patinage orientation",
          html: "<p>De haut en bas de la planche : <strong>structure et amortissement</strong> (amortisseurs oléopneumatiques des trains principaux et du train avant), <strong>manœuvre</strong> (vérins de relevage, verrous train rentré, vérins de trappes, capteurs de position), <strong>freinage</strong> (freins carbone, servovalves, tachymètres d'anti-patinage), <strong>orientation</strong> de la roue avant et <strong>surveillance</strong> de la pression des pneus.</p><p>À retenir : en cas de perte de la manœuvre normale, l'extension par gravité déverrouille les uplocks ; le train descend sous son poids et la traînée.</p><p class=\"muted small\">Dans la vue 3D : l'avion passe en transparence, le réseau du système reste à sa place et chaque équipement est sorti sur une planche au-dessus de l'avion, rangé du nez vers la queue. Un trait le relie à son emplacement (point de couleur). Cliquer un équipement ouvre sa fiche ; « Remonter » ou le bouton Vue éclatée remet tout en place. Chaque équipement est un écorché : carter coupé en deux, pièces internes et fluide animés en temps réel, et les canalisations du réseau sont ouvertes pour montrer le fluide qui y circule.</p>",
        },
        {
          id: "moteur",
          title: "Vue éclatée : Moteur",
          layers: ["moteur"],
          explode: "moteur",
          keywords: "vue éclatée moteur turbofan FADEC EEC FMU AGB démarreur allumage VSV TGT N1 N2 N3 inverseur",
          html: "<p>Le moteur triple corps est entouré de ses équipements : <strong>régulation</strong> (EEC/FADEC à deux voies, doseur FMU, pompe HP), <strong>huile</strong> (réservoir, échangeur huile/carburant, capteurs et détecteurs de limaille), <strong>accessoires</strong> (boîtier AGB entraîné par le corps HP), <strong>démarrage et allumage</strong> (démarreur pneumatique et sa vanne, allumeurs), <strong>géométrie variable et décharge</strong> du compresseur, <strong>surveillance</strong> (TGT, N1/N2/N3, vibrations) et <strong>inverseur</strong>.</p><p class=\"muted small\">Dans la vue 3D : l'avion passe en transparence, le réseau du système reste à sa place et chaque équipement est sorti sur une planche au-dessus de l'avion, rangé du nez vers la queue. Un trait le relie à son emplacement (point de couleur). Cliquer un équipement ouvre sa fiche ; « Remonter » ou le bouton Vue éclatée remet tout en place. Chaque équipement est un écorché : carter coupé en deux, pièces internes et fluide animés en temps réel, et les canalisations du réseau sont ouvertes pour montrer le fluide qui y circule.</p>",
        },
        {
          id: "oxygene",
          title: "Vue éclatée : Oxygène et évacuation",
          layers: ["oxygene"],
          explode: "oxygene",
          keywords: "vue éclatée oxygène masque bouteille équipage passagers toboggan évacuation",
          html: "<p>L'équipage dispose d'<strong>oxygène gazeux en bouteilles</strong> et de <strong>masques à pose rapide</strong> (pose en moins de 5 s, d'une main). Les passagers ont des <strong>masques</strong> qui tombent automatiquement au-dessus d'environ 14 000 ft d'altitude cabine. Les <strong>toboggans d'évacuation</strong> sont intégrés aux portes passagers.</p><p class=\"muted small\">Dans la vue 3D : l'avion passe en transparence, le réseau du système reste à sa place et chaque équipement est sorti sur une planche au-dessus de l'avion, rangé du nez vers la queue. Un trait le relie à son emplacement (point de couleur). Cliquer un équipement ouvre sa fiche ; « Remonter » ou le bouton Vue éclatée remet tout en place. Chaque équipement est un écorché : carter coupé en deux, pièces internes et fluide animés en temps réel, et les canalisations du réseau sont ouvertes pour montrer le fluide qui y circule.</p>",
        },
        {
          id: "feux",
          title: "Vue éclatée : Feux extérieurs",
          layers: ["feux"],
          explode: "feux",
          keywords: "vue éclatée feux navigation strobe anticollision beacon phare atterrissage roulage logo inspection",
          html: "<p>Les feux extérieurs se lisent en trois familles : <strong>signalisation</strong> (feux de navigation, feux à éclats, feux anticollision : être vu et montrer son sens de déplacement), <strong>éclairage</strong> (phares d'atterrissage, de roulage et de décollage, de dégagement de piste : voir la piste et les voies) et <strong>inspection ou identification</strong> (feux d'inspection de voilure et des moteurs, feux de logo). L'éclairage de secours des issues complète la planche.</p><p>À retenir : feux de navigation fixes, rouge à gauche, vert à droite, blanc à l'arrière ; feux anticollision rouges allumés avant le repoussage ou la mise en route ; feux à éclats blancs pour un avion sur la piste ou en vol. Les phares montés sur le train avant s'éteignent train rentré.</p><p class=\"muted small\">Dans la vue 3D : l'avion passe en transparence, le réseau du système reste à sa place et chaque équipement est sorti sur une planche au-dessus de l'avion, rangé du nez vers la queue. Un trait le relie à son emplacement (point de couleur). Cliquer un équipement ouvre sa fiche ; « Remonter » ou le bouton Vue éclatée remet tout en place. Chaque équipement est un écorché : carter coupé en deux, pièces internes et fluide animés en temps réel, et les canalisations du réseau sont ouvertes pour montrer le fluide qui y circule.</p>",
        },
        {
          id: "sondes",
          title: "Vue éclatée : Navigation, communications et enregistreurs",
          layers: ["sondes"],
          explode: "sondes",
          keywords: "vue éclatée navigation ADIRU pitot statique incidence ILS GNSS VOR DME radioaltimètre TCAS VHF HF SATCOM CVR FDR",
          html: "<p>La planche se lit en familles : <strong>données air et inertielles</strong> (sondes Pitot, prises statiques, sondes d'incidence et de température, modules ADM, centrales ADIRU), <strong>radionavigation et surveillance</strong> (ILS/GLS/GNSS, VOR, DME, radioaltimètres, transpondeur/TCAS, radar météo, TAWS), <strong>communications</strong> (VHF, HF, SATCOM, ELT) et <strong>enregistreurs</strong> (CVR, FDR) à l'arrière.</p><p>À retenir : les sondes sont triplées et réparties des deux côtés du nez pour que la comparaison détecte une sonde fausse.</p><p class=\"muted small\">Dans la vue 3D : l'avion passe en transparence, le réseau du système reste à sa place et chaque équipement est sorti sur une planche au-dessus de l'avion, rangé du nez vers la queue. Un trait le relie à son emplacement (point de couleur). Cliquer un équipement ouvre sa fiche ; « Remonter » ou le bouton Vue éclatée remet tout en place. Chaque équipement est un écorché : carter coupé en deux, pièces internes et fluide animés en temps réel, et les canalisations du réseau sont ouvertes pour montrer le fluide qui y circule.</p>",
        },
      ],
    },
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
${q("Pourquoi les hublots sont-ils arrondis ?", "Un angle vif concentre les contraintes (facteur de concentration élevé), ce qui amorce des fissures de fatigue sous les cycles de pressurisation.")}
<h2>Matériaux</h2><ul><li><strong>Alliages d'aluminium</strong> : série 2000 (Al-Cu, bonne tenue en fatigue, revêtement de fuselage et intrados), série 7000 (Al-Zn, très résistant, extrados et longerons) ; sensibles à la corrosion, protégés par placage (alclad) et peinture.</li><li><strong>Titane</strong> : résistant à la chaleur et à la corrosion (mâts, zones chaudes, fixations dans le composite). <strong>Acier</strong> : trains, ferrures très chargées.</li><li><strong>Composites</strong> : fibres (carbone, verre, aramide) dans une résine ; structures sandwich (peaux et nid d'abeilles) pour les carénages et planchers.</li></ul>
<h2>Contrôles</h2><p>Inspections visuelles, ressuage, courants de Foucault, ultrasons et radiographie pour détecter fissures et délaminages ; les composites demandent des contrôles par ultrasons après un impact.</p>
<h2>Questions de contrôle</h2>${q("Pourquoi la contrainte circonférentielle d'un fuselage pressurisé vaut-elle le double de la contrainte longitudinale ?", "Pour un cylindre mince, σ circonférentielle = Δp·R/e et σ longitudinale = Δp·R/(2e).")}${q("Quelle philosophie de conception s'applique à un train d'atterrissage ?", "Safe-life : pièce remplacée à une durée de vie fixée, faute de chemin d'effort redondant.")}`,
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
${exam(`<ul><li>Extrados comprimé, intrados tendu en vol.</li><li>MZFW : limite liée à la flexion à l'emplanture.</li><li>Carburant consommé d'abord au centre pour garder l'allègement de voilure.</li></ul>`)}
<h2>Éléments</h2><ul><li><strong>Longerons</strong> : reprennent la flexion (semelles) et le cisaillement (âme).</li><li><strong>Nervures</strong> : donnent la forme, transmettent les charges locales (moteur, train, gouvernes) au caisson, cloisonnent les réservoirs (avec des clapets anti-ballottement).</li><li><strong>Revêtement raidi</strong> : reprend la torsion (caisson fermé) et une partie de la flexion.</li></ul>
<h2>Questions de contrôle</h2>${q("Quelle partie de la voilure travaille en compression en vol ?", "L'extrados (l'aile fléchit vers le haut).")}${q("Pourquoi brûler d'abord le carburant du réservoir central ?", "Pour garder le carburant d'aile, qui soulage la flexion à l'emplanture, le plus longtemps possible.")}`,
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
${exam(`<p>Plus le centre de gravité est arrière, plus la déportance de l'empennage diminue : traînée réduite, mais stabilité réduite.</p>`)}
<h2>Configurations</h2><ul><li><strong>Classique</strong> (plan bas) : léger, empennage dans le downwash et le souffle.</li><li><strong>En T</strong> : empennage hors du sillage en croisière, bras de levier plus long, mais dérive plus lourde et risque de <strong>décrochage profond</strong> (sillage de l'aile à forte incidence).</li><li><strong>Cruciforme</strong>, <strong>en V</strong> (combinaison des fonctions de profondeur et de direction).</li></ul>
<h2>Questions de contrôle</h2>${q("Pourquoi la dérive d'un bimoteur est-elle si grande ?", "Elle doit contrer la poussée dissymétrique à la vitesse minimale de contrôle après une panne moteur.")}${q("Quel risque particulier présente un empennage en T ?", "Le décrochage profond : à forte incidence, le sillage de l'aile masque l'empennage.")}`,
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
${exam(`<ul><li>Porte bouchon : la pression cabine la maintient fermée.</li><li>Armé = toboggan déployé à l'ouverture.</li><li>90 s, 50 % des issues.</li></ul>`)}
<ul><li>Les portes non bouchon (soute) sont tenues par des crochets et verrous ; des indicateurs et un système de surveillance détectent une porte non verrouillée avant le décollage.</li><li>Un <strong>évent de pression</strong> (vent door) empêche de pressuriser l'avion si une porte n'est pas correctement verrouillée.</li><li>Les hublots ont plusieurs vitres (extérieure structurale, intérieure de secours) et un petit trou d'équilibrage dans la vitre intermédiaire.</li></ul>
<h2>Questions de contrôle</h2>${q("Pourquoi ne peut-on pas ouvrir une porte bouchon en vol ?", "La pression différentielle la plaque contre son cadre ; l'effort nécessaire est hors de portée humaine.")}${q("Que se passe-t-il si l'on ouvre une porte armée ?", "Le toboggan se déploie et se gonfle automatiquement.")}`,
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
${exam(`<p>+2,5 / −1 g (lisse), +2 / 0 g (volets sortis) ; extrême = 1,5 × limite.</p>`)}
<ul><li><strong>Contrainte</strong> = force / section ; <strong>déformation</strong> = allongement relatif. En deçà de la limite élastique, la pièce reprend sa forme ; au-delà, déformation permanente, puis rupture.</li><li>Le <strong>flambage</strong> menace les pièces minces en compression (revêtement d'extrados, lisses).</li><li>La <strong>corrosion</strong> (galvanique entre métaux différents, filiforme, intergranulaire) réduit la résistance et amorce des fissures.</li></ul>
<h2>Questions de contrôle</h2>${q("Facteur limite +2,5 g : quel facteur extrême la structure doit-elle supporter ?", "3,75 g (× 1,5), au moins 3 s sans rupture.")}${q("Pour une structure pressurisée, quel paramètre gouverne la fatigue ?", "Le nombre de cycles (vols), plus que le nombre d'heures.")}`,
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
${exam(`<ul><li>Loi normale : n en tangage, taux de roulis en roulis.</li><li>Directe : déflexion ∝ manche, pas de protection.</li><li>Dissimilarité matérielle et logicielle contre les pannes de mode commun.</li></ul>`)}
<h2>Commandes classiques et assistées</h2><ul><li>Commandes <strong>mécaniques</strong> (câbles, bielles, guignols) ; servocommandes <strong>réversibles</strong> (une partie de l'effort revient au pilote) ou <strong>irréversibles</strong> (sensation artificielle : ressorts, unités de sensation fonction de la pression dynamique).</li><li>Commandes électriques : suppression des tringleries, mais besoin de redondance et de dissimilarité, et d'un mode de secours (sur certains avions, une commande mécanique de secours de la direction et du THS ; sur l'A350, commande électrique de secours).</li></ul>
<h2>Questions de contrôle</h2>${q("En loi normale Airbus, que commande le manche en tangage ?", "Un facteur de charge (avec compensation automatique).")}${q("Pourquoi utiliser des calculateurs de conception différente ?", "Pour qu'une même erreur de conception (mode commun) ne touche pas tous les calculateurs.")}`,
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
${exam(`<ul><li>Aileron baissé = aile haute = traînée induite accrue = lacet inverse.</li><li>Spoilers en roulis sur l'aile basse uniquement.</li></ul>`)}
<h2>Questions de contrôle</h2>${q("Pour virer à gauche, quels spoilers sortent ?", "Ceux de l'aile gauche (aile descendante).")}${q("Pourquoi neutraliser l'aileron extérieur à grande vitesse ?", "Pour éviter l'inversion d'aileron due à la torsion de l'aile.")}${q("Comment le lacet inverse est-il traité en fly-by-wire ?", "Les calculateurs coordonnent automatiquement la direction (et les spoilers réduisent la traînée relative).")}`,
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
${exam(`<ul><li>THS = compensation en tangage, réglé au décollage selon le centrage.</li><li>Vis à billes + no-back.</li></ul>`)}
<ul><li>Sur les avions classiques, la compensation se fait par <strong>tab</strong> ou par THS ; un THS emballé ou bloqué en position extrême peut rendre le contrôle en tangage très difficile : d'où les coupures et les commandes de secours.</li><li>Effort de compensation : le THS supporte la charge d'équilibre, la profondeur ne sert qu'aux manœuvres.</li></ul>
<h2>Questions de contrôle</h2>${q("Pourquoi le THS est-il équipé d'un frein irréversible (no-back) ?", "Pour que les efforts aérodynamiques ne puissent pas le faire bouger seul.")}${q("Centrage avant au décollage : quel réglage de THS ?", "Plus à cabrer.")}`,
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
${exam(`<ul><li>Roulis hollandais : stabilité latérale (dièdre effectif) forte devant la stabilité de route.</li><li>Débattement de direction réduit quand la vitesse augmente.</li></ul>`)}
<h2>Questions de contrôle</h2>${q("Pourquoi le débattement de la direction diminue-t-il avec la vitesse ?", "Pour limiter les charges sur la dérive, qui croissent avec la pression dynamique.")}${q("Que fait l'amortisseur de lacet ?", "Il braque automatiquement la direction pour amortir le roulis hollandais et coordonner les virages.")}`,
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
${exam(`<ul><li>Volets : CL max ↑, αdécrochage ↓. Becs : CL max ↑, αdécrochage ↑.</li><li>Asymétrie → WTB.</li></ul>`)}
<h2>Questions de contrôle</h2>${q("Que fait un frein de bout d'arbre (WTB) ?", "Il bloque la transmission de becs ou de volets en cas d'asymétrie, de survitesse ou de mouvement non commandé.")}${q("Pourquoi un arbre de torsion commun aux deux ailes ?", "Pour garantir mécaniquement la symétrie des surfaces.")}`,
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
${exam(`<p>Sans déporteurs sol, la distance d'atterrissage augmente fortement : le poids reste porté par l'aile et le freinage est peu efficace.</p>`)}
<ul><li>Les aérofreins peuvent être inhibés ou rétractés automatiquement dans certaines conditions (grande incidence, poussée de remise de gaz, volets FULL selon les types).</li><li>Les déporteurs sol sont aussi utilisés pour freiner lors d'un décollage interrompu.</li></ul>
<h2>Questions de contrôle</h2>${q("Effet des aérofreins sortis sur la vitesse de décrochage ?", "Elle augmente légèrement (perte de portance).")}${q("Quels signaux font sortir les déporteurs sol armés ?", "Toucher des roues (compression des amortisseurs, rotation des roues) ou mise des inverseurs.")}`,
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
<a class="figure-link" href="pages/hydraulique.html" >Figure interactive du circuit hydraulique de base<small>Réservoir, pompe, filtre, clapets, accumulateur, distributeur, vérin : mettez la pompe en marche et manœuvrez le vérin (nouvelle page ; retour avec le bouton précédent).</small></a>
${exam(`<ul><li>Les fluides phosphate-ester (Skydrol) : résistants au feu, corrosifs pour peaux et peintures.</li><li>Réservoirs pressurisés pour éviter la cavitation des pompes.</li><li>Valve de priorité : protège l'alimentation des commandes de vol.</li></ul>`)}
<h2>Principes</h2><ul><li><strong>Pascal</strong> : la pression se transmet également dans tout le fluide ; F = p × S. Un vérin double effet a une force plus faible en rentrée (surface de tige déduite).</li><li>Fluides : minéral (rouge, avions légers), <strong>phosphate-ester</strong> (violet ou ambre, ininflammable) ; ne jamais mélanger, joints spécifiques à chaque fluide.</li><li>Sources de secours classiques : PTU (transfert de puissance entre circuits sans échange de fluide), pompe électrique, RAT hydraulique, pompe à main.</li></ul>
<h2>Questions de contrôle</h2>${q("Pourquoi passer de 3000 à 5000 psi ?", "À force égale, les actionneurs et tuyauteries sont plus petits et plus légers.")}${q("À quoi sert la pressurisation du réservoir hydraulique ?", "À éviter la cavitation à l'aspiration des pompes, surtout en altitude.")}`,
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
${exam(`<ul><li>Précharge accumulateur lue circuit hydraulique à 0.</li><li>Case drain : sa température / pollution révèle l'usure de pompe.</li></ul>`)}
<h2>Questions de contrôle</h2>${q("Que se passe-t-il quand un filtre HP se colmate ?", "L'indicateur de colmatage apparaît et le clapet de dérivation laisse passer le fluide non filtré pour garantir le débit.")}${q("Comment contrôle-t-on la précharge d'un accumulateur ?", "Circuit hydraulique dépressurisé, en lisant la pression d'azote.")}${q("Rôle de la valve de priorité ?", "Couper les consommateurs secondaires quand la pression baisse pour préserver les commandes de vol.")}`,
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
${exam(`<ul><li>Sortie par gravité = sans hydraulique ; les trains ne peuvent pas être rentrés ensuite.</li><li>Sécurité anti-rentrée au sol par le signal air/sol.</li></ul>`)}
<ul><li>Configurations : tricycle (train avant), train classique (roulette de queue), tandem ; bogies à 4 ou 6 roues pour répartir la charge (moindre charge par roue, compatibilité des chaussées : classification ACR/PCR).</li><li>Sécurités : verrou mécanique de train sorti, inhibition de la rentrée au sol, alarme sonore si le train n'est pas sorti en approche (manettes au ralenti, volets en configuration d'atterrissage, faible hauteur).</li></ul>
<h2>Questions de contrôle</h2>${q("D'où vient l'information air/sol ?", "De capteurs de compression des amortisseurs (et parfois de rotation des roues).")}${q("Après une sortie par gravité, peut-on rentrer le train ?", "Non.")}`,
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
${exam(`<ul><li>Aquaplanage : V ≈ 9·√P (P en psi, V en kt) pour l'aquaplanage dynamique, pneu en rotation.</li><li>Pneus gonflés à l'azote (inerte, pas d'humidité).</li></ul>`)}
<ul><li>Freins alimentés par un circuit hydraulique normal, puis alternatif ou accumulateur en secours (anti-patinage parfois perdu en secours : freiner avec modération).</li><li>Indicateurs d'usure : tige qui dépasse du bloc de frein.</li><li>Pneus : pression contrôlée à froid ; un pneu chaud ne se dégonfle pas pour corriger.</li></ul>
<h2>Questions de contrôle</h2>${q("Pneus à 200 psi : vitesse d'aquaplanage dynamique (roue en rotation) ?", "9 × √200 ≈ 127 kt.")}${q("Pourquoi gonfler les pneus à l'azote ?", "Gaz inerte et sec : pas de combustion interne, pas d'humidité qui gèle, pression plus stable.")}`,
        },
        {
          id: "orientation",
          title: "Orientation de la roue avant",
          parts: ["nose-gear"],
          components: ["nws"],
          view: "gear",
          keywords: "nosewheel steering volant tiller palonnier shimmy",
          html: `<p>Commande par volant de roulage (grand débattement à basse vitesse) et par le palonnier (faible débattement, utilisé au décollage et à l'atterrissage). Actionneur hydraulique commandé électriquement ; le débattement diminue avec la vitesse.</p>
<p>Un <strong>amortisseur de shimmy</strong> évite les oscillations de la roue. Un dispositif de déconnexion permet le remorquage par tracteur sans contrainte sur le système.</p>
<ul><li>Au remorquage, une goupille de neutralisation déconnecte la commande d'orientation ; les angles de remorquage sont limités (marques sur le train) pour éviter d'endommager le mécanisme.</li><li>Le pivotement de la roue avant est limité ; les virages serrés se font aussi par freinage différentiel et poussée dissymétrique.</li><li>Sur roues libres, la roue avant suit (comportement en roulette) ; un <strong>shimmy</strong> non amorti endommage le train.</li></ul>
<h2>Questions de contrôle</h2>${q("Pourquoi le débattement au palonnier est-il faible ?", "Pour un contrôle doux à grande vitesse au décollage et à l'atterrissage.")}${q("Que fait l'amortisseur de shimmy ?", "Il amortit les oscillations latérales de la roue avant.")}`,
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
${exam(`<ul><li>Masse = volume × densité (ex. 0,8 kg/L).</li><li>Ordre d'utilisation : centre d'abord (allègement de voilure).</li></ul>`)}
<ul><li><strong>Mise à l'air</strong> : réservoirs de dégazage en bout d'aile et prises NACA qui maintiennent une légère surpression et évitent les déformations au remplissage et en descente.</li><li><strong>Inertage</strong> : un générateur d'azote (air appauvri en oxygène) remplit l'espace libre du réservoir central pour réduire le risque d'explosion.</li><li>Eau : décantée au point bas et purgée par des drains ; les biocides limitent la contamination microbienne.</li></ul>
<h2>Questions de contrôle</h2>${q("Pourquoi les réservoirs sont-ils mis à l'air libre ?", "Pour équilibrer la pression pendant le remplissage, la consommation et les variations d'altitude.")}${q("Que fait le système d'inertage ?", "Il réduit la teneur en oxygène au-dessus du carburant pour empêcher l'inflammation des vapeurs.")}`,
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
${exam(`<p>La vanne LP se ferme avec le bouton FIRE ; la vanne HP (dans le FMU) avec l'interrupteur moteur.</p>`)}
<h2>Questions de contrôle</h2>${q("Que se passe-t-il si les pompes de gavage tombent en panne ?", "Le moteur s'alimente par aspiration ; le plafond d'alimentation est limité (risque de cavitation et de désamorçage en altitude).")}${q("Pourquoi ne pas ouvrir l'intercommunication en cas de fuite non localisée ?", "On pourrait vider le carburant de l'autre côté par la fuite.")}`,
        },
        {
          id: "ravitaillement",
          title: "Ravitaillement",
          layers: ["carburant"],
          components: ["refuel-coupling", "refuel-valve"],
          view: "wing",
          keywords: "sous pression gravité présélection mise à la masse",
          html: `<p>Ravitaillement <strong>sous pression</strong> par un raccord unique : quantité présélectionnée, répartition automatique, fermeture des vannes de remplissage à la quantité voulue ou au niveau haut. Précautions : mise à la masse (électricité statique), pas de radar météo au sol, procédures si passagers à bord (issues désarmées dégagées, pompiers selon réglementation).</p>
<ul><li>Contrôles avant ravitaillement : type de carburant, quantité demandée en masse convertie en volume, densité, absence d'eau (purge), certificat de qualité.</li><li>Comparer la quantité jaugée après le plein avec quantité initiale + volume livré × densité : un écart notable impose une vérification.</li><li>Pas de ravitaillement par orage proche ; zones de sécurité autour des évents ; liaison électrique entre camion, sol et avion avant tout branchement.</li></ul>
<h2>Questions de contrôle</h2>${q("On demande 20 000 kg à densité 0,80. Volume à livrer ?", "25 000 L.")}${q("Pourquoi relier électriquement le camion et l'avion ?", "Pour égaliser les potentiels et éviter une étincelle d'électricité statique.")}`,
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
${exam(`<ul><li>P = U·I·cos φ ; puissance apparente en kVA.</li><li>Désaccouplement d'un IDG/VFG : définitif en vol.</li></ul>`)}
<ul><li>Courant continu (avions légers) : alternateur + redresseur ou génératrice, régulateur de tension, relais de conjoncteur-disjoncteur (coupe la génératrice si sa tension est inférieure à celle de la batterie).</li><li>Mise en parallèle des générateurs à fréquence constante : même tension, même fréquence, même phase ; répartition des charges actives et réactives.</li></ul>
<h2>Questions de contrôle</h2>${q("Pourquoi des générateurs à fréquence variable ?", "Ils suppriment l'entraînement à vitesse constante : plus simples, plus légers, plus fiables.")}${q("Peut-on réaccoupler un IDG en vol ?", "Non, seulement au sol.")}`,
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
${exam(`<p>Batteries : Ni-Cd (emballement thermique), plomb, lithium-ion (surveillance renforcée). Capacité en Ah.</p>`)}
<h2>Questions de contrôle</h2>${q("Qu'alimente un TRU ?", "Il transforme le courant alternatif en 28 V continu pour l'avionique et les commandes.")}${q("Combien de fois réarmer un disjoncteur déclenché en vol ?", "Une fois au plus, sauf procédure contraire, et jamais pour un circuit carburant.")}${q("Qu'est-ce que le délestage ?", "La coupure automatique de consommateurs non essentiels (offices) quand une source manque.")}`,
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
${a350(`<p>Énergie de secours électrique (architecture 2H+2E) : le RAT entraîne un générateur ; pilotage assuré par des actionneurs électriques. Position du RAT simplifiée sur le modèle.</p>`)}
<ul><li>Les batteries assurent au moins le temps de transition, et une durée d'alimentation des barres essentielles fixée par la certification.</li><li>La sortie du RAT est automatique si toutes les sources alternatives sont perdues en vol ; elle peut aussi être commandée manuellement.</li></ul>
<h2>Questions de contrôle</h2>${q("Pourquoi le RAT ne suffit-il plus en fin de roulage ?", "Il a besoin d'une vitesse minimale pour tourner assez vite.")}${q("Qu'alimentent les batteries pendant la sortie du RAT ?", "Les barres essentielles (et le convertisseur statique pour le courant alternatif de secours).")}`,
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
${exam(`<ul><li>Prélever de l'air augmente la consommation et l'EGT, et réduit la poussée disponible.</li><li>Crossbleed fermé en normal.</li></ul>`)}
<h2>Questions de contrôle</h2>${q("Pourquoi prélever sur l'étage HP à bas régime ?", "La pression de l'étage intermédiaire est alors insuffisante.")}${q("Que se passe-t-il en cas de fuite d'air chaud dans l'aile ?", "Les boucles de détection déclenchent une alarme et la vanne de prélèvement concernée est fermée automatiquement.")}`,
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
${exam(`<ul><li>La turbine de l'ACM produit le froid par détente.</li><li>Pack valve fermée au démarrage moteur et sur FIRE.</li></ul>`)}
<ul><li>Au sol, les packs peuvent être alimentés par l'APU ou un groupe de sol ; un groupe de conditionnement de sol peut aussi souffler directement dans le mélangeur.</li><li>Le <strong>ram air</strong> refroidit les échangeurs ; ses volets se ferment au décollage et à l'atterrissage pour éviter l'ingestion de débris.</li><li>Débit et mode de secours : en cas de perte des packs, ventilation par air dynamique (sans pressurisation) à basse altitude.</li></ul>
<h2>Questions de contrôle</h2>${q("Quel élément du pack produit le froid ?", "La turbine de l'ACM, par détente de l'air.")}${q("Pourquoi recycler une partie de l'air cabine ?", "Pour réduire le prélèvement sur les moteurs (consommation) tout en gardant le débit de ventilation ; l'air est filtré.")}`,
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
${exam(`<p>Décompression explosive : durée inférieure à 0,5 s, plus rapide que la décompression des poumons. Mesures immédiates : masques, descente d'urgence.</p>`)}
<ul><li><strong>Pression différentielle</strong> = pression cabine − pression extérieure ; la <strong>soupape de surpression</strong> s'ouvre au-delà du maximum, la soupape de dépression (négative) empêche la pression extérieure de dépasser celle de la cabine.</li><li>Au sol, les vannes de sortie sont grandes ouvertes ; à l'atterrissage, une dépressurisation résiduelle est évacuée avant l'ouverture des portes.</li><li>Mode manuel : le pilote commande directement la vanne de sortie.</li></ul>
<h2>Questions de contrôle</h2>${q("Pour faire descendre l'altitude cabine, faut-il ouvrir ou fermer les vannes de sortie ?", "Les fermer (la pression cabine augmente).")}${q("À quoi sert la soupape de dépression ?", "À empêcher une pression extérieure supérieure à la pression cabine (descente rapide, cabine non pressurisée).")}`,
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
${exam(`<ul><li>Antigivrage moteur avant d'entrer en conditions givrantes ; voilure dès accrétion (ou selon procédure).</li><li>Utiliser l'antigivrage augmente consommation et EGT.</li></ul>`)}
<ul><li>Types de givre : <strong>givre blanc</strong> (rime, petites gouttelettes, opaque, fragile, au bord d'attaque), <strong>verglas</strong> (clear ice, grosses gouttes surfondues, transparent, dense, qui s'étale), <strong>givre mixte</strong> ; gelée blanche au sol.</li><li>Effets : CLmax et incidence critique ↓, traînée et masse ↑, perturbation des sondes et des gouvernes, ingestion de glace par les moteurs.</li><li>Antigivrage électrique (tapis chauffants) sur certains avions récents ; dégivrage au sol par liquides de type I (dégivrage, chauffé) et II/IV (antigivrage, temps de protection limité).</li></ul>
<h2>Questions de contrôle</h2>${q("Différence entre antigivrage et dégivrage ?", "L'antigivrage empêche la formation ; le dégivrage élimine périodiquement la glace formée.")}${q("Quel type de givre est le plus dangereux sur la voilure ?", "Le verglas (clear ice) : dense, transparent, il s'étale vers l'arrière et se détecte mal.")}`,
        },
        {
          id: "sondes-pare-brise",
          title: "Pare-brise et sondes chauffés",
          layers: ["antigivrage"],
          components: ["wshld", "probe-heat", "pitot", "aoa", "tat", "static", "drain-mast"],
          view: "front",
          keywords: "window heat probe heat pitot chauffage pluie hydrophobe",
          html: `<p>Pare-brise chauffés électriquement (film conducteur) : antigivrage, désembuage et <strong>résistance aux impacts d'oiseaux</strong> (le verre chaud est plus souple). Contre la pluie : revêtement hydrophobe et essuie-glaces.</p>
<p>Sondes Pitot, incidence, TAT et prises statiques chauffées automatiquement : une sonde Pitot givrée fausse la vitesse (bouchée avec drain ouvert → vitesse ↓ ; drain aussi bouché → la vitesse se comporte comme un altimètre).</p>
<ul><li>Le chauffage des sondes est automatique moteurs en marche (et en vol) ; une alarme signale une panne de chauffage.</li><li>Les pare-brise ont plusieurs couches (verre et polymère) ; le chauffage est régulé pour éviter un choc thermique.</li><li>Pluie : essuie-glaces limités en vitesse ; produits hydrophobes.</li></ul>
<h2>Questions de contrôle</h2>${q("Pourquoi chauffer les pare-brise même sans givrage ?", "Pour qu'ils restent souples face aux impacts d'oiseaux et pour éviter la buée.")}${q("Sonde Pitot bouchée, drain ouvert : que fait l'anémomètre ?", "Il tend vers zéro.")}`,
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
${exam(`<ul><li>Poussée ↓ quand température ou altitude ↑ (densité ↓).</li><li>Moteur flat-rated : poussée constante jusqu'à une température limite.</li></ul>`)}
<ul><li><strong>Taux de dilution</strong> : débit secondaire / débit primaire. <strong>Taux de compression</strong> global : pression sortie compresseur / pression entrée (≈ 50 sur les moteurs récents).</li><li>Rendement thermique ↑ avec le taux de compression et la température d'entrée turbine ; rendement propulsif ↑ quand la vitesse d'éjection se rapproche de la vitesse de vol.</li><li>Les aubes de turbine HP sont refroidies (air prélevé sur le compresseur) et protégées par revêtement : la température des gaz dépasse la température de fusion du métal.</li><li><strong>Pompage</strong> (surge) : décollement sur les aubes du compresseur, inversion du débit, détonation, EGT ↑ ; causes : distorsion d'entrée d'air, accélération trop brutale, dommages.</li></ul>
<h2>Questions de contrôle</h2>${q("Pourquoi une grande soufflante améliore-t-elle le rendement propulsif ?", "Elle accélère beaucoup d'air faiblement : la vitesse d'éjection est plus proche de la vitesse de vol, moins d'énergie est perdue dans le jet.")}${q("Qu'est-ce qu'un moteur « flat-rated » ?", "Un moteur dont la poussée maximale est constante jusqu'à une température extérieure limite, puis décroît.")}`,
        },
        {
          id: "fadec",
          title: "Régulation FADEC et carburant moteur",
          components: ["fadec", "fmu", "hp-pump", "fcoc", "vsv", "bleed-handling"],
          layers: ["moteur"],
          view: "engine",
          keywords: "FADEC EEC deux canaux pompage VSV décharge protections",
          html: `<p>Le <strong>FADEC</strong> (Full Authority Digital Engine Control) régule entièrement le moteur : débit carburant, calage des aubes de stator variables (VSV), vannes de décharge, démarrage, allumage, inverseurs, protections (survitesse, température).</p>
<ul><li>Calculateur à <strong>deux canaux</strong> (actif / secours), alimenté par un alternateur dédié.</li><li>Prévention du <strong>pompage</strong> (décollement des aubes du compresseur, inversion de l'écoulement) : VSV et vannes de décharge en transitoires.</li><li>Échangeur huile/carburant : réchauffe le carburant (cristaux de glace) et refroidit l'huile.</li></ul>
<ul><li>Le FADEC calcule la poussée à partir de la position des manettes et des données d'air (altitude, température, Mach) : poussée reproductible quelle que soit l'atmosphère, limites (EGT, régimes) protégées automatiquement.</li><li>Démarrage automatique avec interruption en cas d'anomalie (au sol).</li><li>Panne des deux canaux : le moteur garde en général la dernière poussée ou passe en mode de secours défini.</li><li>Sur les avions à manettes fixes (Airbus), les crans (CL, FLX/MCT, TOGA) définissent le mode de poussée.</li></ul>
<h2>Questions de contrôle</h2>${q("Comment le FADEC prévient-il le pompage ?", "En réglant les aubes de stator variables et les vannes de décharge pendant les transitoires.")}${q("D'où vient l'alimentation électrique du FADEC ?", "D'un alternateur dédié entraîné par le moteur (et de l'avion au démarrage).")}`,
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
<p>Allumage continu en pluie forte, turbulence, givrage, décollage et atterrissage sur piste contaminée selon procédures.</p>
<ul><li>Air de démarrage : APU, autre moteur (crossbleed, poussée augmentée sur ce moteur), groupe de sol ; démarrage électrique sur certains moteurs.</li><li>Rallumage en vol : en <strong>moulinet</strong> (vitesse suffisante) ou avec assistance du démarreur ; domaine de rallumage défini en altitude et en vitesse.</li><li>Limites du démarreur : durée de fonctionnement et temps de refroidissement entre tentatives.</li></ul>
<h2>Questions de contrôle</h2>${q("Qu'est-ce qu'un démarrage bloqué (hung start) ?", "Le régime se stabilise sous le ralenti sans accélérer, sans dépassement d'EGT au départ.")}${q("Que faire après un pas d'allumage ?", "Couper le carburant et ventiler le moteur (démarreur seul) pour évacuer le carburant non brûlé.")}`,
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
${exam(`<p>Les inverseurs ne sont pas pris en compte dans les distances d'atterrissage certifiées sur piste sèche.</p>`)}
<ul><li>Sur turboréacteur simple flux ou turbopropulseur : inverseurs à <strong>coquilles</strong> (clamshell) ou à <strong>bennes</strong> (bucket) agissant sur le jet chaud ; reverse des hélices par calage négatif.</li><li>Efficacité : de l'ordre de 20 à 50 % de la poussée directe ; elle dépend de la vitesse.</li><li>Un inverseur déployé en vol crée un fort moment de lacet et une perte de portance (souffle sur l'aile) : verrouillage multiple et alarmes.</li></ul>
<h2>Questions de contrôle</h2>${q("Pourquoi réduire l'inversion vers 70 kt ?", "Pour éviter la réingestion des gaz chauds et des débris et le pompage.")}${q("Sur quel flux agit l'inverseur d'un turbofan à fort taux de dilution ?", "Sur le flux secondaire (soufflante).")}`,
        },
        {
          id: "huile",
          title: "Lubrification",
          components: ["oil-tank", "oil-sensors"],
          layers: ["moteur"],
          view: "engine",
          keywords: "huile pression température consommation détecteur de limaille",
          html: `<p>Circuit en boucle : réservoir → pompe de pression → filtre → paliers et boîtier d'accessoires → pompes de récupération → désaéreur → refroidissement (échangeur huile/carburant) → réservoir.</p>
<p>Surveillance : pression, température, quantité, colmatage des filtres, <strong>détecteurs magnétiques</strong> de limaille. Le niveau se contrôle peu après l'arrêt (l'huile retourne ensuite dans les carters).</p>
<ul><li>Rôles de l'huile : lubrifier, refroidir, nettoyer (filtres), protéger de la corrosion ; huiles synthétiques pour turbines.</li><li>Un <strong>reniflard</strong> (breather) évacue l'air des carters ; des joints à labyrinthe, pressurisés par l'air, retiennent l'huile dans les enceintes de paliers.</li><li>Basse pression d'huile : arrêt du moteur selon la procédure ; haute température : réduire la poussée.</li><li>Consommation d'huile suivie en tendance : une hausse signale une usure ou une fuite.</li></ul>
<h2>Questions de contrôle</h2>${q("Pourquoi contrôler le niveau d'huile peu après l'arrêt ?", "Après un long arrêt, l'huile retourne dans les carters et le niveau du réservoir est faussé.")}${q("Que révèle un détecteur magnétique ?", "La présence de particules métalliques, signe d'usure des paliers ou des engrenages.")}`,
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
<ul><li>Démarrage électrique (batteries ou réseau), volet d'entrée d'air ouvert au préalable.</li><li>Arrêts automatiques : survitesse, feu (au sol), température, perte de pression d'huile…</li><li>Domaine : altitudes de démarrage et d'utilisation limitées ; prélèvement d'air limité en altitude.</li></ul>
<ul><li>L'APU tourne à régime constant (≈ 100 %) régulé par son calculateur (ECB) ; la charge (électrique, pneumatique) varie, pas le régime.</li><li>Priorité au sol : l'air est réduit au profit de l'électricité si la température d'échappement monte.</li><li>Au sol, un feu APU provoque un arrêt et une décharge automatiques ; en vol, l'équipage déclenche l'extinction.</li><li>Arrêt : période de refroidissement à vide avant coupure (sauf urgence).</li></ul>
<h2>Questions de contrôle</h2>${q("Pourquoi l'APU tourne-t-il à régime constant ?", "Pour fournir une fréquence électrique fixe et un débit d'air régulier ; seule la charge varie.")}${q("Que se passe-t-il en cas de feu APU au sol ?", "Arrêt automatique et décharge automatique de l'extincteur.")}`,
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
<h2>Classes de feu</h2><div class="tw"><table><tbody><tr><td>A</td><td>Solides (papier, tissu)</td><td>Eau, halon</td></tr><tr><td>B</td><td>Liquides inflammables</td><td>Halon, CO₂, poudre — jamais d'eau</td></tr><tr><td>C</td><td>Gaz</td><td>Couper l'alimentation</td></tr><tr><td>D</td><td>Métaux</td><td>Poudre spéciale</td></tr><tr><td>Électrique</td><td>Équipements sous tension</td><td>Halon, CO₂ ; couper l'alimentation</td></tr></tbody></table></div>
<ul><li>Triangle du feu : combustible, comburant (oxygène), chaleur ; l'extinction supprime un des trois.</li><li>Test des boucles depuis le poste (continuité et alarme).</li><li>Zones : moteurs et APU (feu), soutes, toilettes, soute avionique (fumée) ; surchauffe des gaines d'air.</li></ul>
<h2>Questions de contrôle</h2>${q("Pourquoi deux boucles en logique ET ?", "Pour éviter les fausses alarmes : l'alarme n'apparaît que si les deux boucles détectent ; si une boucle est en panne, l'autre suffit.")}${q("Quel agent sur un feu de liquide inflammable ?", "Halon, CO₂ ou poudre ; jamais d'eau.")}`,
        },
        {
          id: "extinction",
          title: "Extinction",
          components: ["fire-bottle-eng", "fire-bottle-apu", "cargo-bottle"],
          layers: ["incendie"],
          view: "engine",
          keywords: "bouteille extincteur squib bouton fire décharge soute halon",
          html: `<p>Feu moteur : le bouton <strong>FIRE</strong> isole le moteur (vannes carburant LP, hydraulique, prélèvement, générateurs) et arme les extincteurs ; la décharge (<strong>DISCH</strong>) percute la tête de la bouteille par une cartouche pyrotechnique. Deux bouteilles par moteur, la seconde si le feu persiste.</p>
<p>Soutes : décharge initiale à haut débit puis débit réduit pour maintenir la concentration pendant le temps de déroutement (déterminant pour les vols long-courriers et EDTO).</p>
<ul><li>Agents : <strong>halon</strong> (efficace, mais nocif pour la couche d'ozone, remplacé progressivement), CO₂, eau, poudre, mousse.</li><li>Bouteilles : pression surveillée ; un disque frangible signale une décharge thermique (surpression) ou normale.</li><li>Extincteurs portables : halon en cabine et au poste, eau pour les feux de classe A ; cagoule (PBE) pour l'équipage qui intervient.</li><li>Toilettes : extincteur automatique dans la poubelle (buse fusible).</li></ul>
<h2>Questions de contrôle</h2>${q("Quand décharger la seconde bouteille moteur ?", "Si l'alarme feu persiste après un délai fixé par la procédure (par exemple 30 s).")}${q("Pourquoi deux phases de décharge en soute ?", "Une décharge initiale éteint le feu, la décharge à débit réduit maintient la concentration jusqu'à l'atterrissage.")}`,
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
${exam(`<p>Ne jamais graisser un raccord d'oxygène : risque d'inflammation spontanée (huile + oxygène sous pression).</p>`)}
<ul><li>Oxygène passagers : <strong>générateurs chimiques</strong> (chlorate de sodium, réaction exothermique, environ 12 à 22 min, impossible à arrêter) ou bouteilles gazeuses (longue durée, utiles au-dessus du relief).</li><li>Exigences : oxygène équipage pour toute la durée au-dessus de 10 000 ft d'altitude cabine ; passagers selon l'altitude cabine et le profil de descente (y compris au-dessus de régions montagneuses).</li><li>Temps de conscience utile : quelques dizaines de secondes à 35 000 ft, moins après une décompression rapide.</li></ul>
<h2>Questions de contrôle</h2>${q("Comment démarre le débit d'un masque passager ?", "En tirant le masque vers soi, ce qui déclenche le générateur ou ouvre le débit.")}${q("Position EMERGENCY du régulateur équipage ?", "100 % d'oxygène en légère surpression, contre la fumée et les vapeurs.")}`,
        },
        {
          id: "evacuation",
          title: "Évacuation et éclairage de secours",
          parts: ["doors"],
          components: ["slide", "emer-light", "elt"],
          layers: ["oxygene", "feux"],
          view: "side",
          keywords: "toboggan radeau ELT éclairage de secours balisage",
          html: `<p>Toboggans (certains utilisables comme radeaux), éclairage de secours autonome et balisage au plancher, balise de détresse (ELT 406 MHz), gilets, extincteurs portables, haches, cagoules anti-fumée (PBE), trousses de secours.</p>
<ul><li>Certification : évacuation complète en <strong>90 s</strong>, avec la moitié des issues, de nuit, avec des passagers représentatifs.</li><li>Issues de type A (grandes portes, toboggan double voie), type I, III (hublots au-dessus de l'aile), etc. ; leur nombre et leur type déterminent le nombre maximal de passagers.</li><li>Éclairage de secours : s'allume automatiquement en cas de perte d'alimentation normale, autonomie d'au moins 10 min ; balisage au plancher pour guider sous la fumée.</li><li>Toboggans-radeaux : détachables, avec équipement de survie ; gilets pour chaque occupant sur les vols au-dessus de l'eau.</li><li>ELT automatique (déclenché par choc) et portables ; signal 406 MHz capté par satellites.</li></ul>
<h2>Questions de contrôle</h2>${q("Dans quelles conditions se fait la démonstration d'évacuation ?", "En 90 s, avec la moitié des issues, de nuit.")}${q("Quelle fréquence pour une ELT moderne ?", "406 MHz (satellites), avec souvent 121,5 MHz pour le radioralliement.")}`,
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
<tr><td>Logo, inspection voilure</td><td>Empennage, fuselage</td><td>Identification, contrôle du givrage</td></tr></tbody></table></div>
<ul><li>Les feux de navigation définissent des secteurs : rouge à gauche et vert à droite, de 0 à 110° par rapport à l'axe ; blanc à l'arrière sur 140°. Un pilote qui voit le feu rouge d'un autre avion à sa droite a cet avion à sa droite : il doit céder le passage.</li><li>Les éclats blancs (strobes) peuvent être éteints en nuages ou brouillard s'ils éblouissent.</li><li>Le feu anticollision signale au personnel au sol qu'un moteur va démarrer ou tourne.</li></ul>
<h2>Questions de contrôle</h2>${q("Vous voyez de nuit un feu vert et un feu blanc à éclats, sans feu rouge. Que faites-vous de l'avion ?", "Vous voyez son côté droit : il se déplace de votre gauche vers votre droite.")}${q("Quand allumer le feu anticollision ?", "Avant la mise en route des moteurs, jusqu'à leur arrêt.")}`,
        },
      ],
    },
  ],
};
