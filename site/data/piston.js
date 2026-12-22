// 021 — moteur à pistons, hélice et turbopropulseur, sur le Cessna 172 (chapitre « piston » de l'AGK)
import { box, exam, f, q, quiz } from "./_h.js";
const c172 = (html) => box("Sur le Cessna 172", html, "a350");
const table = (head, rows) => `<div class="tw"><table><thead><tr>${head.map((h) => `<th>${h}</th>`).join("")}</tr></thead><tbody>${rows.map((r) => `<tr>${r.map((c) => `<td>${c}</td>`).join("")}</tr>`).join("")}</tbody></table></div>`;

export default {
  id: "piston",
  title: "Moteur à pistons et hélice (Cessna 172)",
  topics: [
    {
      id: "avion",
      title: "L'avion école : cellule et circuits",
      keywords: "Cessna 172 C172 avion léger monomoteur aile haute hauban train fixe sélecteur carburant purge évent batterie alternateur 28 V câbles P-Mentor Tecnam Rotax",
      html: `<p>Le Cessna 172 sert ici de référence pour tout ce qu'un long-courrier ne montre pas : moteur à pistons, hélice, commandes à câbles, carburant par gravité. Le curseur « Éclater » sépare les ensembles ; la seconde vue montre les circuits à travers la peau.</p>
<h2>Cellule</h2>
<ul><li><strong>Semi-monocoque</strong> en alliage d'aluminium : cadres, lisses et revêtement travaillant. Aile haute <strong>semi-cantilever</strong> : le hauban travaille en traction en vol et réduit la flexion à l'emplanture.</li>
<li>Le <strong>bâti moteur</strong>, en tubes d'acier, se fixe sur la <strong>cloison pare-feu</strong>. Des silentblocs filtrent les vibrations.</li>
<li>Train tricycle fixe : lames élastiques à l'arrière, jambe oléopneumatique orientable à l'avant.</li></ul>
<h2>Circuits</h2>
${table(["Circuit", "Principe", "À contrôler"], [
  ["<strong>Carburant</strong>", "Un réservoir par aile, écoulement par <strong>gravité</strong> vers un sélecteur (gauche, les deux, droite), puis filtre et moteur", "Purge de chaque point bas, évents libres, jauges recoupées par un contrôle visuel"],
  ["<strong>Électricité</strong>", "Alternateur entraîné par le moteur et batterie, réseau continu <strong>28 V</strong>, une ou deux barres, disjoncteurs", "Ampèremètre, alarme de sous-tension"],
  ["<strong>Commandes</strong>", "Câbles, poulies et guignols ; volets électriques", "Débattement libre et dans le bon sens"],
  ["<strong>Freins</strong>", "Un maître-cylindre par palonnier, circuits gauche et droit séparés", "Pression ferme, pas de fuite"],
])}
<h2>Une aile basse change le circuit carburant</h2>
<p>Réservoirs sous le moteur : la gravité ne suffit plus. Il faut une <strong>pompe mécanique</strong> entraînée par le moteur, doublée d'une <strong>pompe électrique</strong> mise en marche au démarrage, au décollage et à l'atterrissage, et le sélecteur ne propose en général que gauche ou droite. C'est le cas d'un avion école à aile basse comme le Tecnam P-Mentor.</p>
${c172(`<p>Version S : quatre places, 11 m d'envergure, 1 157 kg (2 550 lb) de masse maximale au décollage, moteur de 180 ch à injection. Les moteurs à injection ajoutent une pompe électrique auxiliaire, même avec une aile haute.</p>`)}
${exam(`<ul><li>Aile haute : alimentation par gravité possible. Aile basse : pompes obligatoires.</li><li>Évent bouché : dépression dans le réservoir, débit qui baisse, arrêt moteur possible avec du carburant à bord.</li><li>L'eau est plus dense que l'essence : elle descend au point bas, d'où la purge avant le premier vol et après chaque plein.</li></ul>`)}
${quiz(
  q("Panne d'alternateur en vol : le moteur s'arrête-t-il ?", "Non. L'allumage vient des magnétos, indépendantes du circuit électrique. Il faut délester et se poser avant l'épuisement de la batterie. Exception : les moteurs à allumage et injection électroniques, qui ont besoin d'une source électrique, donc d'une alimentation redondante."),
  q("Quel effort subit le hauban d'une aile haute en vol normal ?", "Une traction : la portance soulève l'aile. Au sol, il travaille en compression."),
)}`,
    },
    {
      id: "cycle",
      title: "Le cycle à quatre temps",
      keywords: "quatre temps admission compression combustion détente échappement cycle Otto cycle Beau de Rochas cylindrée rapport volumétrique course alésage bielle vilebrequin arbre à cames soupape croisement ordre d'allumage diesel",
      html: `<p>Un cycle prend <strong>quatre courses de piston, soit deux tours de vilebrequin</strong>. Une seule course produit du travail. Tournez le vilebrequin à la main avec le curseur pour suivre pistons et soupapes.</p>
${table(["Temps", "Piston", "Soupapes", "Ce qui se passe"], [
  ["1. <strong>Admission</strong>", "Descend", "Admission ouverte", "Le mélange air-essence entre"],
  ["2. <strong>Compression</strong>", "Monte", "Fermées", "Pression et température montent ; étincelle vers 25° avant le point mort haut"],
  ["3. <strong>Combustion-détente</strong>", "Descend", "Fermées", "Combustion à volume presque constant, seul temps moteur"],
  ["4. <strong>Échappement</strong>", "Monte", "Échappement ouvert", "Les gaz brûlés sortent"],
])}
<h2>Les réglages réels</h2>
<ul><li>L'admission s'ouvre <strong>avant</strong> le point mort haut et se ferme <strong>après</strong> le point mort bas : l'inertie des gaz améliore le remplissage. L'échappement s'ouvre avant le point mort bas et se ferme après le point mort haut.</li>
<li><strong>Croisement</strong> (valve overlap) : les deux soupapes sont ouvertes en même temps autour du point mort haut. Les gaz sortants aspirent le mélange frais.</li>
<li><strong>Avance à l'allumage</strong> : la combustion prend du temps. L'étincelle part assez tôt pour que la pression culmine juste après le point mort haut.</li>
<li>L'<strong>arbre à cames</strong> tourne à la moitié du régime du vilebrequin : chaque soupape s'ouvre une fois tous les deux tours.</li></ul>
<h2>Les grandeurs</h2>
${f("Cylindrée = surface du piston × course × nombre de cylindres")}
${f("Rapport volumétrique = (volume balayé + volume mort) / volume mort")}
<p>Un rapport volumétrique élevé améliore le rendement et exige un carburant plus résistant à la détonation.</p>
<h2>Dispositions et diesel</h2>
<ul><li>Cylindres <strong>opposés à plat</strong> : moteur compact, bien équilibré, faible surface frontale, refroidissement par air facile. En ligne, en V ou en étoile existent aussi.</li>
<li><strong>Diesel</strong> : l'air seul est comprimé fortement, le carburant injecté s'enflamme sans bougie. Ni magnéto ni givrage de carburateur, consommation plus faible, fonctionnement au Jet A-1. La puissance se règle par la quantité injectée.</li></ul>
${c172(`<p>Quatre cylindres opposés, 5,9 l (361 pouces cubes), rapport 8,5, prise directe sur l'hélice, 180 ch à 2 700 tr/min. Ordre d'allumage 1-3-2-4 : une combustion tous les 180° de vilebrequin.</p>`)}
${exam(`<ul><li>Quatre temps = deux tours = une étincelle utile par cylindre.</li><li>Arbre à cames : moitié du régime.</li><li>Le remplissage (rendement volumétrique) d'un moteur atmosphérique est toujours inférieur à 100 %.</li></ul>`)}
${quiz(
  q("À 2 400 tr/min, combien de fois par minute la soupape d'admission d'un cylindre s'ouvre-t-elle ?", "1 200 fois : une ouverture tous les deux tours."),
  q("Volume balayé 1 500 cm³, volume mort 200 cm³ : quel rapport volumétrique ?", "(1 500 + 200) / 200 = 8,5."),
  q("Pourquoi l'étincelle jaillit-elle avant le point mort haut ?", "La flamme met un temps fini à parcourir la chambre. L'avance place le pic de pression juste après le point mort haut, là où il pousse le mieux sur la bielle."),
)}`,
    },
    {
      id: "carburation",
      title: "Carburateur, injection et givrage",
      keywords: "carburateur venturi gicleur papillon flotteur ralenti pompe d'accélération économiseur réchauffage carburateur givrage injection vapor lock amorçage avgas 100LL Jet A-1 mogas indice d'octane",
      html: `<p>Le moteur a besoin d'environ <strong>15 kg d'air pour 1 kg d'essence</strong>. Le carburateur dose l'essence par la dépression d'un venturi ; l'injection la pousse sous pression près de chaque soupape.</p>
<h2>Carburateur à flotteur</h2>
<ul><li>Le <strong>flotteur</strong> tient le niveau de la cuve constant. L'air accélère dans le <strong>venturi</strong>, sa pression baisse, l'essence monte par le gicleur.</li>
<li>Le <strong>papillon</strong>, commandé par la manette des gaz, règle la quantité de mélange. La commande de <strong>richesse</strong> réduit le débit d'essence, et l'étouffoir (tirée à fond) arrête le moteur.</li>
<li>Circuit de <strong>ralenti</strong>, <strong>pompe d'accélération</strong> pour les remises de gaz rapides, <strong>économiseur</strong> qui enrichit à pleine puissance.</li></ul>
<h2>Givrage du carburateur</h2>
<p>La détente au venturi et l'évaporation de l'essence refroidissent l'air de <strong>20 à 30 °C</strong>. Avec de l'air humide, la glace se forme au papillon par temps clair, avec une température extérieure positive.</p>
${table(["Hélice", "Premier signe", "Action"], [
  ["Pas fixe", "Le <strong>régime</strong> baisse sans toucher aux gaz", "Réchauffage <strong>à fond</strong>"],
  ["Vitesse constante", "La <strong>pression d'admission</strong> baisse, le régime ne bouge pas", "Réchauffage à fond"],
])}
<ul><li>Le risque est le plus grand à puissance réduite : papillon presque fermé en descente. On chauffe <strong>avant</strong> de réduire.</li>
<li>L'air réchauffé est moins dense et contourne le filtre : mélange plus riche, puissance en baisse. On le coupe pour le décollage et la remise de gaz.</li>
<li>Si la glace fond, le moteur tousse puis le régime dépasse sa valeur de départ. Il faut garder le réchauffage.</li></ul>
<h2>Injection</h2>
<ul><li>Pompe, doseur (servo), répartiteur, puis un injecteur par cylindre en amont de la soupape. Répartition plus égale, meilleure réponse, <strong>pas de givrage au venturi</strong>.</li>
<li>Inconvénients : démarrage à chaud difficile à cause des bulles de vapeur (<strong>vapor lock</strong>), buses fines sensibles aux impuretés. Un <strong>air alternatif</strong> prend le relais si le filtre givre.</li></ul>
<h2>Carburants</h2>
${table(["Carburant", "Couleur", "Usage"], [
  ["Avgas <strong>100LL</strong>", "Bleu", "Moteurs à pistons à allumage commandé"],
  ["Avgas UL91 / UL94", "Sans colorant", "Moteurs approuvés seulement"],
  ["<strong>Jet A-1</strong>", "Incolore à paille", "Turbines et diesels"],
])}
${exam(`<ul><li>Indice d'octane trop bas : détonation. On peut monter d'un grade, jamais descendre.</li><li>Du Jet A-1 dans un moteur à essence provoque une détonation destructrice au décollage.</li><li>Givrage de carburateur : le plus sévère avec une forte humidité et des températures douces, à puissance de descente.</li></ul>`)}
${quiz(
  q("Pas fixe, croisière à 15 °C dans l'air humide : le régime baisse lentement. Première action ?", "Tirer le réchauffage du carburateur à fond et le laisser, même si le moteur tousse pendant la fonte."),
  q("Pourquoi ne pas décoller avec le réchauffage ?", "L'air chaud, moins dense, réduit la puissance et rapproche le moteur de la détonation. Il n'est pas filtré non plus."),
)}`,
    },
    {
      id: "allumage",
      title: "Allumage, magnétos et démarrage",
      keywords: "magnéto double allumage bougie avance impulse coupling vibreur fil de masse P-lead essai magnétos chute de régime démarreur solénoïde démarrage noyé hélice dangereuse",
      html: `<p>Chaque cylindre a <strong>deux bougies</strong>, chacune alimentée par une magnéto différente. Une magnéto est un aimant entraîné par le moteur : elle produit sa propre haute tension, sans batterie ni alternateur.</p>
<h2>Pourquoi deux circuits</h2>
<ul><li><strong>Sécurité</strong> : une magnéto en panne n'arrête pas le moteur.</li>
<li><strong>Puissance</strong> : deux fronts de flamme brûlent le mélange plus vite et plus complètement. C'est pourquoi le régime baisse un peu sur une seule magnéto.</li></ul>
<h2>Couper une magnéto, c'est la mettre à la masse</h2>
<p>La clé sur OFF relie les enroulements primaires à la masse par un fil, le <strong>P-lead</strong>. Fil rompu : la magnéto reste <strong>active clé sur OFF</strong>. Une hélice tournée à la main peut alors démarrer le moteur.</p>
<h2>Essai des magnétos</h2>
${table(["Constat", "Interprétation"], [
  ["Petite chute de régime sur L et sur R", "Normal"],
  ["Chute trop forte ou moteur rugueux", "Bougie encrassée, fil ou magnéto défectueux"],
  ["<strong>Aucune chute</strong>", "L'autre magnéto n'est pas coupée : fil de masse rompu, ou calage trop avancé"],
  ["Le moteur s'arrête sur une position", "Magnéto choisie hors service"],
])}
<p>Limites usuelles : 150 à 175 tr/min de chute au plus et 50 tr/min d'écart entre les deux. Le manuel de vol fait foi.</p>
<h2>Démarrage</h2>
<ul><li>À la vitesse du démarreur, une magnéto tourne trop lentement. L'<strong>accouplement à impulsion</strong> (impulse coupling) retient l'aimant avec un ressort puis le lâche : étincelle plus forte et <strong>retardée</strong>, pour éviter le retour de bielle.</li>
<li>Pression d'huile dans le vert en <strong>30 secondes</strong>, sinon arrêt immédiat. Un peu plus par grand froid.</li>
<li>Voyant du démarreur resté allumé : démarreur encore engagé, couper le moteur.</li>
<li>Feu au carburateur pendant le démarrage : <strong>continuer à lancer</strong> pour aspirer les flammes, puis couper l'essence.</li>
<li>Moteur noyé : richesse sur étouffoir, gaz ouverts, démarreur, puis reprise normale.</li></ul>
${exam(`<ul><li>Magnéto coupée = primaire à la masse.</li><li>Panne électrique totale : le moteur à magnétos continue de tourner.</li><li>On arrête le moteur par l'étouffoir pour vider les cylindres : il ne reste pas de mélange à enflammer.</li></ul>`)}
${quiz(
  q("Aucune chute de régime sur la position R : faut-il s'en réjouir ?", "Non. La magnéto gauche n'est probablement pas coupée. L'avion présente un risque de démarrage intempestif : le signaler et ne pas voler."),
  q("Quel rôle joue l'accouplement à impulsion ?", "Il donne à l'aimant une rotation rapide au démarrage et retarde l'étincelle. Il se dégage dès que le moteur tourne."),
)}`,
    },
    {
      id: "refroidissement",
      title: "Refroidissement et lubrification",
      keywords: "refroidissement par air ailettes déflecteurs volets de capot CHT huile carter humide sec pression température choc thermique radiateur viscosité 15W50 W100 reniflard",
      html: `<p>Environ un tiers de l'énergie du carburant devient du travail. Le reste part à l'échappement et dans le métal : le refroidissement par air et l'huile doivent l'évacuer.</p>
<h2>Refroidissement par air</h2>
<ul><li>L'air entre par le nez, passe <strong>de haut en bas</strong> entre les ailettes grâce aux <strong>déflecteurs</strong> (baffles), puis sort sous le capot. Un déflecteur manquant crée un point chaud.</li>
<li>Des <strong>volets de capot</strong> (cowl flaps) règlent la sortie d'air sur les moteurs plus puissants : ouverts au sol et en montée, fermés en croisière et en descente.</li>
<li>L'indicateur est la <strong>CHT</strong>, température de culasse. La limite est de l'ordre de 260 °C (500 °F) sur ce type de moteur.</li></ul>
<h2>Température trop élevée : que faire</h2>
<ol><li>Baisser le nez : plus de vitesse, plus d'air.</li><li>Enrichir.</li><li>Réduire la puissance.</li><li>Ouvrir les volets de capot s'il y en a.</li></ol>
<p>À l'inverse, une longue descente moteur réduit refroidit les cylindres trop vite. On garde un filet de gaz et on réduit par paliers.</p>
<h2>Lubrification</h2>
<ul><li>L'huile <strong>lubrifie, refroidit, étanche, nettoie et protège</strong> de la corrosion.</li>
<li><strong>Carter humide</strong> : l'huile est stockée dans le bas du moteur, une pompe suffit. <strong>Carter sec</strong> : réservoir séparé et pompe de récupération, utilisé en voltige et sur les moteurs en étoile.</li>
<li>Pompe à engrenages → clapet de surpression → filtre → radiateur avec dérivation thermostatique → paliers. Un clapet contourne un filtre bouché.</li></ul>
${table(["Pression", "Température", "Cause probable", "Action"], [
  ["Basse", "<strong>Élevée</strong>", "Manque d'huile, fuite", "Se poser dès que possible, prévoir la panne moteur"],
  ["Basse", "Normale", "Indicateur ou clapet", "Surveiller la température, se poser au terrain le plus proche"],
  ["Élevée", "Basse", "Huile froide, trop visqueuse", "Attendre le réchauffage"],
])}
${c172(`<p>Pas de volets de capot : la sortie d'air est fixe. Carter humide de 8 US quarts environ. La vue du capot ouvert montre les déflecteurs et le radiateur d'huile.</p>`)}
${exam(`<ul><li>Montée lente à pleine puissance = pire cas pour le refroidissement.</li><li>Mélange riche = cylindres plus froids.</li><li>Moteur froid : la pression d'huile est d'abord élevée, puis elle baisse quand l'huile s'échauffe.</li></ul>`)}
${quiz(
  q("La pression d'huile tombe et la température monte. Diagnostic ?", "Perte d'huile réelle : les deux indications concordent. Atterrir au plus vite et préparer un atterrissage sans moteur."),
  q("Pourquoi l'air passe-t-il de haut en bas dans un capot de moteur à plat ?", "Les déflecteurs forment au-dessus des cylindres une chambre en surpression. L'air traverse les ailettes vers la zone de basse pression en bas du capot, où se trouve aussi la sortie."),
)}`,
    },
    {
      id: "melange",
      title: "Richesse, détonation et pré-allumage",
      keywords: "richesse mélange stœchiométrique pauvre riche EGT CHT best power best economy lean of peak rich of peak détonation pré-allumage cliquetis calamine appauvrir altitude",
      html: `<p>En montant, l'air devient moins dense alors que le débit d'essence change peu : le mélange <strong>s'enrichit tout seul</strong>. On appauvrit pour retrouver la puissance, réduire la consommation et garder les bougies propres.</p>
${table(["Rapport air / essence (masse)", "Réglage", "Effet"], [
  ["≈ 9 à 11", "Plein riche", "Refroidit, éloigne la détonation ; décollage au niveau de la mer"],
  ["≈ 12,5", "<strong>Puissance maximale</strong> (best power)", "EGT inférieure au pic de 50 à 80 °C, côté riche"],
  ["≈ 15", "<strong>Mélange exact</strong>", "Pic d'EGT"],
  ["≈ 16", "<strong>Économie maximale</strong> (best economy)", "Pic d'EGT ou juste côté pauvre"],
  ["> 18", "Trop pauvre", "Ratés, moteur rugueux"],
])}
<h2>Appauvrir en pratique</h2>
<ul><li><strong>Avec EGT</strong> : appauvrir jusqu'au pic, puis enrichir de la valeur donnée par le manuel.</li>
<li><strong>Sans EGT, pas fixe</strong> : appauvrir jusqu'au régime maximal, puis jusqu'aux premières vibrations, enrichir jusqu'à un fonctionnement régulier.</li>
<li>Au-dessus de 75 % de puissance : <strong>plein riche</strong>, sauf consigne contraire. Terrain en altitude (au-delà de 3 000 ft d'altitude-pression) : appauvrir au point fixe pour le régime maximal avant le décollage.</li>
<li>En descente, <strong>enrichir progressivement</strong> : un mélange réglé en altitude devient trop pauvre plus bas.</li></ul>
<h2>Détonation et pré-allumage</h2>
${table(["", "Détonation", "Pré-allumage"], [
  ["<strong>Quoi</strong>", "Le mélange restant explose <strong>après</strong> l'étincelle, spontanément", "Le mélange s'enflamme <strong>avant</strong> l'étincelle"],
  ["<strong>Cause</strong>", "Carburant d'indice trop bas, mélange pauvre à forte puissance, température ou pression d'admission trop élevées", "Point chaud : calamine, bougie ou soupape incandescente"],
  ["<strong>Signe</strong>", "CHT en hausse rapide, perte de puissance, cognement rarement audible", "Vibrations, CHT en hausse, retours"],
  ["<strong>Action</strong>", "Enrichir, réduire la puissance, augmenter la vitesse", "Réduire la puissance, enrichir"],
])}
<p>L'une entraîne l'autre : la détonation surchauffe la chambre, le point chaud qui en résulte provoque un pré-allumage.</p>
${exam(`<ul><li>Pic d'EGT = mélange proche du mélange exact.</li><li>La CHT maximale se situe légèrement du côté riche du pic d'EGT.</li><li>Détonation : étincelle d'abord. Pré-allumage : combustion d'abord.</li></ul>`)}
${quiz(
  q("Pourquoi un mélange riche protège-t-il de la détonation ?", "L'essence en excès absorbe de la chaleur en s'évaporant et ralentit la combustion : la température de fin de combustion baisse."),
  q("Croisière au FL085, richesse réglée, puis descente à 2 000 ft sans y toucher. Conséquence ?", "La densité de l'air augmente, le mélange s'appauvrit : baisse de puissance, températures en hausse, moteur qui peut s'arrêter à la remise de puissance."),
)}`,
    },
    {
      id: "puissance",
      title: "Puissance, altitude et suralimentation",
      keywords: "puissance couple BHP pression d'admission MAP rendement volumétrique altitude-densité turbocompresseur compresseur wastegate altitude critique échangeur intercooler overboost atmosphérique FADEC consommation spécifique",
      html: `${f("Puissance = couple × vitesse de rotation")}
<p>Le couple dépend de la masse de mélange brûlée à chaque cycle, donc de la <strong>pression d'admission</strong> (MAP) et de la température. À richesse donnée, MAP et régime fixent la puissance.</p>
<h2>Moteur atmosphérique</h2>
<ul><li>La MAP ne dépasse pas la pression ambiante. Pleins gaz au niveau de la mer : environ 29 inHg moteur tournant, 29,92 à l'arrêt en atmosphère standard.</li>
<li>La puissance maximale baisse d'environ <strong>3 % par 1 000 ft</strong> d'altitude-densité. 75 % de puissance n'est plus disponible au-dessus de 7 000 à 8 000 ft.</li>
<li>Air chaud, bas de pression ou humide : moins d'oxygène par litre, moins de puissance.</li>
<li>Papillon partiellement fermé, à MAP et régime constants, la puissance <strong>augmente légèrement</strong> en montant : air d'admission plus froid et contre-pression d'échappement plus faible.</li></ul>
<h2>Suralimentation</h2>
${table(["", "Compresseur mécanique (supercharger)", "Turbocompresseur"], [
  ["<strong>Entraînement</strong>", "Vilebrequin, par engrenages", "Turbine dans l'échappement"],
  ["<strong>Coût</strong>", "Prend de la puissance au moteur", "Énergie en grande partie récupérée, contre-pression"],
  ["<strong>Régulation</strong>", "Papillon, parfois deux vitesses", "<strong>Wastegate</strong> qui détourne une partie des gaz"],
  ["<strong>Points d'attention</strong>", "Surpression à basse altitude", "Temps de réponse, températures, refroidissement avant l'arrêt"],
])}
<ul><li><strong>Altitude critique</strong> : altitude la plus haute où la MAP maximale est tenue pleins gaz. La wastegate y est complètement fermée. Au-dessus, le moteur se comporte comme un atmosphérique.</li>
<li>Comprimer l'air le chauffe : marge à la détonation plus faible. Un <strong>échangeur</strong> (intercooler) le refroidit.</li>
<li>Remise de gaz franche : risque de dépasser la MAP limite (<strong>overboost</strong>).</li></ul>
<h2>Régulation électronique</h2>
<p>Un <strong>FADEC</strong> de moteur à pistons règle allumage, richesse et pas à partir d'une seule manette. Il lui faut une alimentation électrique secourue. Le Rotax 912 iS du Tecnam P-Mentor en est proche : injection et allumage électroniques doublés, réducteur entre le vilebrequin (5 800 tr/min au décollage) et l'hélice, culasses refroidies par liquide.</p>
${exam(`<ul><li>Atmosphérique : puissance ↓ dès que l'altitude-densité ↑.</li><li>Turbo : wastegate ouverte au sol, fermée à l'altitude critique.</li><li>Moteur arrêté, l'indicateur de MAP affiche la pression ambiante.</li></ul>`)}
${quiz(
  q("Pourquoi laisser tourner un moteur turbocompressé au ralenti avant de le couper ?", "La turbine est très chaude et tourne vite. L'huile qui la lubrifie et la refroidit s'arrête avec le moteur : sans refroidissement préalable, elle se carbonise dans les paliers."),
  q("Un moteur atmosphérique donne 180 ch au niveau de la mer. Ordre de grandeur pleins gaz à 8 000 ft d'altitude-densité ?", "Environ 24 % de moins, soit 135 à 140 ch : à peu près 75 %."),
)}`,
    },
    {
      id: "helice",
      title: "Hélice à vitesse constante et régulateur",
      keywords: "hélice vitesse constante constant speed CSU régulateur governor masselottes ressort taré pas fixe petit pas grand pas pression d'huile moment de torsion centrifuge drapeau accumulateur manette bleue régime",
      html: `<p>Une hélice à <strong>pas fixe</strong> n'est efficace qu'autour d'une vitesse. Une hélice à <strong>vitesse constante</strong> change son calage pour garder le régime choisi. Déplacez les trois curseurs : le régime revient toujours à la valeur demandée tant que les pales ne touchent pas une butée.</p>
<h2>Le régulateur</h2>
<ol><li>La manette bleue comprime plus ou moins le <strong>ressort taré</strong> (speeder spring) : c'est le régime demandé.</li>
<li>Des <strong>masselottes</strong>, entraînées par le moteur, s'écartent avec le régime et s'opposent au ressort.</li>
<li>Leur équilibre place un <strong>tiroir pilote</strong> qui envoie l'huile vers le piston du moyeu ou la laisse revenir.</li></ol>
${table(["Situation", "Masselottes", "Pas", "Résultat"], [
  ["L'avion accélère : <strong>surrégime</strong>", "S'écartent", "Augmente", "Le régime redescend"],
  ["L'avion cabre et ralentit : <strong>sous-régime</strong>", "Se resserrent", "Diminue", "Le régime remonte"],
  ["Régime atteint", "En équilibre", "Constant", "Tiroir fermé"],
])}
<h2>Que se passe-t-il sans huile ?</h2>
${table(["", "Monomoteur", "Bimoteur"], [
  ["L'huile pousse vers", "Grand pas", "Petit pas"],
  ["Rappel", "Ressort et moment de torsion centrifuge, vers le petit pas", "Contrepoids, ressort ou gaz comprimé, vers le <strong>drapeau</strong>"],
  ["Perte de pression", "<strong>Petit pas</strong> : risque de survitesse, puissance encore disponible", "<strong>Drapeau</strong> : traînée minimale"],
])}
<h2>Conduite</h2>
<ul><li>Augmenter la puissance : <strong>régime d'abord, gaz ensuite</strong>. Réduire : <strong>gaz d'abord</strong>, régime ensuite. On évite une forte MAP à bas régime.</li>
<li>Essai au point fixe : manette tirée deux ou trois fois pour envoyer de l'huile chaude dans le moyeu et vérifier la réponse.</li>
<li>En finale, plein petit pas : la remise de gaz est prête.</li>
<li>Survitesse : réduire les gaz, réduire la vitesse, tirer le pas.</li></ul>
<h2>Efforts sur la pale</h2>
<ul><li><strong>Moment de torsion centrifuge</strong> : ramène la pale vers le <strong>petit pas</strong>.</li><li><strong>Moment de torsion aérodynamique</strong> : pousse vers le <strong>grand pas</strong> en régime moteur et vers le petit pas en moulinet.</li><li>Le premier est le plus fort en fonctionnement normal.</li></ul>
${c172(`<p>Hélice bipale à <strong>pas fixe</strong> : le régime varie avec la vitesse à gaz constants. Ce mécanisme équipe des avions voisins à train rentrant ou plus puissants, comme le 172RG et le 182.</p>`)}
${exam(`<ul><li>La manette bleue règle un régime, pas un calage.</li><li>Régime constant et vitesse en hausse : le pas augmente.</li><li>Une réduction des gaz ne change pas le régime tant que le petit pas n'est pas atteint : la MAP baisse, le pas diminue.</li></ul>`)}
${quiz(
  q("Croisière stabilisée, vous mettez l'avion en descente sans toucher aux manettes. Que fait le pas ?", "Il augmente. La vitesse tend à faire monter le régime, les masselottes s'écartent et l'huile pousse les pales vers le grand pas."),
  q("Pourquoi un bimoteur utilise-t-il l'huile pour aller vers le petit pas ?", "Pour que toute perte de pression, donc toute panne moteur, amène les pales en drapeau sans action de l'huile. La traînée du moteur en panne est ainsi minimale."),
)}`,
    },
    {
      id: "turboprop",
      title: "Turbopropulseur : turbine libre, plages alpha et bêta",
      keywords: "turbopropulseur turbine libre arbre lié PT6 réducteur couple torque ITT Np Ng SHP ESHP plage bêta alpha reverse autofeather NTS drapeau rendement propulsif",
      html: `<p>Un turbopropulseur est une turbine à gaz qui convertit presque toute son énergie en <strong>puissance sur l'arbre</strong>. L'hélice fournit 85 à 90 % de la traction, le jet le reste. Suivez les gaz sur la coupe : l'air entre par l'arrière et ressort près de l'hélice.</p>
<h2>Deux architectures</h2>
${table(["", "Turbine libre", "Arbre lié"], [
  ["<strong>Liaison</strong>", "Par les gaz seulement : une turbine pour le compresseur, une autre pour l'hélice", "Un seul arbre pour le compresseur, la turbine et l'hélice"],
  ["<strong>Démarrage</strong>", "Facile : l'hélice peut rester immobile, pales en drapeau", "Il faut entraîner l'ensemble, pales à faible traînée"],
  ["<strong>Réponse</strong>", "Délai d'accélération du générateur", "Presque immédiate, régime constant"],
  ["<strong>Bruit au sol</strong>", "Modéré", "Élevé"],
])}
<h2>Le réducteur</h2>
<p>La turbine tourne à plus de 30 000 tr/min, l'hélice à moins de 2 200 tr/min pour garder ses bouts de pale subsoniques. Un <strong>réducteur à trains planétaires</strong> fait la liaison. Un couplemètre y mesure le couple.</p>
${f("Puissance sur l'arbre (SHP) = couple × Np")}
<h2>Paramètres et limites</h2>
<ul><li><strong>Ng</strong> : régime du générateur de gaz. <strong>Np</strong> : régime d'hélice. <strong>ITT</strong> : température entre turbines. <strong>Couple</strong> (torque).</li>
<li>Bas et froid : la limite est le <strong>couple</strong> (réducteur). Haut ou chaud : la limite est l'<strong>ITT</strong>.</li>
<li><strong>ESHP</strong> : puissance équivalente, SHP augmentée de l'apport du jet.</li></ul>
<h2>Plages de fonctionnement</h2>
${table(["Plage", "La manette commande", "Usage"], [
  ["<strong>Alpha</strong>", "Le carburant ; le régulateur tient Np par le pas", "Tout le vol"],
  ["<strong>Bêta</strong>", "Directement le pas, jusqu'à la reverse", "Roulage, freinage. <strong>Au sol seulement</strong>"],
])}
<h2>Protections</h2>
<ul><li><strong>Autofeather</strong> : mise en drapeau automatique si le couple chute au décollage.</li><li><strong>NTS</strong> (negative torque sensing) sur arbre lié : augmente le pas quand l'hélice entraîne le moteur.</li><li>Butée de petit pas vol : verrou qui interdit la plage bêta en l'air.</li></ul>
<h2>Domaine d'emploi</h2>
<p>Rendement propulsif excellent jusqu'à <strong>Mach 0,5 à 0,6</strong> : grande masse d'air peu accélérée. Au-delà, les bouts de pale deviennent supersoniques et le rendement s'effondre. Il convient aux étapes courtes et aux pistes courtes.</p>
${exam(`<ul><li>Turbine libre : aucune liaison mécanique entre l'hélice et le générateur de gaz.</li><li>Démarrage : surveiller l'ITT. Montée trop rapide = démarrage chaud, couper le carburant.</li><li>Plage bêta en vol : traînée énorme et survitesse, interdite.</li></ul>`)}
${quiz(
  q("Pourquoi peut-on immobiliser l'hélice d'un PT6 au sol, moteur en marche ?", "La turbine de puissance n'est reliée au générateur que par les gaz. Un frein peut tenir l'hélice pendant que le générateur tourne."),
  q("En montée à couple constant, quelle limite rencontre-t-on ensuite ?", "L'ITT : l'air moins dense refroidit moins et il faut plus de carburant par kilogramme d'air. À partir de là, le couple doit baisser."),
)}`,
    },
  ],
};
