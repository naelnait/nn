// 050 — Météorologie
import { exam, a350, f, q, quiz } from "./_h.js";
export default {
  code: "050", id: "meteo", name: "Météorologie",
  chapters: [
    { id: "atmosphere", title: "Atmosphère", topics: [
      { id: "isa", title: "Composition, couches et atmosphère type (ISA)", components: ["tat", "static"], layers: ["sondes"], view: "front",
        keywords: "ISA 15 °C 1013,25 gradient 2 °C 1000 ft tropopause 36090 ft -56,5 troposphère stratosphère inversion SAT TAT",
        html: `<h2>Composition et couches</h2>
<p>Air sec : <strong>78 % d'azote</strong>, <strong>21 % d'oxygène</strong>, 1 % d'argon et autres gaz ; la vapeur d'eau (0 à 4 % en volume) varie fortement et porte l'essentiel du « temps ».</p>
<ul><li><strong>Troposphère</strong> : du sol à la tropopause ; contient presque toute la vapeur d'eau, les nuages et la turbulence convective ; la température y décroît avec l'altitude.</li>
<li><strong>Tropopause</strong> : limite où le gradient vertical change brusquement. Sa hauteur dépend de la température de la colonne d'air : environ <strong>16–17 km</strong> (≈ −75 °C) à l'équateur, <strong>11 km</strong> aux latitudes moyennes, <strong>8–9 km</strong> aux pôles ; plus haute en été qu'en hiver. Elle présente des <strong>cassures</strong> au voisinage des courants-jets.</li>
<li><strong>Stratosphère</strong> : température d'abord constante puis croissante (ozone) ; air très sec, très stable.</li></ul>
<h2>Atmosphère type OACI (ISA)</h2>
<div class="tw"><table><tbody>
<tr><td>Niveau de la mer</td><td>15 °C, 1013,25 hPa, ρ = 1,225 kg/m³</td></tr>
<tr><td>Gradient de température</td><td>−6,5 °C/km, soit <strong>−1,98 °C / 1000 ft</strong> (≈ 2 °C)</td></tr>
<tr><td>Tropopause</td><td><strong>11 km (36 090 ft)</strong>, −56,5 °C, constante jusqu'à 20 km</td></tr>
<tr><td>Variation de pression</td><td>≈ <strong>27 ft/hPa</strong> au niveau de la mer, ≈ 50 ft/hPa vers 18 000 ft, ≈ 70 ft/hPa vers FL300</td></tr></tbody></table></div>
${f("T_ISA(°C) = 15 − 2 × (altitude pression en milliers de ft)     ;     écart ISA = T réelle − T_ISA")}
<p>Exemple : FL250, −40 °C. T_ISA = 15 − 50 = −35 °C ; l'air est à <strong>ISA −5</strong>.</p>
<p>Niveaux de pression usuels : 850 hPa ≈ FL50, 700 hPa ≈ FL100, 500 hPa ≈ FL180, 300 hPa ≈ FL300, 250 hPa ≈ FL340, 200 hPa ≈ FL390. La densité est divisée par deux vers 22 000 ft.</p>
<h2>Échanges de chaleur</h2>
<ul><li>Le rayonnement solaire (courtes longueurs d'onde) traverse l'atmosphère et chauffe surtout le <strong>sol</strong> ; l'air est chauffé par le bas (conduction, convection, chaleur latente libérée par la condensation).</li>
<li>Le sol réémet en grandes longueurs d'onde (rayonnement terrestre), absorbé par la vapeur d'eau, le CO₂ et les nuages : un ciel couvert limite le refroidissement nocturne.</li>
<li>Variation diurne : température minimale peu après le lever du soleil, maximale en début d'après-midi ; amplitude plus forte sur terre que sur mer (chaleur spécifique de l'eau élevée), par ciel clair et vent faible, dans les déserts.</li>
<li><strong>Inversion</strong> : température qui augmente avec l'altitude. Inversion de rayonnement (nuit claire, au sol), de subsidence (anticyclone, air qui descend et se réchauffe), frontale, de turbulence. Elle bloque les mouvements verticaux : brume, pollution, brouillard dessous, cisaillement possible à son sommet.</li></ul>
${f("TAT = SAT + échauffement cinétique ;  SAT(K) ≈ TAT(K) / (1 + 0,2·M²)")}
<p>La sonde TAT de l'avion mesure l'air freiné ; les calculateurs en déduisent la SAT, utilisée pour la vitesse du son, la TAS et les performances.</p>
${exam(`<ul><li>ISA : 15 °C, 1013,25 hPa, −2 °C/1000 ft, tropopause 36 090 ft à −56,5 °C.</li><li>Tropopause plus haute à l'équateur (et plus froide), plus basse aux pôles.</li><li>L'atmosphère est chauffée par le sol, pas directement par le soleil.</li></ul>`)}
${quiz(
  q("FL330, SAT −45 °C : quel écart ISA ?", "T_ISA = 15 − 66 = −51 °C ; −45 − (−51) = <strong>ISA +6</strong>."),
  q("Pourquoi la tropopause tropicale est-elle plus froide que celle des pôles ?", "Elle est beaucoup plus haute (16–17 km) : la température a décru sur une plus grande épaisseur avant que le gradient ne s'arrête."),
  q("Pourquoi les nuits sans nuages sont-elles les plus froides ?", "Le rayonnement terrestre s'échappe librement vers l'espace ; les nuages l'absorbent et le renvoient vers le sol."),
)}` },
      { id: "altimetrie", title: "Pression et altimétrie", components: ["static", "tat"], layers: ["sondes"], view: "side",
        keywords: "QNH QFE QFF QNE altitude pression altitude densité correction température haut vers bas regardez en bas niveau de transition",
        html: `<h2>Calages</h2>
<div class="tw"><table><tbody>
<tr><td><strong>QFE</strong></td><td>Pression à l'altitude de l'aérodrome (seuil). Altimètre réglé au QFE : il indique la <strong>hauteur</strong> au-dessus de l'aérodrome.</td></tr>
<tr><td><strong>QNH</strong></td><td>QFE ramené au niveau de la mer <strong>avec l'atmosphère type</strong>. Altimètre au QNH : il indique l'<strong>altitude</strong> de l'aérodrome au sol.</td></tr>
<tr><td><strong>QFF</strong></td><td>QFE ramené au niveau de la mer avec la <strong>température réelle</strong> : utilisé par les météorologistes pour tracer les isobares.</td></tr>
<tr><td><strong>1013,25 (STD)</strong></td><td>Altitude pression et niveaux de vol. QNE : indication de l'altimètre au sol calé sur 1013.</td></tr></tbody></table></div>
<p>QNH − QFE ≈ altitude de l'aérodrome / 27 (ft par hPa). Pour un aérodrome au-dessus du niveau de la mer, colonne fictive <strong>plus froide</strong> que l'ISA : <strong>QFF &gt; QNH</strong> ; plus chaude : QFF &lt; QNH. Au niveau de la mer, QFE = QNH = QFF.</p>
<h2>Altitude pression et altitude densité</h2>
${f("Altitude pression = altitude indiquée au QNH + (1013 − QNH) × 27 ft")}
${f("Altitude densité ≈ altitude pression + 120 ft × (T − T_ISA)")}
<p>L'altitude densité détermine les performances (portance, poussée) : chaud et haut = performances dégradées.</p>
<h2>Erreurs d'altimètre</h2>
<ul><li><strong>Erreur de pression</strong> : en volant vers une basse pression sans recaler, l'altimètre <strong>surestime</strong> l'altitude : l'avion est plus bas qu'indiqué (≈ 27 ft par hPa).</li>
<li><strong>Erreur de température</strong> : dans un air <strong>plus froid que l'ISA</strong>, les surfaces isobares sont plus serrées ; l'altitude vraie est <strong>inférieure</strong> à l'altitude indiquée. « Du chaud vers le froid, ou du haut vers le bas : attention en bas ».</li></ul>
${f("Correction ≈ 4 % × (hauteur au-dessus de la station) par 10 °C d'écart ISA  (≈ 4 ft / 1000 ft / °C)")}
<p>Exemple : altitude minimale 3000 ft au-dessus d'un aérodrome au niveau de la mer, ISA −20 : 3000 × 0,08 = 240 ft. Il faut voler à 3240 ft indiqués pour garantir la marge. Les altitudes minimales publiées sont corrigées par l'équipage par temps froid (tables, procédures « cold temperature »).</p>
<h2>Niveau de vol utilisable</h2><p>Le plus bas niveau de vol utilisable dépend du QNH le plus bas de la zone et de la température : avec une basse pression, FL de 1013 se rapproche du sol. Le <strong>niveau de transition</strong> est le premier niveau au-dessus de l'altitude de transition ; il varie avec le QNH.</p>
${a350(`<p>Les ADR calculent l'altitude pression à partir de la pression statique ; la correction de température par temps froid n'est pas automatique sur l'altimètre : l'équipage l'applique aux altitudes de la procédure.</p>`)}
${exam(`<ul><li>QNH : altitude ; QFE : hauteur ; QFF : isobares sur les cartes.</li><li>Air froid ou basse pression : l'avion est plus bas que ne l'indique l'altimètre.</li><li>4 % par 10 °C ; 27 ft par hPa.</li></ul>`)}
${quiz(
  q("Altitude indiquée 5000 ft, QNH 993 hPa : quelle altitude pression ?", "5000 + (1013 − 993) × 27 = 5000 + 540 = <strong>5540 ft</strong>."),
  q("Aérodrome à 1500 ft, colonne d'air à ISA −15. QFF ou QNH le plus élevé ?", "QFF &gt; QNH : la colonne fictive froide est plus dense, la pression augmente plus vite en descendant."),
  q("On vole au FL100 d'une zone de haute pression vers une basse pression. Que devient l'altitude vraie ?", "Elle diminue : l'avion suit la surface isobare 1013 qui descend ; l'altitude indiquée reste FL100."),
)}` },
      { id: "humidite", title: "Humidité, gradients et stabilité", components: ["tat"], layers: ["sondes"], view: "overview",
        keywords: "humidité relative point de rosée rapport de mélange DALR SALR ELR stabilité instabilité conditionnelle base des nuages chaleur latente",
        html: `<h2>Humidité</h2>
<ul><li><strong>Humidité relative</strong> : vapeur d'eau contenue / vapeur maximale à cette température (%). À contenu constant, elle augmente quand l'air se refroidit (maximum en fin de nuit).</li>
<li><strong>Point de rosée</strong> : température à laquelle il faut refroidir l'air, à pression constante, pour qu'il soit saturé. Écart T − Td faible = air proche de la saturation.</li>
<li><strong>Rapport de mélange</strong> : masse de vapeur par kg d'air sec ; constant tant qu'il n'y a ni condensation ni évaporation.</li>
<li>Changements d'état : évaporation, fusion et sublimation <strong>absorbent</strong> de la chaleur latente ; condensation, solidification et déposition en <strong>libèrent</strong> (énergie des orages et cyclones).</li></ul>
<h2>Gradients adiabatiques</h2>
<div class="tw"><table><tbody>
<tr><td><strong>DALR</strong> (air sec, non saturé)</td><td>≈ <strong>3 °C / 1000 ft</strong> (9,8 °C/km)</td></tr>
<tr><td><strong>SALR</strong> (air saturé)</td><td>≈ <strong>1,5 à 1,8 °C / 1000 ft</strong> en moyenne : plus faible dans l'air chaud (beaucoup de condensation), proche du DALR dans l'air très froid</td></tr>
<tr><td>Point de rosée d'une particule non saturée</td><td>≈ 0,5 °C / 1000 ft</td></tr>
<tr><td><strong>ELR</strong> (environnement)</td><td>Gradient réel mesuré (ISA : 2 °C/1000 ft)</td></tr></tbody></table></div>
${f("Base des cumulus (ft sol) ≈ 400 × (T − Td)     (l'écart se réduit de 2,5 °C par 1000 ft)")}
<p>Exemple : T = 22 °C, Td = 12 °C : base ≈ 4000 ft.</p>
<h2>Stabilité</h2>
<p>On compare la particule soulevée (qui suit DALR ou SALR) à l'air environnant (ELR) : si elle devient plus froide, elle redescend (stable) ; plus chaude, elle continue de monter (instable).</p>
<ul><li><strong>ELR &lt; SALR</strong> : absolument stable (inversion et isothermie : très stables).</li>
<li><strong>ELR &gt; DALR</strong> : absolument instable (rare, près du sol chauffé).</li>
<li><strong>SALR &lt; ELR &lt; DALR</strong> : <strong>instabilité conditionnelle</strong> : stable pour l'air sec, instable une fois saturé. Cas le plus courant, à l'origine des cumulus et cumulonimbus.</li></ul>
<div class="tw"><table><thead><tr><th>Air stable</th><th>Air instable</th></tr></thead><tbody>
<tr><td>Nuages en couches (ST, SC, AS, NS)</td><td>Nuages cumuliformes (CU, TCU, CB)</td></tr>
<tr><td>Précipitations continues</td><td>Averses</td></tr>
<tr><td>Visibilité médiocre (brume, polluants piégés)</td><td>Bonne visibilité hors averses</td></tr>
<tr><td>Air calme, turbulence faible (sauf ondes)</td><td>Rafales, turbulence</td></tr></tbody></table></div>
<p>L'air est déstabilisé par un chauffage par le bas ou un refroidissement en altitude (advection froide) ; stabilisé par un refroidissement par le bas ou la subsidence.</p>
${exam(`<ul><li>DALR 3 °C, SALR ≈ 1,5–1,8 °C, ISA 2 °C par 1000 ft.</li><li>Instabilité conditionnelle : SALR &lt; ELR &lt; DALR.</li><li>Base = 400 × écart.</li></ul>`)}
${quiz(
  q("Le gradient mesuré est de 2,5 °C/1000 ft. Stabilité ?", "Instabilité conditionnelle : stable tant que l'air n'est pas saturé, instable dès qu'il l'est."),
  q("Pourquoi le SALR est-il plus faible que le DALR ?", "La condensation libère de la chaleur latente qui compense une partie du refroidissement par détente."),
  q("T = 30 °C, Td = 18 °C. Base probable des cumulus ?", "400 × 12 = <strong>4800 ft</strong> au-dessus du sol."),
)}` },
    ] },
    { id: "vent", title: "Vent", topics: [
      { id: "vent-general", title: "Forces, vent géostrophique et vent au sol", components: ["aoa"], layers: ["sondes"], view: "top",
        keywords: "gradient de pression Coriolis vent géostrophique vent du gradient frottement Buys-Ballot veer back couche limite",
        html: `<h2>Forces</h2>
<ul><li><strong>Force de pression</strong> (gradient) : des hautes vers les basses pressions, perpendiculaire aux isobares, d'autant plus forte que les isobares sont serrées.</li>
<li><strong>Force de Coriolis</strong> : due à la rotation de la Terre ; dévie le mouvement vers la <strong>droite dans l'hémisphère Nord</strong> (gauche au Sud). Proportionnelle à la vitesse et à <strong>sin(latitude)</strong> : nulle à l'équateur, maximale aux pôles.</li>
<li><strong>Force centrifuge</strong> : sur les trajectoires courbes.</li>
<li><strong>Frottement</strong> : dans la couche limite (≈ 2000–3000 ft), freine le vent.</li></ul>
<h2>Vent géostrophique et vent du gradient</h2>
<p>Au-dessus de la couche de frottement, avec des isobares droites, la force de pression équilibre Coriolis : le vent souffle <strong>parallèle aux isobares</strong>, basses pressions à gauche dans l'hémisphère Nord.</p>
${f("V_géo ∝ gradient de pression / (ρ · sin latitude)")}
<p>À gradient égal, le vent géostrophique est plus fort aux basses latitudes et en altitude (densité plus faible). Le modèle ne s'applique pas sous ≈ 15° de latitude.</p>
<p>Avec des isobares courbes (<strong>vent du gradient</strong>) : autour d'une dépression il est <strong>plus faible</strong> que le géostrophique ; autour d'un anticyclone il est <strong>plus fort</strong> (mais les gradients y sont généralement faibles).</p>
<p><strong>Loi de Buys-Ballot</strong> (hémisphère Nord) : dos au vent, les basses pressions sont à gauche. Le vent tourne dans le sens inverse des aiguilles d'une montre autour d'une dépression, dans le sens horaire autour d'un anticyclone.</p>
<h2>Vent au sol</h2>
<p>Le frottement réduit la vitesse, donc Coriolis : le vent traverse les isobares vers les basses pressions. Dans l'hémisphère Nord, le vent au sol est <strong>« reculé »</strong> (backed) et plus faible que le vent à 2000 ft :</p>
<div class="tw"><table><tbody><tr><td>Sur mer</td><td>≈ 10° de déviation, ≈ 70 % de la vitesse</td></tr><tr><td>Sur terre</td><td>≈ 30° de déviation, ≈ 50 % de la vitesse</td></tr></tbody></table></div>
<p>En montant depuis le sol, le vent <strong>tourne à droite (veer)</strong> et se renforce (hémisphère Nord). Variation diurne : le jour, le mélange convectif ramène vers le sol du vent d'altitude (vent au sol plus fort et plus proche du vent géostrophique, maximum en début d'après-midi) ; la nuit, l'inversion découple la surface : vent faible, reculé, et cisaillement possible au sommet de l'inversion.</p>
<p>Vocabulaire : <strong>veer</strong> = rotation dans le sens horaire (270 → 310) ; <strong>back</strong> = sens anti-horaire. Direction du vent : vraie dans les messages météo (METAR, TAF), magnétique dans les informations de la tour et l'ATIS.</p>
<p>Rafale : écart d'au moins 10 kt par rapport au vent moyen (moyenne sur 10 min pour le METAR, 2 min pour les informations de piste). Grain (squall) : augmentation soudaine d'au moins 16 kt atteignant 22 kt ou plus, durant au moins une minute.</p>
${exam(`<ul><li>Coriolis ∝ sin(lat), nulle à l'équateur.</li><li>Buys-Ballot (HN) : dos au vent, dépression à gauche.</li><li>Vent au sol reculé et affaibli ; il « veer » en montant.</li></ul>`)}
${quiz(
  q("Vent à 2000 ft 270/40 kt sur terre (HN). Vent au sol probable ?", "Environ 240/20 kt : reculé d'environ 30° et réduit d'environ 50 %."),
  q("Dos au vent dans l'hémisphère Sud, où sont les basses pressions ?", "À droite (inverse de l'hémisphère Nord)."),
  q("À gradient de pression égal, vent géostrophique plus fort à 30°N ou à 60°N ?", "À 30°N : sin 30° &lt; sin 60°, Coriolis plus faible, il faut plus de vitesse pour équilibrer."),
)}` },
      { id: "vents-locaux", title: "Vents locaux, foehn et ondes de relief", parts: ["wing-*"], components: ["aoa"], layers: ["sondes"], view: "side",
        keywords: "brise de mer brise de terre anabatique catabatique foehn mistral bora sirocco harmattan ondes orographiques rotor lenticulaire",
        html: `<h2>Brises</h2>
<ul><li><strong>Brise de mer</strong> (jour) : la terre chauffe plus vite, l'air monte, l'air marin le remplace ; 10–15 kt, quelques dizaines de km à l'intérieur, maximum l'après-midi.</li>
<li><strong>Brise de terre</strong> (nuit) : inverse, plus faible.</li>
<li><strong>Vent anabatique</strong> : remontée le long des pentes chauffées le jour, faible. <strong>Vent catabatique</strong> : écoulement d'air froid dense le long des pentes la nuit, plus fort, peut accumuler de l'air froid (brouillard, gel) dans les vallées.</li></ul>
<h2>Foehn</h2>
<p>L'air humide forcé à franchir un relief se refroidit d'abord au DALR, puis au SALR après condensation : nuages et précipitations au <strong>vent</strong> (côté exposé). Asséché, il redescend sous le vent au <strong>DALR</strong> : il arrive <strong>plus chaud et plus sec</strong> qu'au départ, sous un ciel dégagé (« mur de foehn » sur les crêtes). Exemples : foehn alpin, chinook (Rocheuses).</p>
<h2>Vents régionaux</h2>
<div class="tw"><table><tbody>
<tr><td>Mistral</td><td>Vent de nord, froid, sec, canalisé par la vallée du Rhône vers la Méditerranée</td></tr>
<tr><td>Bora</td><td>Vent catabatique froid de nord-est, des Balkans vers l'Adriatique, rafales violentes</td></tr>
<tr><td>Sirocco</td><td>Vent du sud, chaud, venu du Sahara ; chargé de poussière, humide après traversée de la mer</td></tr>
<tr><td>Harmattan</td><td>Vent de nord-est sec et poussiéreux sur l'Afrique de l'Ouest en hiver ; visibilité très réduite</td></tr>
<tr><td>Pampero</td><td>Poussée d'air froid du sud en Amérique du Sud, grains et orages</td></tr></tbody></table></div>
<h2>Ondes orographiques (ondes de relief)</h2>
<p>Conditions : vent <strong>sensiblement perpendiculaire</strong> à la crête (à 30° près), d'au moins <strong>15–20 kt</strong> au niveau des crêtes et croissant avec l'altitude, couche <strong>stable</strong> au niveau des crêtes, moins stable au-dessus et au-dessous.</p>
<ul><li>Nuages caractéristiques : <strong>lenticulaires</strong> (altocumulus lenticularis) stationnaires au sommet des ondes, <strong>nuages de rotor</strong> sous les crêtes des ondes, « chapeau » sur le sommet.</li>
<li>Dangers : turbulence <strong>sévère dans le rotor</strong> et sous le vent, courants descendants de plusieurs milliers de ft/min, erreurs d'altimètre ; les ondes peuvent s'étendre jusqu'à la stratosphère sans nuages si l'air est sec.</li>
<li>Traverser une chaîne : avec une marge verticale importante au-dessus des crêtes, à angle droit, à la vitesse de pénétration en turbulence ; éviter de voler sous le vent à basse hauteur.</li></ul>
${exam(`<ul><li>Foehn : montée DALR puis SALR, descente DALR → air plus chaud et plus sec sous le vent.</li><li>Ondes : vent ⟂ crête ≥ 15–20 kt, stable au niveau des crêtes ; rotor = turbulence la plus forte.</li></ul>`)}
${quiz(
  q("Air à 15 °C au pied du relief, base des nuages 3000 ft, sommet 9000 ft, versant sous le vent au même niveau de départ. Température à l'arrivée ?", "Montée : 3000 ft au DALR (−9 °C → 6 °C), puis 6000 ft au SALR (≈ −1,5 × 6 = −9 °C → −3 °C). Descente de 9000 ft au DALR (+27 °C) : ≈ <strong>24 °C</strong>."),
  q("Où se trouve la turbulence la plus forte dans un système d'ondes ?", "Dans le rotor, sous le vent de la crête, au niveau ou sous les nuages de rotor."),
)}` },
      { id: "jet-cat", title: "Vent en altitude, courant-jet et turbulence en air clair", parts: ["wing-*"], view: "overview",
        keywords: "vent thermique jet stream courant-jet polaire subtropical jet d'est tropical CAT cisaillement vertical tropopause isotaches",
        html: `<h2>Vent thermique</h2>
<p>La pression décroît plus vite en altitude dans l'air froid que dans l'air chaud : un contraste horizontal de température crée un vent qui augmente avec l'altitude. Ce <strong>vent thermique</strong> souffle parallèle aux isothermes, <strong>air froid à gauche</strong> dans l'hémisphère Nord. D'où les vents d'ouest dominants aux latitudes moyennes, de plus en plus forts jusqu'à la tropopause.</p>
<h2>Courants-jets</h2>
<p>Définition OACI : flux étroit et fort, quasi horizontal, d'au moins <strong>60 kt</strong>, de plusieurs milliers de km de long, quelques centaines de km de large et quelques km d'épaisseur, situé près de la tropopause, au-dessus d'une zone de fort contraste thermique.</p>
<div class="tw"><table><thead><tr><th>Jet</th><th>Position</th><th>Niveau</th></tr></thead><tbody>
<tr><td>Jet du front polaire</td><td>40–65° de latitude, variable, suit le front polaire ; plus fort et plus au sud en hiver</td><td>≈ FL300 (300 hPa)</td></tr>
<tr><td>Jet subtropical</td><td>≈ 25–35°, plus régulier</td><td>≈ FL400 (200 hPa)</td></tr>
<tr><td>Jet d'est tropical</td><td>Été seulement, Inde et Afrique (mousson)</td><td>FL450–500</td></tr></tbody></table></div>
<p>Le cœur du jet se trouve près d'une <strong>cassure de la tropopause</strong>, du côté chaud de la zone frontale. On le repère sur les cartes par les isotaches serrées, et sur les images satellite par des bandes de cirrus allongées du côté équatorial (chaud).</p>
<h2>Turbulence en air clair (CAT)</h2>
<ul><li>Due au <strong>cisaillement</strong> du vent (vertical surtout) ; sans nuage, invisible au radar.</li>
<li>Zones privilégiées : côté <strong>froid (polaire)</strong> du jet, juste <strong>sous le cœur</strong>, près de la tropopause ; zones de forte courbure (thalwegs, crêtes d'altitude) ; confluence de deux jets.</li>
<li>Repère : cisaillement vertical supérieur à ≈ 5 kt par 1000 ft ou horizontal supérieur à ≈ 20 kt par 60 NM.</li>
<li>Sortie : changer de niveau de quelques milliers de pieds en s'appuyant sur les comptes rendus des autres avions, ou s'écarter latéralement vers le côté chaud du jet. Réduire à la vitesse de pénétration en turbulence, ceintures attachées.</li></ul>
<h2>Intensités de turbulence</h2>
<div class="tw"><table><tbody>
<tr><td>Légère</td><td>Légères variations d'assiette et d'altitude ; objets immobiles</td></tr>
<tr><td>Modérée</td><td>Variations d'altitude et d'assiette, contrôle conservé ; marcher est difficile, objets non arrimés déplacés</td></tr>
<tr><td>Sévère</td><td>Variations brusques et importantes, perte momentanée de contrôle ; occupants plaqués contre leur ceinture</td></tr>
<tr><td>Extrême</td><td>Avion secoué violemment, contrôle presque impossible, dommages structuraux possibles</td></tr></tbody></table></div>
${exam(`<ul><li>Jet ≥ 60 kt ; polaire ≈ FL300, subtropical ≈ FL400.</li><li>CAT : côté froid, sous le cœur, cisaillement fort.</li><li>Vent thermique : air froid à gauche (HN).</li></ul>`)}
${quiz(
  q("Vol vers l'est dans l'hémisphère Nord, le jet vous pousse : de quel côté se trouve l'air froid ?", "À gauche, donc au nord (vent thermique : froid à gauche)."),
  q("Pourquoi la CAT n'apparaît-elle pas au radar météo ?", "Le radar ne détecte que les précipitations (eau liquide) ; la CAT se produit en air sec, sans échos."),
)}` },
    ] },
    { id: "nuages", title: "Nuages, précipitations et brouillard", topics: [
      { id: "nuages", title: "Formation et classification des nuages, précipitations", components: ["wxr"], layers: ["sondes"], view: "front",
        keywords: "convection orographique frontal convergence étages nuages cumulus stratus nimbostratus cumulonimbus Bergeron coalescence bruine pluie grêle virga",
        html: `<h2>Mécanismes de soulèvement</h2>
<ul><li><strong>Convection</strong> (chauffage par le sol) : cumulus, cumulonimbus.</li>
<li><strong>Soulèvement orographique</strong> (relief) : nuages côté au vent, stratiformes ou cumuliformes selon la stabilité.</li>
<li><strong>Soulèvement frontal</strong> : air chaud qui glisse sur l'air froid.</li>
<li><strong>Convergence</strong> (dépression, thalweg, ZCIT).</li>
<li>Turbulence et refroidissement nocturne : stratus bas, brouillard.</li></ul>
<h2>Familles (latitudes moyennes)</h2>
<div class="tw"><table><thead><tr><th>Étage</th><th>Hauteur de base</th><th>Genres</th></tr></thead><tbody>
<tr><td>Bas</td><td>Surface – 6500 ft</td><td>Stratus (ST), stratocumulus (SC)</td></tr>
<tr><td>Moyen (préfixe alto)</td><td>6500 – 23 000 ft</td><td>Altocumulus (AC), altostratus (AS)</td></tr>
<tr><td>Haut (préfixe cirro)</td><td>16 500 – 45 000 ft</td><td>Cirrus (CI), cirrocumulus (CC), cirrostratus (CS, halo)</td></tr>
<tr><td>Grande extension verticale</td><td>Base basse, sommet élevé</td><td>Cumulus (CU, TCU), cumulonimbus (CB), nimbostratus (NS)</td></tr></tbody></table></div>
<p>Indices : <strong>CS</strong> forme un halo autour du soleil, annonce un front chaud ; <strong>AC castellanus</strong> le matin indique une instabilité en altitude, orages probables l'après-midi ; <strong>AC lenticularis</strong> indique des ondes de relief ; <strong>CB capillatus</strong> (enclume) = orage mûr ; <strong>mammatus</strong> sous l'enclume = forte turbulence.</p>
<h2>Précipitations</h2>
<ul><li><strong>Processus de Bergeron-Findeisen</strong> (nuages mixtes, latitudes moyennes) : la pression de vapeur saturante est plus faible sur la glace que sur l'eau : les cristaux grossissent aux dépens des gouttelettes surfondues, puis tombent (neige, qui fond en pluie plus bas).</li>
<li><strong>Coalescence</strong> (nuages chauds, tropiques) : les gouttelettes se heurtent et fusionnent ; les courants ascendants accélèrent le processus.</li></ul>
<div class="tw"><table><thead><tr><th>Type</th><th>Origine</th></tr></thead><tbody>
<tr><td>Bruine (DZ), gouttes &lt; 0,5 mm</td><td>Stratus, air stable</td></tr>
<tr><td>Pluie, neige continues</td><td>NS, AS épais (fronts)</td></tr>
<tr><td>Averses (SH), grésil</td><td>CU, TCU, CB : air instable</td></tr>
<tr><td>Grêle (GR, ≥ 5 mm)</td><td>CB uniquement, forts courants ascendants</td></tr>
<tr><td>Pluie verglaçante (FZRA)</td><td>Pluie traversant une couche froide sous une inversion (avant un front chaud)</td></tr>
<tr><td>Granules de glace (PL)</td><td>Pluie regelée en traversant une couche froide épaisse</td></tr>
<tr><td>Virga</td><td>Précipitation qui s'évapore avant le sol (peut signaler une microrafale)</td></tr></tbody></table></div>
${exam(`<ul><li>Air stable : stratiformes, précipitations continues ; instable : cumuliformes, averses.</li><li>Grêle : seulement les CB.</li><li>Pluie verglaçante : inversion, air chaud au-dessus d'une couche sous 0 °C.</li></ul>`)}
${quiz(
  q("Quel nuage donne de la bruine ?", "Le stratus (air stable, gouttelettes fines, faibles courants verticaux)."),
  q("Pourquoi la glace croît-elle aux dépens de l'eau surfondue dans un nuage mixte ?", "La pression de vapeur saturante est plus faible au-dessus de la glace : l'air saturé pour l'eau est sursaturé pour la glace, la vapeur se dépose sur les cristaux."),
)}` },
      { id: "brouillard", title: "Brouillard, brume et visibilité", components: ["ils-ant"], layers: ["sondes", "feux"], view: "front",
        keywords: "brouillard de rayonnement advection évaporation fumée de mer orographique frontal brume sèche visibilité RVR",
        html: `<p>Brouillard (FG) : visibilité <strong>&lt; 1000 m</strong> due à des gouttelettes (ou cristaux). Brume (BR) : 1000 à 5000 m, air humide. Brume sèche (HZ) : particules sèches (poussière, fumée), visibilité ≤ 5000 m.</p>
<div class="tw"><table><thead><tr><th>Type</th><th>Formation</th><th>Dissipation</th></tr></thead><tbody>
<tr><td><strong>Rayonnement</strong></td><td>Sur terre, nuit claire, <strong>vent faible</strong> (2–8 kt), air humide ; le sol se refroidit, l'air au contact atteint le point de rosée. Fréquent en automne et hiver, dans les vallées, sous anticyclone.</td><td>Réchauffement après le lever du soleil, ou vent qui se lève ; peut se soulever en stratus bas. Ne se forme pas sur mer.</td></tr>
<tr><td><strong>Advection</strong></td><td>Air chaud et humide se déplaçant sur une surface plus froide (mer froide, sol gelé). Possible avec un vent jusqu'à 15–20 kt ; de jour comme de nuit. Ex. : Terre-Neuve (Gulf Stream sur courant du Labrador), Manche au printemps.</td><td>Changement de masse d'air ou de vent ; persistant.</td></tr>
<tr><td><strong>Évaporation</strong> (fumée de mer arctique)</td><td>Air très froid sur une eau plus chaude.</td><td>—</td></tr>
<tr><td><strong>Frontal</strong></td><td>Pluie chaude qui s'évapore dans l'air froid sous un front chaud.</td><td>Passage du front.</td></tr>
<tr><td><strong>Orographique</strong> (de pente)</td><td>Air humide stable soulevé le long d'une pente jusqu'à saturation.</td><td>Changement de vent.</td></tr></tbody></table></div>
<p><strong>Brouillard givrant</strong> (FZFG) : gouttelettes surfondues sous 0 °C ; il dépose du givre sur l'avion au sol.</p>
<h2>Visibilité</h2>
<ul><li><strong>Visibilité météorologique</strong> : distance à laquelle un objet noir est reconnu de jour (ou une lumière de 1000 cd de nuit) ; METAR : visibilité dominante.</li>
<li><strong>RVR</strong> : distance sur laquelle le pilote sur l'axe voit le balisage ou les marques de la piste ; mesurée par transmissomètres ou diffusomètres. Communiquée quand la visibilité ou la RVR est inférieure à 1500 m.</li>
<li>Visibilité oblique (avion en approche) souvent inférieure à la visibilité horizontale au sol dans le brouillard mince ou sous une inversion.</li></ul>
${exam(`<ul><li>Rayonnement : terre, nuit claire, vent faible, humidité ; jamais sur mer.</li><li>Advection : air chaud et humide sur surface froide, persiste avec du vent.</li><li>FG &lt; 1000 m ; BR 1000–5000 m.</li></ul>`)}
${quiz(
  q("Nuit claire, vent 20 kt, air humide : brouillard de rayonnement probable ?", "Non : le vent trop fort mélange la couche et forme plutôt du stratus bas."),
  q("Pourquoi le brouillard d'advection peut-il persister toute la journée ?", "Il dépend de la surface froide, pas du rayonnement : le soleil ne le dissipe pas tant que l'air chaud et humide continue d'arriver."),
)}` },
    ] },
    { id: "systemes", title: "Masses d'air, fronts et systèmes de pression", topics: [
      { id: "fronts", title: "Masses d'air et fronts", parts: ["wing-*"], components: ["wxr"], layers: ["sondes"], view: "overview",
        keywords: "masse d'air polaire maritime tropical continental front chaud front froid occlusion secteur chaud dépression du front polaire",
        html: `<h2>Masses d'air (Europe)</h2>
<div class="tw"><table><thead><tr><th>Masse</th><th>Origine</th><th>Temps typique</th></tr></thead><tbody>
<tr><td>Arctique (A)</td><td>Pôle Nord, glace</td><td>Très froide ; averses de neige sur mer</td></tr>
<tr><td>Polaire maritime (Pm)</td><td>Atlantique Nord</td><td>Froide et humide, chauffée par le bas : <strong>instable</strong>, CU/CB, averses, bonne visibilité</td></tr>
<tr><td>Polaire continentale (Pc)</td><td>Sibérie, Scandinavie (hiver)</td><td>Très froide et sèche, ciel clair ; neige si elle traverse la mer</td></tr>
<tr><td>Tropicale maritime (Tm)</td><td>Açores</td><td>Douce et humide, refroidie par le bas : <strong>stable</strong>, ST, bruine, brouillard d'advection</td></tr>
<tr><td>Tropicale continentale (Tc)</td><td>Afrique du Nord</td><td>Chaude et sèche, brume sèche, poussière</td></tr></tbody></table></div>
<p>Une masse d'air plus froide que la surface sur laquelle elle passe devient instable ; plus chaude, elle devient stable.</p>
<h2>Front chaud</h2>
<p>L'air chaud remplace l'air froid en glissant sur lui ; pente très faible (≈ <strong>1/150</strong>). Séquence vue en approche : <strong>CI → CS (halo) → AS → NS</strong>, base qui s'abaisse ; précipitations continues sur 200–300 km avant le front au sol ; pluie verglaçante possible sous l'inversion en hiver ; brouillard frontal ; visibilité médiocre.</p>
<p>Au passage (hémisphère Nord) : le vent <strong>tourne à droite</strong>, la température et le point de rosée <strong>montent</strong>, la pression cesse de baisser.</p>
<h2>Secteur chaud</h2><p>Air Tm : ST, SC, bruine, brouillard possible, visibilité médiocre ; vent constant, pression stable ou en légère baisse.</p>
<h2>Front froid</h2>
<p>L'air froid repousse l'air chaud en s'enfonçant dessous ; pente plus forte (≈ <strong>1/50 à 1/80</strong>), zone nuageuse étroite : <strong>CB, TCU</strong>, averses fortes, orages, grains, cisaillement. Au passage : vent qui tourne à droite brusquement avec rafales, <strong>chute</strong> de température et de point de rosée, <strong>hausse</strong> de pression, visibilité qui s'améliore. Derrière : air polaire instable, averses éparses. Une ligne de grains peut précéder le front de 50 à 300 km.</p>
<h2>Occlusion</h2><p>Le front froid, plus rapide, rattrape le front chaud et soulève le secteur chaud. <strong>Occlusion à caractère froid</strong> : l'air arrière est plus froid que l'air avant (fréquent en été en Europe) ; <strong>à caractère chaud</strong> : l'inverse (fréquent en hiver, air continental froid en avant). Temps combinant les deux fronts, CB parfois noyés dans la masse nuageuse.</p>
<h2>Vie d'une dépression du front polaire</h2><ol><li>Ondulation sur le front polaire stationnaire ;</li><li>dépression jeune avec secteur chaud ;</li><li>occlusion progressive depuis le centre ;</li><li>comblement (frontolyse). Durée typique 4 à 7 jours ; des familles de 3–4 dépressions se succèdent.</li></ol>
<p>Une dépression frontale se déplace dans la direction des isobares du secteur chaud. Le front froid avance à peu près à la composante du vent géostrophique perpendiculaire au front ; le front chaud, à environ 2/3 de cette composante : d'où l'occlusion.</p>
${a350(`<p>En croisière, le front se manifeste surtout par le changement de vent et de température (ISA, consommation) ; en approche, par le cisaillement et la visibilité : le radar météo et les alertes de cisaillement sont alors utilisés.</p>`)}
${exam(`<ul><li>Front chaud : CI, CS, AS, NS ; pente 1/150 ; pluie continue avant.</li><li>Front froid : CB, averses, pente 1/50–1/80 ; après : T et Td baissent, P monte, visibilité meilleure.</li><li>Les deux : le vent veer au passage (HN).</li></ul>`)}
${quiz(
  q("Vous observez un halo autour du soleil et des nuages qui s'épaississent par l'ouest. Que prévoir ?", "L'approche d'un front chaud : AS puis NS, pluie continue dans les 12 à 24 h, plafonds bas."),
  q("Au passage d'un front froid au sol, comment évoluent pression et visibilité ?", "La pression remonte franchement, la visibilité s'améliore dans l'air polaire derrière (hors averses)."),
)}` },
      { id: "pression", title: "Anticyclones, dépressions et autres systèmes", view: "top",
        keywords: "anticyclone subsidence inversion anticyclone de blocage dépression thermique dorsale thalweg marais barométrique col dépression secondaire",
        html: `<h2>Anticyclones</h2>
<ul><li><strong>Subsidence</strong> : l'air descend et se réchauffe par compression : <strong>inversion de subsidence</strong>, nuages peu nombreux, vent faible, divergence au sol.</li>
<li>Été : beau temps, brume sèche sous l'inversion, possibles orages isolés en fin de journée sur relief. Hiver : brouillard de rayonnement, stratus persistant sous l'inversion (« grisaille anticyclonique »).</li>
<li><strong>Anticyclone chaud</strong> (subtropical, Açores) : chaud sur toute l'épaisseur, s'étend en altitude ; <strong>anticyclone de blocage</strong> quasi stationnaire aux latitudes moyennes, qui dévie les dépressions pendant plusieurs jours.</li>
<li><strong>Anticyclone froid</strong> (thermique, Sibérie en hiver) : peu épais, remplacé par une dépression en altitude.</li></ul>
<h2>Dépressions</h2>
<ul><li><strong>Convergence</strong> au sol et ascendance : nuages, précipitations, vents plus forts.</li>
<li><strong>Dépression frontale</strong> : voir fronts.</li>
<li><strong>Dépression thermique</strong> : chauffage intense du sol en été (Péninsule ibérique, désert) ; peu épaisse, averses et orages en fin de journée.</li>
<li><strong>Dépression orographique</strong> : sous le vent d'une chaîne (golfe de Gênes avec le mistral).</li>
<li><strong>Dépression polaire</strong> : air arctique sur mer plus chaude en hiver ; petite, intense, averses de neige.</li>
<li><strong>Dépression secondaire</strong> : sur le front froid d'une dépression principale, tourne autour d'elle (sens anti-horaire dans l'hémisphère Nord) et peut se creuser rapidement.</li></ul>
<h2>Autres formes</h2>
<div class="tw"><table><tbody>
<tr><td><strong>Dorsale</strong> (crête)</td><td>Extension d'un anticyclone : temps semblable, beau mais transitoire</td></tr>
<tr><td><strong>Thalweg</strong> (creux)</td><td>Extension d'une dépression, isobares en V : convergence, instabilité, averses</td></tr>
<tr><td><strong>Col</strong></td><td>Entre deux anticyclones et deux dépressions : vent faible, brouillard en hiver, orages en été</td></tr>
<tr><td><strong>Marais barométrique</strong></td><td>Pression uniforme, vent faible et variable : orages d'été</td></tr></tbody></table></div>
<p>Tendance de pression : une baisse marquée annonce une dégradation ; une hausse régulière, une amélioration. Isobares serrées = vent fort.</p>
${exam(`<ul><li>Anticyclone : subsidence, inversion, brume, brouillard en hiver.</li><li>Dépression : convergence et ascendance.</li><li>Thalweg : temps instable ; dorsale : temps calme.</li></ul>`)}
${quiz(
  q("Pourquoi un anticyclone d'hiver peut-il donner plusieurs jours de plafond bas ?", "L'inversion de subsidence piège l'humidité dans la basse couche : le stratus s'y forme et ne peut ni monter ni se dissiper par convection."),
)}` },
      { id: "climatologie", title: "Climatologie et cyclones tropicaux", view: "overview",
        keywords: "ZCIT pot au noir alizés anticyclones subtropicaux mousson cyclone tropical ouragan typhon œil 26 °C saisons",
        html: `<h2>Circulation générale</h2>
<ul><li><strong>ZCIT</strong> (zone de convergence intertropicale, « pot au noir ») : convergence des alizés près de l'équateur thermique ; CB, fortes averses, orages, surtout l'après-midi sur terre. Elle suit le soleil avec un retard d'environ 1–2 mois et se déplace davantage sur les continents (jusqu'à ≈ 20°N en Afrique de l'Ouest, 25–30°N sur l'Inde en juillet ; vers 15°S en janvier sur l'Afrique australe et l'Australie).</li>
<li><strong>Alizés</strong> : nord-est dans l'hémisphère Nord, sud-est au Sud ; air stable en altitude (inversion d'alizé), CU de beau temps.</li>
<li><strong>Anticyclones subtropicaux</strong> (≈ 30°, « latitudes des chevaux ») : subsidence, déserts.</li>
<li><strong>Vents d'ouest</strong> des latitudes moyennes (40–60°), forts dans l'hémisphère Sud (« quarantièmes rugissants ») ; zone des dépressions du front polaire.</li></ul>
<h2>Moussons</h2>
<p>Inversion saisonnière du vent due au contraste terre/mer et au déplacement de la ZCIT. Inde : <strong>mousson de sud-ouest</strong> de juin à septembre (pluies abondantes, orages, visibilité réduite) ; <strong>mousson de nord-est</strong> sèche de décembre à février. Afrique de l'Ouest : mousson humide de sud-ouest en été, harmattan sec en hiver.</p>
<h2>Climats</h2><p>Équatorial (pluies toute l'année), tropical à saisons sèche et humide (savane), désertique (subsidence, grandes amplitudes diurnes), méditerranéen (étés secs et chauds, hivers doux et humides), tempéré océanique (dépressions toute l'année), continental, polaire.</p>
<h2>Cyclones tropicaux</h2>
<p>Conditions de formation : mer à au moins <strong>26–27 °C</strong> sur une grande épaisseur, air humide et instable, latitude d'au moins <strong>5°</strong> (Coriolis non nulle), faible cisaillement du vent en altitude, perturbation initiale (onde d'est). L'énergie provient de la <strong>chaleur latente</strong> de condensation ; le cyclone s'affaiblit sur terre ou sur mer froide.</p>
<div class="tw"><table><thead><tr><th>Stade</th><th>Vent moyen</th></tr></thead><tbody>
<tr><td>Dépression tropicale</td><td>≤ 33 kt</td></tr><tr><td>Tempête tropicale</td><td>34–47 kt</td></tr><tr><td>Tempête tropicale sévère</td><td>48–63 kt</td></tr><tr><td>Ouragan / typhon / cyclone</td><td>≥ 64 kt</td></tr></tbody></table></div>
<ul><li>Structure : <strong>œil</strong> calme et dégagé (quelques dizaines de km), <strong>mur de l'œil</strong> où les vents et les pluies sont les plus violents, bandes spiralées ; diamètre total de plusieurs centaines de km.</li>
<li>Trajectoire typique : vers l'ouest dans les alizés, puis <strong>courbure vers le pôle et l'est</strong> (« recourbure ») en atteignant les vents d'ouest.</li>
<li>Saisons et régions : Atlantique Nord et Caraïbes (ouragans, juin–novembre, maximum août–octobre), Pacifique Nord-Ouest (typhons, toute l'année, maximum juillet–octobre), golfe du Bengale et mer d'Arabie (mai–juin et octobre–novembre), sud de l'océan Indien et Australie (décembre–avril). Quasiment aucun cyclone dans l'Atlantique Sud ni le Pacifique Sud-Est (eau trop froide).</li></ul>
${exam(`<ul><li>Cyclone : mer ≥ 26–27 °C, lat ≥ 5°, faible cisaillement ; ≥ 64 kt = ouragan.</li><li>ZCIT : plus de déplacement sur les continents ; suit le soleil avec retard.</li><li>Mousson indienne SW en été.</li></ul>`)}
${quiz(
  q("Pourquoi aucun cyclone ne se forme-t-il sur l'équateur ?", "La force de Coriolis y est nulle : aucune rotation ne peut s'organiser."),
  q("Vol Dakar–Rio en juillet : où rencontrer la ZCIT ?", "Au nord de l'équateur, vers 5–10°N sur l'Atlantique (près de Dakar en été), avec des CB à contourner."),
)}` },
    ] },
    { id: "phenomenes", title: "Phénomènes dangereux", topics: [
      { id: "givrage", title: "Givrage en vol", components: ["ice-det", "wai-valve", "eai-valve", "piccolo"], layers: ["antigivrage"], view: "wing",
        keywords: "eau surfondue givre blanc transparent mixte gelée blanche verglas 0 -40 SLD cristaux de glace intensité",
        html: `<p>Le givrage survient quand des gouttelettes d'<strong>eau surfondue</strong> (liquides sous 0 °C) gèlent au contact de l'avion. Plage la plus favorable : <strong>0 à −15 °C</strong> ; possible jusqu'à −40 °C dans les nuages convectifs ; rare en dessous (les gouttelettes gèlent spontanément).</p>
<h2>Facteurs</h2><ul><li>Contenu en eau liquide et <strong>taille des gouttes</strong> (grosses gouttes = givrage plus rapide et plus étendu vers l'arrière) ;</li><li>température de l'air et de la cellule (une cellule froide qui descend d'altitude peut givrer même au-dessus de 0 °C) ;</li><li>vitesse (l'échauffement cinétique limite le givrage à grande vitesse), forme du profil (bords d'attaque fins = captation plus efficace : sondes, empennage).</li></ul>
<h2>Types de dépôt</h2>
<div class="tw"><table><tbody>
<tr><td><strong>Givre transparent</strong> (clear ice, verglas)</td><td>Grosses gouttes, températures 0 à −10 °C, congélation lente : la gouttelette s'étale avant de geler. Glace dense, lisse, adhérente, forme des « cornes » : le plus dangereux. CU, CB, NS, pluie verglaçante.</td></tr>
<tr><td><strong>Givre blanc</strong> (rime)</td><td>Petites gouttes, températures plus basses : congélation instantanée avec de l'air piégé. Glace opaque, friable, sur le bord d'attaque. ST, SC.</td></tr>
<tr><td><strong>Givre mixte</strong></td><td>Mélange des deux, fréquent dans les nuages mixtes.</td></tr>
<tr><td><strong>Gelée blanche</strong> (hoar frost)</td><td>Déposition directe de vapeur sur une cellule froide (descente rapide dans un air humide, nuit au sol) ; mince, mais doit être enlevée avant le décollage.</td></tr></tbody></table></div>
<h2>Par type de nuage</h2>
<ul><li>CU/CB : givrage modéré à sévère, transparent ; risque maximal dans la partie haute des cellules en développement.</li>
<li>NS, AS épais : givrage étendu horizontalement, surtout près de 0 °C.</li>
<li>ST, SC : givrage léger à modéré, plutôt blanc.</li>
<li>CI : cristaux, pas de givrage cellule.</li>
<li><strong>Pluie verglaçante</strong> sous un front chaud ou une inversion : givrage transparent très rapide hors nuage ; sortir en montant dans la couche chaude ou en quittant la zone.</li>
<li><strong>Grosses gouttes surfondues (SLD)</strong> : gèlent au-delà des surfaces protégées.</li>
<li><strong>Cristaux de glace à haute concentration</strong> (près des systèmes convectifs) : pas de givrage visible sur le pare-brise mais accumulation dans les moteurs (perte de poussée) et les sondes (vitesse incohérente). Pluie apparente sur le pare-brise à basse température, échos faibles au radar.</li></ul>
<h2>Intensité</h2><p>Légère : pas de problème tant que le système est utilisé ; modérée : accumulation rapide, changement de cap ou de niveau souhaitable ; sévère : dégivrage insuffisant, changement immédiat de cap ou de niveau.</p>
${exam(`<p>Le givre réduit C<sub>L max</sub> et l'incidence de décrochage, augmente la traînée et la masse : Vs augmente et l'alarme de décrochage peut se déclencher trop tard. Danger maximal : givre transparent, grosses gouttes, 0 à −10 °C.</p>`)}
${a350(`<p>Détecteurs de givre, antigivrage des becs et des entrées d'air moteur par air chaud ; les sondes sont chauffées électriquement.</p>`)}
${quiz(
  q("Pourquoi le givre transparent est-il plus dangereux que le givre blanc ?", "Il est dense, adhérent, s'étend vers l'arrière du bord d'attaque et forme des cornes qui déforment le profil ; difficile à éliminer."),
  q("Pluie verglaçante avant un front chaud en hiver : pourquoi monter peut-il aider ?", "Au-dessus de l'inversion, l'air est au-dessus de 0 °C : la pluie y est liquide et ne gèle pas sur la cellule."),
)}` },
      { id: "orages", title: "Orages, cisaillement et radar météo", components: ["wxr", "aess"], layers: ["sondes"], view: "front",
        keywords: "cumulonimbus stades microrafale cisaillement grêle foudre ligne de grains radar réflectivité tilt windshear évitement",
        html: `<h2>Conditions et stades</h2>
<p>Un orage exige : une <strong>instabilité</strong> (conditionnelle) sur une grande épaisseur, une forte <strong>humidité</strong> et un <strong>déclenchement</strong> (convection, relief, front, convergence).</p>
<ol><li><strong>Stade cumulus</strong> (≈ 15–20 min) : uniquement des courants ascendants, gouttelettes en croissance, pas de précipitation au sol.</li>
<li><strong>Stade de maturité</strong> (≈ 15–30 min) : débute avec les précipitations au sol ; courants ascendants et descendants côte à côte ; grêle, foudre, turbulence, front de rafales ; danger maximal.</li>
<li><strong>Stade de dissipation</strong> (30 min à quelques heures) : courants descendants dominants, enclume étalée ; pluie qui diminue ; givrage et turbulence encore possibles.</li></ol>
<h2>Types</h2><ul><li><strong>Orage de masse d'air</strong> (convection thermique) : cellules isolées, après-midi sur terre en été, nuit sur mer.</li>
<li><strong>Multicellulaire</strong> et <strong>supercellule</strong> (cellule tournante, longue durée, grêle et tornades).</li>
<li><strong>Orages frontaux</strong> : sur front froid, en ligne et violents ; sur front chaud, noyés (embedded) dans les nuages stratiformes, invisibles à l'œil.</li>
<li><strong>Ligne de grains</strong> : ligne d'orages actifs, souvent en avant d'un front froid.</li></ul>
<h2>Dangers</h2>
<ul><li>Turbulence sévère jusqu'à plusieurs milliers de pieds au-dessus et autour des sommets ; <strong>grêle</strong> parfois jusqu'à plusieurs NM sous l'enclume, même hors échos ;</li>
<li>givrage sévère ; foudre (dommages limités sur un avion composite protégé, éblouissement) ;</li>
<li><strong>front de rafales</strong> devant l'orage (jusqu'à 10–20 NM), cisaillement ;</li>
<li><strong>microrafale</strong> : courant descendant de moins de 4 km de diamètre, quelques minutes, descendant jusqu'à ≈ 6000 ft/min ; à l'approche : vent de face accru (l'avion passe au-dessus du plan), puis courant descendant, puis <strong>vent arrière</strong> (chute de vitesse, perte de portance) : configuration la plus dangereuse ; macrorafale si plus de 4 km.</li></ul>
<h2>Cisaillement</h2>
<p>Augmentation de vent de face : vitesse indiquée et portance augmentent, l'avion monte au-dessus du plan. Augmentation de vent arrière ou diminution de vent de face : vitesse et portance diminuent, l'avion passe sous le plan : danger près du sol. Manœuvre de sortie : <strong>poussée maximale</strong>, assiette de référence (ou suivre l'ordre de guidage), configuration inchangée, ne pas chercher la vitesse.</p>
<h2>Radar météo</h2>
<ul><li>Il voit l'<strong>eau liquide</strong> : la grêle sèche, la neige et les cristaux réfléchissent peu ; la CAT n'apparaît pas.</li>
<li>Couleurs : vert faible, jaune modéré, rouge fort, magenta très fort (ou turbulence détectée par effet Doppler dans les précipitations).</li>
<li><strong>Tilt</strong> : inclinaison de l'antenne pour explorer la cellule au niveau utile ; partie la plus réfléchissante d'un CB vers le niveau de l'isotherme 0 °C et dessous. <strong>Atténuation</strong> : une forte pluie peut masquer ce qui est derrière (ombre radar) ; échos en crochet, à bords très nets ou de forme changeante : turbulence sévère.</li>
<li>Évitement (consignes usuelles d'exploitants) : contourner les échos forts d'au moins <strong>20 NM</strong> en croisière (10 NM à basse altitude), de préférence du côté <strong>au vent</strong> ; ne jamais passer sous l'enclume ; survoler un sommet seulement avec une marge verticale importante (≥ 5000 ft) ; ne pas pénétrer entre deux cellules distantes de moins de 40 NM.</li></ul>
${a350(`<p>Le radar météo de l'A350 explore automatiquement plusieurs inclinaisons et affiche les cellules dans le plan de vol, avec la détection prédictive du cisaillement à basse altitude ; la détection réactive est assurée par les calculateurs de commandes de vol.</p>`)}
${exam(`<ul><li>Stades : cumulus (ascendants), maturité (précipitations, ascendants + descendants), dissipation (descendants).</li><li>Microrafale &lt; 4 km, vent de face puis vent arrière.</li><li>Radar : eau liquide seulement ; contourner au vent.</li></ul>`)}
${quiz(
  q("Qu'est-ce qui marque le début du stade de maturité d'un orage ?", "L'arrivée des précipitations au sol, entraînant les courants descendants."),
  q("En approche, la vitesse augmente brutalement de 15 kt et l'avion passe au-dessus du plan, près d'un orage. Que craindre ensuite ?", "Une microrafale : après le vent de face viennent le courant descendant et le vent arrière, avec perte de vitesse. Se préparer à la manœuvre de sortie de cisaillement."),
  q("Pourquoi contourner un orage du côté au vent ?", "Sous le vent, l'enclume étale grêle et turbulence loin de la cellule."),
)}` },
      { id: "turbulence", title: "Turbulence, cendres volcaniques et autres dangers", parts: ["wing-*"], components: ["pitot"], layers: ["sondes"], view: "overview",
        keywords: "turbulence mécanique thermique sillage cendres volcaniques tempête de sable visibilité soufre feu de Saint-Elme",
        html: `<h2>Origines de la turbulence</h2>
<ul><li><strong>Mécanique</strong> : frottement du vent sur le relief et les obstacles ; croît avec la vitesse du vent et la rugosité ; sous le vent des bâtiments et des collines.</li>
<li><strong>Thermique</strong> (convective) : ascendances par fort chauffage, sous les cumulus et dans les CB.</li>
<li><strong>Cisaillement</strong> : CAT, inversion, fronts.</li>
<li><strong>Ondes de relief</strong> et rotor.</li>
<li><strong>Sillage</strong> d'un autre avion (voir mécanique du vol).</li></ul>
<h2>Cendres volcaniques</h2>
<ul><li>Invisibles au radar ; peuvent s'étendre sur des milliers de km et monter au-delà de FL400.</li>
<li>Indices : odeur âcre de soufre, fumée dans le cockpit, <strong>feu de Saint-Elme</strong>, lueur dans les entrées d'air moteur, augmentation de la température des gaz, vitesse incohérente.</li>
<li>Effets : fusion de la cendre dans les turbines (extinction), abrasion du pare-brise, sondes bouchées.</li>
<li>Conduite : demi-tour (en général 180°, descendant), poussée réduite si possible (la cendre fond moins à basse température de turbine), antigivrage et prélèvements d'air au maximum pour augmenter la marge de pompage, masques à oxygène, compte rendu (AIREP spécial). Informations : SIGMET VA, VAAC (centres d'avis de cendres).</li></ul>
<h2>Autres phénomènes</h2>
<ul><li>Tempêtes de sable et de poussière (SS, DS), chasse-sable (BLSA) : visibilité de quelques centaines de m ; altitude jusqu'à plusieurs milliers de ft (harmattan).</li>
<li>Tornades et trombes : liées aux supercellules ; à éviter largement.</li>
<li>Foudre : surtout entre −5 et +5 °C, dans ou près des CB, parfois déclenchée par l'avion lui-même dans un nuage chargé.</li></ul>
${exam(`<ul><li>Cendres : pas d'écho radar ; demi-tour, réduire la poussée, compte rendu.</li><li>Turbulence mécanique : vent fort + relief.</li></ul>`)}
${quiz(
  q("Pourquoi réduire la poussée dans un nuage de cendres ?", "La cendre fond au-dessus d'environ 1100 °C et se dépose vitrifiée sur les aubes de turbine ; une température de turbine plus basse limite ce dépôt."),
)}` },
    ] },
    { id: "information", title: "Information météorologique", topics: [
      { id: "metar-taf", title: "METAR, TAF, SIGMET et cartes", components: ["wxr", "satcom"], layers: ["sondes"], view: "cockpit",
        keywords: "METAR SPECI TAF TEMPO BECMG PROB CAVOK FEW SCT BKN OVC RVR NOSIG SIGMET AIRMET carte TEMSI isohypses",
        html: `<h2>METAR</h2>
<p>Observation de routine (toutes les 30 ou 60 min) ; <strong>SPECI</strong> en cas de changement significatif. Exemple :</p>
<p><code>METAR LFPG 071030Z 24015G28KT 200V280 4000 R27L/1200U -SHRA BKN014CB OVC030 09/07 Q0998 RESN TEMPO 1500 TSRA</code></p>
<div class="tw"><table><tbody>
<tr><td>071030Z</td><td>Jour 07, 10h30 UTC</td></tr>
<tr><td>24015G28KT 200V280</td><td>Vent <strong>vrai</strong> 240°, 15 kt, rafales 28 kt ; direction variable entre 200 et 280° (variation ≥ 60°)</td></tr>
<tr><td>4000</td><td>Visibilité dominante 4000 m (9999 = 10 km ou plus)</td></tr>
<tr><td>R27L/1200U</td><td>RVR piste 27L 1200 m, tendance à la hausse (U, D, N)</td></tr>
<tr><td>-SHRA</td><td>Averses de pluie faibles</td></tr>
<tr><td>BKN014CB OVC030</td><td>5–8 octas à 1400 ft avec CB, couvert à 3000 ft (hauteurs en centaines de ft au-dessus de l'aérodrome)</td></tr>
<tr><td>09/07 Q0998</td><td>Température 9 °C, point de rosée 7 °C, QNH 998 hPa</td></tr>
<tr><td>RESN</td><td>Temps récent : neige</td></tr>
<tr><td>TEMPO 1500 TSRA</td><td>Prévision de tendance (2 h) : temporairement 1500 m dans l'orage</td></tr></tbody></table></div>
<p>Nébulosité : <strong>FEW</strong> 1–2 octas, <strong>SCT</strong> 3–4, <strong>BKN</strong> 5–7, <strong>OVC</strong> 8 ; <strong>VV</strong> visibilité verticale (ciel invisible) ; NSC : pas de nuage significatif ; NCD : aucun nuage détecté (station automatique). Le <strong>plafond</strong> est la base de la plus basse couche BKN ou OVC sous 20 000 ft.</p>
<p>Codes de temps : intensité <code>-</code> / <code>+</code>, VC (au voisinage : entre 8 et 16 km environ). Descripteurs : MI (mince), BC (bancs), PR (partiel), DR (chasse basse), BL (chasse haute), SH (averse), TS (orage), FZ (se congelant). Précipitations : DZ, RA, SN, SG, PL, GR (grêle ≥ 5 mm), GS (grésil). Obscurcissements : BR, FG, FU (fumée), VA (cendres), DU, SA, HZ. Autres : SQ (grain), FC (trombe, tornade), SS, DS, PO (tourbillons de poussière).</p>
<p><strong>CAVOK</strong> : visibilité ≥ 10 km, aucun nuage sous 5000 ft ou sous l'altitude minimale de secteur la plus élevée (la plus grande des deux), pas de CB ni de TCU, aucun phénomène significatif.</p>
<p>Tendance (TREND, 2 h) : NOSIG, BECMG, TEMPO. Cisaillement : WS R27. État de piste en fin de message selon les règles en vigueur.</p>
<h2>TAF</h2>
<p>Prévision d'aérodrome valable de <strong>9 h</strong> (TAF court) à <strong>24 ou 30 h</strong> (TAF long) ; exemple : <code>TAF LFPG 070500Z 0706/0812 23012KT 9999 SCT030 TEMPO 0712/0718 4000 SHRA BKN020CB BECMG 0720/0722 31008KT PROB30 0802/0806 0800 FG</code>.</p>
<ul><li><strong>BECMG</strong> : changement progressif durant la période (≤ 4 h, généralement 2 h), nouvel état ensuite.</li>
<li><strong>TEMPO</strong> : fluctuations temporaires de moins d'1 h chacune, couvrant au total moins de la moitié de la période.</li>
<li><strong>FM</strong> : changement rapide à partir de l'heure indiquée, tout est remplacé.</li>
<li><strong>PROB30/40</strong> : probabilité de 30 ou 40 %, seule ou avant TEMPO.</li></ul>
<h2>SIGMET et AIRMET</h2>
<p><strong>SIGMET</strong> : phénomènes en route dangereux pour tous les aéronefs : orages (OBSC, EMBD, FRQ, SQL TS), cyclone tropical (TC), turbulence sévère (SEV TURB), givrage sévère (SEV ICE), ondes orographiques sévères (SEV MTW), tempêtes de sable/poussière, cendres volcaniques (VA), nuage radioactif. Validité ≤ <strong>4 h</strong> (6 h pour cendres et cyclones). L'<strong>AIRMET</strong> couvre les phénomènes moins sévères pour les vols à basse altitude. Les pilotes contribuent par les <strong>AIREP</strong> (comptes rendus en vol), spéciaux en cas de phénomène dangereux.</p>
<h2>Cartes</h2>
<ul><li><strong>Cartes de temps significatif</strong> (TEMSI/SWC) : haute altitude (FL250–630) et moyenne altitude (FL100–450) ; fronts, CB (ISOL, OCNL, FRQ, EMBD), jets, zones de turbulence et de givrage, tropopause.</li>
<li><strong>Cartes vent et température</strong> par niveau (FL50 à FL530).</li>
<li><strong>Cartes en altitude à pression constante</strong> (850, 700, 500, 300, 250, 200 hPa) : les <strong>isohypses</strong> relient les points de même altitude de la surface isobare (en décamètres) ; le vent leur est parallèle.</li>
<li>Images satellite (visible : épaisseur des nuages, de jour ; infrarouge : température des sommets, jour et nuit) et radar au sol.</li></ul>
${exam(`<ul><li>METAR : vent vrai ; ATIS/tour : vent magnétique.</li><li>TEMPO &lt; 1 h chaque fois, &lt; ½ période ; BECMG = transition.</li><li>CAVOK : ≥ 10 km, pas de nuage sous 5000 ft ou MSA, ni CB/TCU ni phénomène.</li><li>SIGMET 4 h (6 h VA/TC).</li></ul>`)}
${quiz(
  q("Décoder : <code>VRB03KT 0300 R09/0550N FG VV001 M02/M02 Q1031</code>.", "Vent variable 3 kt, visibilité 300 m, RVR 09 550 m sans tendance, brouillard, visibilité verticale 100 ft, −2 °C / point de rosée −2 °C, QNH 1031."),
  q("Peut-on publier CAVOK avec un SCT045 sur un terrain dont l'altitude minimale de secteur est de 3000 ft ?", "Non : CAVOK exige aucun nuage sous 5000 ft (la plus grande valeur entre 5000 ft et la MSA)."),
  q("Différence entre BECMG et TEMPO ?", "BECMG : changement durable atteint pendant la période ; TEMPO : fluctuations brèves qui reviennent à l'état initial."),
)}` },
    ] },
  ],
};
