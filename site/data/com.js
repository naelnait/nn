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
${quiz(
  q("Pendant le roulage, l'ATIS passe de « Kilo » à « Lima ». Que faire ?", "Écouter la nouvelle information (changement de piste, de QNH…) et en tenir compte ; l'annoncer au contrôleur si demandé."),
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
${quiz(
  q("Un message CPDLC « CLIMB TO FL370 » est reçu. Quand monter ?", "Après avoir répondu WILCO (et sauf instruction contraire immédiate à la voix)."),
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
    ] },
  ],
};
