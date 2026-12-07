// 033 — Préparation et suivi du vol
import { exam, a350, f, q, quiz } from "./_h.js";
export default {
  code: "033", id: "prep", name: "Préparation du vol",
  chapters: [
    { id: "carburant", title: "Carburant", topics: [
      { id: "politique", title: "Calcul du carburant (politique EASA)", layers: ["carburant"], view: "top",
        keywords: "roulage étape contingence 5 % 3 % 5 min dégagement réserve finale 30 min 45 min supplémentaire discrétionnaire extra aérodrome isolé point de décision point prédéterminé MINIMUM FUEL",
        html: `<div class="tw"><table><thead><tr><th>Élément</th><th>Règle de base (schéma standard, avions à turbine)</th></tr></thead><tbody>
<tr><td><strong>Roulage</strong></td><td>Mise en route, roulage, APU, jusqu'au décollage</td></tr>
<tr><td><strong>Étape</strong> (trip)</td><td>Décollage, montée, croisière, descente, approche et atterrissage à destination, selon la route et les vents prévus</td></tr>
<tr><td><strong>Contingence</strong></td><td>Le plus grand de : <strong>5 %</strong> du carburant d'étape (3 % avec un dégagement en route, ou 20 min de vol selon les données de consommation suivies) et <strong>5 min</strong> d'attente à 1500 ft au-dessus de la destination (ISA)</td></tr>
<tr><td><strong>Dégagement</strong></td><td>Remise des gaz à destination, montée, croisière, descente, approche et atterrissage au dégagement (ou aux deux si deux sont requis : le plus exigeant)</td></tr>
<tr><td><strong>Réserve finale</strong></td><td><strong>30 min</strong> d'attente à 1500 ft au-dessus de l'aérodrome (avions à turbine) ; 45 min pour les moteurs à pistons</td></tr>
<tr><td><strong>Supplémentaire</strong> (additional)</td><td>Si le reste ne suffit pas pour : panne moteur ou dépressurisation au point le plus critique (ETOPS), aérodrome isolé, etc.</td></tr>
<tr><td><strong>Extra / discrétionnaire</strong></td><td>Décision du commandant ou de l'exploitant (météo, trafic, emport économique)</td></tr></tbody></table></div>
${f("Carburant au bloc = roulage + étape + contingence + dégagement + réserve finale + supplémentaire + extra")}
<h2>Cas particuliers</h2>
<ul><li><strong>Sans dégagement</strong> : dégagement remplacé par 15 min d'attente à 1500 ft au-dessus de la destination (conditions particulières : deux pistes séparées, météo favorable).</li>
<li><strong>Aérodrome isolé</strong> : au lieu du carburant de dégagement et de la réserve finale, carburant pour 2 h de croisière normale au-dessus de la destination (réserve finale incluse).</li>
<li><strong>Procédure du point de décision</strong> (reclearance) : la contingence n'est calculée que sur le trajet restant après un point choisi ; au point de décision, l'équipage vérifie qu'il peut rejoindre la destination finale avec les réserves, sinon il se pose à un aérodrome intermédiaire prévu.</li>
<li><strong>Procédure du point prédéterminé</strong> : pour une destination isolée, au point fixé l'avion doit pouvoir encore rejoindre un dégagement en route.</li></ul>
<h2>En vol</h2>
<p>Le carburant minimal à l'atterrissage protège la réserve finale : s'il risque d'être entamé, annoncer « MINIMUM FUEL » (aucun délai supplémentaire acceptable), puis « MAYDAY FUEL » si l'atterrissage se fera avec moins que la réserve finale.</p>
${a350(`<p>Capacité ≈ 141 000 L ; masse calculée avec la densité réelle au chargement. Le FMS prévoit le carburant restant à destination et alerte si la réserve est menacée.</p>`)}
${exam(`<ul><li>Contingence : max(5 % trip, 5 min à 1500 ft).</li><li>Réserve finale : 30 min à 1500 ft (turbine), 45 min (pistons).</li><li>Aérodrome isolé : 2 h de croisière au-dessus de la destination.</li></ul>`)}
${quiz(
  q("Trip 60 000 kg, attente 5 min = 900 kg. Contingence ?", "5 % de 60 000 = 3000 kg, supérieur à 900 kg : <strong>3000 kg</strong>."),
  q("Trip 8000 kg, 5 min d'attente = 600 kg. Contingence ?", "5 % = 400 kg &lt; 600 kg : <strong>600 kg</strong>."),
  q("À quoi sert le carburant « supplémentaire » sur une route ETOPS ?", "À couvrir le scénario critique (dépressurisation et/ou panne moteur au point critique, givrage) si les autres éléments n'y suffisent pas."),
)}` },
      { id: "conversions", title: "Unités, densité et consommation", layers: ["carburant"], components: ["fqi-probe", "fuel-temp"], view: "wing",
        keywords: "densité 0,8 kg/L gallon US 3,785 L gallon impérial 4,546 L livre 2,2046 distance air distance sol NAM NGM distance franchissable spécifique consommation horaire",
        html: `<h2>Conversions</h2>
<div class="tw"><table><tbody>
<tr><td>1 gallon US (USG)</td><td>3,785 L</td></tr>
<tr><td>1 gallon impérial (IG)</td><td>4,546 L</td></tr>
<tr><td>1 kg</td><td>2,2046 lb</td></tr>
<tr><td>Densité du kérosène Jet A-1</td><td>≈ 0,775–0,84 kg/L ; ≈ <strong>0,80</strong> en moyenne (varie avec la température)</td></tr></tbody></table></div>
${f("Masse (kg) = volume (L) × densité (kg/L)     ;     1 USG de Jet A-1 ≈ 3,03 kg (6,7 lb)")}
<p>Exemple : 25 000 USG à 0,80 kg/L : 25 000 × 3,785 × 0,80 ≈ 75 700 kg.</p>
<h2>Distances air et sol</h2>
${f("NGM = NAM × GS / TAS     ;     temps = distance sol / GS = distance air / TAS")}
<p>Par vent de face, la distance air est plus grande que la distance sol ; par vent arrière, plus petite. La consommation horaire dépend de la masse, de l'altitude, de la température et du régime, <strong>pas du vent</strong> ; le vent change la distance parcourue par kilogramme.</p>
${f("Distance franchissable spécifique (air) = TAS / consommation horaire     ;     (sol) = GS / consommation horaire")}
<h2>Facteurs</h2>
<ul><li><strong>Masse</strong> : plus l'avion est lourd, plus il consomme ; une partie du carburant emporté sert à transporter le carburant lui-même.</li>
<li><strong>Altitude</strong> : un réacteur est plus efficace en haute altitude, jusqu'à l'altitude optimale, qui augmente à mesure que la masse diminue (montées par paliers).</li>
<li><strong>Température</strong> : air chaud = TAS plus élevée à Mach égal, mais poussée et consommation plus élevées ; l'effet sur la distance franchissable est faible en croisière à Mach constant.</li>
<li><strong>Emport économique</strong> (tankering) : emporter du carburant pour l'étape retour n'est rentable que si l'écart de prix compense le surcoût de consommation (quelques % de la masse emportée par heure de vol).</li></ul>
${exam(`<ul><li>Masse = volume × densité.</li><li>NGM = NAM × GS/TAS.</li><li>Le vent change la distance, pas la consommation horaire.</li></ul>`)}
${quiz(
  q("TAS 480 kt, vent de face 60 kt. 1000 NM sol représentent combien de NAM ?", "GS = 420 kt ; NAM = 1000 × 480 / 420 ≈ <strong>1143 NAM</strong>."),
  q("Le jaugeur indique 50 000 kg pour une densité de 0,79. Volume ?", "50 000 / 0,79 ≈ <strong>63 300 L</strong>."),
)}` },
    ] },
    { id: "edto", title: "Long-courrier et points critiques", topics: [
      { id: "edto", title: "EDTO / ETOPS : carburant critique", parts: ["engine-*"], components: ["cargo-bottle"], layers: ["incendie", "carburant"], view: "overview",
        keywords: "ETOPS EDTO 60 minutes temps de déroutement aérodrome adéquat point critique carburant critique dépressurisation 10 000 ft givrage APU",
        html: `<p>Un biréacteur qui s'éloigne de plus de <strong>60 min</strong> (à vitesse monomoteur, air calme) d'un aérodrome adéquat doit être approuvé <strong>EDTO</strong> (ETOPS) : fiabilité moteur, systèmes, procédures et carburant critique (voir aussi « Procédures opérationnelles »).</p>
<h2>Préparation</h2>
<ul><li>Choisir les <strong>dégagements en route</strong> et vérifier leur météo (minimums majorés) et leurs services sur la fenêtre d'utilisation possible.</li>
<li>Tracer les <strong>cercles de distance</strong> correspondant au temps de diversion approuvé, à la vitesse de diversion choisie, autour de chaque dégagement : la route doit rester à l'intérieur.</li>
<li>Calculer les <strong>points équitemps</strong> entre dégagements successifs : le <strong>point critique</strong> est celui où le scénario de diversion demande le plus de carburant.</li></ul>
<h2>Scénario de carburant critique</h2>
<p>Au point critique, on calcule le carburant nécessaire pour rejoindre le dégagement dans le cas le plus pénalisant parmi :</p>
<ol><li>dépressurisation, tous moteurs en fonctionnement, descente vers <strong>10 000 ft</strong> (oxygène passagers limité) ;</li>
<li>dépressurisation <strong>et</strong> panne moteur, descente vers 10 000 ft ;</li>
<li>panne moteur seule, descente à l'altitude de croisière monomoteur.</li></ol>
<p>On y ajoute : 15 min d'attente à 1500 ft, une approche et un atterrissage, 5 % de contingence de la diversion, le <strong>givrage</strong> (antigivrage et accrétion), l'usage de l'APU si requis, la dégradation de performance des moteurs. Si ce total dépasse le carburant prévu au point critique, on embarque du <strong>carburant supplémentaire</strong>.</p>
${a350(`<p>Conçu pour des approbations EDTO de longue durée (au-delà de 180 min selon l'approbation de l'exploitant) ; le FMS calcule les points équitemps vers les dégagements définis.</p>`)}
${exam(`<ul><li>Seuil 60 min OEI air calme.</li><li>Point critique = point équitemps le plus pénalisant ; scénarios : dépressurisation (± panne) vers 10 000 ft, panne seule.</li></ul>`)}
${quiz(
  q("Pourquoi la dépressurisation est-elle souvent le scénario le plus pénalisant, plus que la panne moteur seule ?", "Elle impose de voler à 10 000 ft, où la consommation d'un réacteur est très élevée, alors qu'en panne moteur seule on reste plus haut."),
)}` },
      { id: "pet-psr", title: "Point équitemps et point de non-retour", view: "top",
        keywords: "point équitemps ETP PET point de non-retour PNR PSR autonomie sûre vitesse sol aller retour formule vent",
        html: `<h2>Point équitemps (ETP, PET)</h2>
<p>Point de la route où le temps pour <strong>continuer</strong> vers la destination (ou un aérodrome devant) égale le temps pour <strong>revenir</strong> au départ (ou un aérodrome derrière).</p>
${f("Distance au PET = D × H / (O + H)     ;     temps au PET = distance / GS aller")}
<p>D : distance totale ; <strong>O</strong> : vitesse sol pour continuer ; <strong>H</strong> : vitesse sol pour revenir (« home »), calculées dans les conditions du scénario (tous moteurs, moteur en panne, dépressurisation : TAS et niveau correspondants).</p>
<ul><li>Sans vent, le PET est au milieu. Avec du vent, il se déplace <strong>vers le vent</strong> (vent de face à l'aller : PET plus près de la destination).</li></ul>
<p>Exemple : D = 2000 NM, TAS 480 kt, vent de face de 60 kt à l'aller : O = 420, H = 540. Distance = 2000 × 540 / 960 = <strong>1125 NM</strong> ; temps = 1125 / 420 ≈ 2 h 41.</p>
<h2>Point de non-retour (PNR, PSR)</h2>
<p>Point le plus éloigné jusqu'où l'avion peut aller et revenir au départ avec ses réserves intactes.</p>
${f("Temps au PSR = E × H / (O + H)     ;     distance au PSR = temps × O")}
<p>E : <strong>autonomie sûre</strong> (carburant utilisable hors réserves / consommation horaire). Exemple : E = 6 h, O = 420, H = 540 : temps = 6 × 540 / 960 = 3 h 22 ; distance ≈ 1418 NM.</p>
<ul><li>Le vent, quelle que soit sa direction, <strong>rapproche</strong> le PSR du départ (on perd plus au retour contre le vent qu'on ne gagne à l'aller).</li>
<li>Avec une consommation différente à l'aller et au retour, on raisonne en carburant : on égalise le carburant disponible avec celui de l'aller plus celui du retour.</li></ul>
${exam(`<ul><li>PET = D·H/(O+H), se déplace vers le vent.</li><li>PSR : t = E·H/(O+H) ; tout vent réduit la distance du PSR.</li></ul>`)}
${quiz(
  q("D = 1200 NM, O = 400 kt, H = 500 kt. Distance au PET ?", "1200 × 500 / 900 ≈ <strong>667 NM</strong> du départ."),
  q("Autonomie sûre 5 h, O = 450 kt, H = 450 kt (sans vent). Distance au PSR ?", "t = 5 × 450 / 900 = 2,5 h ; distance = <strong>1125 NM</strong>."),
)}` },
    ] },
    { id: "plan", title: "Plan de vol et documentation", topics: [
      { id: "fpl", title: "Plan de vol OACI", parts: ["cockpit"], components: ["fms"], view: "cockpit",
        keywords: "FPL case 7 8 9 10 13 15 16 18 19 règles de vol I V Y Z type de vol équipements PBN RVSM vitesse N0450 niveau F350 dépôt 60 min 3 h retard DLA créneau CTOT",
        html: `<h2>Rubriques principales</h2>
<div class="tw"><table><tbody>
<tr><td>7</td><td>Identification (indicatif)</td></tr>
<tr><td>8</td><td>Règles de vol : <strong>I</strong> (IFR), <strong>V</strong> (VFR), <strong>Y</strong> (IFR puis VFR), <strong>Z</strong> (VFR puis IFR) ; type de vol : S régulier, N non régulier, G aviation générale, M militaire, X autre</td></tr>
<tr><td>9</td><td>Nombre, type d'avion (code OACI : A359), catégorie de turbulence de sillage (L, M, H, J)</td></tr>
<tr><td>10</td><td>Équipements : radio et navigation (S = standard VHF, VOR, ILS ; G = GNSS ; R = PBN approuvée ; W = RVSM ; J… = liaisons de données ; Z = autre, précisé en 18) / surveillance (C, S, E, H, L ; ADS-B B1, B2 ; ADS-C D1, G1)</td></tr>
<tr><td>13</td><td>Aérodrome de départ et heure estimée de départ du parc (<strong>EOBT</strong>)</td></tr>
<tr><td>15</td><td>Vitesse de croisière (N0480 = 480 kt TAS ; M084 = Mach 0,84 ; K0880 = km/h), niveau (F350 ; A045 ; S1130 en mètres ; VFR), route (SID, routes, points, DCT, changements de vitesse ou de niveau)</td></tr>
<tr><td>16</td><td>Destination, durée totale estimée (EET), dégagements</td></tr>
<tr><td>18</td><td>Renseignements divers : PBN/, NAV/, DOF/ (date), REG/, EET/, SEL/, STS/, RMK/…</td></tr>
<tr><td>19</td><td>Renseignements complémentaires : autonomie (E/), personnes à bord (P/), radios de secours, équipements de survie, gilets, canots, couleurs, commandant (non transmis, conservé par l'émetteur)</td></tr></tbody></table></div>
<h2>Dépôt et modifications</h2>
<ul><li>Dépôt au moins <strong>60 min</strong> avant l'EOBT ; en Europe pour les vols IFR soumis à la gestion des flux, de préférence <strong>3 h</strong> avant. Traitement centralisé (IFPS) qui vérifie la cohérence de la route.</li>
<li>Retard : en Europe, modification (message DLA ou CHG) dès que l'EOBT est dépassée de plus de <strong>15 min</strong> ; règle OACI générale : 30 min pour un vol contrôlé.</li>
<li><strong>Créneau</strong> (CTOT) attribué par la gestion des flux : tolérance de −5 à +10 min.</li>
<li>Plan de vol répétitif (RPL) pour les vols réguliers ; annulation : CNL.</li>
<li>En VFR, la clôture du plan de vol est obligatoire : sans nouvelles 30 min après l'heure prévue d'arrivée, les recherches débutent (phase d'incertitude).</li></ul>
${exam(`<ul><li>Y = IFR puis VFR ; Z = VFR puis IFR.</li><li>Dépôt ≥ 60 min avant EOBT ; CTOT −5/+10 min.</li><li>Case 19 : autonomie et personnes à bord.</li></ul>`)}
${quiz(
  q("Que signifie « M085F370 » en case 15 ?", "Croisière à Mach 0,85 au FL370."),
  q("Un vol décolle en VFR et passe ensuite en IFR. Règle de vol en case 8 ?", "<strong>Z</strong>."),
)}` },
      { id: "briefing", title: "NOTAM, information aéronautique et dossier de vol", parts: ["cockpit"], view: "cockpit",
        keywords: "NOTAM ligne Q rubriques A B C D E F G PIB AIP AIRAC 28 jours AIC SNOWTAM NANU dossier de vol OFP",
        html: `<h2>Information aéronautique</h2>
<ul><li><strong>AIP</strong> : information permanente (GEN, ENR, AD) ; modifications planifiées par le cycle <strong>AIRAC</strong> (28 jours, publiées au moins 42 jours à l'avance, 56 pour les changements majeurs).</li>
<li><strong>NOTAM</strong> : information temporaire ou urgente. <strong>AIC</strong> : information d'ordre général (explications, prévisions de changements).</li>
<li><strong>SNOWTAM</strong> (état des pistes, format GRF), ASHTAM (cendres), avis d'indisponibilité GNSS (NANU pour le GPS).</li></ul>
<h2>Structure d'un NOTAM</h2>
<div class="tw"><table><tbody>
<tr><td>Q)</td><td>FIR, code (sujet et état), trafic (I/V), objet, portée (aérodrome, en route, avertissement), limites inférieure et supérieure, coordonnées et rayon</td></tr>
<tr><td>A)</td><td>Lieu (indicateur OACI)</td></tr>
<tr><td>B) / C)</td><td>Début et fin de validité (UTC, AAMMJJHHMM ; EST = estimée, PERM = permanente)</td></tr>
<tr><td>D)</td><td>Horaires d'activité</td></tr>
<tr><td>E)</td><td>Texte</td></tr>
<tr><td>F) / G)</td><td>Limites inférieure et supérieure (activités aériennes)</td></tr></tbody></table></div>
<p>Le <strong>bulletin d'information prévol</strong> (PIB) regroupe les NOTAM utiles pour la route, les aérodromes et les FIR traversées.</p>
<h2>Dossier de vol</h2>
<ul><li><strong>Plan de vol exploitation</strong> (OFP) : route, niveaux, vents et températures, temps et carburant par tronçon, carburant minimal, points de contrôle ; complété en vol (heures, carburant réel).</li>
<li>Météo : TAF et METAR de départ, destination, dégagements et dégagements en route ; cartes de temps significatif, vents et températures en altitude ; SIGMET.</li>
<li>NOTAM, état de l'avion (techlog, MEL), masse et centrage, performances, NOTOC.</li></ul>
${quiz(
  q("Un NOTAM indique « C) 2412312359 EST ». Que signifie EST ?", "La fin est estimée : un nouveau NOTAM confirmera ou remplacera cette date."),
)}` },
      { id: "altitudes", title: "Altitudes minimales et routes", components: ["fms"], view: "side",
        keywords: "MSA 25 NM 1000 ft MEA MOCA MORA grid MORA altitude minimale IFR 1000 ft 2000 ft 8 km cartes routes conventionnelles RNAV",
        html: `<div class="tw"><table><tbody>
<tr><td><strong>MSA</strong> (altitude minimale de secteur)</td><td>1000 ft (300 m) au-dessus des obstacles dans un rayon de <strong>25 NM</strong> (46 km) autour d'un moyen ou d'un point ; secteurs éventuels</td></tr>
<tr><td><strong>MEA</strong> (altitude minimale en route)</td><td>Garantit la réception des moyens de navigation et le franchissement des obstacles sur un tronçon</td></tr>
<tr><td><strong>MOCA</strong></td><td>Franchissement d'obstacles de 1000 ft (2000 ft en région montagneuse) dans un couloir autour de la route ; réception radio non garantie</td></tr>
<tr><td><strong>MORA</strong> (Jeppesen)</td><td>Route MORA : marge de 1000 ft (2000 ft si le relief dépasse 5000 ft) dans les 10 NM de part et d'autre ; grid MORA : même marge par carré d'un degré</td></tr></tbody></table></div>
<p>Règle générale (règles de l'air) : hors procédures publiées, un vol IFR se fait au moins <strong>1000 ft</strong> au-dessus de l'obstacle le plus élevé dans un rayon de <strong>8 km</strong> autour de la position estimée, <strong>2000 ft</strong> en région montagneuse.</p>
<p>Les altitudes minimales sont publiées pour l'ISA : par temps froid, elles doivent être corrigées (voir météorologie, altimétrie).</p>
<h2>Cartes et routes</h2>
<ul><li>Cartes en route basse et haute altitude, cartes d'aérodrome, SID, STAR, approches.</li>
<li>Désignateurs OACI : routes régionales conventionnelles <strong>A, B, G, R</strong> et RNAV <strong>L, M, N, P</strong> ; routes nationales conventionnelles H, J, V, W et RNAV Q, T, Y, Z. En espace aérien à route libre, la route est tracée librement entre points d'entrée et de sortie.</li>
<li>Niveaux de croisière selon la route magnétique (règle semi-circulaire) en dehors des systèmes de routes organisées.</li></ul>
${exam(`<ul><li>MSA : 1000 ft, 25 NM.</li><li>MOCA : obstacles seulement ; MEA : obstacles + réception.</li><li>Minimum IFR : 1000 ft / 8 km ; 2000 ft en montagne.</li></ul>`)}
${quiz(
  q("Différence entre MEA et MOCA ?", "La MEA garantit aussi la réception des moyens de navigation ; la MOCA ne garantit que le franchissement des obstacles."),
)}` },
      { id: "suivi", title: "Suivi du vol et replanification", components: ["fms"], layers: ["carburant"], view: "cockpit",
        keywords: "suivi carburant OFP points de contrôle écart consommation indice de coût LRC MRC altitude optimale replanification réclairance déroutement",
        html: `<h2>Suivi</h2>
<ul><li>À chaque point de contrôle : heure réelle, carburant restant, comparaison avec l'OFP ; écart de consommation, de temps et de vent ; nouvelle estimation du carburant à destination.</li>
<li>Contrôle de cohérence : carburant à bord + carburant consommé (débitmètres) ≈ carburant au départ ; un écart signale une fuite possible.</li>
<li>Si le carburant prévu à l'arrivée tombe sous le minimum (dégagement + réserve finale), on adapte : niveau, vitesse, route, ou déroutement.</li></ul>
<h2>Croisière économique</h2>
<ul><li><strong>Indice de coût</strong> (CI) = coût du temps / coût du carburant. CI = 0 : vitesse de distance franchissable maximale (<strong>MRC</strong>) ; CI élevé : vitesse plus grande, consommation plus forte, temps réduit.</li>
<li><strong>LRC</strong> (croisière longue distance) : environ 99 % de la distance franchissable maximale, à une vitesse sensiblement plus élevée.</li>
<li><strong>Altitude optimale</strong> : augmente quand la masse diminue ; montées par paliers (step climbs) de 2000 ou 4000 ft selon les niveaux disponibles. L'altitude optimale « vent » peut être plus basse si le vent y est plus favorable.</li></ul>
<h2>Replanification en vol</h2>
<p>Procédure de point de décision (voir carburant), changement de destination ou de dégagement : nouveau calcul de l'étape restante, des réserves et de la météo ; information de l'ATC et de l'exploitant.</p>
${a350(`<p>Le FMS met à jour en continu les prévisions de temps et de carburant avec les vents mesurés ; l'indice de coût est saisi par l'équipage d'après l'OFP.</p>`)}
${quiz(
  q("Au milieu du vol, la consommation dépasse l'OFP de 4 %. Que vérifier en premier ?", "La cohérence carburant consommé / carburant restant (fuite ?), puis les causes : vent, température, niveau, vitesse ; recalculer le carburant à destination et le comparer au minimum requis."),
)}` },
    ] },
  ],
};
