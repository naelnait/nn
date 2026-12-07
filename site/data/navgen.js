// 061 — Navigation générale
import { exam, a350, f, q, quiz } from "./_h.js";
export default {
  code: "061", id: "navgen", name: "Navigation générale",
  chapters: [
    { id: "terre", title: "La Terre, les distances et les routes", topics: [
      { id: "forme-coordonnees", title: "Forme de la Terre, coordonnées et distances", components: ["gnss-ant", "adiru"], layers: ["sondes"], view: "top",
        keywords: "ellipsoïde WGS-84 latitude longitude écart de longitude departure mille nautique conversion km ft",
        html: `<p>La Terre est un <strong>ellipsoïde aplati</strong> aux pôles : rayon équatorial ≈ 6378 km, rayon polaire ≈ 6357 km (aplatissement ≈ 1/298). La navigation aérienne utilise le système géodésique <strong>WGS-84</strong>, celui du GNSS ; une coordonnée exprimée dans un autre référentiel peut être décalée de plusieurs centaines de mètres.</p>
<h2>Coordonnées</h2>
<ul><li><strong>Latitude</strong> : angle au centre de la Terre, mesuré de 0° à 90° N ou S depuis l'équateur. Les <strong>parallèles</strong> sont des petits cercles (sauf l'équateur, grand cercle).</li>
<li><strong>Longitude</strong> : angle entre le méridien de Greenwich et le méridien du lieu, de 0° à 180° E ou W. Les <strong>méridiens</strong> sont des demi-grands cercles.</li>
<li><strong>Changement de latitude</strong> (ch.lat) et <strong>changement de longitude</strong> (ch.long) : différence entre deux points, avec le sens (N/S, E/W). Si les points sont de part et d'autre de l'équateur (ou de Greenwich), on additionne ; ch.long > 180° → prendre 360° − ch.long et inverser le sens.</li></ul>
<h2>Distances</h2>
${f("1 NM = 1 minute d'arc de grand cercle = 1852 m ≈ 6076 ft   ;   1 km ≈ 0,54 NM   ;   1 mile terrestre = 1609 m   ;   1 m ≈ 3,28 ft")}
<ul><li>Le long d'un <strong>méridien</strong> : distance (NM) = ch.lat en minutes. 1° de latitude = 60 NM partout.</li>
<li>Le long d'un <strong>parallèle</strong> : la distance est l'<strong>écart (departure)</strong>.</li></ul>
${f("Departure (NM) = ch.long (minutes) × cos(latitude)")}
<p>Exemple : de 60° N 010° W à 60° N 010° E, ch.long = 20° = 1200′, departure = 1200 × cos 60° = <strong>600 NM</strong>. Sur l'équateur la même différence de longitude vaudrait 1200 NM.</p>
<h2>Vitesse</h2><p>1 nœud (kt) = 1 NM/h. Distance = vitesse × temps ; un avion à 480 kt parcourt 8 NM par minute.</p>
${exam(`<ul><li>1° de latitude = 60 NM ; 1° de longitude = 60 × cos(lat) NM.</li><li>Les méridiens convergent : une même différence de longitude « rétrécit » vers les pôles.</li><li>Pièges classiques : conversions km/NM/ft et changement de longitude à travers l'antiméridien (180°).</li></ul>`)}
${quiz(
  q("Distance entre 45° N 030° W et 45° N 020° W en suivant le parallèle ?", "ch.long = 10° = 600′ ; departure = 600 × cos 45° ≈ 424 NM."),
  q("Changement de longitude entre 170° E et 170° W ?", "En passant par l'antiméridien : 20° vers l'Est (et non 340° vers l'Ouest)."),
  q("Combien de km valent 250 NM ?", "250 × 1,852 ≈ 463 km."),
)}` },
      { id: "orthodromie", title: "Orthodromie, loxodromie et convergence", components: ["fms", "adiru"], layers: ["sondes"], view: "top",
        keywords: "grand cercle orthodromie loxodromie convergence des méridiens angle de conversion route initiale finale mille nautique",
        html: `<ul><li><strong>Grand cercle</strong> : intersection de la Terre avec un plan passant par son centre. L'<strong>orthodromie</strong> (arc de grand cercle) est le plus court chemin entre deux points ; elle coupe les méridiens sous des angles qui varient : la route vraie change en permanence (sauf le long d'un méridien ou de l'équateur).</li>
<li><strong>Loxodromie</strong> (rhumb line) : ligne qui coupe tous les méridiens sous le <strong>même angle</strong> ; route vraie constante, plus facile à suivre mais plus longue. Elle spirale vers le pôle.</li>
<li>Les deux se confondent le long d'un méridien et sur l'équateur ; ailleurs l'écart est d'autant plus grand que la latitude et la différence de longitude sont élevées.</li></ul>
<h2>Convergence et angle de conversion</h2>
${f("Convergence (terrestre) = ch.long × sin(latitude moyenne)      Angle de conversion = ½ convergence")}
<p>La <strong>convergence</strong> est l'angle entre deux méridiens à une latitude donnée ; c'est aussi la différence entre la route orthodromique initiale et la route orthodromique finale. La loxodromie a une route constante, égale à la moyenne des deux :</p>
${f("Route loxodromique = route ortho initiale ± angle de conversion   ;   route ortho finale = route ortho initiale ± convergence")}
<p>Dans l'<strong>hémisphère nord</strong>, l'orthodromie est toujours du <strong>côté du pôle</strong> par rapport à la loxodromie. Exemple : vol vers l'Est de 50° N 020° W à 50° N 020° E. ch.long = 40°, convergence = 40 × sin 50° ≈ 30,6°, angle de conversion ≈ 15,3°. Route loxodromique 090° ; route orthodromique initiale ≈ 074,7° (vers le pôle), finale ≈ 105,3°.</p>
<p>Le FMS vole des segments orthodromiques entre les points du plan de vol : c'est pourquoi les vols Europe–Amérique du Nord remontent vers les hautes latitudes et que la route affichée évolue le long d'un long segment.</p>
${exam(`<ul><li>Hémisphère nord : orthodromie du côté du pôle ; hémisphère sud : du côté du pôle sud.</li><li>Route initiale ortho + convergence = route finale ortho (sens selon l'hémisphère et la direction).</li><li>Formule de convergence avec sin(latitude moyenne) : exacte pour la Terre, approchée pour la carte (voir projections).</li></ul>`)}
${quiz(
  q("Vol vers l'Ouest dans l'hémisphère nord, route loxodromique 270°, angle de conversion 6°. Route orthodromique initiale ?", "L'orthodromie est côté pôle (nord) : la route initiale est plus au nord, soit 276° ; la route finale sera 264°."),
  q("Pourquoi la loxodromie est-elle plus longue ?", "Elle garde un angle constant avec des méridiens qui convergent : elle s'éloigne du plus court chemin, qui « coupe » vers le pôle."),
)}` },
      { id: "directions", title: "Directions : nord vrai, magnétique, compas", components: ["compass", "adiru"], layers: ["sondes"], view: "cockpit",
        keywords: "cap vrai magnétique compas déclinaison variation déviation isogone agone TVMDC",
        html: `<p>Trois références de nord coexistent : le <strong>nord vrai</strong> (méridien géographique), le <strong>nord magnétique</strong> (direction de la composante horizontale du champ terrestre) et le <strong>nord compas</strong> (ce qu'indique un compas installé dans l'avion).</p>
<ul><li><strong>Déclinaison</strong> (variation, VAR) : angle entre nord vrai et nord magnétique, Est ou Ouest. Elle varie avec le lieu et lentement avec le temps (cartes datées, variation annuelle).</li>
<li><strong>Déviation</strong> (DEV) : angle entre nord magnétique et nord compas, due aux masses ferromagnétiques et aux champs électriques de l'avion ; elle dépend du cap (carte de déviation).</li></ul>
${f("Vrai → (VAR) → Magnétique → (DEV) → Compas      Est = soustraire, Ouest = ajouter (du vrai vers le compas)")}
<p>Moyen mnémotechnique : « variation West, magnetic best ; variation East, magnetic least » : avec une déclinaison Ouest, le cap magnétique est plus grand que le cap vrai.</p>
<p>Exemple : route vraie 100°, VAR 8° W → route magnétique 108° ; déviation 2° E → cap compas 106°.</p>
<ul><li><strong>Isogones</strong> : lignes d'égale déclinaison ; <strong>agone</strong> : déclinaison nulle.</li><li>Les routes de navigation, pistes et radiales VOR sont publiées en magnétique ; les vents météo d'altitude en vrai, les vents donnés par la tour en magnétique.</li><li>Près des pôles magnétiques, la composante horizontale est trop faible et la déclinaison varie très vite : on navigue en <strong>cap vrai</strong> (ou en grille).</li></ul>
${a350(`<p>Les ADIRU calculent le cap vrai ; le cap magnétique est obtenu par une table de déclinaison mémorisée. L'équipage peut sélectionner la référence TRUE (zones polaires).</p>`)}
${quiz(
  q("Cap vrai 250°, déclinaison 5° E, déviation 3° W. Cap compas ?", "Magnétique = 250 − 5 = 245° ; compas = 245 + 3 = 248°."),
  q("Le vent de surface annoncé par la tour est-il vrai ou magnétique ?", "Magnétique (pour être comparé directement au QFU de la piste). Les vents des METAR/TAF et des cartes sont en vrai."),
)}` },
      { id: "temps", title: "Temps, fuseaux, lever et coucher du soleil", parts: ["cockpit"], view: "cockpit",
        keywords: "UTC heure locale moyenne LMT heure légale 15° par heure ligne de changement de date crépuscule civil saisons déclinaison solaire",
        html: `<h2>Arc et temps</h2>
${f("360° = 24 h   →   15° = 1 h   ;   1° = 4 min   ;   1′ = 4 s")}
<ul><li><strong>UTC</strong> : temps universel coordonné, référence de l'aviation (plans de vol, METAR, NOTAM).</li>
<li><strong>Heure locale moyenne (LMT)</strong> : liée au méridien du lieu. LMT = UTC + longitude Est (convertie en temps) ; − longitude Ouest.</li>
<li><strong>Heure légale (standard time)</strong> : heure du fuseau choisie par l'État (publiée dans l'AIP / tables), éventuellement avec heure d'été.</li>
<li><strong>Ligne de changement de date</strong> (≈ 180°) : en la franchissant vers l'Ouest on ajoute un jour, vers l'Est on retranche un jour.</li></ul>
<p>Exemple : 1000 UTC à 045° E → LMT = 1000 + 3 h 00 = 1300 LMT. À 075° W → 1000 − 5 h 00 = 0500 LMT.</p>
<h2>Soleil, saisons et crépuscules</h2>
<ul><li>L'axe terrestre est incliné de 23,44° : la <strong>déclinaison</strong> du soleil varie de +23,44° (solstice de juin) à −23,44° (solstice de décembre), 0° aux équinoxes (≈ 20 mars, ≈ 23 septembre).</li>
<li><strong>Lever / coucher</strong> : bord supérieur du soleil sur l'horizon. Les tables les donnent en LMT ; à date et latitude données, l'heure LMT est la même quelle que soit la longitude. Il faut ensuite convertir en UTC.</li>
<li><strong>Crépuscule civil</strong> : jusqu'à ce que le centre du soleil soit 6° sous l'horizon (nautique 12°, astronomique 18°). Sa durée augmente avec la latitude et est maximale en été. La « nuit » aéronautique est souvent définie à partir de la fin du crépuscule civil du soir jusqu'au début de celui du matin.</li>
<li>Au-delà du cercle polaire (66,56°), soleil de minuit en été et nuit polaire en hiver.</li></ul>
${exam(`<ul><li>Longitude Est : heure locale en avance sur UTC (UTC + longitude) ; Ouest : en retard (UTC − longitude).</li><li>Les tables de lever/coucher sont en LMT : toujours convertir la longitude en temps.</li><li>Vol de nuit, réglementations FTL et éclairage : basés sur le crépuscule civil.</li></ul>`)}
${quiz(
  q("Coucher du soleil 1842 LMT à 52° N 004° E. Heure UTC ?", "004° E = 16 min ; UTC = LMT − 16 min = 1826 UTC."),
  q("On franchit la ligne de changement de date en volant vers l'Est. Que devient la date locale ?", "On retranche un jour (vers l'Ouest, on en ajoute un). L'heure UTC, elle, ne change pas."),
)}` },
    ] },
    { id: "magnetisme", title: "Magnétisme terrestre et compas", topics: [
      { id: "champ", title: "Champ magnétique terrestre et compas à lecture directe", components: ["compass"], layers: ["sondes"], view: "cockpit",
        keywords: "inclinaison composante horizontale verticale pôles magnétiques compas erreurs d'accélération de virage ANDS UNOS",
        html: `<p>Le champ terrestre ressemble à celui d'un aimant incliné par rapport à l'axe de rotation ; les pôles magnétiques ne coïncident pas avec les pôles géographiques et se déplacent.</p>
<ul><li><strong>Inclinaison (dip)</strong> : angle du champ avec l'horizontale ; 0° à l'équateur magnétique, 90° aux pôles magnétiques.</li>
<li>Composante <strong>horizontale</strong> H = T·cos(dip) : c'est elle qui oriente l'aiguille. Composante <strong>verticale</strong> Z = T·sin(dip) : elle incline l'aiguille et crée les erreurs.</li>
<li>Près des pôles magnétiques, H devient trop faible : le compas magnétique est inutilisable (zone de quelques centaines à un millier de NM selon la précision voulue).</li></ul>
<h2>Erreurs du compas à lecture directe (hémisphère nord)</h2>
<div class="tw"><table><thead><tr><th>Erreur</th><th>Maximale sur</th><th>Effet (hémisphère nord)</th></tr></thead><tbody>
<tr><td>Accélération / décélération</td><td>Caps Est et Ouest</td><td>Accélération → indique un virage vers le <strong>nord</strong> ; décélération → vers le sud (ANDS : Accelerate North, Decelerate South)</td></tr>
<tr><td>Virage</td><td>Caps Nord et Sud</td><td>Près du nord, le compas <strong>retarde</strong> sur le virage ; près du sud, il <strong>avance</strong>. Virage vers un cap nord : sortir avant l'indication voulue ; vers un cap sud : après (UNOS : Undershoot North, Overshoot South)</td></tr></tbody></table></div>
<p>Dans l'hémisphère sud les effets sont inversés ; ils sont nuls à l'équateur magnétique et augmentent avec l'inclinaison. On lit le compas en vol rectiligne, à vitesse constante.</p>
<h2>Qualités d'un compas</h2><p><strong>Horizontalité</strong> (équipage pendulaire), <strong>sensibilité</strong> (aimants puissants, pivot à faible frottement), <strong>apériodicité</strong> (amortissement par liquide : l'aiguille revient sans osciller). La déviation est compensée au sol (compensation, « compass swing ») et le résidu noté sur la carte de déviation.</p>
${a350(`<p>Un compas de secours à lecture directe est installé au poste ; les références de cap normales viennent des ADIRU.</p>`)}
${quiz(
  q("Hémisphère nord, cap 090°, l'avion accélère. Que fait le compas ?", "Il indique un virage vers le nord (cap décroissant) alors que l'avion vole droit."),
  q("Virage à gauche du cap 030° au cap 330° dans l'hémisphère nord : quand arrêter le virage ?", "En virant vers le nord, le compas retarde : il faut sortir du virage avant que le compas n'indique 330° (sous-virer)."),
)}` },
    ] },
    { id: "cartes", title: "Cartes et projections", topics: [
      { id: "projections", title: "Propriétés des projections : Mercator, Lambert, stéréographique polaire", components: ["fms"], view: "top",
        keywords: "Mercator Lambert conique conforme stéréographique polaire conformité échelle constante du cône parallèle d'origine convergence carte",
        html: `<p>Une projection représente la sphère sur un plan ; aucune n'est parfaite. Les cartes aéronautiques sont <strong>conformes</strong> (orthomorphes) : les angles et les formes locales sont conservés, condition indispensable pour mesurer des routes.</p>
<div class="tw"><table><thead><tr><th></th><th>Mercator direct</th><th>Lambert conique conforme</th><th>Stéréographique polaire</th></tr></thead><tbody>
<tr><td>Surface</td><td>Cylindre tangent à l'équateur</td><td>Cône sécant à deux parallèles standard</td><td>Plan tangent au pôle</td></tr>
<tr><td>Méridiens</td><td>Droites parallèles équidistantes</td><td>Droites convergentes</td><td>Droites rayonnant du pôle</td></tr>
<tr><td>Parallèles</td><td>Droites, écartement croissant avec la latitude</td><td>Arcs de cercles concentriques</td><td>Cercles concentriques</td></tr>
<tr><td>Échelle</td><td>Exacte à l'équateur, ∝ sec(lat)</td><td>Exacte sur les parallèles standard, plus petite entre eux, plus grande au-delà ; quasi constante</td><td>Exacte au pôle, croît en s'éloignant</td></tr>
<tr><td>Convergence sur la carte</td><td>0</td><td>ch.long × n  (n = sin parallèle d'origine)</td><td>ch.long (n = 1)</td></tr>
<tr><td>Loxodromie</td><td><strong>Droite</strong></td><td>Courbe concave vers le pôle</td><td>Courbe concave vers le pôle</td></tr>
<tr><td>Orthodromie</td><td>Courbe concave vers l'équateur</td><td>≈ droite (légèrement concave vers le parallèle d'origine)</td><td>≈ droite près du pôle</td></tr>
<tr><td>Usage</td><td>Basses latitudes, navigation à route constante</td><td>Latitudes moyennes : cartes OACI 1:500 000, cartes en route</td><td>Régions polaires</td></tr></tbody></table></div>
<p>La <strong>constante du cône</strong> n = sin(parallèle d'origine) relie la convergence sur la carte à la différence de longitude. Sur une Lambert, la convergence de la carte est constante d'un bout à l'autre ; elle égale la convergence terrestre seulement au parallèle d'origine.</p>
${exam(`<ul><li>Mercator : loxodromie droite, convergence nulle, inutilisable près des pôles.</li><li>Lambert : orthodromie ≈ droite, échelle quasi constante, convergence = ch.long × sin(parallèle d'origine).</li><li>Stéréographique polaire : n = 1, convergence carte = ch.long.</li></ul>`)}
${quiz(
  q("Sur une Lambert dont le parallèle d'origine est 45° N, quel angle entre les méridiens 010° W et 010° E ?", "Convergence carte = 20 × sin 45° ≈ 14,1°."),
  q("Sur quelle projection une ligne droite représente-t-elle une route vraie constante ?", "Mercator : la loxodromie y est une droite."),
)}` },
      { id: "echelle", title: "Échelle et lecture de carte", components: ["fms"], view: "top",
        keywords: "échelle 1:500000 1:1000000 carte OACI relief altitude minimale de secteur courbes de niveau symboles",
        html: `${f("Échelle = distance sur la carte / distance réelle (mêmes unités)")}
<p>Exemple : sur une carte au 1:500 000, 1 cm représente 500 000 cm = 5 km ≈ 2,7 NM. Sur une carte au 1:1 000 000, 10 cm = 100 km ≈ 54 NM. Une « grande » échelle (1:250 000) montre plus de détails sur une plus petite zone.</p>
<h2>Lire une carte aéronautique</h2>
<ul><li><strong>Relief</strong> : courbes de niveau et teintes hypsométriques ; points cotés ; <strong>altitude minimale de grille</strong> ou de secteur (MEF/GRID MORA) indiquée par case.</li>
<li><strong>Obstacles</strong> : altitude du sommet (AMSL) et parfois hauteur (AGL).</li>
<li><strong>Espaces aériens</strong> : classes, limites verticales, zones réglementées (P, R, D), fréquences.</li>
<li><strong>Aides radio</strong> : VOR, DME, NDB avec indicatif et fréquence ; rose magnétique autour des VOR.</li>
<li>Déclinaison : isogones avec l'année de référence.</li></ul>
<p>Mesure d'une route : rapporteur centré sur le <strong>méridien au milieu du segment</strong> (sur une Lambert, les méridiens convergent : la route vraie lue varie le long d'une droite).</p>
${quiz(
  q("Sur une carte au 1:500 000, deux points sont distants de 18 cm. Distance en NM ?", "18 × 5 km = 90 km ≈ 48,6 NM."),
  q("Pourquoi mesurer une route au méridien du milieu sur une carte Lambert ?", "La droite tracée est ≈ une orthodromie dont la route vraie change ; la valeur au milieu approche la route loxodromique moyenne."),
)}` },
    ] },
    { id: "estime", title: "Navigation à l'estime", topics: [
      { id: "triangle", title: "Triangle des vitesses et composantes de vent", components: ["adiru", "pitot"], layers: ["sondes"], view: "top",
        keywords: "dérive vent cap route vitesse sol TAS composante de face travers calculateur",
        html: `<p>Trois vecteurs : <strong>vecteur air</strong> (cap vrai, TAS), <strong>vent</strong> (direction d'où il vient, vitesse) et <strong>vecteur sol</strong> (route vraie, vitesse sol GS). Vecteur air + vent = vecteur sol. La <strong>dérive</strong> est l'angle entre cap et route : vent de gauche → dérive droite (route à droite du cap).</p>
${f("Dérive max ≈ 60 × Vvent / TAS (°)   ;   dérive ≈ dérive max × sin(angle vent/route)")}
${f("Composante de face = Vvent × cos θ   ;   composante de travers = Vvent × sin θ   (θ = angle entre le vent et la route ou l'axe de piste)")}
<p>Valeurs à connaître : sin 30° = 0,5 ; sin 45° ≈ 0,7 ; sin 60° ≈ 0,87 ; cos 60° = 0,5.</p>
<p>Exemple : route 090°, TAS 300 kt, vent 030°/40 kt. θ = 60°. Travers = 40 × 0,87 ≈ 35 kt venant de gauche → dérive ≈ 35 × 60 / 300 = 7° à droite : cap ≈ 083°. Composante de face = 40 × 0,5 = 20 kt → GS ≈ 280 kt.</p>
<p>Les centrales inertielles et le GNSS donnent directement vitesse sol, route et dérive ; le vent est calculé par différence avec le vecteur air (ADR).</p>
${exam(`<ul><li>Le vent se donne d'où il vient ; la route est où l'on va.</li><li>Corriger la dérive en mettant le nez « dans le vent ».</li><li>Vent de travers pur : GS ≈ TAS (légèrement inférieure), dérive maximale.</li></ul>`)}
${quiz(
  q("Piste 27, vent 310°/20 kt. Composantes ?", "θ = 40° ; face = 20 × cos 40 ≈ 15 kt ; travers = 20 × sin 40 ≈ 13 kt de la droite."),
  q("TAS 450 kt, vent plein travers 45 kt. Dérive ?", "≈ 60 × 45 / 450 = 6°."),
)}` },
      { id: "un-sur-soixante", title: "Règle du 1 sur 60, écarts de route et corrections", components: ["fms"], view: "top",
        keywords: "règle 1/60 écart de route angle de rapprochement correction ETA révision double écart",
        html: `<p>Pour un angle faible, 1° d'écart correspond à 1 NM à 60 NM (tan 1° ≈ 1/60).</p>
${f("Erreur de route (°) = écart latéral (NM) × 60 / distance parcourue (NM)")}
${f("Angle de rapprochement (°) = écart latéral × 60 / distance restante   ;   correction de cap pour rejoindre la destination = erreur de route + angle de rapprochement")}
<p>Exemple : après 40 NM, l'avion est 4 NM à droite de la route ; il reste 80 NM. Erreur de route = 4 × 60 / 40 = 6°. Angle de rapprochement = 4 × 60 / 80 = 3°. Virer de <strong>9° à gauche</strong> pour arriver à destination ; virer de 6° seulement donnerait une route parallèle.</p>
<p>Pour <strong>rejoindre la route</strong> à mi-distance restante : doubler l'erreur de route, puis revenir à la correction simple une fois sur la route.</p>
<h2>Révision d'estimée</h2><p>Nouvelle GS = distance parcourue / temps ; ETA = heure actuelle + distance restante / GS. En descente, la règle sert aussi pour les plans : 1° ≈ 100 ft/NM (précisément 106 ft).</p>
${quiz(
  q("Écart de 3 NM à gauche après 30 NM ; reste 90 NM. Correction ?", "Erreur = 6°, rapprochement = 2°, virer de 8° à droite."),
  q("Combien de pieds par NM pour un plan de 3° ?", "≈ 3 × 106 ≈ 318 ft/NM (règle courante : 300 ft/NM)."),
)}` },
      { id: "montee-descente", title: "Profils de montée et de descente", parts: ["engine-*"], view: "side",
        keywords: "pente pourcentage ft/NM vitesse verticale début de descente 3° distance de descente",
        html: `${f("Pente (%) ≈ ft/NM ÷ 60,76   ;   vitesse verticale (ft/min) ≈ pente (%) × GS (kt)   ;   plan de 3° : VV ≈ 5 × GS")}
<ul><li>Une pente de 3° vaut ≈ 5,2 % ≈ 318 ft/NM.</li><li>Distance de descente pour un plan de 3° : <strong>D (NM) ≈ hauteur à perdre (ft) / 300</strong> (soit 3 NM par 1000 ft).</li><li>Le vent change la distance au sol mais pas la pente air : vent arrière → descente commencée plus tôt ou VV plus forte pour garder la même pente sol.</li></ul>
<p>Exemple : FL350 vers une altitude de 3000 ft à l'approche : 32 000 ft à perdre → ≈ 107 NM, plus une marge pour décélérer (≈ 10 NM). À GS 420 kt, un plan de 3° demande ≈ 2100 ft/min.</p>
<p>Montée : à pente constante, la vitesse verticale croît avec la vitesse sol. Avec une pente requise de 3,3 % (procédure de départ standard) et une GS de 180 kt : 3,3 × 180 ≈ 600 ft/min.</p>
${a350(`<p>Le FMS calcule le point de début de descente (T/D) et un profil vertical géré ; l'équipage le contrôle avec ces règles simples.</p>`)}
${quiz(
  q("Pente de 5 % à GS 200 kt : vitesse verticale ?", "≈ 5 × 200 = 1000 ft/min."),
  q("Perdre 9000 ft sur un plan de 3° : quelle distance ?", "≈ 30 NM."),
)}` },
    ] },
  ],
};
