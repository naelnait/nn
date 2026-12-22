// 090 — Communications
import { exam, a350, f, q, quiz } from "./_h.js";
export default {
  code: "090", id: "com", name: "Communications",
  chapters: [
    { id: "procedures", title: "Procédures générales", topics: [
      { id: "alphabet", title: "Alphabet, nombres, heure et indicatifs d'appel", components: ["vhf-ant"], layers: ["sondes"], view: "cockpit",
        keywords: "alphabet phonétique OACI chiffres tree fife niner indicatif abrégé HEAVY SUPER heure fréquence 8,33",
        html: `<p>La radiotéléphonie utilise l'<strong>alphabet phonétique OACI</strong> (Alfa, Bravo, Charlie… Zulu) et une prononciation normalisée des chiffres : <strong>« tree »</strong> (3), <strong>« fife »</strong> (5), <strong>« niner »</strong> (9).</p>
<h2>Nombres</h2><ul>
<li>Chiffre par chiffre en général : cap 050 « heading zero five zero » ; transpondeur 4721 « squawk four seven two one ».</li>
<li>Altitudes et hauteurs : milliers et centaines entiers prononcés en groupes : 2500 ft « two thousand five hundred » ; 11 000 « one one thousand ».</li>
<li>Niveaux de vol : chiffre par chiffre, « flight level one two zero » (FL100, 200… peuvent se dire « one hundred »).</li>
<li>Fréquences : tous les chiffres jusqu'au dernier significatif, avec « decimal » : 118,7 « one one eight decimal seven ». Avec l'espacement <strong>8,33 kHz</strong>, les six chiffres sont annoncés (« one three two decimal zero zero five ») : c'est le numéro de canal, différent de la fréquence réelle.</li>
<li>Heure : en UTC, minutes seules quand il n'y a pas d'ambiguïté (« four five »), sinon quatre chiffres.</li>
<li>Calages : « QNH one zero zero eight » ; vent « two seven zero degrees, one five knots ».</li></ul>
<h2>Indicatifs d'appel</h2>
<div class="tw"><table><thead><tr><th>Type</th><th>Exemple</th><th>Forme abrégée</th></tr></thead><tbody>
<tr><td>Immatriculation</td><td>F-GKXY</td><td>F-XY (premier caractère + deux derniers)</td></tr>
<tr><td>Indicatif d'exploitant + immatriculation</td><td>AIRFRANS GKXY</td><td>AIRFRANS XY</td></tr>
<tr><td>Indicatif d'exploitant + numéro de vol</td><td>AIRFRANS 345</td><td>Pas d'abréviation</td></tr></tbody></table></div>
<p>L'abréviation n'est permise qu'<strong>après</strong> que la station sol l'a utilisée. Au premier contact, un avion de catégorie de turbulence lourde ajoute <strong>« HEAVY »</strong> (A380 : <strong>« SUPER »</strong>). Ne jamais changer d'indicatif en vol sauf instruction de l'ATC (indicatifs similaires).</p>
${exam(`<ul><li>3 = tree, 5 = fife, 9 = niner ; « decimal » pour les fréquences.</li><li>Abréviation seulement si la station sol a commencé.</li><li>HEAVY au premier contact (approche, tour, départ selon les règles locales).</li></ul>`)}
${quiz(
  q("Comment annoncer le niveau 090 et l'altitude 9000 ft ?", "« Flight level zero niner zero » ; « niner thousand feet »."),
  q("Vous êtes F-GKXY. Au premier contact, pouvez-vous vous annoncer « F-XY » ?", "Non : l'indicatif complet est utilisé tant que la station sol n'a pas elle-même employé la forme abrégée."),
)}` },
      { id: "expressions", title: "Expressions conventionnelles, collationnement et lisibilité", components: ["vhf-ant"], layers: ["sondes"], view: "cockpit",
        keywords: "ROGER WILCO AFFIRM NEGATIVE STANDBY UNABLE collationnement read back échelle de lisibilité codes Q QDM QDR QTE QUJ",
        html: `<h2>Expressions conventionnelles</h2>
<div class="tw"><table><tbody>
<tr><td><strong>ROGER</strong></td><td>J'ai reçu tout votre dernier message. Ne répond <strong>jamais</strong> à une question ni à un message à collationner.</td></tr>
<tr><td><strong>WILCO</strong></td><td>Compris, j'exécuterai.</td></tr>
<tr><td><strong>AFFIRM / NEGATIVE</strong></td><td>Oui / non (ou « autorisation refusée », « ce n'est pas correct »).</td></tr>
<tr><td><strong>STANDBY</strong></td><td>Attendez, je vous rappelle. N'est ni une approbation ni un refus.</td></tr>
<tr><td><strong>UNABLE</strong></td><td>Je ne peux pas me conformer (suivi de la raison).</td></tr>
<tr><td><strong>CONFIRM</strong> / <strong>SAY AGAIN</strong> / <strong>I SAY AGAIN</strong></td><td>Demande de confirmation / répétez / je répète.</td></tr>
<tr><td><strong>CORRECTION</strong> / <strong>DISREGARD</strong></td><td>Erreur dans ce message, version correcte : … / ignorez.</td></tr>
<tr><td><strong>MONITOR</strong> / <strong>CONTACT</strong></td><td>Écoutez la fréquence / établissez le contact.</td></tr>
<tr><td><strong>BREAK</strong> / <strong>BREAK BREAK</strong></td><td>Séparation entre parties d'un message / entre messages à des avions différents.</td></tr></tbody></table></div>
<h2>Collationnement obligatoire</h2><p>Le pilote répète (et termine par son indicatif) :</p>
<ul><li>les <strong>clairances de route</strong> ATC ;</li><li>les clairances et instructions pour <strong>entrer sur, atterrir sur, décoller de, attendre avant, traverser, rouler et remonter</strong> une piste ;</li><li>la piste en service, les <strong>calages altimétriques</strong>, les <strong>codes transpondeur</strong>, les nouvelles <strong>fréquences</strong>, les instructions de <strong>niveau</strong>, de <strong>cap</strong> et de <strong>vitesse</strong>, le niveau de transition.</li></ul>
<p>Le contrôleur écoute le collationnement et corrige toute erreur. Une <strong>clairance conditionnelle</strong> (« derrière l'A320 en courte finale, alignez-vous et attendez derrière ») identifie le trafic et se collationne avec sa condition.</p>
<p>Le mot <strong>« TAKE-OFF »</strong> n'est employé que pour l'autorisation de décollage ou son annulation ; sinon on dit « departure ».</p>
<h2>Échelle de lisibilité</h2><p>1 illisible ; 2 lisible par moments ; 3 lisible avec difficulté ; 4 lisible ; 5 parfaitement lisible.</p>
<h2>Codes Q</h2><div class="tw"><table><tbody>
<tr><td>QNH / QFE</td><td>Calage pour lire l'altitude / la hauteur au-dessus de l'aérodrome</td></tr>
<tr><td>QNE</td><td>Altitude lue au sol avec 1013,25 hPa affiché</td></tr>
<tr><td>QDM / QDR</td><td>Cap magnétique (vent nul) vers la station / relèvement magnétique depuis la station</td></tr>
<tr><td>QUJ / QTE</td><td>Route vraie vers la station / relèvement vrai depuis la station</td></tr></tbody></table></div>
${quiz(
  q("L'ATC demande « Confirm you are level FL320 ». Peut-on répondre « Roger » ?", "Non : ROGER n'est pas une réponse à une question. Réponse : « Affirm, level FL320 » (ou Negative…)."),
  q("Faut-il collationner « Contact Paris Control 128.105 » ?", "Oui, toute nouvelle fréquence se collationne."),
  q("QDR 090 : où est l'avion par rapport à la station ?", "À l'Est de la station (relèvement magnétique 090 depuis elle) ; son QDM est 270."),
)}` },
      { id: "phases", title: "Phraséologie par phase de vol", parts: ["cockpit"], components: ["vhf-ant"], layers: ["sondes"], view: "cockpit",
        keywords: "clairance de départ mise en route roulage alignement décollage compte rendu de position approche atterrissage remise des gaz",
        html: `<ol><li><strong>Avant la mise en route</strong> : écoute de l'ATIS, demande de clairance (destination, route ou SID, niveau initial, code transpondeur, créneau éventuel), puis mise en route (« request start-up »).</li>
<li><strong>Repoussage et roulage</strong> : « request push-back », « taxi to holding point runway 27 via A, B, hold short of runway 32 » — collationnement intégral des instructions qui concernent les pistes.</li>
<li><strong>Alignement et décollage</strong> : « line up and wait », « cleared for take-off » ; une autorisation de décollage comprend la piste et souvent le vent.</li>
<li><strong>Départ et en route</strong> : premier contact avec l'indicatif, le niveau franchi et le niveau autorisé (« passing FL85 climbing FL150 ») ; comptes rendus de position hors couverture radar : indicatif, position, heure, niveau, position suivante et heure estimée, position d'après.</li>
<li><strong>Arrivée et approche</strong> : STAR ou guidage, « descend to altitude 4000 ft QNH 1008 », « cleared ILS approach runway 27, report established ».</li>
<li><strong>Atterrissage</strong> : « cleared to land runway 27, wind … » ; remise des gaz annoncée par le pilote : « going around ».</li></ol>
<p>Le premier contact avec une nouvelle station suit l'ordre : station appelée, indicatif, puis message. Un message doit être court ; on écoute avant d'émettre pour ne pas « marcher » sur une autre transmission.</p>
${exam(`<ul><li>Au premier contact en montée/descente : niveau actuel et niveau autorisé.</li><li>« Line up and wait » n'autorise pas le décollage.</li><li>« Going around » : annonce pilote ; l'ATC donne ensuite les instructions.</li></ul>`)}
${quiz(
  q("Contenu d'un compte rendu de position (procédural) ?", "Indicatif, position, heure, niveau, prochaine position et heure estimée, position suivante."),
)}` },
      { id: "atis", title: "ATIS, VOLMET et informations de vol", components: ["vhf-ant", "hf"], layers: ["sondes"], view: "cockpit",
        keywords: "ATIS lettre d'identification VOLMET SIGMET informations de vol FIS",
        html: `<ul><li><strong>ATIS</strong> : diffusion automatique continue d'informations d'aérodrome, identifiée par une <strong>lettre</strong> qui change à chaque mise à jour. Contenu : aérodrome, lettre, heure d'observation, piste(s) et type d'approche, état de la piste, niveau de transition, vent, visibilité/RVR, temps présent, nuages, température et point de rosée, QNH, informations utiles (travaux, oiseaux). Le pilote indique au premier contact qu'il a l'information (« information Kilo »).</li>
<li><strong>VOLMET</strong> : diffusion continue (VHF ou HF) de METAR, TAF et SIGMET d'une liste d'aérodromes, pour les équipages en vol.</li>
<li><strong>Service d'information de vol (FIS)</strong> et d'alerte : fourni à tous les vols ; il ne délivre pas de clairance.</li></ul>
<h2>Décoder un ATIS</h2><div class="formula">Lyon information KILO, 0930 UTC. ILS approach runway 35 left, runway wet. Transition level 60. Wind 320 degrees 12 knots, gusting 24. Visibility 4 kilometres, light rain. Broken 1 200 feet. Temperature 9, dew point 8. QNH 1003. Advise on initial contact you have information KILO.</div><ul><li><strong>Vent</strong> : dans l'ATIS et à la tour, il est donné par rapport au nord <strong>magnétique</strong> ; dans METAR et TAF, au nord <strong>vrai</strong>. Les pistes sont en magnétique : comparer des références identiques.</li><li>Ici : 30° d'écart avec la piste 35, soit 12 kt × sin 30° = 6 kt de travers, <strong>12 kt en rafale</strong>.</li><li><strong>Température et point de rosée</strong> séparés de 1 °C : risque de brouillard ou de plafond qui baisse ; prévoir le dégagement.</li><li>QNH 1003 sous 1013 : le niveau de transition est plus élevé qu'avec un QNH haut, pour garder une couche de transition suffisante.</li></ul><div class="tw"><table><thead><tr><th>Diffusion</th><th>Contenu</th><th>Usage</th></tr></thead><tbody><tr><td>ATIS / D-ATIS</td><td>Un aérodrome, conditions en cours (D-ATIS : par liaison de données)</td><td>Avant le départ et avant l'approche</td></tr><tr><td>VOLMET</td><td>METAR et TAF de plusieurs aérodromes</td><td>En route, suivi des dégagements</td></tr><tr><td>FIS</td><td>Dialogue avec un agent : trafic connu, SIGMET, état des terrains</td><td>À la demande, surtout en VFR</td></tr></tbody></table></div>
${quiz(
  q("Pendant le roulage, l'ATIS passe de « Kilo » à « Lima ». Que faire ?", "Écouter la nouvelle information (changement de piste, de QNH…) et en tenir compte ; l'annoncer au contrôleur si demandé."),
  q("À Montréal, le METAR donne 320/12 et l'ATIS 330/12 au même instant. Contradiction ?", "Non : le METAR est en nord vrai, l'ATIS en nord magnétique ; l'écart est la déclinaison, ouest dans cette région (magnétique = vrai + déclinaison ouest), arrondie à la dizaine."),
)}` },
      { id: "vfr", title: "Phraséologie VFR, circuit d'aérodrome et VFR spécial", parts: ["cockpit"], components: ["vhf-ant", "xpdr-ant"], layers: ["sondes"], view: "overview",
        keywords: "VFR circuit vent arrière base finale numéro deux touch and go remise des gaz basse hauteur orbit point d'entrée VFR spécial 1500 m 140 kt 7000",
        html: `<p>Un vol VFR en espace contrôlé suit la même logique que l'IFR : premier contact complet, collationnement des éléments de sécurité, puis comptes rendus aux points demandés.</p>
<h2>Premier contact d'un VFR</h2><p>Ordre usuel : station appelée, indicatif, type d'avion, provenance et destination, position, altitude, intentions, information ATIS reçue. Exemple : « Lyon Approach, F-GKXY, DR400, from Valence to Lyon Bron, overhead VOR VLC, 3000 ft QNH, information Delta, request transit through the CTR. »</p>
<h2>Circuit d'aérodrome</h2>
<div class="tw"><table><thead><tr><th>Position</th><th>Compte rendu typique</th></tr></thead><tbody>
<tr><td>Vent arrière</td><td>« F-XY, downwind runway 27, full stop » (ou « touch and go »)</td></tr>
<tr><td>Étape de base</td><td>« F-XY, base » (si demandé)</td></tr>
<tr><td>Finale</td><td>« F-XY, final » ; « long final » au-delà d'environ 4 NM</td></tr></tbody></table></div>
<ul><li>Séquencement : « number two, follow the Cessna on short final » ; le pilote doit annoncer qu'il a le trafic en vue.</li>
<li>Instructions d'attente ou d'espacement : « orbit right », « extend downwind », « make short approach ».</li>
<li>Types d'atterrissage : <strong>full stop</strong> (complet), <strong>touch and go</strong>, <strong>low approach</strong> / <strong>low pass</strong> (passage bas sans toucher), <strong>stop and go</strong>.</li>
<li>Avertissement de turbulence de sillage : « caution wake turbulence » ; il n'est pas une instruction mais doit être pris en compte.</li></ul>
<h2>Points d'entrée et transit</h2><p>Les CTR publient des <strong>points de compte rendu VFR</strong> (lettres ou noms géographiques). L'ATC demande « report N », « report leaving the CTR ». Une clairance de transit fixe souvent l'altitude maximale : « not above 2000 ft ».</p>
<h2>VFR spécial (SERA.5010)</h2><p>Clairance qui permet un vol VFR dans une CTR quand les conditions VMC de la zone ne sont pas réunies. Conditions principales, à vérifier dans les règles en vigueur :</p>
<ul><li>hors des nuages et en vue du sol ;</li><li>visibilité en vol d'au moins <strong>1 500 m</strong> (800 m pour les hélicoptères) ;</li><li>vitesse indiquée de <strong>140 kt</strong> au plus ;</li><li>pour décoller, atterrir ou entrer dans le circuit : visibilité au sol d'au moins 1 500 m et <strong>plafond d'au moins 600 ft</strong> ;</li><li>délivrée par l'ATC uniquement, à la demande du pilote, et de jour sauf autorisation de l'autorité.</li></ul>
<p>Transpondeur : en Europe, le code VFR conventionnel est <strong>7000</strong> hors indication contraire ; mode C activé.</p>
${exam(`<ul><li>VFR spécial : 1 500 m, hors nuages, sol en vue, 140 kt max, clairance ATC.</li><li>« Number two » implique de suivre l'avion désigné : annoncer le trafic en vue.</li><li>Code VFR en Europe : 7000.</li></ul>`)}
${quiz(
  q("La tour vous dit « number two, follow the A320 on final, caution wake turbulence ». Que répondez-vous ?", "« Number two, traffic in sight, F-XY » (ou « looking out » si le trafic n'est pas en vue) ; puis adapter la trajectoire pour rester au-dessus et en arrière de sa trajectoire."),
  q("Différence entre touch and go et low approach ?", "Touch and go : les roues touchent la piste puis on redécolle sans s'arrêter. Low approach : passage bas au-dessus de la piste sans la toucher."),
  q("Peut-on demander un VFR spécial avec une visibilité de 1 000 m ?", "Non pour un avion : il faut au moins 1 500 m de visibilité en vol (800 m pour un hélicoptère)."),
)}` },
      { id: "radar", title: "Phraséologie radar, transpondeur et TCAS", components: ["xpdr-ant", "vhf-ant", "fms"], layers: ["sondes"], view: "cockpit",
        keywords: "radar contact identified squawk ident mode C check altimeter guidage vectors resume own navigation expedite when ready stop climb TCAS RA clear of conflict vitesse",
        html: `<h2>Identification et transpondeur</h2>
<div class="tw"><table><tbody>
<tr><td><strong>SQUAWK (code)</strong></td><td>Affichez ce code.</td></tr>
<tr><td><strong>SQUAWK IDENT</strong></td><td>Appuyez sur IDENT (impulsion spéciale d'identification).</td></tr>
<tr><td><strong>RESET SQUAWK</strong></td><td>Réafficher le code assigné.</td></tr>
<tr><td><strong>SQUAWK STANDBY</strong></td><td>Passer le transpondeur en attente.</td></tr>
<tr><td><strong>RADAR CONTACT / IDENTIFIED</strong></td><td>L'avion est identifié ; le service de surveillance commence. Ce n'est pas une clairance.</td></tr>
<tr><td><strong>CHECK ALTIMETER SETTING AND CONFIRM LEVEL</strong></td><td>L'altitude transmise (mode C/S) diffère de celle annoncée au-delà de la tolérance (souvent ±300 ft).</td></tr>
<tr><td><strong>RADAR SERVICE TERMINATED</strong></td><td>Fin du service de surveillance (souvent suivi d'un changement de fréquence).</td></tr></tbody></table></div>
<p>Codes spéciaux : <strong>7500</strong> intervention illicite, <strong>7600</strong> panne de communications, <strong>7700</strong> détresse ou urgence. Le pilote n'affiche 7500 que s'il le juge nécessaire ; si l'ATC demande de confirmer, l'absence de changement confirme la situation.</p>
<h2>Guidage</h2><ul><li>« Turn left heading 270 » : le sens du virage est imposé ; « fly heading 270 » laisse le choix du plus court.</li>
<li>« Continue present heading », « report heading », « turn left 30 degrees » (sans cap absolu, en cas de panne de compas par exemple).</li>
<li>Le contrôleur indique le but du guidage (« vectoring for ILS approach runway 27 », « due traffic »).</li>
<li>« Resume own navigation, direct X » : fin du guidage, le pilote reprend sa navigation.</li></ul>
<h2>Niveaux et vitesses</h2><ul><li>« Climb FL240 », « descend to altitude 4000 ft QNH 1008 » ; le calage accompagne toujours une altitude sous le niveau de transition.</li>
<li>« When ready » : changement de niveau à la discrétion du pilote ; le pilote annonce le début (« leaving FL350 »).</li>
<li>« Expedite climb » : taux maximal possible ; « climb at 2000 ft per minute or greater » ; « stop climb at FL200 » (collationner).</li>
<li>Vitesse : « reduce speed to 210 kt », « maintain 250 kt or greater », « no ATC speed restrictions » (retour aux vitesses normales, limite de 250 kt sous FL100 hors indication contraire).</li></ul>
<h2>TCAS RA</h2><ol><li>Le pilote suit le RA et l'annonce dès que possible : « <strong>TCAS RA</strong> » ; l'ATC cesse de donner des instructions à cet avion.</li>
<li>Si l'ATC donne une instruction contraire : « <strong>Unable, TCAS RA</strong> ».</li>
<li>Fin du conflit : « <strong>Clear of conflict, returning to</strong> (clairance) » puis « clear of conflict, (clairance) resumed ».</li></ol>
${exam(`<ul><li>Radar contact ≠ clairance.</li><li>« Turn left heading » impose le sens ; « fly heading » non.</li><li>TCAS RA : suivre le RA, l'annoncer, l'ATC n'est plus responsable de la séparation pour cet avion jusqu'au « clear of conflict ».</li></ul>`)}
${quiz(
  q("L'ATC vous dit « radar contact ». Pouvez-vous monter au niveau demandé dans le plan de vol ?", "Non : radar contact n'est pas une clairance. Il faut une instruction de niveau."),
  q("« Climb FL280, when ready ». Que faites-vous ?", "Vous choisissez le moment du début de montée et vous l'annoncez (« leaving FL240 for FL280 »)."),
  q("En RA « descend », l'ATC demande de monter. Votre réponse ?", "Suivre le RA et répondre « Unable, TCAS RA »."),
)}` },
    ] },
    { id: "radio", title: "Moyens de communication", topics: [
      { id: "vhf", title: "VHF, HF, SELCAL et SATCOM", components: ["vhf-ant", "hf", "satcom"], layers: ["sondes"], view: "side",
        keywords: "VHF 118-137 MHz espacement 8,33 kHz portée optique HF ionosphère onde de sol zone de silence SELCAL SATCOM Iridium",
        html: `<h2>VHF (118–136,975 MHz)</h2><p>Propagation en <strong>ligne de vue</strong> : la portée dépend des altitudes de l'avion et de la station. Espacement des canaux : 25 kHz, et <strong>8,33 kHz</strong> en Europe pour multiplier les fréquences disponibles. Fréquence de détresse 121,5 MHz ; 123,45 MHz air-air (selon régions).</p>
${f("Portée VHF (NM) ≈ 1,23 × (√h_avion + √h_station), h en ft")}
<p>Exemple : avion au FL360, station au niveau de la mer : 1,23 × √36 000 ≈ 233 NM.</p>
<h2>HF (2,8–22 MHz)</h2><ul><li>Portée lointaine par <strong>onde de ciel</strong> réfléchie sur l'ionosphère ; une <strong>zone de silence</strong> sépare la limite de l'onde de sol du premier retour.</li>
<li>Choix de fréquence : <strong>basses fréquences la nuit, hautes le jour</strong> (l'ionisation diminue la nuit, la fréquence maximale utilisable baisse).</li>
<li>Qualité variable (parasites, éruptions solaires) ; utilisée en océanique et zones désertiques.</li>
<li><strong>SELCAL</strong> : appel sélectif par un code de quatre tonalités (ex. AB-CD) ; l'équipage n'a pas à veiller la fréquence en permanence, une alarme retentit quand le sol l'appelle. Un essai SELCAL est fait à l'entrée en zone HF.</li></ul>
<h2>SATCOM et liaisons de données</h2><p>Voix et données par satellites géostationnaires (Inmarsat, pas de couverture au-delà de ≈ 75–80° de latitude) ou en orbite basse (Iridium, couverture polaire). Support de l'ACARS, du CPDLC et de l'ADS-C en océanique.</p>
${a350(`<p>Radios VHF multiples (voix et données), HF, SATCOM ; gestion par les panneaux radio (RMP) et le système de communication.</p>`)}
${quiz(
  q("La nuit en HF, faut-il monter ou descendre en fréquence ?", "Descendre : la fréquence maximale utilisable diminue la nuit."),
  q("Pourquoi peut-on ne pas entendre une station HF plus proche alors qu'une plus lointaine est reçue ?", "Elle peut se trouver dans la zone de silence, entre la portée de l'onde de sol et le premier retour de l'onde de ciel."),
)}` },
      { id: "cpdlc", title: "CPDLC et ADS-C", components: ["satcom", "vhf-ant", "fms"], layers: ["sondes"], view: "cockpit",
        keywords: "CPDLC logon autorité de données WILCO UNABLE STANDBY ADS-C contrat périodique événement Link 2000",
        html: `<p>Le <strong>CPDLC</strong> (Controller-Pilot Data Link Communications) remplace une partie des échanges voix par des messages normalisés affichés au poste.</p>
<ul><li><strong>Connexion (logon)</strong> avec l'indicatif OACI du centre ; le centre qui a la connexion active est l'<strong>autorité de données</strong> en cours, le suivant reçoit un transfert automatique.</li>
<li>Réponses normalisées : <strong>WILCO</strong>, <strong>UNABLE</strong>, <strong>STANDBY</strong>, <strong>ROGER</strong>, AFFIRM/NEGATIVE selon le message. Une clairance CPDLC n'est exécutée qu'après WILCO.</li>
<li>La <strong>voix</strong> reste prioritaire pour l'urgence et les instructions immédiates ; en cas de doute entre voix et données, la voix prévaut.</li>
<li>En Europe, le CPDLC est utilisé en espace supérieur (Link 2000+) pour les transferts de fréquence, clairances de niveau, directs.</li></ul>
<p><strong>ADS-C</strong> : l'avion transmet sa position et ses intentions selon des <strong>contrats</strong> établis par le sol : périodique, sur événement (changement de niveau, écart latéral), à la demande. Utilisé en océanique pour réduire les séparations.</p>
<h2>Échange type</h2><div class="tw"><table><thead><tr><th>Sens</th><th>Message</th><th>Commentaire</th></tr></thead><tbody><tr><td>Bord → sol</td><td>REQUEST CLIMB TO FL370</td><td>Demande composée sur l'écran, relue par les deux pilotes</td></tr><tr><td>Sol → bord</td><td>CLIMB TO FL370. REPORT LEVEL FL370</td><td>Deux éléments, une seule réponse</td></tr><tr><td>Bord → sol</td><td>WILCO</td><td>Engage l'équipage : exécuter après l'envoi</td></tr><tr><td>Bord → sol</td><td>LEVEL FL370</td><td>Compte rendu demandé</td></tr></tbody></table></div><ul><li><strong>WILCO</strong> : je vais exécuter. <strong>ROGER</strong> : j'ai reçu, réservé aux messages d'information. <strong>UNABLE</strong> : refus de <em>tout</em> le message ; on ne peut pas en accepter la moitié.</li><li>Lire le message en entier et le recouper à deux avant de répondre. Une clairance conditionnelle (« AT 1430 CLIMB TO… ») est la source d'erreur la plus fréquente : la condition se lit en premier.</li><li><strong>Connexion</strong> : 10 à 25 min avant d'entrer dans la région qui l'offre ; l'indicatif doit être exactement celui du plan de vol.</li><li>Océanique : les minimums de séparation réduits exigent <strong>RCP 240</strong> (communication) et <strong>RSP 180</strong> (surveillance). Panne de liaison : prévenir à la voix immédiatement.</li></ul>
${quiz(
  q("Un message CPDLC « CLIMB TO FL370 » est reçu. Quand monter ?", "Après avoir répondu WILCO (et sauf instruction contraire immédiate à la voix)."),
  q("Message reçu : « DESCEND TO FL330. PROCEED DIRECT TO SOMAX ». Le direct convient, pas la descente. Que répondre ?", "UNABLE, qui refuse le message entier, puis une demande séparée pour le direct."),
)}` },
    ] },
    { id: "urgence", title: "Détresse, urgence et pannes", topics: [
      { id: "detresse", title: "Messages de détresse et d'urgence", components: ["xpdr-ant", "elt"], layers: ["sondes"], view: "overview",
        keywords: "MAYDAY PAN PAN 121,5 7700 silence radio MAYDAY RELAY DISTRESS TRAFFIC ENDED",
        html: `<ul><li><strong>Détresse</strong> : « MAYDAY » (de préférence trois fois) : danger grave et imminent, assistance immédiate requise.</li>
<li><strong>Urgence</strong> : « PAN PAN » (trois fois) : situation concernant la sécurité de l'avion ou d'une personne à bord, sans assistance immédiate nécessaire.</li></ul>
<h2>Contenu du message de détresse</h2><ol><li>Station appelée (si le temps le permet) ;</li><li>MAYDAY ×3 ;</li><li>indicatif ;</li><li>nature de la détresse ;</li><li>intentions du commandant ;</li><li>position, niveau, cap ;</li><li>toute autre information utile (personnes à bord, autonomie, compétence du pilote).</li></ol>
<ul><li>Émettre d'abord sur la <strong>fréquence en cours</strong> ; 121,5 MHz si aucun contact. Transpondeur <strong>7700</strong> (sauf instruction contraire).</li>
<li>La station en charge peut imposer le silence : « STOP TRANSMITTING – MAYDAY » ; fin : « DISTRESS TRAFFIC ENDED ».</li>
<li>Une station qui entend une détresse non accusée la relaie : « MAYDAY RELAY ».</li>
<li>Carburant : « MINIMUM FUEL » (pas une urgence : tout retard supplémentaire entamerait la réserve finale) puis « MAYDAY FUEL » si l'atterrissage prévu se fera sous la réserve finale.</li></ul>
${exam(`<p>Détresse = MAYDAY, danger grave et imminent ; urgence = PAN PAN. Toujours rester sur la fréquence en cours si l'on y est entendu.</p>`)}
${quiz(
  q("Un passager fait un malaise grave, l'avion n'est pas en danger. Quel message ?", "Urgence : « PAN PAN » ×3, avec l'indicatif, la nature et les intentions (déroutement)."),
)}` },
      { id: "panne-radio", title: "Panne de communications et signaux lumineux", components: ["xpdr-ant", "vhf-ant"], layers: ["sondes", "feux"], view: "front",
        keywords: "panne radio 7600 VMC IMC 7 minutes 20 minutes heure d'approche prévue 30 minutes signaux lumineux vert rouge blanc",
        html: `<p>Avant de conclure à une panne : vérifier les réglages (volume, fréquence, sélecteur, casque), essayer une autre radio, la fréquence précédente, 121,5 MHz, un autre avion en relais. Transpondeur <strong>7600</strong>.</p>
<h2>En conditions VMC</h2><p>Poursuivre en VMC, atterrir sur l'aérodrome approprié le plus proche et signaler l'arrivée à l'ATC.</p>
<h2>En IMC (règles de l'air, SERA)</h2><ol>
<li>Maintenir la vitesse et le niveau assignés (ou l'altitude minimale de vol si elle est plus haute) pendant <strong>7 minutes</strong> en environnement radar (à compter du moment où le niveau est atteint ou du passage en 7600, le plus tardif), <strong>20 minutes</strong> après le dernier point de compte rendu obligatoire manqué en environnement procédural ;</li>
<li>puis ajuster niveau et vitesse selon le <strong>plan de vol déposé</strong> ; si l'avion était guidé, rejoindre la route au plus tard au point significatif suivant ;</li>
<li>rejoindre l'aide ou le repère de destination et y attendre ;</li>
<li>commencer la descente à l'<strong>heure d'approche prévue</strong> (EAT) reçue et accusée, ou sinon à l'heure estimée d'arrivée ;</li>
<li>effectuer une approche aux instruments normale et atterrir si possible dans les <strong>30 minutes</strong> qui suivent l'ETA ou l'EAT (la plus tardive).</li></ol>
<h2>Signaux lumineux de la tour</h2><div class="tw"><table><thead><tr><th>Signal</th><th>Avion en vol</th><th>Avion au sol</th></tr></thead><tbody>
<tr><td>Vert fixe</td><td>Autorisé à atterrir</td><td>Autorisé à décoller</td></tr>
<tr><td>Rouge fixe</td><td>Cédez le passage et continuez à tourner</td><td>Arrêtez</td></tr>
<tr><td>Vert clignotant</td><td>Revenez pour atterrir</td><td>Autorisé à rouler</td></tr>
<tr><td>Rouge clignotant</td><td>Aérodrome dangereux, n'atterrissez pas</td><td>Dégagez l'aire d'atterrissage</td></tr>
<tr><td>Blanc clignotant</td><td>Atterrissez ici et gagnez l'aire de trafic</td><td>Retournez au point de départ</td></tr>
<tr><td>Pyrotechnie rouge</td><td>N'atterrissez pas pour le moment, malgré toute instruction antérieure</td><td>—</td></tr></tbody></table></div>
<p>Accusé de réception : de jour en vol, balancer les ailes ; de nuit, allumer et éteindre deux fois les phares (ou feux de navigation) ; au sol, bouger ailerons ou direction, ou clignoter les feux.</p>
${exam(`<ul><li>7600 ; VMC → atterrir au plus proche ; IMC → 7 min (radar) / 20 min (procédural), puis plan de vol, descente à l'EAT, atterrir dans les 30 min.</li><li>Rouge fixe en vol : continuer à tourner ; rouge clignotant : ne pas atterrir ici.</li></ul>`)}
${quiz(
  q("En vol, la tour vous montre un feu vert clignotant. Signification ?", "Revenez pour atterrir (l'autorisation d'atterrir sera un vert fixe)."),
  q("Panne radio en IMC sous guidage radar, niveau assigné atteint. Combien de temps le maintenir ?", "7 minutes (après le passage en 7600 ou l'atteinte du niveau, le plus tardif), puis suivre le plan de vol."),
)}` },
      { id: "interception", title: "Interception d'aéronefs civils et intervention illicite", components: ["xpdr-ant", "vhf-ant"], layers: ["sondes", "feux"], view: "overview",
        keywords: "interception 121,5 243 7700 7500 balancer les ailes signaux FOLLOW DESCEND YOU LAND PROCEED CANNOT AM LOST HIJACK SERA.11015",
        html: `<p>Un aéronef civil peut être intercepté par un appareil militaire (pénétration non autorisée, absence de contact radio, identification). Les signaux et phrases sont normalisés (OACI Annexe 2, SERA.11015) et doivent être connus de tout pilote.</p>
<h2>Actions de l'aéronef intercepté</h2><ol><li>Suivre immédiatement les instructions de l'intercepteur (visuelles ou radio).</li><li>Prévenir l'organisme ATS si possible.</li><li>Tenter le contact avec l'intercepteur sur <strong>121,5 MHz</strong> (et 243 MHz si équipé), en donnant l'identité et la nature du vol.</li><li>Afficher <strong>7700</strong> au transpondeur, sauf instruction contraire de l'ATS.</li></ol>
<p>Si une instruction radio d'une autre source contredit celle de l'intercepteur, l'aéronef intercepté suit l'intercepteur et demande des éclaircissements.</p>
<h2>Signaux de l'intercepteur</h2><div class="tw"><table><thead><tr><th>Signal</th><th>Sens</th><th>Réponse de l'intercepté</th></tr></thead><tbody>
<tr><td>Balancement des ailes devant et normalement à gauche de l'intercepté (de nuit, feux clignotant irrégulièrement), puis virage lent en palier</td><td>Vous avez été intercepté, suivez-moi</td><td>Balancer les ailes (de nuit, feux de navigation clignotant irrégulièrement) et suivre</td></tr>
<tr><td>Dégagement brusque en montée de 90° ou plus, sans couper la trajectoire de l'intercepté</td><td>Vous pouvez continuer</td><td>Balancer les ailes</td></tr>
<tr><td>Train sorti (si possible), phares allumés, survol de la piste</td><td>Atterrissez sur cet aérodrome</td><td>Sortir le train, phares allumés, suivre et atterrir si la piste est jugée sûre</td></tr></tbody></table></div>
<h2>Signaux de l'intercepté</h2><ul><li>Rentrer le train en survolant la piste entre 1 000 et 2 000 ft, puis tourner autour de la piste : <strong>l'aérodrome désigné ne convient pas</strong>.</li><li>Allumer et éteindre régulièrement tous les feux : <strong>impossible d'obéir</strong>.</li><li>Faire clignoter irrégulièrement tous les feux disponibles : <strong>en détresse</strong>.</li></ul>
<h2>Phrases radio</h2><div class="tw"><table><thead><tr><th>Intercepteur</th><th>Sens</th><th>Intercepté</th><th>Sens</th></tr></thead><tbody>
<tr><td>CALL SIGN</td><td>Quel est votre indicatif ?</td><td>CALL SIGN (indicatif)</td><td>Mon indicatif est…</td></tr>
<tr><td>FOLLOW</td><td>Suivez-moi</td><td>WILCO</td><td>Compris, j'obéis</td></tr>
<tr><td>DESCEND</td><td>Descendez pour atterrir</td><td>CAN NOT</td><td>Impossible d'obéir</td></tr>
<tr><td>YOU LAND</td><td>Atterrissez sur cet aérodrome</td><td>REPEAT</td><td>Répétez</td></tr>
<tr><td>PROCEED</td><td>Vous pouvez continuer</td><td>AM LOST</td><td>Position inconnue</td></tr>
<tr><td></td><td></td><td>MAYDAY / HIJACK</td><td>Je suis en détresse / J'ai été détourné</td></tr>
<tr><td></td><td></td><td>LAND (lieu) / DESCEND</td><td>Je demande à atterrir à… / Je demande à descendre</td></tr></tbody></table></div>
<h2>Intervention illicite</h2><p>Transpondeur <strong>7500</strong> si la situation le permet ; le pilote essaie d'informer l'ATC (position, niveau, nature de l'événement) et de poursuivre vers l'aérodrome approprié le plus proche ou celui qu'impose la situation. L'ATC peut demander « confirm squawk 7500 » ; ne pas répondre ou garder le code confirme la situation.</p>
${exam(`<ul><li>Intercepté : suivre, 121,5 MHz, 7700, prévenir l'ATS.</li><li>Train rentré au-dessus de la piste + tour de piste : aérodrome inadapté.</li><li>Feux allumés/éteints régulièrement : impossible d'obéir ; clignotement irrégulier : détresse.</li></ul>`)}
${quiz(
  q("Un chasseur se place devant vous à gauche et balance les ailes. Que faites-vous ?", "Balancer les ailes pour accuser réception et suivre l'intercepteur ; appeler sur 121,5 MHz ; afficher 7700 sauf instruction contraire ; prévenir l'ATS."),
  q("Que signifie un dégagement brusque en montée de l'intercepteur, sans croiser votre trajectoire ?", "Vous pouvez poursuivre votre vol."),
  q("Comment signaler à l'intercepteur que l'aérodrome désigné ne convient pas ?", "Rentrer le train en survolant la piste entre 1 000 et 2 000 ft, puis continuer à tourner autour de la piste."),
)}` },
    ] },
  ],
};
