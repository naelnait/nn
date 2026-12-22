// 081 — Principes du vol (avion)
import { exam, a350, f, q, quiz, flow } from "./_h.js";
export default {
  code: "081", id: "pof", name: "Principes du vol",
  chapters: [
    { id: "portance", title: "Écoulement et portance", topics: [
      { id: "bernoulli", title: "Pression dynamique et théorème de Bernoulli", parts: ["wing-*"], components: ["pitot", "static"], view: "wing",
        keywords: "pression statique dynamique totale continuité densité incompressible tube de Venturi ligne de courant",
        html: `<p>Pour un écoulement subsonique stationnaire, sans frottement et incompressible (en pratique sous environ Mach 0,3–0,4), l'énergie se conserve le long d'une ligne de courant :</p>
${f("p + ½·ρ·V² = constante = pression totale")}
<ul><li><strong>½ρV²</strong> est la <strong>pression dynamique</strong> q. Là où l'écoulement accélère (rétrécissement, extrados), la pression statique baisse ; là où il ralentit (point d'arrêt au bord d'attaque), elle monte jusqu'à la pression totale.</li>
<li>L'<strong>équation de continuité</strong> ρ·S·V = constante relie section et vitesse : dans un tube de Venturi, la vitesse est maximale et la pression minimale au col.</li>
<li>Densité : ρ = P / (R·T). Elle diminue avec l'altitude et avec la température. ρ0 = 1,225 kg/m³ au niveau de la mer en ISA.</li></ul>
<p>Application : la sonde Pitot mesure la pression totale, la prise statique la pression statique ; leur différence est q, d'où la vitesse indiquée. Les forces aérodynamiques sont toutes proportionnelles à q.</p>
${exam(`<ul><li>q = ½ρV² ; doubler V quadruple q.</li><li>Accélération → pression statique ↓ ; point d'arrêt → pression totale.</li><li>ρ0 = 1,225 kg/m³.</li></ul>`)}
${quiz(
  q("La vitesse double. Comment évolue la pression dynamique ?", "Elle est multipliée par 4."),
  q("Dans un Venturi, que deviennent vitesse et pression statique au col ?", "La vitesse est maximale, la pression statique minimale."),
)}` },
      { id: "portance", title: "Équation de la portance", parts: ["wing-*"], overlays: ["forces"], view: "overview",
        keywords: "CL coefficient surface alaire incidence équilibre vol rectiligne charge alaire courbe CL alpha downwash vitesse à incidence constante",
        html: `${f("L = ½·ρ·V²·S·CL   ·   en palier : L = W, T = D")}
<ul><li>La portance dépend de la densité, du carré de la vitesse vraie (ou de l'EAS : ½ρ0·EAS²), de la surface alaire et du <strong>coefficient de portance</strong> CL, fonction de l'<strong>incidence</strong>, de la forme du profil et de la configuration.</li>
<li><strong>Courbe CL(α)</strong> : quasi linéaire, puis s'infléchit jusqu'à CL max à l'incidence critique. Un profil à cambrure positive porte déjà à incidence nulle (incidence de portance nulle négative) ; un profil symétrique ne porte pas à incidence nulle.</li>
<li>À masse constante, si la vitesse diminue, CL et donc l'incidence doivent augmenter ; la vitesse minimale correspond à CL max (décrochage).</li>
<li>À EAS (≈ IAS) constante, l'incidence ne dépend pas de l'altitude.</li>
<li>La portance naît de la différence de pression entre intrados et extrados ; l'aile dévie l'air vers le bas (<strong>déflexion</strong>, downwash), ce qui équivaut à une force vers le haut.</li></ul>
${f("V2 / V1 = √(W2 / W1)   à incidence constante   ·   charge alaire = W / S")}
${a350(`<p>Surface alaire ≈ 443 m², envergure ≈ 64,75 m. À la masse maximale au décollage (283 t), la charge alaire dépasse 600 kg/m².</p>`)}
${exam(`<ul><li>À incidence constante, V ∝ √masse : masse +21 % → V +10 %.</li><li>À IAS constante, l'incidence ne change pas avec l'altitude.</li></ul>`)}
${quiz(
  q("Un avion vole à 250 kt à 60 t. À la même incidence et à 48 t, quelle vitesse ?", "250 × √(48/60) = 250 × 0,894 ≈ 224 kt."),
  q("Un profil symétrique produit-il de la portance à incidence nulle ?", "Non ; il faut une incidence positive."),
)}` },
      { id: "profil", title: "Profil, aile et distribution de pression", parts: ["wing-*", "slat-*", "flap-*"], view: "wingRear",
        keywords: "corde cambrure épaisseur incidence assiette calage centre de poussée foyer bord d'attaque allongement effilement corde moyenne aérodynamique vrillage moment de tangage",
        html: `<h2>Profil</h2>
<ul><li><strong>Corde</strong> : segment bord d'attaque → bord de fuite. <strong>Cambrure</strong> : écart maximal de la ligne moyenne à la corde. <strong>Épaisseur relative</strong> : épaisseur maximale / corde.</li>
<li><strong>Incidence</strong> (α) : angle entre la corde et le vent relatif ; différente de l'<strong>assiette</strong> (angle de l'axe longitudinal avec l'horizon) : assiette = incidence + pente (à calage près). Le <strong>calage</strong> est l'angle fixe entre la corde de l'aile et l'axe longitudinal.</li>
<li><strong>Centre de poussée</strong> (CP) : point d'application de la résultante ; sur un profil cambré il <strong>avance</strong> quand l'incidence augmente (jusqu'au décrochage).</li>
<li><strong>Foyer</strong> (centre aérodynamique, ≈ 25 % de corde en subsonique) : point où le moment de tangage ne varie pas avec l'incidence. Pour un profil à cambrure positive, ce moment est <strong>piqueur</strong> ; il est nul pour un profil symétrique (CP fixe au foyer).</li>
<li>Sur l'extrados, la dépression est maximale près du bord d'attaque ; l'extrados fournit environ deux tiers de la portance. Le point d'arrêt recule sous l'intrados quand l'incidence augmente.</li></ul>
<h2>Aile</h2>
<ul><li><strong>Allongement</strong> A = b² / S (envergure² / surface) ; <strong>effilement</strong> = corde d'extrémité / corde d'emplanture ; <strong>corde moyenne aérodynamique</strong> (CMA) : corde de l'aile rectangulaire équivalente, référence du centrage (% CMA).</li>
<li><strong>Vrillage</strong> (washout) : incidence plus faible en bout d'aile pour que l'emplanture décroche d'abord et que les ailerons restent efficaces.</li>
<li>Écoulement tridimensionnel : de l'intrados vers l'extrados autour des extrémités, d'où l'écoulement en envergure (vers l'extrémité sous l'aile, vers l'emplanture dessus) et les tourbillons marginaux.</li></ul>
${a350(`<p>Profils supercritiques : extrados aplati qui retarde et affaiblit l'onde de choc en croisière à Mach 0,85 ; cambrure arrière (« aft loading »). Allongement ≈ 9,5, extrémités recourbées.</p>`)}
${exam(`<ul><li>Profil cambré : CP avance quand α ↑ ; foyer fixe à ≈ 25 %.</li><li>Assiette = incidence + pente.</li><li>A = b²/S.</li></ul>`)}
${quiz(
  q("Montée à pente 4°, incidence 6°. Assiette (calage nul) ?", "10°."),
  q("Envergure 60 m, surface 400 m². Allongement ?", "3600 / 400 = 9."),
)}` },
      { id: "couche-limite", title: "Couche limite", parts: ["wing-*"], view: "wing",
        keywords: "laminaire turbulente transition décollement Reynolds gradient de pression adverse frottement générateurs de tourbillons fente",
        html: `<p>Mince couche où la vitesse passe de 0 (contact avec la paroi) à la vitesse de l'écoulement extérieur.</p>
<div class="tw"><table><thead><tr><th></th><th>Laminaire</th><th>Turbulente</th></tr></thead><tbody>
<tr><td>Épaisseur</td><td>Mince</td><td>Plus épaisse</td></tr>
<tr><td>Frottement</td><td>Faible</td><td>Plus fort</td></tr>
<tr><td>Énergie cinétique près de la paroi</td><td>Faible : décolle facilement</td><td>Élevée : résiste au gradient de pression adverse</td></tr></tbody></table></div>
<ul><li>La couche limite naît laminaire au bord d'attaque, puis passe par le <strong>point de transition</strong> à l'état turbulent ; la transition avance quand la vitesse, la rugosité ou le nombre de Reynolds augmentent.</li>
<li>Derrière le point de dépression maximale, la pression remonte vers le bord de fuite (<strong>gradient adverse</strong>) ; si la couche limite n'a plus assez d'énergie, l'écoulement s'inverse près de la paroi : c'est le <strong>décollement</strong>, qui provoque le décrochage à forte incidence.</li>
<li>Moyens de contrôle : fentes (becs, volets à fente), <strong>générateurs de tourbillons</strong> qui ramènent de l'air énergétique vers la paroi, surfaces lisses (contamination et givre font décoller plus tôt).</li></ul>
${f("Re = ρ·V·L / μ")}
${exam(`<ul><li>Turbulente : plus de frottement, mais résiste mieux au décollement.</li><li>Décollement : gradient de pression adverse + manque d'énergie.</li></ul>`)}
${quiz(
  q("Pourquoi des générateurs de tourbillons retardent-ils le décollement ?", "Ils mélangent l'air rapide extérieur avec la couche limite et lui rendent de l'énergie cinétique."),
)}` },
    ] },
    { id: "trainee", title: "Traînée", topics: [
      { id: "parasite", title: "Traînée parasite : vue d'ensemble", parts: ["fuselage", "engine-*", "main-gear-*", "nose-gear"], overlays: ["forces"], view: "front", anim: { gear: 1 }, controls: ["gear"],
        keywords: "frottement forme pression interférence ∝ V² carénage karman train aérofreins contamination",
        html: `${f("D = ½·ρ·V²·S·CD")}
<ul><li><a href="#/pof/trainee/frottement"><strong>Frottement</strong></a> : dû à la couche limite ; augmente avec la surface mouillée et la rugosité (saleté, givre, peinture abîmée).</li>
<li><a href="#/pof/trainee/forme"><strong>Forme</strong></a> (pression) : due au sillage et au décollement ; réduite par des formes profilées.</li>
<li><a href="#/pof/trainee/interference"><strong>Interférence</strong></a> : aux jonctions (aile/fuselage, mâts, empennages) ; réduite par des carénages (karman) et des congés de raccordement.</li>
<li>La traînée parasite croît comme <strong>V²</strong> (à EAS) ; elle domine à grande vitesse.</li>
<li>Train sorti, volets, aérofreins : forte augmentation. Les carénages de rails de volets et de train réduisent la traînée.</li></ul>
<p>Les autres formes de traînée ont leur propre fiche : <a href="#/pof/trainee/induite">traînée induite</a> (liée à la portance) et <a href="#/pof/trainee/onde">traînée d'onde</a> (compressibilité, au-delà du Mach critique). Chaque fiche montre l'écoulement en 3D sur l'avion et dans une animation.</p>
${exam(`<p>Traînée parasite ∝ V² ; traînée induite ∝ 1/V². À vitesse double : parasite ×4, induite ÷4.</p>`)}
<h2>Exemple chiffré</h2><p>À la vitesse de finesse maximale, traînée parasite et traînée induite sont <strong>égales</strong> : 50 + 50. On accélère de 20 % :</p><ul><li>parasite : 50 × 1,2² = <strong>72</strong> ;</li><li>induite : 50 / 1,2² = <strong>34,7</strong> ;</li><li>total : 106,7, soit seulement <strong>+7 %</strong> de traînée pour +20 % de vitesse. C'est pourquoi on croise plus vite que la finesse max.</li></ul><h2>Où se cache la traînée d'un avion de ligne ?</h2><div class="tw"><table><thead><tr><th>Origine</th><th>Part en croisière (ordre de grandeur)</th><th>Levier</th></tr></thead><tbody><tr><td>Frottement</td><td>≈ la moitié</td><td>Surface mouillée réduite, surface lisse, écoulement laminaire</td></tr><tr><td>Induite</td><td>≈ plus d'un tiers</td><td>Allongement, extrémités de voilure</td></tr><tr><td>Forme, interférence, onde, divers</td><td>Le reste</td><td>Carénages, flèche, profils supercritiques</td></tr></tbody></table></div><p>Effet de la forme : à surface frontale égale, une plaque perpendiculaire au vent a un CD voisin de 1,1 à 1,3, un cylindre ≈ 1, un corps bien profilé moins de 0,1. Le sillage compte bien plus que la surface frontale.</p>
${quiz(
  q("Quelles sont les trois composantes de la traînée parasite ?", "Frottement, forme (pression) et interférence."),
  q("À Vmd la traînée vaut 100. Que vaut-elle à 1,5 Vmd ?", "Parasite 50 × 2,25 = 112,5 ; induite 50 / 2,25 = 22,2 ; total ≈ 135."),
)}` },
      { id: "frottement", title: "Traînée de frottement", parts: ["fuselage", "wing-*"], overlays: ["flow-friction"], view: "skin",
        keywords: "frottement couche limite laminaire turbulente transition viscosité adhérence nombre de Reynolds surface mouillée rugosité profil laminaire givre insectes cisaillement",
        html: `<p>L'air est visqueux : au contact de la paroi sa vitesse est nulle (<strong>condition d'adhérence</strong>), puis elle remonte jusqu'à la vitesse de l'écoulement extérieur à travers une fine <strong>couche limite</strong>. Le cisaillement de l'air dans cette couche exerce sur la paroi une force tangente vers l'arrière : la traînée de frottement.</p>
${f("τ = μ · (du/dy) à la paroi   ·   Re = ρ·V·L / μ")}
<h2>Couche limite laminaire et turbulente</h2>
<ul><li><strong>Laminaire</strong> : filets parallèles, couche mince, faible gradient de vitesse à la paroi, donc <strong>faible frottement</strong> ; mais peu d'énergie près de la paroi : elle <strong>décolle facilement</strong> dans un gradient de pression défavorable.</li>
<li><strong>Turbulente</strong> : brassage, couche plus épaisse, profil de vitesse plus « plein » ; gradient à la paroi plus fort, donc <strong>frottement plusieurs fois supérieur</strong> (de l'ordre de 3 à 6 fois à Reynolds égal), mais elle <strong>résiste mieux au décollement</strong>.</li>
<li>La <strong>transition</strong> se produit d'autant plus tôt que le nombre de Reynolds est grand, que la surface est rugueuse, que le gradient de pression est défavorable (pression qui remonte) ou que l'écoulement est perturbé (vibrations, bruit, flèche).</li></ul>
<h2>Facteurs</h2>
<ul><li><strong>Surface mouillée</strong> : toute la surface baignée par l'air compte ; un avion de ligne en a plusieurs fois la surface alaire.</li>
<li><strong>État de surface</strong> : givre, salissures, insectes, rivets saillants, peinture abîmée avancent la transition et épaississent la couche limite.</li>
<li><strong>Vitesse</strong> : comme toute traînée parasite, elle croît en V² ; le coefficient C<sub>f</sub> diminue seulement lentement quand Re augmente.</li>
<li>En croisière, le frottement représente environ la moitié de la traînée totale d'un avion de ligne.</li></ul>
<p>Un <strong>profil laminaire</strong> recule l'épaisseur maximale pour garder un gradient de pression favorable plus longtemps et retarder la transition ; il est très sensible à la contamination du bord d'attaque.</p>
${flow("friction")}
${exam(`<ul><li>Couche limite laminaire : faible frottement, décolle facilement. Turbulente : frottement élevé, résiste au décollement.</li><li>Rugosité, Re élevé, gradient défavorable : transition plus tôt.</li><li>Frottement ∝ surface mouillée et V².</li></ul>`)}
${quiz(
  q("Pourquoi une couche limite turbulente produit-elle plus de frottement qu'une couche laminaire ?", "Son profil de vitesse est plus « plein » : le gradient de vitesse à la paroi, donc le cisaillement, est plus fort."),
  q("Quel avantage a pourtant la couche limite turbulente ?", "Plus énergétique près de la paroi, elle résiste mieux au gradient de pression défavorable et décolle plus tard."),
  q("Quel est l'effet du givre sur la traînée de frottement ?", "La rugosité avance la transition et épaissit la couche limite : le frottement augmente (et la portance maximale diminue)."),
)}` },
      { id: "forme", title: "Traînée de forme (pression)", parts: ["main-gear-*", "nose-gear"], overlays: ["flow-form"], view: "gear", anim: { gear: 1 }, controls: ["gear"],
        keywords: "traînée de forme pression décollement sillage maître-couple corps profilé non profilé point de décollement gradient défavorable allée de Kármán train sorti carénage culot",
        html: `<p>Autour d'un corps, la pression est forte là où l'air est freiné (point d'arrêt à l'avant) et faible là où il accélère. Si l'écoulement restait attaché jusqu'à l'arrière, la pression y remonterait et compenserait presque celle de l'avant. Mais dans la zone où la pression remonte (<strong>gradient défavorable</strong>), la couche limite perd son énergie et <strong>décolle</strong> : derrière le corps se forme un <strong>sillage</strong> tourbillonnaire où la pression reste basse. La différence entre la pression à l'avant et la pression du sillage pousse le corps vers l'arrière : c'est la traînée de forme.</p>
${f("D_forme ∝ ½·ρ·V²·S_maître-couple·CD_forme")}
<h2>Influence de la forme</h2>
<div class="tw"><table><thead><tr><th>Corps (même maître-couple, 2D)</th><th>CD approximatif</th></tr></thead><tbody>
<tr><td>Plaque plane face au vent</td><td>2,0</td></tr>
<tr><td>Cylindre</td><td>1,2</td></tr>
<tr><td>Corps profilé (fuseau)</td><td>≈ 0,1</td></tr></tbody></table></div>
<ul><li>Plus le décollement est tardif, plus le sillage est étroit et plus la traînée de forme est faible. Un corps profilé effilé à l'arrière laisse la pression remonter progressivement.</li>
<li>Un corps trop allongé gagne peu en traînée de forme mais ajoute de la surface mouillée (frottement) : il existe une finesse de corps optimale.</li>
<li>Une couche limite turbulente décolle plus tard : sur un corps non profilé, provoquer la transition peut réduire la traînée de forme (générateurs de tourbillons, balle de golf).</li>
<li>Un sillage décollé est instable : il lâche alternativement des tourbillons (<strong>allée de Kármán</strong>), source de vibrations et de bruit (antennes, mâts, câbles).</li></ul>
<h2>Sur l'avion</h2>
<ul><li>Train sorti, trappes ouvertes, volets en grand braquage et aérofreins sont des corps peu profilés : ils augmentent fortement la traînée de forme. Le train sert aussi à freiner l'avion en descente ou en approche.</li>
<li>Les carénages de rails de volets, de train, le cône arrière et l'APU sont dessinés pour retarder le décollement.</li></ul>
${flow("form")}
${exam(`<ul><li>Traînée de forme : différence de pression avant/arrière due au décollement et au sillage.</li><li>À maître-couple égal : plaque ≫ cylindre ≫ corps profilé.</li><li>Gradient de pression défavorable → décollement.</li></ul>`)}
${quiz(
  q("Pourquoi la pression ne remonte-t-elle pas derrière un cylindre en écoulement réel ?", "La couche limite décolle dans le gradient défavorable ; le sillage décollé garde une pression basse."),
  q("Quel élément de l'avion augmente le plus la traînée de forme en approche ?", "Le train d'atterrissage sorti (avec ses trappes), puis les volets en grand braquage et les aérofreins."),
)}` },
      { id: "interference", title: "Traînée d'interférence", parts: ["belly-fairing", "fuselage", "wing-*"], overlays: ["flow-interference"], view: "root",
        keywords: "interférence jonction emplanture karman carénage congé de raccordement tourbillon en fer à cheval décollement de coin mât nacelle empennage règle des aires",
        html: `<p>La traînée d'un avion complet est supérieure à la somme des traînées de ses éléments mesurés séparément. L'excédent est la <strong>traînée d'interférence</strong> : aux jonctions, les écoulements de deux corps se gênent.</p>
<ul><li>Les deux surfaces accélèrent l'air dans le coin qu'elles forment ; plus loin, la pression doit remonter plus fortement : le <strong>gradient défavorable</strong> est renforcé.</li>
<li>Les <strong>couches limites</strong> des deux surfaces se rejoignent et s'épaississent dans le coin : vers le bord de fuite, elles <strong>décollent</strong> (décollement de coin).</li>
<li>La couche limite du fuselage, freinée devant le bord d'attaque, s'enroule en un <strong>tourbillon en fer à cheval</strong> qui contourne l'emplanture et file le long de l'extrados et de l'intrados.</li></ul>
<h2>Où et comment la réduire</h2>
<ul><li>Jonctions <strong>aile-fuselage</strong> (la principale), <strong>mât-aile-nacelle</strong>, <strong>empennages-fuselage</strong>, haubans et antennes.</li>
<li><strong>Carénages de raccordement</strong> (karman) et <strong>congés</strong> : le passage progressif d'une surface à l'autre évite les angles vifs et le décollement de coin.</li>
<li>Placement des éléments : moteurs sur mâts en avant et sous l'aile, empennage horizontal hors du sillage, angle de jonction proche de 90°.</li>
<li>En transsonique, la répartition des sections le long de l'avion (<strong>règle des aires</strong>) limite aussi les interférences de compressibilité.</li></ul>
${flow("interference")}
${exam(`<ul><li>D(avion) &gt; Σ D(éléments) : la différence est la traînée d'interférence.</li><li>Elle naît aux jonctions ; elle se réduit par les carénages et congés de raccordement (karman).</li></ul>`)}
${quiz(
  q("Comment appelle-t-on le carénage qui raccorde l'aile au fuselage et que réduit-il ?", "Le karman ; il réduit la traînée d'interférence en supprimant l'angle vif et le décollement de coin."),
  q("Pourquoi l'air décolle-t-il dans le coin aile-fuselage près du bord de fuite ?", "Les couches limites des deux surfaces s'y rejoignent et s'épaississent, et le gradient de pression défavorable y est renforcé."),
)}` },
      { id: "induite", title: "Traînée induite, tourbillons et effet de sol", parts: ["wing-*"], overlays: ["vortex"], view: "wake",
        keywords: "tourbillon marginal allongement winglet downwash incidence induite distribution elliptique facteur d'Oswald turbulence de sillage effet de sol",
        html: `<p>L'air contourne l'extrémité d'aile de l'intrados (surpression) vers l'extrados (dépression) : il se forme des <strong>tourbillons marginaux</strong> et une déflexion vers le bas (<strong>downwash</strong>) qui réduit l'incidence effective (incidence induite) et incline la portance locale vers l'arrière. La composante arrière est la traînée induite.</p>
${f("CDi = CL² / (π·A·e)   ·   Di ∝ W² / (ρ·V²·b²)")}
<ul><li>Maximale à <strong>basse vitesse</strong> (CL élevé), en 1/V² ; elle augmente avec la masse (W²) et le facteur de charge.</li>
<li>Elle diminue avec l'<strong>allongement</strong> et une <strong>répartition elliptique</strong> de la portance (e = 1) ; les winglets et réservoirs de bout d'aile réduisent les tourbillons.</li>
<li>Pour une même portance, une aile à fort allongement a moins de traînée induite (planeurs).</li></ul>
${flow("induced")}
<h2>Turbulence de sillage</h2>
<p>Les tourbillons sont les plus forts derrière un avion <strong>lourd, lent et lisse</strong> (CL élevé, volets rentrés). Ils descendent (de l'ordre de 300 à 500 ft/min) et dérivent avec le vent ; près du sol ils s'écartent latéralement et peuvent rester sur la piste par vent traversier faible.</p>
<h2>Effet de sol</h2>
<ul><li>À moins d'environ une envergure du sol, le sol gêne les tourbillons et le downwash : incidence effective ↑, traînée induite ↓, CL ↑ à assiette égale ; l'avion « flotte » à l'atterrissage.</li>
<li>En sortant de l'effet de sol au décollage, la traînée induite augmente brusquement : avec une vitesse trop faible, l'avion peut s'enfoncer.</li></ul>
${exam(`<ul><li>CDi = CL²/(πAe).</li><li>Sillage maximal : lourd, lent, lisse. A350 : « Heavy », catégorie B en RECAT-EU.</li><li>Effet de sol : traînée induite ↓.</li></ul>`)}
${quiz(
  q("La masse augmente de 10 % à vitesse constante. Effet sur la traînée induite ?", "Elle augmente d'environ 21 % (∝ W²)."),
  q("Pourquoi l'avion « flotte »-t-il en entrant dans l'effet de sol ?", "La traînée induite diminue et la portance augmente à assiette égale."),
)}` },
      { id: "onde", title: "Traînée d'onde (compressibilité)", parts: ["wing-*"], overlays: ["flow-wave"], view: "wing",
        keywords: "traînée d'onde compressibilité onde de choc poche supersonique Mach critique MDD divergence de traînée flèche profil supercritique épaisseur relative règle des aires buffet décollement induit",
        html: `<p>Au-delà du <a href="#/pof/grande-vitesse/mach">Mach critique</a>, l'air atteint localement Mach 1 sur l'extrados : une <strong>poche supersonique</strong> se forme et se termine par une <strong>onde de choc</strong> presque normale. À la traversée du choc, l'air ralentit brutalement et perd de la pression totale : cette énergie dissipée en chaleur est la <strong>traînée d'onde</strong>. Le choc épaissit aussi la couche limite et peut la faire décoller, ce qui ajoute une traînée de décollement et du buffet.</p>
${f("ΔCD_onde ≈ 20·(M − Mcrit)⁴   (approximation empirique)")}
<ul><li>Nulle sous le Mach critique, la traînée d'onde croît très vite au-dessus : le <strong>Mach de divergence de traînée</strong> (MDD) marque le début de la forte hausse (critère usuel : dCD/dM = 0,1, ou + 20 points de traînée).</li>
<li>Le choc recule et se renforce quand le Mach augmente ; au-delà d'un Mach local d'environ 1,3, la couche limite décolle au pied du choc.</li>
<li>Elle augmente avec l'<strong>incidence</strong> (masse, altitude, facteur de charge), l'<strong>épaisseur relative</strong> et la <strong>cambrure</strong>, qui abaissent le Mach critique.</li></ul>
<h2>Comment la retarder</h2>
<ul><li><strong>Flèche</strong> : seule la composante de vitesse normale au bord d'attaque compte, M<sub>n</sub> ≈ M·cos Λ ; le Mach critique de l'aile augmente.</li>
<li><strong>Profil supercritique</strong> : extrados aplati, la poche supersonique est longue mais faible, le choc est plus faible et plus en arrière ; la portance est récupérée par la cambrure arrière.</li>
<li><strong>Faible épaisseur relative</strong> et <strong>règle des aires</strong> (répartition régulière des sections le long de l'avion).</li></ul>
${a350(`<p>Croisière vers M 0,85, flèche d'environ 32°, profil supercritique et aile d'épaisseur relative modérée : le vol se fait juste sous le MDD, où la traînée d'onde reste faible.</p>`)}
${flow("wave")}
${exam(`<ul><li>Traînée d'onde : au-delà de Mcrit, due au choc (perte de pression totale) et au décollement qu'il provoque.</li><li>MDD : début de la forte hausse de CD.</li><li>Flèche, profil supercritique, faible épaisseur : Mcrit et MDD plus élevés.</li></ul>`)}
${quiz(
  q("Aile en flèche de 30°, M = 0,85. Mach normal au bord d'attaque ?", "0,85 × cos 30° ≈ 0,74."),
  q("Pourquoi la traînée augmente-t-elle si le choc fait décoller la couche limite ?", "Au-delà de la traînée d'onde du choc lui-même, le sillage décollé ajoute une traînée de pression ; c'est aussi l'origine du buffet haute vitesse."),
)}` },
      { id: "polaire", title: "Polaire, finesse et vitesses caractéristiques", parts: ["wing-*"], overlays: ["forces"], view: "side",
        keywords: "finesse max Vmd Vmp polaire L/D tangente stabilité de vitesse second régime vitesse de plus grande autonomie distance 1,32 Vmd",
        html: `<p>Traînée totale = parasite (∝ V²) + induite (∝ 1/V²). Elle est minimale quand les deux sont égales : <strong>VMD</strong> (minimum drag), qui correspond à la <strong>finesse maximale</strong> (L/D max).</p>
<ul><li><strong>Polaire</strong> : CL en fonction de CD ; la tangente issue de l'origine touche la courbe au point de finesse maximale.</li>
<li><strong>Finesse</strong> = L/D = CL/CD ; en plané sans vent, distance = hauteur × finesse. Elle ne dépend pas de la masse (seule la vitesse qui l'obtient change, ∝ √masse).</li>
<li><strong>VMP</strong> (puissance minimale) ≈ 0,76 VMD.</li>
<li>Au-dessus de VMD : <strong>stabilité de vitesse</strong> (une perte de vitesse réduit la traînée, l'avion tend à revenir). En dessous : <strong>second régime</strong>, instabilité de vitesse (une perte de vitesse augmente la traînée) ; il faut piloter la vitesse à la poussée.</li></ul>
<div class="tw"><table><thead><tr><th></th><th>Réacteur</th><th>Hélice</th></tr></thead><tbody>
<tr><td>Autonomie maximale</td><td>VMD</td><td>VMP</td></tr>
<tr><td>Distance franchissable maximale</td><td>≈ 1,32 VMD</td><td>VMD</td></tr></tbody></table></div>
<p>Sortir les volets ou le train augmente la traînée parasite : VMD diminue et la finesse maximale baisse.</p>
${exam(`<ul><li>VMD : traînée induite = parasite, finesse max.</li><li>Finesse max indépendante de la masse.</li><li>Sous VMD : instabilité de vitesse.</li></ul>`)}
${quiz(
  q("Finesse 18, hauteur 30 000 ft, sans vent. Distance de plané ?", "30 000 × 18 = 540 000 ft ≈ 89 NM."),
  q("Pourquoi faut-il surveiller la vitesse de près en approche finale lente ?", "Si l'on vole sous VMD, une perte de vitesse augmente la traînée et tend à s'amplifier (second régime)."),
)}` },
    ] },
    { id: "decrochage", title: "Décrochage et hypersustentation", topics: [
      { id: "decrochage", title: "Décrochage", parts: ["wing-*"], components: ["aoa"], view: "wing",
        keywords: "incidence critique CLmax Vs VS1g VSR facteur de charge centrage stick shaker buffeting flèche bout d'aile vrillage cloisons générateurs givre Mach",
        html: `<p>Le décrochage survient à l'<strong>incidence critique</strong>, quelle que soit la vitesse, l'assiette ou la masse : la couche limite décolle, CL chute, la traînée augmente.</p>
${f("Vs = √( 2·W / (ρ·S·CLmax) )   ·   Vs en virage = Vs · √n   ·   Vs2 = Vs1 · √(W2/W1)")}
<ul><li><strong>Masse ↑</strong> → Vs ↑ (√W). <strong>Facteur de charge</strong> ↑ → Vs ↑ (√n) : à 60° d'inclinaison, n = 2, Vs × 1,41.</li>
<li><strong>Centrage avant</strong> → déportance d'empennage ↑ → portance d'aile demandée ↑ → Vs ↑.</li>
<li>Becs et volets → CLmax ↑ → Vs ↓. <strong>Givre</strong> ou contamination → CLmax ↓ et incidence critique ↓ : décrochage possible avant l'alarme.</li>
<li>Altitude : Vs en IAS est constante en basse altitude ; plus haut, les effets de compressibilité réduisent CLmax et la Vs (IAS) augmente. Vs en TAS augmente avec l'altitude.</li>
<li>Vitesses de référence : <strong>VS1g</strong> (vitesse de décrochage à 1 g, base des vitesses réglementaires CS-25, notée VSR) ; VSR0 en configuration d'atterrissage, VSR1 dans une configuration donnée.</li></ul>
<h2>Comportement selon l'aile</h2>
<ul><li>Aile rectangulaire : décroche d'abord à l'emplanture (bon comportement, ailerons efficaces).</li>
<li>Aile effilée ou en <strong>flèche</strong> : tendance à décrocher d'abord en <strong>bout d'aile</strong> (écoulement en envergure qui épaissit la couche limite) → perte d'efficacité des ailerons, chute d'aile et <strong>cabré</strong> (la portance d'extrémité, située en arrière, disparaît : le CP avance). Remèdes : vrillage, becs en extrémité, cloisons (fences), générateurs de tourbillons, bandes de décrochage à l'emplanture.</li></ul>
<h2>Avertissements</h2>
<p>Vibrations aérodynamiques (buffet), alarme de décrochage (marge réglementaire), vibreur de manche ; pousseur de manche sur les avions à caractéristiques de décrochage défavorables ; sur commandes électriques, protection d'incidence.</p>
${exam(`<p>Récupération : <strong>réduire l'incidence</strong> (piquer) en priorité, même au prix d'une perte d'altitude, puis ailes horizontales, puis poussée selon le besoin, en évitant le cabré dû à la poussée des moteurs sous l'aile.</p>`)}
${quiz(
  q("Vs = 120 kt à 1 g. Vs en virage à 45° d'inclinaison ?", "n = 1,41 ; Vs = 120 × √1,41 ≈ 143 kt."),
  q("La masse passe de 200 t à 160 t. Vs initiale 130 kt. Nouvelle Vs ?", "130 × √(160/200) ≈ 116 kt."),
  q("Pourquoi une aile en flèche cabre-t-elle au décrochage ?", "Les extrémités, en arrière du centre de gravité, décrochent d'abord : la portance restante est plus en avant, le CP avance."),
)}` },
      { id: "hypersustentation", title: "Becs, volets et aérofreins", parts: ["slat-*", "droop-nose-*", "flap-*"], view: "wingRear", anim: { slats: 1, flaps: 1 }, controls: ["flaps"],
        keywords: "CLmax incidence de décrochage moment piqueur courbe CL alpha volet de courbure à fente Fowler Krueger bec dissymétrie déporteurs aérofreins",
        html: `<div class="tw"><table><thead><tr><th></th><th>Volets (bord de fuite)</th><th>Becs (bord d'attaque)</th></tr></thead><tbody>
<tr><td>CL max</td><td>↑</td><td>↑</td></tr>
<tr><td>Incidence de décrochage</td><td>↓</td><td>↑</td></tr>
<tr><td>CL à incidence donnée</td><td>↑ (courbe décalée vers le haut)</td><td>≈ inchangé (courbe prolongée)</td></tr>
<tr><td>Traînée</td><td>↑ (forte aux grands braquages)</td><td>↑</td></tr>
<tr><td>Moment de tangage</td><td>Piqueur (CP recule)</td><td>Faible</td></tr></tbody></table></div>
<h2>Types</h2>
<ul><li>Volets : simple (courbure), d'intrados, <strong>à fente</strong> (la fente souffle la couche limite), <strong>Fowler</strong> (recule et s'abaisse : augmente surface et cambrure, le plus efficace).</li>
<li>Bord d'attaque : <strong>becs à fente</strong> (slats), <strong>Krueger</strong> (panneau qui pivote sous le bord d'attaque, souvent à l'emplanture), bord d'attaque basculant (droop nose).</li>
<li>Dissymétrie de volets ou de becs : moment de roulis important ; les systèmes la détectent et figent les surfaces.</li></ul>
<h2>Utilisation</h2>
<ul><li>Au décollage : braquage modéré (bon CL max, traînée limitée pour la montée). À l'atterrissage : braquage maximal (vitesse minimale, traînée utile pour la pente).</li>
<li>Sortir les volets à vitesse constante : assiette plus faible (meilleure visibilité) ; un changement d'assiette est à compenser.</li>
<li><strong>Déporteurs</strong> : en vol, aérofreins (augmentent traînée et taux de descente, réduisent la portance) et aide au roulis ; au sol, destructeurs de portance qui transfèrent le poids sur les roues pour freiner.</li></ul>
${a350(`<p>Configurations 1, 1+F, 2, 3, FULL. Le droop nose et les becs s'abaissent, les volets à charnière abaissée reculent et descendent ; les ailerons s'abaissent avec eux (« aileron droop »). Sept déporteurs par aile.</p>`)}
${exam(`<ul><li>Volets : αcrit ↓ ; becs : αcrit ↑ ; les deux : CLmax ↑.</li><li>Fowler : surface + cambrure.</li></ul>`)}
${quiz(
  q("Pourquoi sortir des becs augmente-t-il l'incidence de décrochage ?", "La fente réénergise la couche limite de l'extrados, qui décolle plus tard."),
  q("Quel effet a la sortie des volets sur l'assiette en palier à vitesse constante ?", "L'assiette diminue (CL plus élevé à incidence plus faible)."),
)}` },
      { id: "decrochage-special", title: "Décrochage profond, vrille, givrage et perte de contrôle", parts: ["ths-*", "elevator-*", "wing-*"], components: ["aoa"], view: "side",
        keywords: "décrochage profond empennage en T pousseur de manche vrille autorotation récupération givrage incidence critique UPRT assiette 25° 10° inclinaison 45° récupération cabré piqué",
        html: `<h2>Décrochage profond</h2>
<ul><li>Sur un avion à empennage en T et moteurs arrière, à très forte incidence le sillage décollé de l'aile et des nacelles masque l'empennage : la profondeur perd son efficacité et l'avion reste bloqué en décrochage, en descente stabilisée à forte incidence.</li>
<li>Favorisé par un <strong>centrage arrière</strong> et une aile en flèche (cabré au décrochage).</li>
<li>Prévention : <strong>pousseur de manche</strong> qui pique l'avion avant l'incidence critique.</li></ul>
<h2>Vrille</h2>
<ul><li>Décrochage dissymétrique avec <strong>autorotation</strong> : l'aile descendante a une incidence plus grande, décroche davantage, perd plus de portance et a plus de traînée.</li>
<li>Phases : amorce (premier tour), vrille établie, sortie. Récupération type : réduire la puissance, ailerons au neutre, <strong>direction à fond du côté opposé</strong> à la rotation, puis manche en avant pour réduire l'incidence ; après l'arrêt de la rotation, ressource douce.</li></ul>
<h2>Givrage</h2>
<p>Un dépôt même mince sur le bord d'attaque modifie la forme et la rugosité : CLmax et incidence critique diminuent, traînée et masse augmentent. Le décrochage peut survenir à une incidence inférieure au seuil de l'alarme. Un givrage de l'empennage peut provoquer un décrochage d'empennage à la sortie des volets (piqué brutal).</p>
<h2>Positions inusuelles (upset)</h2>
<ul><li>Définition usuelle : assiette supérieure à 25° à cabrer ou à 10° à piquer, inclinaison supérieure à 45°, ou vitesse inadaptée.</li>
<li><strong>Cabré, vitesse faible</strong> : réduire l'incidence (pousser, réduire au besoin la poussée des moteurs sous l'aile, inclinaison possible pour faire tomber le nez), puis rétablir.</li>
<li><strong>Piqué, inclinaison forte</strong> : d'abord <strong>remettre les ailes horizontales</strong> (en réduisant le facteur de charge), réduire la poussée, aérofreins si nécessaire, puis ressource en respectant les limites de facteur de charge.</li>
<li>Toujours reconnaître et confirmer la situation, désengager l'automatisme si nécessaire, utiliser la direction avec prudence (risque de surcharge structurale de la dérive).</li></ul>
${exam(`<ul><li>Décrochage profond : empennage en T, centrage arrière ; pousseur de manche.</li><li>Vrille : direction opposée, puis manche en avant.</li><li>Upset piqué : ailes horizontales avant la ressource.</li></ul>`)}
${quiz(
  q("Pourquoi un avion à empennage en T est-il exposé au décrochage profond ?", "À forte incidence, le sillage de l'aile décrochée et des nacelles passe sur l'empennage, qui perd son efficacité."),
  q("Avion piqué à 20° avec 90° d'inclinaison. Première action ?", "Remettre les ailes horizontales (en déchargeant), réduire la poussée, puis faire la ressource."),
)}` },
    ] },
    { id: "stabilite", title: "Stabilité et contrôle", topics: [
      { id: "longitudinale", title: "Stabilité longitudinale et centrage", parts: ["ths-*", "elevator-*"], overlays: ["forces"], view: "side", flight: "pitch",
        keywords: "foyer centre de gravité marge statique point neutre point de manœuvre effort par g déportance centrage avant arrière oscillation d'incidence phugoïde stabilité dynamique",
        html: `<h2>Stabilité statique</h2>
<p>Un avion est stable en tangage si, après une perturbation, il tend à revenir vers son incidence d'équilibre. Condition : le <strong>centre de gravité en avant du point neutre</strong> (foyer de l'avion complet). La distance entre les deux est la <strong>marge statique</strong>.</p>
<ul><li>Contributions : l'<strong>aile</strong> est déstabilisante si le CG est en arrière de son foyer ; l'<strong>empennage horizontal</strong> est stabilisant (son efficacité est réduite par le downwash de l'aile) ; le fuselage et les nacelles sont plutôt déstabilisants.</li>
<li><strong>Point de manœuvre</strong> : en arrière du point neutre ; l'<strong>effort au manche par g</strong> diminue quand le CG recule et s'annule au point de manœuvre. La certification impose un effort minimal par g (risque de surcharge).</li></ul>
<div class="tw"><table><thead><tr><th>Centrage</th><th>Avant</th><th>Arrière</th></tr></thead><tbody>
<tr><td>Stabilité</td><td>↑</td><td>↓ (nulle au point neutre)</td></tr>
<tr><td>Effort / braquage de profondeur</td><td>↑ (rotation, arrondi plus difficiles)</td><td>↓ (risque de surpilotage)</td></tr>
<tr><td>Déportance d'empennage, traînée de compensation</td><td>↑</td><td>↓</td></tr>
<tr><td>Vs et consommation</td><td>↑</td><td>↓</td></tr></tbody></table></div>
<p>Limite avant : autorité de profondeur (rotation, arrondi). Limite arrière : stabilité minimale, effort par g, contrôle en remise de gaz.</p>
<h2>Stabilité dynamique</h2>
<ul><li><strong>Oscillation d'incidence</strong> (short period) : rapide, quelques secondes, fortement amortie ; à éviter de piloter « contre » (oscillations induites par le pilote).</li>
<li><strong>Phugoïde</strong> : longue (une à plusieurs minutes), échange vitesse/altitude à incidence presque constante, faiblement amortie ; facilement corrigée par le pilote ou l'automatisme.</li></ul>
${exam(`<ul><li>CG en avant du point neutre = stable.</li><li>Centrage arrière : moins de traînée, moins de stabilité, effort par g ↓.</li><li>Phugoïde : longue, échange vitesse/altitude.</li></ul>`)}
${quiz(
  q("Le centrage recule vers le point neutre. Effet sur l'effort par g ?", "Il diminue ; l'avion devient plus sensible et facile à surcharger."),
  q("Quel mode dynamique échange vitesse et altitude ?", "La phugoïde."),
)}` },
      { id: "laterale", title: "Stabilité latérale et de route", parts: ["fin", "rudder", "wing-*"], view: "overview", flight: "dutch",
        keywords: "dièdre effet dièdre flèche aile basse haute dérive dorsale ventrale dérapage roulis hollandais spirale lacet inverse couplage roulis-lacet amortisseur de lacet",
        html: `<ul><li><strong>Stabilité de route</strong> (lacet) : en dérapage, la dérive reçoit une incidence et ramène le nez dans le vent relatif (effet girouette). Augmentée par une grande dérive, un long bras de levier, une <strong>dérive dorsale</strong> (efficace aux grands dérapages) ou ventrale, et par la flèche.</li>
<li><strong>Stabilité latérale</strong> (effet dièdre) : en glissade, l'aile côté vent gagne de l'incidence et de la portance et relève l'avion. Facteurs : <strong>dièdre</strong>, <strong>flèche</strong> (l'aile avançante voit plus de vitesse normale au bord d'attaque), aile haute et dérive haute. Facteurs inverses : aile basse, dièdre négatif (anhédral), volets sortis.</li>
<li>Trop de stabilité latérale réduit la maniabilité en roulis : les avions à aile haute et en flèche ont souvent un dièdre négatif.</li></ul>
<h2>Couplages et modes</h2>
<ul><li><strong>Roulis hollandais</strong> : stabilité latérale forte devant une stabilité de route faible ; oscillation combinée lacet-roulis, accentuée en altitude (amortissement aérodynamique plus faible) ; traitée par l'<strong>amortisseur de lacet</strong>.</li>
<li><strong>Instabilité spirale</strong> : stabilité de route forte devant une stabilité latérale faible ; l'avion part lentement en spirale engagée ; facilement corrigée par le pilote.</li>
<li>Couplage roulis-lacet : un roulis crée du lacet et un lacet crée du roulis (l'aile avançante porte plus).</li>
<li><strong>Lacet inverse</strong> : l'aileron abaissé (aile montante) augmente la traînée induite, le nez part du côté opposé au virage. Remèdes : ailerons différentiels, ailerons Frise, déporteurs (montent du côté de l'aile descendante), coordination à la direction.</li></ul>
${exam(`<ul><li>Dièdre, flèche, aile haute : stabilité latérale ↑.</li><li>Roulis hollandais : latérale forte / route faible ; spirale : l'inverse.</li><li>Lacet inverse : aileron abaissé = traînée induite.</li></ul>`)}
${quiz(
  q("Pourquoi la flèche augmente-t-elle l'effet dièdre ?", "En glissade, l'aile avançante présente une composante de vitesse normale au bord d'attaque plus grande et porte davantage."),
  q("Quelle combinaison favorise le roulis hollandais ?", "Une forte stabilité latérale et une faible stabilité de route."),
)}` },
      { id: "commandes", title: "Gouvernes, tabs, compensation et équilibrage", parts: ["aileron-*", "elevator-*", "rudder", "ths-*"], view: "overview", flight: "controls",
        keywords: "moment de charnière équilibrage aérodynamique corne charnière reculée joint tab de compensation tab d'asservissement tab à ressort tab d'équilibrage anti-tab équilibrage massique plan horizontal réglable stabilisateur monobloc commandes irréversibles sensation artificielle",
        html: `<p>Une gouverne braquée modifie la cambrure locale. L'effort au manche est lié au <strong>moment de charnière</strong>, qui croît avec la pression dynamique, la surface et le braquage.</p>
<h2>Réduire les efforts</h2>
<ul><li><strong>Équilibrage aérodynamique</strong> : corne débordante, charnière reculée (une partie de la gouverne devant la charnière), équilibrage interne avec joint étanche. Excessif, il peut rendre la gouverne surcompensée.</li>
<li><strong>Tab d'équilibrage</strong> (balance tab) : lié mécaniquement, il braque en sens inverse de la gouverne et réduit l'effort. <strong>Anti-tab</strong> : braque dans le même sens et augmente l'effort (sur stabilisateurs monoblocs, pour donner une sensation).</li>
<li><strong>Tab d'asservissement</strong> (servo tab) : le pilote ne commande que le tab, qui entraîne la gouverne par effet aérodynamique. <strong>Tab à ressort</strong> : effet servo qui n'agit qu'au-delà d'un certain effort, croissant avec la vitesse.</li></ul>
<h2>Compensation</h2>
<ul><li><strong>Tab de compensation</strong> (trim) : braqué en sens inverse de la gouverne pour annuler l'effort en vol stabilisé ; il ne change pas l'efficacité de la gouverne.</li>
<li><strong>Plan horizontal réglable</strong> (THS) : sur avion de ligne, compense de grandes variations de moment (centrage, vitesse, volets) avec moins de traînée et en conservant toute l'autorité de la profondeur. Un THS bloqué ou emballé est plus grave qu'un tab bloqué.</li>
<li>Stabilisateur monobloc : très efficace, utilisé avec un anti-tab.</li></ul>
<h2>Équilibrage massique et commandes assistées</h2>
<ul><li><strong>Équilibrage massique</strong> : masse placée en avant de la charnière pour ramener le centre de gravité de la gouverne sur l'axe et éviter le <strong>flottement</strong>.</li>
<li>Commandes à servocommandes irréversibles (et commandes électriques) : aucun effort aérodynamique ne remonte au manche ; sensation artificielle (ressorts, lois de pilotage).</li>
<li>Gouvernes à grande vitesse : ailerons intérieurs et déporteurs ; ailerons extérieurs neutralisés pour éviter l'inversion d'ailerons.</li></ul>
${exam(`<ul><li>Trim tab : sens inverse, annule l'effort.</li><li>Balance tab : sens inverse, réduit l'effort ; anti-balance : même sens, augmente.</li><li>Équilibrage massique : contre le flottement.</li></ul>`)}
${quiz(
  q("Dans quel sens braque un tab de compensation pour maintenir la profondeur vers le haut ?", "Vers le bas (en sens inverse de la gouverne)."),
  q("Pourquoi un THS plutôt qu'un tab sur un avion de ligne ?", "Il compense de grandes variations de moment avec moins de traînée et laisse toute l'autorité à la profondeur."),
)}` },
    ] },
    { id: "grande-vitesse", title: "Vol à grande vitesse", topics: [
      { id: "mach", title: "Mach, onde de choc et Mach critique", parts: ["wing-*"], view: "top",
        keywords: "nombre de Mach vitesse du son Mcrit Mach de divergence onde de choc normale oblique subsonique transsonique supersonique buffet traînée d'onde Mach tuck décollement induit",
        html: `${f("M = TAS / a   ;   a = 38,94·√T (kt, T en K)")}
<p>La vitesse du son ne dépend que de la <strong>température</strong> ; elle diminue avec l'altitude jusqu'à la tropopause, puis reste constante.</p>
<div class="tw"><table><tbody>
<tr><td>Subsonique</td><td>Partout M &lt; 1 (sous le Mach critique)</td></tr>
<tr><td>Transsonique</td><td>Zones subsoniques et supersoniques coexistent (≈ Mcrit à 1,3)</td></tr>
<tr><td>Supersonique</td><td>≈ 1,3 à 5</td></tr>
<tr><td>Hypersonique</td><td>Au-delà de 5</td></tr></tbody></table></div>
<ul><li><strong>Mach critique</strong> (Mcrit) : Mach de vol auquel l'écoulement atteint localement Mach 1, d'abord sur l'extrados. Il diminue quand l'incidence (donc la masse ou le facteur de charge), l'épaisseur ou la cambrure augmentent.</li>
<li>Au-delà, une <strong>onde de choc normale</strong> se forme et recule quand le Mach augmente. À la traversée : vitesse ↓ (subsonique derrière), pression, température et densité ↑, <strong>perte de pression totale</strong> (énergie transformée en chaleur).</li>
<li>Derrière le choc, la couche limite peut décoller : <strong>buffet haute vitesse</strong>, perte de portance, efficacité réduite des gouvernes.</li>
<li><strong>Mach de divergence de traînée</strong> (MDD), juste au-dessus de Mcrit : la traînée d'onde fait croître la traînée rapidement.</li>
<li>Le centre de poussée recule vers mi-corde et le downwash sur l'empennage diminue : tendance à piquer (<strong>Mach tuck</strong>), compensée par le Mach trim.</li></ul>
<p>La traînée d'onde et les moyens de la retarder sont détaillés dans la fiche <a href="#/pof/trainee/onde">Traînée d'onde</a>, avec l'écoulement animé.</p>
${exam(`<ul><li>a ne dépend que de T.</li><li>Choc normal : derrière, subsonique, P, T, ρ ↑, pression totale ↓.</li><li>Mcrit ↓ si incidence ↑.</li><li>Mach tuck : CP recule.</li></ul>`)}
${quiz(
  q("Au FL350 en ISA (−54,3 °C), quelle est la vitesse du son ?", "38,94 × √218,85 ≈ 576 kt."),
  q("Que devient la pression totale à la traversée d'une onde de choc ?", "Elle diminue (perte d'énergie convertie en chaleur)."),
)}` },
      { id: "fleche", title: "Aile en flèche et profil supercritique", parts: ["wing-*"], view: "top",
        keywords: "flèche composante normale cos Λ Mach critique décrochage en bout d'aile supercritique générateurs de tourbillons loi des aires profil mince",
        html: `<p>Seule la composante de vitesse <strong>perpendiculaire au bord d'attaque</strong> (V·cos Λ) détermine le comportement transsonique : la flèche <strong>augmente le Mach critique</strong>. Avec 30° de flèche, un vol à M 0,85 se comporte, pour l'aile, comme M 0,74.</p>
<h2>Inconvénients de la flèche</h2>
<ul><li>CL max réduit et pente de la courbe CL(α) réduite (plus d'incidence nécessaire, d'où une assiette d'atterrissage plus forte et des hypersustentateurs puissants).</li>
<li>Écoulement en envergure vers le bout d'aile qui épaissit la couche limite et favorise le <strong>décrochage en bout d'aile</strong> et le cabré.</li>
<li>Effet dièdre élevé : roulis hollandais.</li>
<li>Avantage secondaire : moins sensible aux rafales (pente de portance plus faible).</li></ul>
<h2>Autres moyens</h2>
<ul><li><strong>Profil supercritique</strong> (extrados plat, cambrure arrière) : retarde l'apparition et réduit l'intensité du choc ; on peut garder moins de flèche ou plus d'épaisseur (structure plus légère, plus de carburant).</li>
<li>Profils minces, <strong>générateurs de tourbillons</strong> (retardent le décollement derrière le choc), <strong>loi des aires</strong> (répartition progressive de la section du fuselage et des ailes).</li></ul>
${a350(`<p>Flèche ≈ 32° ; Mach de croisière typique 0,85 ; MMO 0,89.</p>`)}
${exam(`<ul><li>M effectif = M × cos Λ.</li><li>Flèche : Mcrit ↑, CLmax ↓, tip stall, cabré.</li></ul>`)}
${quiz(
  q("Flèche 35°, Mach de vol 0,82. Mach effectif normal au bord d'attaque ?", "0,82 × cos 35° ≈ 0,67."),
)}` },
      { id: "coffin", title: "Domaine de vol, buffet et « coffin corner »", parts: ["wing-*"], view: "overview",
        keywords: "buffet basse vitesse haute vitesse plafond aérodynamique VMO MMO marge 1,3 g limite de buffet masse altitude crossover",
        html: `<ul><li>Avec l'altitude, la vitesse de décrochage (en TAS et en Mach) et le buffet basse vitesse augmentent, tandis que le Mach de buffet haute vitesse est atteint plus tôt : les deux limites se rejoignent au <strong>plafond aérodynamique</strong> (coffin corner).</li>
<li>Sur la carte de <strong>limite de buffet</strong>, pour une masse, un centrage et un facteur de charge donnés, on lit la plage de Mach sans buffet. Masse ↑, facteur de charge ↑, altitude ↑ : plage plus étroite. Un centrage avant réduit un peu la marge (plus de portance demandée).</li>
<li>Marge réglementaire : on choisit l'altitude maximale de croisière pour garder une marge de <strong>1,3 g</strong> avant le buffet (≈ 40° d'inclinaison).</li>
<li>Limites de vitesse : <strong>VMO</strong> (pression dynamique, structure, flottement) en basse altitude, <strong>MMO</strong> (compressibilité) en haute altitude ; le passage se fait à l'altitude de transition VMO/MMO. En montée, la limite est d'abord VMO puis MMO ; en descente, l'inverse.</li>
<li>Turbulence en haute altitude : voler à la vitesse de pénétration recommandée, éviter les grandes variations d'assiette, accepter des variations d'altitude.</li></ul>
${exam(`<ul><li>Marge buffet 1,3 g.</li><li>VMO en bas, MMO en haut.</li><li>Altitude ↑, masse ↑ : plage sans buffet plus étroite.</li></ul>`)}
${quiz(
  q("Pourquoi descendre un peu peut-il être nécessaire en forte turbulence en altitude ?", "Pour élargir la plage sans buffet (marge entre buffet basse et haute vitesse)."),
)}` },
    ] },
    { id: "limitations", title: "Limitations et charges", topics: [
      { id: "enveloppe", title: "Domaine de manœuvre, rafales et VA", parts: ["wing-*"], view: "overview",
        keywords: "diagramme V-n facteur de charge limite 2,5 −1 volets 2 extrême 1,5 CS-23 normal utilitaire acrobatique VA vitesse de manœuvre VB VC VD rafale facteur de rafale vitesse de pénétration en turbulence VRA charge alaire",
        html: `<h2>Domaine de manœuvre (V-n)</h2>
<ul><li>Facteurs de charge <strong>limites</strong> (CS-25, lisse) : <strong>+2,5</strong> et <strong>−1</strong> ; volets sortis : +2 et 0. Facteurs <strong>extrêmes</strong> = limites × <strong>1,5</strong> (la structure ne doit pas rompre ; au-delà de la limite, déformation permanente possible).</li>
<li>CS-23 : normal +3,8 / −1,52 ; utilitaire +4,4 / −1,76 ; acrobatique +6 / −3.</li>
<li>Le côté gauche du diagramme est limité par le décrochage (n = (V/Vs)²), le côté droit par VD (vitesse de calcul en piqué). VC : vitesse de calcul en croisière.</li></ul>
${f("VA = Vs · √n_limite   ·   VA2 = VA1 · √(W2/W1)")}
<ul><li><strong>VA</strong> (vitesse de manœuvre) : en dessous, un braquage brutal et complet d'une gouverne fait décrocher l'aile avant d'atteindre le facteur limite. Au-dessus, la structure peut être surchargée. VA <strong>diminue quand la masse diminue</strong>.</li>
<li>VA ne protège pas contre des braquages alternés ou combinés.</li></ul>
<h2>Rafales</h2>
${f("Δn = ρ0 · VEAS · a · U / (2 · W/S)")}
<ul><li>L'accroissement de facteur de charge dû à une rafale verticale croît avec la vitesse (EAS), la pente de portance <em>a</em> et la vitesse de rafale <em>U</em> ; il décroît avec la <strong>charge alaire</strong> : un avion léger est plus secoué.</li>
<li>Une aile en flèche ou de faible allongement (pente de portance plus faible) y est moins sensible.</li>
<li><strong>VB</strong> : vitesse de calcul pour l'intensité de rafale maximale. <strong>VRA</strong> (vitesse en air agité) : vitesse de pénétration en turbulence recommandée, compromis entre marge au décrochage et marge structurale.</li></ul>
${exam(`<ul><li>CS-25 : +2,5 / −1 ; volets +2 / 0 ; extrême = ×1,5.</li><li>VA = Vs√n, diminue avec la masse.</li><li>Rafale : Δn ↑ avec EAS, ↓ avec W/S.</li></ul>`)}
${quiz(
  q("Vs = 100 kt, facteur limite 2,5. VA ?", "100 × √2,5 ≈ 158 kt."),
  q("VA = 150 kt à 70 t. VA à 56 t ?", "150 × √(56/70) ≈ 134 kt."),
  q("Deux avions de même vitesse traversent la même rafale ; lequel subit le plus grand Δn ?", "Celui dont la charge alaire est la plus faible."),
)}` },
      { id: "flottement", title: "Flottement, inversion d'ailerons et limites de vitesse", parts: ["aileron-*", "wing-*"], view: "top",
        keywords: "flottement aéroélasticité flexion torsion rigidité équilibrage massique inversion d'ailerons haute vitesse torsion de l'aile ailerons intérieurs VMO MMO VNE VFE VLE VLO",
        html: `<ul><li><strong>Flottement</strong> (flutter) : oscillation aéroélastique auto-entretenue qui couple la flexion et la torsion d'une aile ou d'une gouverne ; elle peut détruire la structure en quelques secondes. Elle apparaît au-delà d'une vitesse critique (en EAS). Prévention : <strong>rigidité</strong>, <strong>équilibrage massique</strong> des gouvernes, absence de jeu dans les commandes ; la marge est démontrée jusqu'au-delà de VD.</li>
<li><strong>Inversion d'ailerons</strong> : à haute vitesse (EAS), le braquage d'un aileron extérieur tord l'aile et réduit son incidence ; l'effet peut annuler ou inverser le roulis commandé. Remèdes : ailerons intérieurs et déporteurs à grande vitesse, ailes plus rigides.</li>
<li>À basse vitesse, l'aileron abaissé peut faire décrocher l'extrémité (inversion par décrochage d'extrémité).</li></ul>
<h2>Vitesses limites</h2>
<div class="tw"><table><tbody>
<tr><td>VMO / MMO</td><td>Vitesse / Mach maximal d'utilisation (avion de transport)</td></tr>
<tr><td>VNE</td><td>Vitesse à ne jamais dépasser (avions légers, ≈ 0,9 VD)</td></tr>
<tr><td>VFE</td><td>Vitesse maximale volets sortis (pour chaque position)</td></tr>
<tr><td>VLO / VLE</td><td>Vitesse maximale de manœuvre du train / train sorti</td></tr>
<tr><td>VA, VRA</td><td>Manœuvre, turbulence</td></tr></tbody></table></div>
${exam(`<ul><li>Flottement : flexion + torsion ; rigidité et équilibrage massique.</li><li>Inversion d'ailerons : haute vitesse, torsion de l'aile ; ailerons intérieurs.</li></ul>`)}
${quiz(
  q("Pourquoi les ailerons extérieurs sont-ils neutralisés à grande vitesse sur certains avions ?", "Pour éviter l'inversion d'ailerons due à la torsion de l'aile."),
)}` },
    ] },
    { id: "helices", title: "Hélices", topics: [
      { id: "helice", title: "Hélice : calage, pas, rendement", parts: ["engine-*"], view: "engine",
        keywords: "calage de pale angle d'hélice angle d'attaque de pale pas géométrique pas effectif recul hélice à pas fixe à vitesse constante petit pas grand pas drapeau moulinet reverse vrillage 0,75 R rendement solidité nombre de pales",
        html: `<ul><li><strong>Calage</strong> (angle de pale) : angle entre la corde de la pale et le plan de rotation. L'écoulement relatif résulte de la vitesse de rotation et de la vitesse d'avancement (<strong>angle d'hélice</strong>) ; incidence de pale = calage − angle d'hélice.</li>
<li>À calage fixe, l'incidence <strong>diminue quand la vitesse augmente</strong> et augmente quand le régime augmente.</li>
<li><strong>Pas géométrique</strong> : avance théorique en un tour ; <strong>pas effectif</strong> : avance réelle ; la différence est le <strong>recul</strong>.</li>
<li>La pale est <strong>vrillée</strong> (calage plus grand au pied, plus faible en bout) car la vitesse de rotation croît avec le rayon ; on donne le calage de référence à 0,75 R.</li>
<li><strong>Rendement</strong> = puissance utile (T × TAS) / puissance sur l'arbre ; il est nul à l'arrêt et chute à très grande vitesse (effets de compressibilité en bout de pale).</li></ul>
<h2>Types</h2>
<ul><li><strong>Pas fixe</strong> : optimisé pour une vitesse ; une hélice de croisière (grand pas) est peu efficace au décollage (pales à forte incidence, proches du décrochage), une hélice de montée (petit pas) survire à grande vitesse.</li>
<li><strong>Vitesse constante</strong> : un régulateur ajuste le calage pour garder le régime choisi : <strong>petit pas</strong> (régime élevé) au décollage, <strong>grand pas</strong> en croisière. Quand la vitesse augmente, le calage augmente.</li>
<li><strong>Drapeau</strong> (≈ 90°) : pale alignée avec l'écoulement, traînée minimale et hélice arrêtée après panne moteur. En <strong>moulinet</strong> (windmilling), l'hélice entraînée par le vent crée une forte traînée (calage fin, incidence négative).</li>
<li><strong>Reverse</strong> : calage négatif pour freiner au sol. <strong>Emballement</strong> : survitesse après une panne du régulateur.</li>
<li>Absorption de puissance : plus de pales, plus de corde (<strong>solidité</strong>), plus grand diamètre (limité par la vitesse en bout de pale et la garde au sol).</li></ul>
${a350(`<p>L'A350 n'a pas d'hélice : les notions de pas et de rendement s'appliquent à sa soufflante, dont les aubes sont à calage fixe.</p>`)}
${exam(`<ul><li>Incidence de pale = calage − angle d'hélice ; diminue avec la vitesse.</li><li>Vitesse constante : petit pas au décollage, grand pas en croisière.</li><li>Moulinet = forte traînée ; drapeau = traînée minimale.</li></ul>`)}
${quiz(
  q("Hélice à pas fixe : comment varie l'incidence de pale pendant le roulage au décollage ?", "Elle diminue à mesure que la vitesse augmente (l'angle d'hélice croît)."),
  q("Pourquoi mettre en drapeau une hélice de moteur en panne ?", "Pour supprimer la forte traînée du moulinet et réduire la dissymétrie."),
)}` },
      { id: "effets-helice", title: "Effets secondaires des hélices et moteur critique", parts: ["engine-*", "rudder"], view: "top",
        keywords: "couple de renversement souffle hélicoïdal facteur P effet de pale descendante effet gyroscopique précession moteur critique hélices contrarotatives sens de rotation",
        html: `<p>Pour une hélice tournant dans le sens horaire vue de l'arrière :</p>
<div class="tw"><table><thead><tr><th>Effet</th><th>Cause</th><th>Conséquence</th></tr></thead><tbody>
<tr><td><strong>Couple</strong></td><td>Réaction au couple moteur</td><td>Roulis à gauche (charge sur la roue gauche au décollage)</td></tr>
<tr><td><strong>Souffle hélicoïdal</strong></td><td>Le souffle tourne autour du fuselage et frappe la dérive d'un côté</td><td>Lacet à gauche</td></tr>
<tr><td><strong>Facteur P</strong> (pale descendante)</td><td>À forte incidence, la pale descendante (à droite) a plus d'incidence et de traction</td><td>Lacet à gauche</td></tr>
<tr><td><strong>Gyroscopique</strong></td><td>Précession de l'hélice lors d'un changement d'assiette</td><td>À cabrer : lacet à droite ; à piquer : lacet à gauche</td></tr></tbody></table></div>
<ul><li><strong>Moteur critique</strong> : celui dont la panne affecte le plus le contrôle. Sur un bimoteur dont les deux hélices tournent en sens horaire (vu de l'arrière), c'est le <strong>moteur gauche</strong> : la traction du moteur droit est décalée vers l'extérieur (pale descendante à droite), son bras de levier est plus grand.</li>
<li>Hélices tournant en sens opposés (contrarotatives sur un même axe, ou sens inverses sur deux moteurs) : effets annulés, pas de moteur critique.</li></ul>
${exam(`<ul><li>Facteur P, souffle : lacet à gauche (hélice horaire).</li><li>Gyroscopique à cabrer : lacet à droite.</li><li>Moteur critique : gauche si les deux hélices tournent en sens horaire.</li></ul>`)}
${quiz(
  q("Pourquoi le moteur gauche est-il critique sur un bimoteur à hélices horaires ?", "Avec deux hélices horaires, la traction de chaque moteur est décalée vers la droite (pale descendante). Celle du moteur droit a donc le plus grand bras de levier : si le gauche tombe en panne, le moment de lacet à contrer est le plus fort."),
)}` },
    ] },
    { id: "mecanique", title: "Mécanique du vol", topics: [
      { id: "virage", title: "Virage et facteur de charge", parts: ["aileron-*", "spoiler-*"], overlays: ["forces"], view: "front", flight: "turn",
        keywords: "inclinaison facteur de charge rayon taux de virage taux standard force centripète virage coordonné dérapé glissé",
        html: `${f("n = 1 / cos φ    ;    R = V² / (g·tan φ)    ;    ω = g·tan φ / V")}
<ul><li>30° → n = 1,15 ; 45° → 1,41 ; 60° → 2.</li>
<li>Rayon ∝ V² : à inclinaison constante, doubler la vitesse quadruple le rayon. Taux de virage ∝ 1/V.</li>
<li>Taux standard (rate one) : 3°/s, soit 360° en 2 min ; inclinaison ≈ TAS/10 + 7 (kt, °). Rayon en NM ≈ TAS / (60 × π) pour un taux 1 ≈ TAS/188.</li>
<li>En virage, la portance inclinée équilibre le poids (L·cos φ = W) et fournit la force centripète (L·sin φ) : il faut augmenter l'incidence, donc la traînée ; Vs croît comme √n.</li>
<li>Virage <strong>coordonné</strong> : bille centrée. Dérapé : bille vers l'extérieur ; glissé : bille vers l'intérieur.</li>
<li>Le rayon et le taux ne dépendent que de la vitesse vraie et de l'inclinaison, pas de la masse.</li></ul>
${exam(`<ul><li>n = 1/cos φ ; Vs√n.</li><li>R = V²/(g tan φ).</li><li>Taux 1 : 3°/s, inclinaison ≈ TAS/10 + 7.</li></ul>`)}
<h2>Valeurs à connaître</h2><div class="tw"><table><thead><tr><th>Inclinaison</th><th>n</th><th>Vs × √n</th><th>Traînée induite × n²</th></tr></thead><tbody><tr><td>15°</td><td>1,04</td><td>+2 %</td><td>+7 %</td></tr><tr><td>30°</td><td>1,15</td><td>+7 %</td><td>+33 %</td></tr><tr><td>45°</td><td>1,41</td><td>+19 %</td><td>× 2</td></tr><tr><td>60°</td><td>2</td><td>+41 %</td><td>× 4</td></tr></tbody></table></div><ul><li>Pourquoi les avions de ligne ne virent pas au taux 1 : à 480 kt de TAS il faudrait ≈ 480/10 + 7 = <strong>55°</strong> d'inclinaison (n = 1,74). Les automatismes se limitent à 25–30°, donc à un taux plus faible et un rayon bien plus grand.</li><li>Rayon à 25° : ≈ 1,2 NM à 200 kt, mais ≈ 7 NM à 480 kt. D'où les virages par anticipation (fly-by) du FMS.</li><li>En altitude, la marge entre Vs et le buffet haut est étroite : l'augmentation de n en virage peut déclencher le <strong>buffet</strong>. On limite l'inclinaison près du plafond.</li></ul><p>Virage <strong>stabilisé</strong> en palier : plus de portance → plus d'incidence → plus de traînée → il faut ajouter de la poussée pour garder la vitesse.</p>
${quiz(
  q("Virage à 60° d'inclinaison : facteur de charge et augmentation de Vs ?", "n = 2 ; Vs × 1,41 (+41 %)."),
  q("Rayon d'un virage à 25° d'inclinaison à 200 kt (103 m/s) ?", "R = 103² / (9,81 × 0,466) ≈ 2320 m ≈ 1,25 NM."),
  q("Vs = 120 kt en ligne droite. Vs en palier à 45° d'inclinaison ?", "120 × √1,41 = 120 × 1,19 ≈ 143 kt."),
)}` },
      { id: "montee-descente", title: "Montée, descente et plané", parts: ["engine-*"], overlays: ["forces"], view: "side",
        keywords: "pente excès de poussée taux de montée Vx Vy plané finesse vitesse de taux de chute minimal vent masse",
        html: `${f("sin γ = (T − D) / W      taux de montée = V·(T − D) / W")}
<ul><li>En montée stabilisée : L = W·cos γ (la portance est un peu inférieure au poids), T = D + W·sin γ.</li>
<li><strong>Pente</strong> maximale : excès de poussée maximal (<strong>Vx</strong>). <strong>Taux</strong> maximal : excès de puissance maximal (<strong>Vy</strong> &gt; Vx). Au plafond absolu, Vx = Vy.</li>
<li>Masse ↑, altitude ↑, température ↑ : pente et taux ↓. Volets sortis : pente ↓.</li>
<li>Vent : sans effet sur le taux de montée ni sur la pente air ; la pente sol est meilleure vent de face.</li>
<li>Panne moteur sur bimoteur : la poussée est divisée par deux mais la traînée augmente (dissymétrie, braquage de direction) ; l'excès de poussée chute de bien plus de 50 %.</li></ul>
<h2>Plané</h2>
<ul><li>Pente de plané = D/L = 1/finesse ; meilleure distance à la vitesse de finesse max (VMD).</li>
<li>Masse ↑ : même distance sans vent, à une vitesse plus élevée (et durée plus courte). Vent de face : voler un peu plus vite que VMD ; vent arrière : un peu moins vite.</li>
<li>Durée maximale (taux de chute minimal) : à VMP, plus lente.</li></ul>
${exam(`<ul><li>Vx : excès de poussée max ; Vy : excès de puissance max.</li><li>Plané : distance indépendante de la masse (sans vent).</li></ul>`)}
${quiz(
  q("T = 120 kN, D = 80 kN, W = 2000 kN. Pente de montée ?", "(120 − 80)/2000 = 2 %."),
  q("Un avion plus lourd plane-t-il plus loin ?", "Non, sans vent la distance est la même ; il plane plus vite."),
)}` },
      { id: "panne-moteur", title: "Panne moteur et vitesses minimales de contrôle", parts: ["engine-*", "rudder", "fin"], view: "top", flight: "engine",
        keywords: "VMCG VMCA VMCL dissymétrie dérapage inclinaison 5 degrés moteur critique centrage arrière poussée maximale décrochage de dérive",
        html: `<p>Un moteur en panne crée un <strong>moment de lacet</strong> (poussée dissymétrique + traînée du moteur arrêté), contré par la direction. L'efficacité de la direction dépend de la vitesse.</p>
<ul><li><strong>VMCG</strong> : vitesse minimale de contrôle au sol, à la direction seule (sans train avant), écart latéral ≤ 30 ft.</li>
<li><strong>VMCA</strong> : en vol, avec au plus <strong>5°</strong> d'inclinaison du côté du moteur vif ; ne doit pas dépasser 1,13 VSR.</li>
<li><strong>VMCL</strong> : en configuration d'approche ou d'atterrissage, avec la poussée de remise de gaz.</li></ul>
<h2>Équilibre et pilotage</h2>
<ul><li>Ailes horizontales, l'équilibre des forces latérales impose un dérapage (côté moteur arrêté). Une inclinaison de quelques degrés vers le moteur vif réduit le dérapage et la traînée, et diminue VMCA.</li>
<li>Une inclinaison excessive ou un dérapage important peut provoquer le <strong>décrochage de la dérive</strong>.</li>
<li>Facteurs qui <strong>augmentent</strong> VMC : poussée élevée (basse altitude, basse température), <strong>centrage arrière</strong> (bras de levier de la dérive réduit), masse faible (pour VMCA), inclinaison nulle ou vers le moteur arrêté. VMCG augmente aussi quand la poussée augmente ; un derate l'abaisse.</li></ul>
${exam(`<ul><li>VMCA : 5° d'inclinaison maximum vers le moteur vif.</li><li>V1 ≥ VMCG ; VR ≥ 1,05 VMCA ; V2 ≥ 1,1 VMCA.</li><li>Centrage arrière et poussée élevée : VMC ↑.</li></ul>`)}
${quiz(
  q("Pourquoi VMCA est-elle plus élevée par temps froid au niveau de la mer ?", "La poussée du moteur restant est plus grande, donc le moment de lacet à contrer aussi."),
  q("Pourquoi incliner légèrement l'avion vers le moteur vif ?", "Pour réduire le dérapage et la traînée et abaisser la vitesse minimale de contrôle."),
)}` },
    ] },
  ],
};
