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
${exam(`<ul><li>Longitude Est : heure locale en avance sur UTC (UTC + longitude) ; Ouest : en retard (UTC − longitude).</li><li>Les tables de lever/coucher sont en LMT : toujours convertir la longitude en temps.</li><li>Nuit aéronautique (vol de nuit, feux) : basée sur le crépuscule civil. Les règles de temps de vol (FTL) utilisent, elles, l'heure locale.</li></ul>`)}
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
      { id: "grille", title: "Navigation en grille et régions polaires", components: ["adiru", "fms", "compass"], layers: ["sondes"], view: "top",
        keywords: "nord grille méridien de référence grivation convergence stéréographique polaire cap grille zone polaire cap vrai référence TRUE",
        html: `<p>Près des pôles, les méridiens convergent si vite que la route vraie d'une ligne droite change de plusieurs degrés en quelques minutes, et la déclinaison magnétique devient grande et instable. On remplace alors le nord vrai par un <strong>nord grille</strong> fixe.</p>
<h2>Principe</h2><ul><li>On trace sur la carte un quadrillage parallèle à un <strong>méridien de référence</strong> (souvent Greenwich). Le nord grille est la direction de ce méridien, la même partout sur la carte.</li>
<li>Une ligne droite sur une stéréographique polaire (≈ orthodromie) garde une <strong>route grille constante</strong>, alors que sa route vraie varie.</li>
<li>L'angle entre nord vrai et nord grille en un point est la <strong>convergence</strong> entre le méridien local et le méridien de référence : ch.long × n (n = 1 en stéréographique polaire, n = sin du parallèle d'origine en Lambert).</li></ul>
${f("Hémisphère nord, référence Greenwich : route grille = route vraie + longitude Ouest (− longitude Est) × n")}
<p>Exemple : point à 80° N 060° W, stéréographique polaire, route vraie 030° → route grille = 030 + 60 = <strong>090°</strong>.</p>
<h2>Grivation</h2><p>La <strong>grivation</strong> est l'angle entre le nord grille et le nord magnétique : elle combine la déclinaison et la convergence. Des lignes d'égale grivation (isogrives) figurent sur les cartes polaires. Dans l'exemple précédent, avec une déclinaison de 20° W, la route magnétique est 050° et la route grille 090° : la grivation vaut <strong>40° E</strong>. Vérification : le nord vrai est à 60° à l'est du nord grille et le nord magnétique à 20° à l'ouest du nord vrai, donc à 40° à l'est du nord grille ; 090 − 40 = 050°.</p>
<h2>Pratique en vol</h2><ul><li>Les centrales inertielles fournissent cap vrai et cap grille ; le compas magnétique n'est plus fiable dans la zone où la composante horizontale du champ est faible.</li>
<li>L'équipage passe la référence de cap en <strong>TRUE</strong> à l'entrée dans la zone polaire publiée, puis revient en magnétique à la sortie.</li>
<li>Points d'attention : choix des aérodromes de dégagement, température du carburant (risque de gel), communications HF/SATCOM, rayonnement cosmique et activité solaire.</li></ul>
${exam(`<ul><li>Route grille constante sur une droite ; route vraie variable.</li><li>Convergence = ch.long × n par rapport au méridien de référence.</li><li>Grivation = angle nord grille / nord magnétique.</li></ul>`)}
${quiz(
  q("80° N 030° E, carte stéréographique polaire, référence Greenwich, route vraie 120°. Route grille ?", "Longitude Est : grille = 120 − 30 = 090°."),
  q("Pourquoi n'utilise-t-on pas le cap magnétique près du pôle nord magnétique ?", "La composante horizontale du champ y est trop faible et la déclinaison varie très vite : le compas devient lent, imprécis puis inutilisable."),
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
<h2>Trois usages en ligne</h2><ul><li><strong>Écart au VOR</strong> : 1° à 60 NM = 1 NM. À 30 NM avec 4° d'écart : 4 × 30 / 60 = 2 NM.</li><li><strong>Plan de descente</strong> : 3° à 10 NM ≈ 3 × 10 × 100 = 3000 ft au-dessus du seuil (3180 ft exactement).</li><li><strong>Dérive</strong> : dérive (°) ≈ vent traversier × 60 / TAS. Vent traversier 30 kt, TAS 450 kt : 4°.</li></ul><h2>Vérifier la limite de la règle</h2><p>L'approximation reste à mieux de 10 % jusqu'à environ 20°. Au-delà, utiliser la tangente ou le sinus : à 45°, la règle donnerait 45/60 = 0,75 au lieu de 1.</p><p>Exemple de révision d'estimée : 90 NM parcourus en 13 min → GS = 90 × 60 / 13 ≈ <strong>415 kt</strong> ; reste 240 NM → 240 × 60 / 415 ≈ <strong>35 min</strong>. Si l'écart avec l'estimée transmise dépasse 2 min en espace contrôlé, prévenir l'ATC.</p>
${quiz(
  q("Écart de 3 NM à gauche après 30 NM ; reste 90 NM. Correction ?", "Erreur = 6°, rapprochement = 2°, virer de 8° à droite."),
  q("Combien de pieds par NM pour un plan de 3° ?", "≈ 3 × 106 ≈ 318 ft/NM (règle courante : 300 ft/NM)."),
  q("Vent traversier de 25 kt, TAS 300 kt : dérive ?", "25 × 60 / 300 = 5°."),
)}` },
      { id: "montee-descente", title: "Profils de montée et de descente", parts: ["engine-*"], view: "side",
        keywords: "pente pourcentage ft/NM vitesse verticale début de descente 3° distance de descente",
        html: `${f("Pente (%) ≈ ft/NM ÷ 60,76   ;   vitesse verticale (ft/min) ≈ pente (%) × GS (kt)   ;   plan de 3° : VV ≈ 5 × GS")}
<ul><li>Une pente de 3° vaut ≈ 5,2 % ≈ 318 ft/NM.</li><li>Distance de descente pour un plan de 3° : <strong>D (NM) ≈ hauteur à perdre (ft) / 300</strong> (soit 3 NM par 1000 ft).</li><li>Le vent change la distance au sol mais pas la pente air : vent arrière → descente commencée plus tôt ou VV plus forte pour garder la même pente sol.</li></ul>
<p>Exemple : FL350 vers une altitude de 3000 ft à l'approche : 32 000 ft à perdre → ≈ 107 NM, plus une marge pour décélérer (≈ 10 NM). À GS 420 kt, un plan de 3° demande ≈ 2100 ft/min.</p>
<p>Montée : à pente constante, la vitesse verticale croît avec la vitesse sol. Avec une pente requise de 3,3 % (procédure de départ standard) et une GS de 180 kt : 3,3 × 180 ≈ 600 ft/min.</p>
${a350(`<p>Le FMS calcule le point de début de descente (T/D) et un profil vertical géré ; l'équipage le contrôle avec ces règles simples.</p>`)}
<h2>Exemple complet de descente</h2><p>FL370, altitude à atteindre 4000 ft, vent arrière 40 kt, TAS moyenne 400 kt :</p><ol><li>À perdre : 33 000 ft → 33 000 / 300 = <strong>110 NM</strong>.</li><li>Décélération : + 10 NM → <strong>120 NM</strong>.</li><li>GS moyenne = 440 kt ; vitesse verticale pour 3° ≈ 5 × 440 = <strong>2200 ft/min</strong>.</li><li>Durée : 33 000 / 2200 = <strong>15 min</strong>. Contrôle : 110 NM à 440 kt = 15 min.</li></ol><p>Si l'on descend au ralenti, c'est la pente <em>air</em> qui est fixe et le vent déplace l'avion pendant toute la descente : distance à ajouter = vent × durée = 40 kt × 15 min = <strong>10 NM</strong> (à retrancher avec un vent de face).</p><p><strong>Piège</strong> : pente <em>air</em> (performance de l'avion) et pente <em>sol</em> (obstacles, procédures). Les pentes publiées sont des pentes sol : par vent arrière en montée, la pente sol diminue alors que la pente air n'a pas changé.</p>
${quiz(
  q("Pente de 5 % à GS 200 kt : vitesse verticale ?", "≈ 5 × 200 = 1000 ft/min."),
  q("Perdre 9000 ft sur un plan de 3° : quelle distance ?", "≈ 30 NM."),
  q("Une SID exige 5 % jusqu'à 4000 ft. L'avion monte à 1500 ft/min, GS 280 kt. Est-ce suffisant ?", "Il faut 5 × 280 ≈ 1400 ft/min : oui, avec peu de marge. Avec 40 kt de vent arrière de plus (GS 320), il faudrait 1600 ft/min : non."),
)}` },
      { id: "calculs", title: "Calculs de navigation : TAS, Mach, temps et carburant", components: ["adiru", "pitot", "tat", "fms"], layers: ["sondes"], view: "cockpit",
        keywords: "calculateur TAS CAS Mach vitesse du son température temps distance carburant consommation horaire ETA vent calculé",
        html: `<p>Les questions de calcul reposent sur quelques relations, que l'on fait au calculateur de navigation ou de tête.</p>
<h2>Vitesses</h2>
${f("TAS ≈ CAS × (1 + 0,02 × altitude en milliers de ft)   (approximation, conditions standard)")}
${f("Vitesse du son a (kt) = 38,94 × √T (T en kelvins)   ;   TAS = M × a")}
<ul><li>Au niveau de la mer ISA (15 °C, 288,15 K) : a ≈ 661 kt.</li><li>Au FL350 ISA (−54,3 °C) : a ≈ 576 kt ; M 0,85 donne une TAS ≈ 490 kt.</li><li>À Mach constant, la TAS augmente avec la température : à ISA +10 au FL350, a ≈ 589 kt et M 0,85 ≈ 501 kt.</li><li>Exemple de la règle des 2 % : CAS 280 kt au FL350 → ≈ 280 × 1,70 ≈ 476 kt (valeur réelle ≈ 472 kt).</li></ul>
<h2>Temps, distance, carburant</h2>
${f("Temps = distance / GS   ;   carburant = consommation horaire × temps   ;   distance franchissable = carburant / consommation × GS")}
<p>Exemple : 540 NM à GS 450 kt → 1,2 h = <strong>72 min</strong> ; à 6 t/h il faut 7,2 t. Avec 20 kt de vent de face en plus (GS 430 kt), le temps passe à ≈ 75 min et le carburant à ≈ 7,5 t.</p>
<h2>Trouver le vent</h2><p>En comparant le vecteur air (cap vrai, TAS) et le vecteur sol (route, GS) observés, on reconstruit le triangle des vitesses : la différence des deux vecteurs est le vent. C'est ce que fait en continu le système de navigation (ADR + IR/GNSS).</p>
<h2>Conversions utiles</h2><ul><li>1 NM = 1,852 km ; 1 ft = 0,3048 m ; 1 kt ≈ 0,514 m/s.</li><li>Carburant : masse = volume × masse volumique (≈ 0,8 kg/L pour le kérosène) ; 1 USG = 3,785 L ; 1 lb = 0,4536 kg.</li></ul>
${exam(`<ul><li>a = 38,94 √T ; TAS = M × a.</li><li>À Mach constant, plus chaud = TAS plus grande.</li><li>Vérifier les unités (kg/L, USG, lb) avant tout calcul carburant.</li></ul>`)}
${quiz(
  q("Vitesse du son à −40 °C ?", "T = 233,15 K ; √T ≈ 15,27 ; a ≈ 38,94 × 15,27 ≈ 595 kt."),
  q("Distance 900 NM, GS 480 kt, consommation 5,6 t/h. Carburant d'étape ?", "Temps = 1,875 h (1 h 52 min 30 s) ; carburant = 5,6 × 1,875 = 10,5 t."),
)}` },
      { id: "position", title: "Lignes de position, recalage et relèvements", components: ["mmr", "adiru", "fms"], layers: ["sondes"], view: "top",
        keywords: "ligne de position point estimé fix relèvement QDM QDR gisement relatif DME distance oblique recalage transport de ligne running fix",
        html: `<p>Une <strong>ligne de position</strong> est le lieu des points où l'avion peut se trouver d'après une mesure. Deux lignes qui se coupent donnent un <strong>fix</strong> ; sans mesure, on ne dispose que d'une position <strong>estimée</strong> (DR), calculée avec le cap, la TAS, le vent prévu et le temps.</p>
<h2>Lignes de position classiques</h2>
<div class="tw"><table><thead><tr><th>Mesure</th><th>Ligne de position</th></tr></thead><tbody>
<tr><td>Radiale VOR (QDR)</td><td>Droite issue de la station ; la déclinaison à appliquer est celle de la <strong>station</strong></td></tr>
<tr><td>Relèvement NDB</td><td>Droite passant par la station ; mesurée à bord : déclinaison au niveau de l'<strong>avion</strong></td></tr>
<tr><td>Distance DME</td><td>Cercle centré sur la station</td></tr>
<tr><td>Altitude radar, relief</td><td>Utile pour confirmer une position, pas pour un fix horizontal</td></tr></tbody></table></div>
${f("QDM = cap magnétique + gisement relatif (modulo 360)   ;   QDR = QDM ± 180")}
<p>Exemple : cap magnétique 060°, gisement relatif ADF 330° → QDM 030°, l'avion est sur le QDR 210° de la balise.</p>
<h2>Distance DME oblique</h2>
${f("Distance sol ≈ √(DME² − h²)   (h en NM : 1 NM ≈ 6076 ft)")}
<p>Exemple : 10 NM DME au FL360 (h ≈ 5,9 NM) → distance sol ≈ 8,1 NM. L'écart est négligeable loin de la station, important à la verticale (le DME y indique la hauteur en NM).</p>
<h2>Qualité d'un fix</h2><ul><li>Angle de coupe idéal de 90° ; en dessous de 30° la position est très imprécise.</li><li>Trois lignes donnent un triangle d'erreur (« chapeau ») qui indique la qualité.</li><li><strong>Fix transporté</strong> (running fix) : une première ligne est déplacée parallèlement du chemin parcouru (route et distance) jusqu'à la seconde mesure.</li></ul>
<p>Sur un avion moderne, le FMS mélange IRS, GNSS et DME/DME ; l'équipage contrôle la précision (EPU/ANP comparée au RNP) et recoupe avec les aides radio en cas de doute.</p>
${quiz(
  q("Cap magnétique 300°, gisement relatif 090°. QDM et QDR ?", "QDM = 300 + 90 = 030° ; QDR = 210°."),
  q("Pourquoi un VOR et un DME co-implantés donnent-ils un bon fix ?", "La radiale (droite) et l'arc DME (cercle centré au même point) se coupent toujours à 90°."),
)}` },
    ] },
  ],
};
