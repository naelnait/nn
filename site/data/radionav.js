// 062 — Radionavigation
import { exam, a350, f, q, quiz } from "./_h.js";
export default {
  code: "062", id: "radionav", name: "Radionavigation",
  chapters: [
    { id: "bases", title: "Principes de base", topics: [
      { id: "propagation", title: "Ondes radio, propagation et antennes", components: ["vhf-ant", "hf", "vor-ant"], layers: ["sondes"], view: "side",
        keywords: "fréquence longueur d'onde bandes LF MF HF VHF UHF SHF onde de sol onde d'espace ionosphère zone de silence modulation A1A A2A A3E J3E impulsions antennes Doppler",
        html: `<h2>Fréquence et longueur d'onde</h2>
${f("λ = c / f     ;     λ (m) = 300 / f (MHz)     ;     c = 300 000 km/s = 162 000 NM/s")}
<div class="tw"><table><thead><tr><th>Bande</th><th>Fréquences</th><th>Longueur d'onde</th><th>Exemples</th></tr></thead><tbody>
<tr><td>VLF</td><td>3–30 kHz</td><td>myriamétrique</td><td>—</td></tr>
<tr><td>LF</td><td>30–300 kHz</td><td>kilométrique</td><td>NDB (bas de gamme)</td></tr>
<tr><td>MF</td><td>300–3000 kHz</td><td>hectométrique</td><td>NDB, radiodiffusion</td></tr>
<tr><td>HF</td><td>3–30 MHz</td><td>décamétrique</td><td>Communications HF</td></tr>
<tr><td>VHF</td><td>30–300 MHz</td><td>métrique</td><td>VOR, LOC, marqueurs, VHF COM</td></tr>
<tr><td>UHF</td><td>300–3000 MHz</td><td>décimétrique</td><td>Glide, DME, SSR, GNSS</td></tr>
<tr><td>SHF</td><td>3–30 GHz</td><td>centimétrique</td><td>Radar météo, radioaltimètre, MLS</td></tr></tbody></table></div>
<h2>Modes de propagation</h2>
<ul><li><strong>Onde de sol</strong> (LF, MF) : suit la courbure terrestre par diffraction ; s'atténue d'autant plus vite que la fréquence est élevée ; portée meilleure sur mer que sur terre.</li>
<li><strong>Onde d'espace réfléchie</strong> (onde ionosphérique, surtout HF) : réfractée par les couches E et F ; la couche D, présente le jour, absorbe les basses fréquences. La nuit, la couche D disparaît et la réflexion se fait plus haut : portée plus grande, mais contamination des NDB (effet de nuit). Entre la fin de l'onde de sol et le premier retour : <strong>zone de silence</strong>, plus large quand la fréquence augmente.</li>
<li><strong>Onde directe</strong> (VHF et au-delà) : en ligne droite, portée « optique » limitée par l'horizon radio, légèrement supérieure à l'horizon géométrique.</li></ul>
${f("Portée optique (NM) ≈ 1,23 × (√h_émetteur + √h_récepteur), h en ft")}
<h2>Modulations</h2>
<div class="tw"><table><tbody>
<tr><td>A1A</td><td>Porteuse interrompue (morse) : identification NDB lue avec le BFO</td></tr>
<tr><td>A2A</td><td>Porteuse modulée en amplitude par une tonalité manipulée : identification NDB audible</td></tr>
<tr><td>A3E</td><td>Amplitude, téléphonie double bande : VHF COM</td></tr>
<tr><td>J3E</td><td>Bande latérale unique, porteuse supprimée : HF</td></tr>
<tr><td>Fréquence / phase</td><td>VOR (comparaison de phase), FM</td></tr>
<tr><td>Impulsions</td><td>DME, radar, SSR</td></tr></tbody></table></div>
<p>La <strong>phase</strong> est la fraction de longueur d'onde exprimée en degrés ; le VOR mesure une différence de phase entre deux signaux à 30 Hz.</p>
<h2>Antennes</h2><ul><li>Dipôle : longueur ≈ λ/2 ; polarisation selon l'orientation.</li><li>Cadre (loop) directionnel + antenne de lever de doute (sense) : ADF.</li><li>Réflecteur parabolique, antenne plane à fentes (radar météo : moins de lobes secondaires).</li></ul>
<h2>Effet Doppler</h2>${f("Δf = V / λ   (V : vitesse radiale)  ;  écho radar : Δf = 2V / λ")}
<p>Utilisé par le VOR Doppler, le radar météo (turbulence), le GNSS (vitesse) et l'élimination des échos fixes des radars sol.</p>
${exam(`<ul><li>λ(m) = 300/f(MHz).</li><li>Onde de sol : LF/MF, meilleure sur mer ; onde ionosphérique : HF, plus loin la nuit ; onde directe : VHF et plus.</li><li>Zone de silence plus large quand f augmente et la nuit.</li></ul>`)}
${quiz(
  q("Quelle est la longueur d'onde d'un VOR sur 114,0 MHz ?", "300 / 114 ≈ <strong>2,6 m</strong> (onde métrique)."),
  q("Pourquoi la portée d'un NDB est-elle plus grande sur mer ?", "L'onde de sol est moins atténuée sur une surface très conductrice comme l'eau de mer."),
  q("Avion à FL250, station VOR à 900 ft. Portée théorique ?", "1,23 × (√25 000 + √900) = 1,23 × (158 + 30) ≈ <strong>231 NM</strong>."),
)}` },
    ] },
    { id: "moyens", title: "Moyens radio sol", topics: [
      { id: "ndb-adf", title: "NDB et ADF", components: ["mmr", "compass"], layers: ["sondes"], view: "below",
        keywords: "NDB ADF radiocompas 190 1750 kHz relèvement relatif QDM QDR RMI effet de nuit réfraction côtière erreur quadrantale BFO",
        html: `<p>Le <strong>NDB</strong> émet une onde omnidirectionnelle en LF/MF (<strong>190–1750 kHz</strong>). L'<strong>ADF</strong> de bord, avec une antenne cadre et une antenne de lever de doute, indique le <strong>relèvement relatif</strong> (RB) de la station par rapport à l'axe de l'avion.</p>
${f("QDM = Cm + RB     ;     QDR = QDM ± 180°     ;     QUJ = Cv + RB")}
<p>Exemple : cap magnétique 085°, RB 122° : QDM = 207°, QDR = 027°. L'ADF mesure à l'avion : pour passer au vrai, on utilise la <strong>déclinaison au lieu de l'avion</strong> (à l'inverse du VOR, référencé à la déclinaison de la station).</p>
<p>Sur un <strong>RMI</strong> (rose mobile asservie au cap), la tête de l'aiguille indique directement le QDM et la queue le QDR.</p>
<h2>Portée et identification</h2>
<ul><li>Portée liée à la puissance : environ <strong>3√P</strong> NM sur mer et <strong>2√P</strong> NM sur terre (P en watts). Balises de locator : 10–25 NM.</li>
<li>Identification morse de 2 ou 3 lettres ; les émissions N0N A1A demandent le <strong>BFO</strong> pour entendre l'identification ; N0N A2A est audible directement. Pas d'alarme de panne à bord : surveiller l'identification en continu.</li></ul>
<h2>Erreurs</h2>
<div class="tw"><table><tbody>
<tr><td><strong>Effet de nuit</strong></td><td>Contamination par l'onde ionosphérique (polarisation modifiée) : aiguille instable, maximum au crépuscule et à l'aube.</td></tr>
<tr><td><strong>Réfraction côtière</strong></td><td>L'onde se courbe en traversant la côte ; erreur maximale pour un angle aigu avec la côte. Choisir une station proche de la côte ou une trajectoire perpendiculaire.</td></tr>
<tr><td><strong>Effet de relief</strong></td><td>Réflexions sur les pentes montagneuses : relèvements erronés, aiguille fluctuante.</td></tr>
<tr><td><strong>Orages</strong> (statique)</td><td>L'aiguille peut pointer vers un cumulonimbus actif.</td></tr>
<tr><td><strong>Erreur quadrantale</strong></td><td>Déformation du champ par la cellule métallique ; compensée à l'installation.</td></tr>
<tr><td>Interférences entre stations</td><td>Surtout la nuit ; portée protégée publiée.</td></tr>
<tr><td>Erreur d'inclinaison</td><td>En virage, l'antenne est inclinée : relèvement faussé.</td></tr></tbody></table></div>
<h2>VDF (radiogoniométrie VHF)</h2>
<p>La station sol mesure la direction d'où vient l'émission VHF de l'avion : l'avion n'a besoin que de sa radio. Le contrôleur donne un QDM, QDR, QTE ou QUJ ; plusieurs stations permettent un point. Classes de précision : <strong>A</strong> ±2°, <strong>B</strong> ±5°, <strong>C</strong> ±10°, <strong>D</strong> moins bonne que C. Portée optique ; service utile en ralliement (homing) ou pour un pilote égaré.</p>
<p>Précision exigée pour une approche NDB : ±5°. Le vent n'est pas compensé : en rapprochement, l'aiguille dérive si l'on garde le cap ; il faut corriger la dérive pour tenir un QDM.</p>
${a350(`<p>Les procédures NDB sont désormais généralement volées avec le guidage calculé par le FMS sur la trajectoire de la base de données, l'aiguille de l'ADF (si installé) servant de contrôle.</p>`)}
${exam(`<ul><li>QDM = Cm + RB ; déclinaison à l'avion pour l'ADF, à la station pour le VOR.</li><li>Effet de nuit maximal à l'aube et au crépuscule ; réfraction côtière à angle aigu.</li></ul>`)}
${quiz(
  q("Cap magnétique 300°, RB 090°. QDM ? QDR ?", "QDM = 300 + 90 = 390 − 360 = <strong>030°</strong> ; QDR = <strong>210°</strong>."),
  q("Pourquoi l'ADF n'a-t-il pas de drapeau de panne fiable ?", "L'aiguille reste sur une position même sans signal valable ; seule l'écoute de l'identification confirme le bon fonctionnement."),
)}` },
      { id: "vor-dme", title: "VOR et DME", components: ["vor-ant", "dme-ant", "mmr"], layers: ["sondes"], view: "tail",
        keywords: "VOR radiale 108 117,95 MHz 30 Hz référence variable Doppler VOR CDI TO FROM cône de silence DME distance oblique 962 1213 MHz jitter",
        html: `<h2>VOR</h2>
<ul><li>Bande <strong>108–117,95 MHz</strong>. Dans 108–112 MHz, les VOR utilisent les dixièmes <strong>pairs</strong> (les ILS les impairs).</li>
<li>Principe : comparaison de phase entre un signal de <strong>référence</strong> à 30 Hz (identique dans toutes les directions) et un signal <strong>variable</strong> à 30 Hz dont la phase dépend de la direction. Le déphasage égale la <strong>radiale</strong> (QDR magnétique, référencé à la déclinaison de la station). VOR conventionnel : référence en FM sur sous-porteuse 9960 Hz, variable en AM ; <strong>VOR Doppler</strong> : rôles inversés, beaucoup moins sensible aux erreurs de site.</li>
<li>Identification : 2–3 lettres morse à 1020 Hz ; peut être accompagnée de messages vocaux (ATIS sur certains VOR). Une absence d'identification signale une maintenance.</li>
<li>Portée : optique (formule 1,23), limitée par la puissance et la couverture publiée (DOC). Au-dessus de la station : <strong>cône de silence</strong> (indications instables).</li>
<li>Précision : ±5° environ (erreurs station, propagation, bord). Erreurs : de site (obstacles, relief), de propagation (« scalloping » : ondulations de l'aiguille), de l'équipement de bord.</li></ul>
<h2>Indicateur (CDI/HSI)</h2>
<ul><li>L'indication dépend de la <strong>position</strong> de l'avion, pas de son cap : TO/FROM indique de quel côté de la perpendiculaire à la route sélectionnée se trouve l'avion.</li>
<li>Pleine échelle : <strong>±10°</strong> (5 points de 2°). Si l'on vole en sens inverse de la route affichée, les indications sont inversées (sauf HSI).</li></ul>
${f("Écart latéral (NM) ≈ écart angulaire (°) × distance (NM) / 60")}
<p>Exemple : 3 points (6°) à 40 NM de la station : 4 NM hors de l'axe.</p>
<h2>DME</h2>
<ul><li>UHF <strong>962–1213 MHz</strong>, apparié en fréquence à un VOR, un ILS ou un TACAN (on sélectionne la fréquence VHF).</li>
<li>L'avion émet des paires d'impulsions ; la station répond après un retard fixe de 50 µs sur une fréquence décalée de 63 MHz. L'avion mesure le temps aller-retour : <strong>12,36 µs par NM</strong>. Son taux de répétition aléatoire (<strong>jitter</strong>) lui permet de reconnaître ses propres réponses.</li>
<li>Distance <strong>oblique</strong> : à la verticale, le DME indique la hauteur en NM. L'erreur est négligeable quand la distance dépasse largement la hauteur.</li>
<li>Capacité d'une station : environ 100 avions ; au-delà, elle répond en priorité aux signaux les plus forts.</li>
<li>Identification à 1350 Hz, environ une fois toutes les 30–40 s (une fois pour quatre identifications VOR).</li>
<li>Précision usuelle : ±0,25 NM + 1,25 % de la distance (ou mieux).</li>
<li>Une vitesse sol déduite du DME n'est exacte qu'en rapprochement ou éloignement direct de la station.</li></ul>
${f("Distance horizontale = √(distance oblique² − hauteur²)   (hauteur en NM : ft / 6076)")}
<p>Exemple : FL360 (≈ 5,9 NM) et DME 10 NM : distance horizontale ≈ 8,1 NM.</p>
${exam(`<ul><li>Radiale = QDR, déclinaison de la station.</li><li>CDI ±10° pleine échelle ; indication indépendante du cap.</li><li>DME : distance oblique, 12,36 µs/NM, ~100 avions, jitter.</li></ul>`)}
${quiz(
  q("Avion sur la radiale 090, route sélectionnée 270, indication ?", "TO, aiguille centrée : l'avion est à l'est de la station sur la route 270 vers elle."),
  q("À la verticale d'un DME au FL300, que lit-on ?", "Environ 4,9 NM (30 000 / 6076) : la hauteur de l'avion."),
  q("Pourquoi le VOR Doppler est-il plus précis ?", "Le signal variable est produit par un effet Doppler sur un grand cercle d'antennes : les réflexions sur le site affectent beaucoup moins la mesure de phase."),
)}` },
      { id: "ils", title: "ILS, marqueurs et catégories d'approche", components: ["ils-ant", "mmr", "radalt"], layers: ["sondes"], view: "front",
        keywords: "localizer glide 3° 90 150 Hz DDM couverture faux plans marqueurs OM MM IM catégories CAT I II III MLS",
        html: `<h2>Localizer (LOC)</h2>
<ul><li>VHF <strong>108,10–111,95 MHz</strong>, dixièmes <strong>impairs</strong> (40 canaux). Antenne au bout de piste opposé au seuil d'atterrissage.</li>
<li>Deux lobes modulés à <strong>90 Hz</strong> (à gauche vu par l'avion en approche) et <strong>150 Hz</strong> (à droite) ; le récepteur mesure la <strong>différence de taux de modulation</strong> (DDM), nulle sur l'axe et proportionnelle à l'écart angulaire.</li>
<li>Couverture : ±10° jusqu'à <strong>25 NM</strong>, de 10° à 35° jusqu'à <strong>17 NM</strong> ; au-delà de 35°, pas d'indication fiable (faux alignements possibles).</li>
<li>Pleine échelle ≈ ±2,5° (selon la longueur de piste, le faisceau est ajusté pour donner environ ±350 ft au seuil). Identification : 2–3 lettres à 1020 Hz.</li>
<li>Faisceau arrière : non utilisable sauf procédure publiée ; indications inversées sur un CDI.</li></ul>
<h2>Alignement de descente (GP, glide)</h2>
<ul><li>UHF <strong>329,15–335 MHz</strong>, appairé au LOC (sélection automatique). Antenne sur le côté de la piste, vers 300 m après le seuil.</li>
<li>90 Hz au-dessus, 150 Hz au-dessous ; plan nominal <strong>3°</strong>.</li>
<li>Couverture : ±8° de part et d'autre de l'axe jusqu'à <strong>10 NM</strong>, entre 0,45θ et 1,75θ au-dessus de l'horizontale.</li>
<li><strong>Faux plans</strong> au-dessus du vrai (le premier vers 6° pour un plan de 3°, souvent avec sens inversé) : intercepter toujours le glide <strong>par en dessous</strong>.</li>
<li>Pleine échelle ≈ ±0,7°.</li></ul>
${f("Plan à 3° : hauteur (ft) ≈ 318 × distance (NM) ≈ 300 ft/NM     ;     Vz (ft/min) ≈ 5 × vitesse sol (kt)")}
<p>Exemple : vitesse sol 140 kt : environ 700 ft/min. À 5 NM du seuil : environ 1500–1600 ft au-dessus du seuil.</p>
<h2>Radiobornes (75 MHz)</h2>
<div class="tw"><table><thead><tr><th>Borne</th><th>Distance usuelle</th><th>Son</th><th>Voyant</th></tr></thead><tbody>
<tr><td>Extérieure (OM)</td><td>4–7 NM</td><td>400 Hz, traits</td><td>Bleu</td></tr>
<tr><td>Médiane (MM)</td><td>≈ 0,6 NM (≈ 1050 m)</td><td>1300 Hz, points et traits alternés</td><td>Ambre</td></tr>
<tr><td>Intérieure (IM)</td><td>Près du seuil (CAT II)</td><td>3000 Hz, points</td><td>Blanc</td></tr></tbody></table></div>
<p>Elles sont souvent remplacées par des points DME.</p>
<h2>Catégories d'exploitation</h2>
<div class="tw"><table><thead><tr><th>Catégorie</th><th>Hauteur de décision</th><th>RVR</th></tr></thead><tbody>
<tr><td>CAT I</td><td>≥ 200 ft</td><td>≥ 550 m (ou visibilité ≥ 800 m)</td></tr>
<tr><td>CAT II</td><td>100–200 ft</td><td>≥ 300 m</td></tr>
<tr><td>CAT IIIA</td><td>&lt; 100 ft ou pas de DH</td><td>≥ 175–200 m</td></tr>
<tr><td>CAT IIIB</td><td>&lt; 50 ft ou pas de DH</td><td>50–175 m</td></tr>
<tr><td>CAT IIIC</td><td>Pas de DH</td><td>Pas de minimum de RVR</td></tr></tbody></table></div>
<p>Depuis octobre 2022, la réglementation européenne ne garde qu'une <strong>CAT III unique</strong> (DH &lt; 100 ft ou sans DH, RVR &lt; 300 m ou sans limite). Les sous-catégories A, B et C restent utilisées dans les manuels et les questions.</p>
<p>Les procédures par faible visibilité protègent les <strong>zones critiques et sensibles</strong> de l'ILS (pas de véhicule ni d'avion qui pourrait réfléchir le signal). L'équipement sol est surveillé : coupure ou alarme en cas de dérive du faisceau.</p>
<h2>MLS</h2><p>Système hyperfréquence (5031–5091 MHz, 200 canaux), à balayage en azimut (±40°) et en site, permettant des approches courbes ; peu déployé.</p>
${a350(`<p>Récepteurs multimodes (ILS, GLS, GNSS) ; atterrissage automatique certifié pour les opérations de faible visibilité ; la hauteur est fournie par les radioaltimètres.</p>`)}
${exam(`<ul><li>LOC : 90 Hz à gauche, 150 Hz à droite ; ±10° 25 NM, ±35° 17 NM.</li><li>GP : 90 Hz au-dessus ; ±8° 10 NM ; intercepter par en dessous (faux plans).</li><li>3° : 300 ft/NM, Vz = 5 × Vs.</li><li>OM bleu 400 Hz, MM ambre 1300 Hz, IM blanc 3000 Hz.</li></ul>`)}
${quiz(
  q("Vitesse sol 160 kt sur un glide à 3°. Vitesse verticale ?", "≈ 5 × 160 = <strong>800 ft/min</strong>."),
  q("Pourquoi intercepter le glide par en dessous ?", "Les faux plans se trouvent au-dessus du vrai : en arrivant par en dessous, le premier plan rencontré est le bon."),
  q("Quel voyant s'allume au passage de la borne médiane ?", "Ambre, avec un son à 1300 Hz en points et traits alternés."),
)}` },
    ] },
    { id: "radar", title: "Radar", topics: [
      { id: "radar", title: "Radar primaire et radar secondaire (SSR, mode S)", components: ["xpdr-ant", "wxr"], layers: ["sondes"], view: "front",
        keywords: "radar primaire impulsion PRF portée maximale non ambiguë durée d'impulsion largeur de faisceau MTI SSR 1030 1090 MHz mode A C S 4096 codes adresse 24 bits SPI ADS-B",
        html: `<h2>Radar primaire</h2>
<p>Le radar émet une impulsion et reçoit l'écho réfléchi par la cible : il n'exige <strong>aucun équipement à bord</strong>.</p>
${f("Distance = c × t / 2     ;     1 NM ↔ 12,36 µs aller-retour")}
${f("Portée maximale non ambiguë = c / (2 × PRF)   ≈ 81 000 / PRF (NM)")}
<ul><li><strong>PRF</strong> (fréquence de répétition des impulsions) : plus elle est basse, plus la portée non ambiguë est grande (il faut attendre l'écho avant l'impulsion suivante).</li>
<li><strong>Durée d'impulsion</strong> : une impulsion longue porte plus d'énergie (portée) mais augmente la <strong>distance minimale</strong> mesurable et dégrade la résolution en distance.</li>
<li><strong>Largeur de faisceau</strong> : plus il est étroit, meilleure est la résolution en azimut ; il faut une antenne grande devant λ.</li>
<li>Portée : augmente avec la puissance (la puissance doit être multipliée par 16 pour doubler la portée : l'écho décroît en 1/d⁴).</li>
<li><strong>MTI</strong> (indicateur de cibles mobiles) : élimine les échos fixes par effet Doppler.</li></ul>
<div class="tw"><table><tbody>
<tr><td>Radar de surveillance en route</td><td>Grandes longueurs d'onde (≈ 23 cm), portée 200–300 NM</td></tr>
<tr><td>Radar d'approche (terminal)</td><td>≈ 10 cm, portée 50–60 NM</td></tr>
<tr><td>Radar de surface (ASMR)</td><td>SHF (≈ 3 cm), haute résolution sur l'aire de mouvement</td></tr></tbody></table></div>
<h2>Radar secondaire (SSR)</h2>
<ul><li>Interrogation sol sur <strong>1030 MHz</strong>, réponse du transpondeur sur <strong>1090 MHz</strong>. Avantages : puissance bien plus faible (trajet aller simple), pas d'échos parasites, identification et altitude.</li>
<li><strong>Mode A</strong> : code à 4 chiffres octaux (0–7) : <strong>4096 codes</strong>. Codes spéciaux : 7500 (intervention illicite), 7600 (panne radio), 7700 (détresse), 2000 (entrée sans code assigné en Europe), 7000 (VFR, en Europe).</li>
<li><strong>Mode C</strong> : altitude pression (référence 1013,25) par paliers de <strong>100 ft</strong>.</li>
<li><strong>Mode S</strong> : <strong>adresse OACI de 24 bits</strong> propre à chaque avion, interrogations sélectives (moins de garbling et de fruit), altitude par 25 ft, liaison de données. Surveillance élémentaire (identification de vol, altitude) et améliorée (niveau sélectionné, cap, vitesses, inclinaison…). Il sert aussi au TCAS.</li>
<li><strong>IDENT</strong> : impulsion SPI pendant environ 18 s, qui fait ressortir le plot à l'écran.</li>
<li>Défauts du SSR classique : <strong>garbling</strong> (réponses de deux avions proches qui se chevauchent) et <strong>fruit</strong> (réponses à d'autres interrogateurs).</li>
<li><strong>ADS-B</strong> : l'avion diffuse lui-même sa position GNSS, sa vitesse et son identification (1090 MHz « squitter étendu ») ; pas d'interrogation.</li></ul>
${exam(`<ul><li>Distance = ct/2 ; PRF basse = portée non ambiguë grande ; impulsion longue = distance minimale plus grande.</li><li>SSR 1030/1090 ; mode A 4096 codes ; mode C 100 ft ; mode S adresse 24 bits, 25 ft.</li><li>7500, 7600, 7700.</li></ul>`)}
${quiz(
  q("PRF de 500 impulsions/s : portée maximale non ambiguë ?", "81 000 / 500 ≈ <strong>162 NM</strong>."),
  q("Pourquoi le SSR demande-t-il moins de puissance qu'un radar primaire ?", "Le signal ne fait qu'un trajet aller (en 1/d²) avant d'être réémis par le transpondeur, au lieu d'un aller-retour réfléchi (1/d⁴)."),
)}` },
      { id: "radar-bord", title: "Radar météo de bord et radioaltimètre", components: ["wxr", "radalt"], layers: ["sondes"], view: "front",
        keywords: "radar météo bande X 9,3 GHz faisceau pinceau cosécante WX WX+T MAP tilt gain atténuation radioaltimètre 4,3 GHz FMCW",
        html: `<h2>Radar météo</h2>
<ul><li>Bande X (≈ <strong>9,3–9,4 GHz</strong>, λ ≈ 3 cm) : bon compromis entre réflexion sur les gouttes et pénétration. Détecte la <strong>pluie et la grêle mouillée</strong>, pas la grêle sèche, la neige, les cristaux, la CAT ni les cendres.</li>
<li>Antenne plane à fentes stabilisée en roulis et tangage (données inertielles). Faisceau <strong>pinceau</strong> (3–5°) en mode météo ; faisceau élargi vers le bas (<strong>cosécante</strong>) en mode cartographie.</li>
<li>Modes : <strong>WX</strong> (météo), <strong>WX+T</strong> (turbulence par Doppler dans les précipitations, à courte distance, en magenta), <strong>MAP</strong> (relief, côtes, villes).</li>
<li>Réglages : <strong>tilt</strong> (inclinaison de l'antenne ; un tilt trop haut fait passer au-dessus d'un orage, trop bas affiche des échos de sol), <strong>gain</strong> (sensibilité ; calibré en mode normal pour lire les couleurs), portée.</li>
<li>Couleurs : vert, jaune, rouge, magenta par réflectivité croissante.</li></ul>
${f("Écart de hauteur (ft) ≈ 100 × distance (NM) × angle (°)")}
<p>Exemple : sommet d'écho qui disparaît avec un tilt de +2° à 40 NM (en tenant compte de la demi-largeur du faisceau) : environ 8000 ft au-dessus de l'avion.</p>
<h2>Limites</h2>
<ul><li><strong>Atténuation</strong> : une forte pluie absorbe l'énergie ; la zone derrière peut paraître vide (<strong>ombre radar</strong>). Se méfier d'un secteur sans écho derrière une cellule intense.</li>
<li>Le sommet d'un CB est sec et peu réfléchissant : sous-estimation de la hauteur des orages.</li>
<li>Formes dangereuses : crochets, doigts, bords festonnés, gradients très serrés, échos qui changent rapidement.</li>
<li>Évitement : de préférence au vent, à distance suffisante, jamais sous l'enclume (voir météorologie).</li></ul>
<h2>Radioaltimètre</h2>
<ul><li>Bande <strong>4,2–4,4 GHz</strong>, modulation de fréquence continue (FMCW) : la différence entre fréquence émise et reçue est proportionnelle à la hauteur.</li>
<li>Mesure la hauteur au-dessus du sol survolé, de 0 à environ <strong>2500 ft</strong> ; utilisée pour les annonces de hauteur, la DH en CAT II/III, l'arrondi automatique, l'avertisseur de proximité du sol et le TCAS.</li>
<li>Sensible au relief irrégulier en approche (terrain avant la piste) et aux brouillages par d'autres émissions proches de la bande.</li></ul>
${a350(`<p>Le radar de l'A350 balaie automatiquement plusieurs inclinaisons et reconstruit une image en trois dimensions des cellules ; il intègre la détection prédictive du cisaillement à basse altitude.</p>`)}
${exam(`<ul><li>Radar météo : bande X, eau liquide ; WX, WX+T, MAP ; atténuation et ombre radar.</li><li>Radioaltimètre : 4,2–4,4 GHz, jusqu'à 2500 ft.</li></ul>`)}
${quiz(
  q("Un orage intense est affiché à 30 NM, rien derrière. Peut-on passer derrière ?", "Pas sans prudence : l'atténuation peut masquer d'autres cellules. Il faut réduire la portée, varier le tilt et contourner largement."),
  q("Pourquoi le mode MAP utilise-t-il un faisceau en cosécante ?", "Pour éclairer le sol de façon uniforme sur une large plage de distances et obtenir une image cartographique."),
)}` },
    ] },
    { id: "gnss-pbn", title: "Navigation par satellite et PBN", topics: [
      { id: "gnss", title: "GNSS : principe, erreurs et intégrité", components: ["gnss-ant", "mmr", "fms"], layers: ["sondes"], view: "top",
        keywords: "GPS GLONASS Galileo BeiDou segments pseudo-distance 4 satellites L1 1575,42 MHz code C/A erreurs ionosphère DOP RAIM FDE masquage",
        html: `<h2>Segments</h2>
<ul><li><strong>Spatial</strong> : GPS (États-Unis) : 24 satellites nominaux (une trentaine en service) sur <strong>6 plans orbitaux</strong> inclinés à <strong>55°</strong>, altitude ≈ <strong>20 200 km</strong>, période ≈ 12 h.</li>
<li><strong>Contrôle</strong> : station maîtresse, stations de surveillance et antennes sol ; elles mesurent les orbites et les horloges et téléchargent les corrections.</li>
<li><strong>Utilisateur</strong> : récepteurs multicanaux.</li></ul>
<h2>Signaux</h2>
<ul><li>L1 = <strong>1575,42 MHz</strong> : code <strong>C/A</strong> civil (service SPS) ; code P(Y) militaire (PPS) sur L1 et L2 ; L5 (1176,45 MHz) civil pour la sécurité aérienne. Chaque satellite est reconnu par son code pseudo-aléatoire (PRN).</li>
<li>Message de navigation : éphémérides (orbite précise), almanach (toute la constellation), corrections d'horloge, modèle ionosphérique, état de santé.</li></ul>
<h2>Principe</h2>
<p>Le récepteur mesure le temps de propagation de chaque signal et en déduit une <strong>pseudo-distance</strong> (son horloge à quartz n'est pas synchronisée). Inconnues : x, y, z et l'écart d'horloge : il faut <strong>4 satellites</strong> pour une position 3D (3 avec l'altitude barométrique). La vitesse est obtenue par effet Doppler.</p>
<h2>Erreurs</h2>
<div class="tw"><table><tbody>
<tr><td><strong>Retard ionosphérique</strong></td><td>La plus importante ; réduite par le modèle transmis et surtout par la mesure bi-fréquence</td></tr>
<tr><td>Retard troposphérique</td><td>Humidité, satellites bas sur l'horizon</td></tr>
<tr><td>Horloge et éphémérides des satellites</td><td>Corrigées par le segment de contrôle</td></tr>
<tr><td>Trajets multiples</td><td>Réflexions sur la cellule ou au sol</td></tr>
<tr><td>Bruit du récepteur</td><td>Faible</td></tr>
<tr><td><strong>Géométrie (DOP)</strong></td><td>Satellites groupés = mauvaise précision ; la précision verticale est moins bonne que l'horizontale</td></tr></tbody></table></div>
<p>Angle de masquage : les satellites à moins d'environ 5° au-dessus de l'horizon ne sont pas utilisés.</p>
<h2>Intégrité, continuité, disponibilité</h2>
<ul><li><strong>Précision</strong> : écart entre position calculée et vraie (95 %).</li>
<li><strong>Intégrité</strong> : capacité à alerter à temps lorsque le système ne doit pas être utilisé.</li>
<li><strong>Continuité</strong> : fonctionnement sans interruption pendant l'opération ; <strong>disponibilité</strong> : proportion du temps où le service est utilisable.</li>
<li><strong>RAIM</strong> (contrôle autonome par le récepteur) : comparaison des mesures redondantes : <strong>5 satellites</strong> pour détecter un satellite défaillant (FD), <strong>6</strong> pour l'exclure (FDE) ; un de moins avec l'altitude barométrique. Prédiction RAIM avant le vol pour les approches.</li>
<li>Autres constellations : <strong>GLONASS</strong> (Russie, 3 plans à 64,8°), <strong>Galileo</strong> (Europe, 3 plans à 56°), <strong>BeiDou</strong> (Chine). Les récepteurs multi-constellations améliorent disponibilité et géométrie.</li>
<li>Vulnérabilités : brouillage et leurrage (signaux très faibles au sol), éruptions solaires.</li></ul>
${a350(`<p>Les MMR intègrent les récepteurs GNSS ; la position du FMS combine GNSS, centrales inertielles et radio (DME/DME) ; un brouillage GNSS fait passer sur les autres sources avec une précision réduite.</p>`)}
${exam(`<ul><li>GPS : 6 plans, 55°, 20 200 km ; 4 satellites pour la 3D.</li><li>Erreur principale : ionosphère.</li><li>RAIM : 5 détection, 6 exclusion.</li></ul>`)}
${quiz(
  q("Pourquoi faut-il 4 satellites et non 3 ?", "Il y a quatre inconnues : les trois coordonnées et l'erreur de l'horloge du récepteur."),
  q("Combien de satellites faut-il au RAIM pour exclure un satellite défaillant ?", "Six (cinq avec l'aide de l'altitude barométrique)."),
)}` },
      { id: "augmentation", title: "Augmentations : ABAS, SBAS, GBAS", components: ["gnss-ant", "mmr", "vhf-ant"], layers: ["sondes"], view: "front",
        keywords: "ABAS RAIM AAIM SBAS EGNOS WAAS MSAS GAGAN LPV GBAS GLS LAAS diffusion VHF",
        html: `<div class="tw"><table><thead><tr><th>Type</th><th>Principe</th><th>Usage</th></tr></thead><tbody>
<tr><td><strong>ABAS</strong> (à bord)</td><td>RAIM, ou <strong>AAIM</strong> qui combine le GNSS avec d'autres capteurs de bord (inertie, altimètre)</td><td>En route, terminal, approche LNAV</td></tr>
<tr><td><strong>SBAS</strong> (satellites)</td><td>Réseau de stations de référence et centres de calcul ; corrections différentielles et informations d'intégrité diffusées sur L1 par des <strong>satellites géostationnaires</strong>. Alerte en quelques secondes.</td><td>Approches <strong>LPV</strong> (guidage vertical, DA jusqu'à 200 ft), LP</td></tr>
<tr><td><strong>GBAS</strong> (sol)</td><td>Station au sol de l'aérodrome : corrections et données de segment final diffusées en <strong>VHF</strong> (108–117,975 MHz)</td><td>Approches <strong>GLS</strong> (CAT I, CAT II/III en cours de déploiement), plusieurs pistes par station</td></tr></tbody></table></div>
<p>SBAS régionaux : <strong>WAAS</strong> (États-Unis), <strong>EGNOS</strong> (Europe), <strong>MSAS</strong> (Japon), <strong>GAGAN</strong> (Inde), SDCM (Russie). La couverture SBAS ne vaut qu'à l'intérieur de la zone couverte par le réseau sol.</p>
<p>GBAS : couverture d'approche d'environ 20 NM dans l'axe et ±35° jusqu'à 15 NM ; une station alimente toutes les approches de l'aérodrome, sans faisceau sensible aux obstacles comme l'ILS.</p>
${exam(`<ul><li>SBAS = satellites géostationnaires → LPV ; GBAS = VHF sol → GLS.</li><li>EGNOS Europe, WAAS USA, MSAS Japon, GAGAN Inde.</li></ul>`)}
${quiz(
  q("Une approche LPV nécessite quelle augmentation ?", "Le SBAS (EGNOS en Europe)."),
)}` },
      { id: "pbn", title: "Navigation fondée sur les performances (PBN)", components: ["fms", "gnss-ant", "dme-ant"], layers: ["sondes"], view: "top",
        keywords: "PBN RNAV RNP spécification de navigation RNAV 10 RNP 4 RNAV 5 RNAV 1 RNP 1 RNP APCH LNAV LNAV/VNAV LPV RNP AR TSE fly-by fly-over RF terminaisons de trajectoire AIRAC",
        html: `<h2>Concept</h2>
<p>La PBN définit les exigences de navigation par les <strong>performances</strong> (précision, intégrité, continuité, fonctionnalités) plutôt que par l'équipement. Elle repose sur trois éléments : l'<strong>infrastructure</strong> (GNSS, DME, VOR), la <strong>spécification de navigation</strong> et l'<strong>application</strong> (route, SID, STAR, approche).</p>
<ul><li><strong>RNAV x</strong> : l'avion tient la route à <strong>x NM</strong> près pendant 95 % du temps de vol.</li>
<li><strong>RNP x</strong> : idem, avec en plus une <strong>surveillance des performances et une alerte à bord</strong>.</li></ul>
${f("TSE = √(PDE² + FTE² + NSE²)")}
<p><strong>PDE</strong> : erreur de définition de trajectoire (base de données, considérée nulle si elle est valide) ; <strong>FTE</strong> : erreur technique de vol (pilotage, pilote automatique) ; <strong>NSE</strong> : erreur du système de navigation.</p>
<h2>Spécifications</h2>
<div class="tw"><table><thead><tr><th>Spécification</th><th>Phase</th></tr></thead><tbody>
<tr><td>RNAV 10</td><td>Océanique, régions éloignées (deux systèmes indépendants à longue portée)</td></tr>
<tr><td>RNP 4, RNP 2</td><td>Océanique / en route ; GNSS requis</td></tr>
<tr><td>RNAV 5</td><td>En route continental (B-RNAV en Europe) ; saisie manuelle de points admise</td></tr>
<tr><td>RNAV 1 / RNAV 2</td><td>En route, SID, STAR (P-RNAV en Europe) ; procédures extraites de la base de données</td></tr>
<tr><td>RNP 1, A-RNP</td><td>Arrivées, départs, en route ; A-RNP ajoute RF, transitions à rayon fixe, etc.</td></tr>
<tr><td>RNP APCH</td><td>Approche : minimums <strong>LNAV</strong> (MDA), <strong>LNAV/VNAV</strong> (DA, vertical barométrique ou SBAS), <strong>LPV</strong> (DA, SBAS), LP</td></tr>
<tr><td>RNP AR APCH</td><td>Approches à autorisation spécifique, RNP 0,3 à 0,1, segments courbes RF, contraintes de relief</td></tr>
<tr><td>RNP 0,3</td><td>Hélicoptères</td></tr></tbody></table></div>
<h2>Construction des trajectoires</h2>
<ul><li>Points <strong>fly-by</strong> (virage anticipé, par défaut) et <strong>fly-over</strong> (virage après le passage du point).</li>
<li>Segments <strong>RF</strong> (rayon constant autour d'un centre), transitions à rayon fixe (FRT) en route ; décalages latéraux parallèles (offset) possibles.</li>
<li><strong>Terminaisons de trajectoire</strong> (codage ARINC 424) : IF (point initial), TF (route entre deux points), DF (direct vers un point), CF (route vers un point), RF (arc), CA/FA/VA (route, depuis un point, ou cap jusqu'à une altitude), HM/HA/HF (attentes)…</li></ul>
<h2>Exploitation</h2>
<ul><li>Base de données valide pour le cycle <strong>AIRAC</strong> en cours (28 jours) ; contrôles de vraisemblance ; pas de création ni de modification manuelle des points d'une procédure terminale.</li>
<li>Vérifier l'annonce de la bonne précision (RNP) sur l'écran et les capteurs utilisés ; écart latéral affiché.</li>
<li>En approche RNP APCH, l'écart latéral ne doit pas dépasser environ la moitié de la valeur RNP ; au-delà, ou en cas d'alerte de perte de performance, remise des gaz et information de l'ATC (« UNABLE RNP »).</li>
<li>Prédiction de disponibilité GNSS (RAIM ou SBAS) avant une approche RNP ; moyens conventionnels de secours selon les exigences.</li></ul>
${a350(`<p>Le FMS de l'A350 calcule une erreur de position estimée et la compare à la RNP requise ; l'avion vole les approches LNAV, LNAV/VNAV et, sous autorisation, RNP AR avec segments RF, en pilotage automatique. Les approches LPV dépendent du récepteur SBAS installé (option de l'exploitant).</p>`)}
${exam(`<ul><li>RNP = RNAV + surveillance et alerte à bord.</li><li>TSE = √(PDE² + FTE² + NSE²).</li><li>RNAV 5 en route Europe ; RNAV 1 SID/STAR ; RNP APCH : LNAV, LNAV/VNAV, LPV ; RNP AR : autorisation spécifique.</li></ul>`)}
${quiz(
  q("Quelle différence fondamentale entre RNAV 1 et RNP 1 ?", "Les deux exigent ±1 NM pendant 95 % du temps ; RNP 1 impose en plus une surveillance de performance et une alerte à bord."),
  q("Quels minimums une approche LPV publie-t-elle, et avec quoi ?", "Une DA (approche avec guidage vertical) ; elle exige le SBAS."),
  q("En RNP APCH, l'avion s'écarte d'une valeur supérieure à la moitié de la RNP sur le segment final. Que faire ?", "Interrompre l'approche (remise des gaz) et en informer l'ATC."),
)}` },
    ] },
  ],
};
