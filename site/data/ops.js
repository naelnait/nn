// 070 — Procédures opérationnelles
import { exam, a350, f, q, quiz } from "./_h.js";
export default {
  code: "070", id: "ops", name: "Procédures opérationnelles",
  chapters: [
    { id: "exigences", title: "Exigences générales", topics: [
      { id: "cadre", title: "Cadre réglementaire, exploitant et manuel d'exploitation", parts: ["cockpit"], components: ["fdr", "cvr"], view: "overview",
        keywords: "Annexe 6 Air OPS ORO CAT SPA CTA dirigeant responsable SMS surveillance de conformité manuel d'exploitation parties A B C D MEL MMEL conservation documents location coque nue avec équipage",
        html: `<h2>Textes</h2>
<ul><li><strong>Annexe 6 OACI</strong> (exploitation technique des aéronefs) : partie I pour le transport commercial international par avion.</li>
<li>Règlement européen <strong>Air OPS</strong> : parties ARO (autorités), <strong>ORO</strong> (exigences d'organisation), <strong>CAT</strong> (transport commercial), <strong>SPA</strong> (approbations spécifiques : faible visibilité, ETOPS, PBN, marchandises dangereuses, RVSM…), NCC/NCO/SPO.</li></ul>
<h2>L'exploitant</h2>
<ul><li>Il détient un <strong>certificat de transporteur aérien</strong> (CTA/AOC) ; il est responsable de l'exploitation, même en sous-traitance.</li>
<li><strong>Dirigeant responsable</strong> (accountable manager) : dispose des moyens financiers et engage l'organisation ; il est assisté de responsables désignés (opérations en vol, formation des équipages, opérations sol, maintien de la navigabilité).</li>
<li><strong>Système de gestion</strong> : gestion de la sécurité (<strong>SMS</strong> : identification des dangers, évaluation des risques, mesures, suivi), <strong>surveillance de la conformité</strong>, comptes rendus d'événements, culture juste. Programme d'analyse des données de vol obligatoire au-delà de 27 000 kg de masse maximale au décollage.</li>
<li>Location : <strong>avec équipage</strong> (wet lease) : le loueur reste l'exploitant ; <strong>coque nue</strong> (dry lease) : le preneur devient l'exploitant.</li></ul>
<h2>Manuel d'exploitation</h2>
<div class="tw"><table><tbody>
<tr><td>Partie A</td><td>Généralités : organisation, politique carburant, procédures, limitations de temps de vol, marchandises dangereuses, sûreté, utilisation de la MEL, ACAS…</td></tr>
<tr><td>Partie B</td><td>Par type d'avion : limitations, procédures normales, anormales et d'urgence, performances, masse et centrage, MEL, givrage, pistes contaminées</td></tr>
<tr><td>Partie C</td><td>Routes, aérodromes et zones d'exploitation (minimums, documentation)</td></tr>
<tr><td>Partie D</td><td>Formation</td></tr></tbody></table></div>
<p>Seules les parties nécessaires sont emportées à bord. La <strong>MEL</strong> de l'exploitant, approuvée par l'autorité, ne peut être que <strong>plus restrictive</strong> que la MMEL du constructeur ; elle s'applique avant le roulage (ensuite, ce sont les procédures anormales).</p>
<h2>Documents à conserver (exemples)</h2>
<div class="tw"><table><tbody>
<tr><td>Plan de vol exploitation, documentation masse et centrage, NOTOC, documents de marchandises dangereuses</td><td>3 mois</td></tr>
<tr><td>Compte rendu matériel (techlog)</td><td>36 mois</td></tr>
<tr><td>Enregistrements de formation et de contrôle</td><td>3 ans (selon les éléments)</td></tr></tbody></table></div>
<h2>Enregistreurs</h2>
<ul><li><strong>CVR</strong> : avions récents de plus de 27 000 kg : 25 h d'enregistrement (2 h sur les avions plus anciens).</li>
<li><strong>FDR</strong> : obligatoire au-delà de 5700 kg, au moins 25 h d'enregistrement ; les données sont conservées 60 jours après un accident ou un incident à signaler.</li>
<li>L'enregistrement ne doit pas être effacé après un accident : le commandant désactive les enregistreurs une fois le vol terminé.</li></ul>
${exam(`<ul><li>MEL ≥ aussi restrictive que la MMEL ; avant le roulage.</li><li>Wet lease : responsabilité du loueur ; dry lease : du preneur.</li><li>OFP 3 mois ; techlog 36 mois.</li></ul>`)}
${quiz(
  q("Un exploitant loue un avion « coque nue ». Qui est l'exploitant ?", "Le preneur : il fournit l'équipage et exploite l'avion sous son propre CTA."),
  q("La MEL peut-elle autoriser un départ avec un équipement que la MMEL exige ?", "Non : la MEL ne peut être que plus restrictive que la MMEL."),
)}` },
      { id: "equipage", title: "Équipage, formation et limitations de temps de vol", parts: ["cockpit"], components: ["crew-mask"], view: "cockpit",
        keywords: "composition équipage conversion différences familiarisation OPC contrôle en ligne expérience récente commandant PNC 1 pour 50 FTL 60 h 7 jours 110 h 14 jours 190 h 28 jours 900 h repos WOCL",
        html: `<h2>Composition et qualification</h2>
<ul><li>Vols IFR ou de nuit en transport commercial sur turboréacteurs (et turbopropulseurs de plus de 9 sièges) : <strong>deux pilotes</strong>.</li>
<li><strong>Formation de conversion</strong> (nouveau type ou nouvel exploitant), <strong>formation aux différences</strong> (variante exigeant des connaissances et une formation supplémentaires), <strong>familiarisation</strong> (connaissances supplémentaires seulement).</li>
<li><strong>Contrôle hors ligne</strong> (OPC) en simulateur : validité de 6 mois ; <strong>contrôle en ligne</strong> : 12 mois ; formation aux équipements de sécurité et de secours : tous les 12 mois. Un contrôle passé dans les 3 derniers mois de validité prolonge la validité depuis sa date d'échéance.</li>
<li><strong>Expérience récente</strong> : au moins 3 décollages et 3 atterrissages comme pilote aux commandes dans les 90 jours précédents (avion ou simulateur du type).</li>
<li><strong>Commandant</strong> : formation de commandement (gestion d'une panne moteur au décollage, approche et remise des gaz moteur en panne, etc.) et expérience minimale fixée par l'exploitant ; qualification de route et d'aérodrome (aérodromes de catégorie B ou C).</li>
<li><strong>Équipage de cabine</strong> : au moins 18 ans ; un membre pour <strong>50 sièges passagers</strong> (ou fraction de 50) installés, selon la configuration maximale approuvée ; un chef de cabine au-delà d'un membre.</li></ul>
<h2>Limitations de temps de vol (FTL, Europe)</h2>
<div class="tw"><table><tbody>
<tr><td>Temps de service total</td><td><strong>60 h</strong> sur 7 jours consécutifs, <strong>110 h</strong> sur 14 jours, <strong>190 h</strong> sur 28 jours</td></tr>
<tr><td>Temps de vol (bloc)</td><td><strong>100 h</strong> sur 28 jours, <strong>900 h</strong> par année civile, <strong>1000 h</strong> sur 12 mois consécutifs</td></tr>
<tr><td>Période de service de vol (FDP) quotidienne</td><td>Maximum de base <strong>13 h</strong> (début dans une plage favorable, 1–2 étapes), réduite de 30 min par étape à partir de la 3ᵉ et quand elle empiète sur la <strong>WOCL</strong> (02:00–05:59 heure de référence) ; prolongation d'1 h au plus, deux fois en 7 jours ; équipage renforcé : jusqu'à 16–17 h selon le repos à bord</td></tr>
<tr><td>Repos minimal</td><td>À la base : au moins la durée du service précédent, et au minimum <strong>12 h</strong> ; hors base : au moins la durée du service précédent, et au minimum <strong>10 h</strong> (dont 8 h de sommeil possible)</td></tr>
<tr><td>Repos périodique</td><td>36 h incluant 2 nuits locales, au moins toutes les 168 h</td></tr></tbody></table></div>
${a350(`<p>Sur les vols ultra-longs, l'équipage est renforcé (3 ou 4 pilotes) et dispose d'aires de repos d'équipage, ce qui autorise des FDP prolongées.</p>`)}
${exam(`<ul><li>60 h / 7 j ; 110 h / 14 j ; 190 h / 28 j ; 100 h de vol / 28 j ; 900 h par an.</li><li>FDP de base 13 h ; WOCL 02:00–05:59.</li><li>Repos : 12 h à la base, 10 h hors base.</li><li>PNC : 1 pour 50 sièges.</li></ul>`)}
${quiz(
  q("Un A350 configuré à 325 sièges transporte 180 passagers. Combien de PNC au minimum réglementaire ?", "7 : le calcul se fait sur les sièges installés (325 / 50 = 6,5, arrondi à 7), pas sur le nombre de passagers."),
  q("Un pilote a fait 2 atterrissages dans les 90 derniers jours. Peut-il être pilote aux commandes ?", "Non : il lui faut 3 décollages et 3 atterrissages ; il doit les refaire en simulateur ou sous supervision selon les règles de l'exploitant."),
)}` },
      { id: "equipements", title: "Instruments, équipements et oxygène", components: ["crew-mask", "pax-mask", "elt", "emer-light", "slide"], layers: ["oxygene", "feux"], view: "side",
        keywords: "oxygène 10 000 ft 13 000 ft 15 000 ft masque à mise rapide 25 000 ft ELT 121,5 406 MHz extincteurs mégaphones haches éclairage de secours gilets canots",
        html: `<h2>Oxygène, avion pressurisé</h2>
<div class="tw"><table><thead><tr><th>Bénéficiaires</th><th>Exigence (altitude cabine)</th></tr></thead><tbody>
<tr><td>Équipage de conduite</td><td>Tout le temps au-dessus de <strong>13 000 ft</strong>, et au-delà de 30 min entre 10 000 et 13 000 ft ; au minimum 2 h de réserve pour un avion certifié au-dessus de 25 000 ft</td></tr>
<tr><td>Équipage de cabine</td><td>Au-dessus de 13 000 ft, et au-delà de 30 min entre 10 000 et 13 000 ft</td></tr>
<tr><td>Passagers</td><td><strong>100 %</strong> au-dessus de 15 000 ft (au moins 10 min) ; 30 % entre 14 000 et 15 000 ft ; 10 % au-delà de 30 min entre 10 000 et 14 000 ft</td></tr></tbody></table></div>
<ul><li>Au-dessus de <strong>FL250</strong> : masques à <strong>mise en place rapide</strong> (en 5 s, d'une main) pour l'équipage de conduite ; masques passagers à déploiement automatique (altitude cabine vers 14 000 ft).</li>
<li>Oxygène de premiers soins : pour une partie des passagers après une dépressurisation, au-dessus de 8000 ft cabine.</li>
<li>L'altitude cabine normale est limitée à <strong>8000 ft</strong> ; alarme d'altitude cabine vers <strong>10 000 ft</strong>.</li>
<li>Équipement de protection respiratoire (PBE) : au moins 15 min, pour chaque membre d'équipage en service.</li></ul>
<h2>Autres équipements (exemples)</h2>
<ul><li><strong>Extincteurs</strong> à main : au moins un dans le poste, un par office, nombre en cabine croissant avec le nombre de sièges (1 jusqu'à 30, 2 jusqu'à 60, 3 jusqu'à 200, etc.).</li>
<li><strong>Mégaphones</strong> : 1 de 61 à 99 sièges, 2 au-delà de 99. <strong>Hache ou pied-de-biche</strong> dans le poste (et en cabine au-delà de 200 sièges).</li>
<li><strong>Éclairage de secours</strong> autonome au moins 10 min ; marquage du cheminement au plancher.</li>
<li><strong>ELT</strong> : émission sur <strong>406 MHz</strong> (satellites COSPAS-SARSAT, identifiant codé) et 121,5 MHz (radioralliement). Au moins deux ELT dont un automatique sur les gros avions récents.</li>
<li>Survol de l'eau : gilets de sauvetage pour chaque occupant au-delà de 50 NM des côtes ; canots de sauvetage au-delà de 120 min de vol à vitesse de croisière ou 400 NM (la plus courte), selon le type d'avion.</li>
<li>Trousses de premiers secours et trousse médicale d'urgence (au-delà de 30 sièges si un point de la route est à plus de 60 min d'un aérodrome adapté).</li></ul>
${a350(`<p>Oxygène équipage en bouteilles, oxygène passagers par générateurs chimiques ou bouteilles selon la configuration ; masques à mise en place rapide au poste.</p>`)}
${exam(`<ul><li>Passagers 100 % au-dessus de 15 000 ft ; équipage au-dessus de 13 000 ft, et après 30 min au-dessus de 10 000 ft.</li><li>Masques à mise en place rapide au-dessus de FL250.</li><li>ELT 406 + 121,5 MHz.</li></ul>`)}
${quiz(
  q("Pourquoi l'oxygène chimique des passagers ne dure-t-il qu'une quinzaine de minutes ?", "Il est dimensionné pour couvrir la descente d'urgence jusqu'à une altitude où l'oxygène n'est plus nécessaire ; l'altitude de sécurité du relief peut imposer une réserve plus importante."),
)}` },
    ] },
    { id: "minima", title: "Minimums et planification", topics: [
      { id: "minimums", title: "Minimums opérationnels d'aérodrome", components: ["ils-ant", "radalt", "mmr"], layers: ["sondes", "feux"], view: "front",
        keywords: "catégories d'approche VAT A B C D E minimums d'atterrissage DH MDH RVR CDFA approche indirecte interdiction d'approche 1000 ft décollage par faible visibilité",
        html: `<h2>Catégories d'avion</h2>
<p>Selon la vitesse au seuil <strong>VAT</strong> (1,3 Vs0 ou 1,23 Vs1g à la masse maximale d'atterrissage) :</p>
<div class="tw"><table><tbody>
<tr><td>A</td><td>&lt; 91 kt</td></tr><tr><td>B</td><td>91–120 kt</td></tr><tr><td>C</td><td>121–140 kt</td></tr><tr><td>D</td><td>141–165 kt</td></tr><tr><td>E</td><td>166–210 kt</td></tr></tbody></table></div>
<h2>Minimums d'atterrissage</h2>
<p>L'exploitant établit les minimums de chaque aérodrome, jamais inférieurs à ceux de l'État. Ils dépendent du moyen, de l'équipement de l'avion, du balisage, de la qualification de l'équipage. Hauteurs minimales de décision (exemples) :</p>
<div class="tw"><table><tbody>
<tr><td>ILS / GLS / LPV (CAT I)</td><td>200 ft</td></tr>
<tr><td>LNAV/VNAV, LOC, VOR/DME</td><td>250 ft</td></tr>
<tr><td>VOR, NDB/DME</td><td>300 ft</td></tr>
<tr><td>NDB, VDF</td><td>350 ft</td></tr></tbody></table></div>
<p>Les approches classiques se volent en <strong>descente finale continue (CDFA)</strong> : une MDA utilisée comme DA (avec une marge éventuelle) ; on ne vole pas en palier à la MDA. La RVR minimale dépend de la hauteur et du balisage d'approche.</p>
<h2>Approche indirecte (circling)</h2>
<div class="tw"><table><thead><tr><th>Catégorie</th><th>MDH minimale</th><th>Visibilité minimale</th></tr></thead><tbody>
<tr><td>A</td><td>400 ft</td><td>1500 m</td></tr><tr><td>B</td><td>500 ft</td><td>1600 m</td></tr><tr><td>C</td><td>600 ft</td><td>2400 m</td></tr><tr><td>D</td><td>700 ft</td><td>3600 m</td></tr></tbody></table></div>
<h2>Commencement et poursuite de l'approche</h2>
<p>L'approche peut commencer quelle que soit la RVR annoncée ; mais si la RVR ou la visibilité est inférieure aux minimums, elle ne doit pas être poursuivie <strong>au-dessous de 1000 ft</strong> au-dessus de l'aérodrome ou dans le segment final (« interdiction d'approche »). Une fois sous ce point, une dégradation n'impose pas d'interrompre : la décision se prend à la DA/MDA sur les références visuelles.</p>
<h2>Décollage</h2>
<ul><li>Minimums : visibilité ou RVR permettant de voir et d'éviter les obstacles et, en cas d'interruption, de s'arrêter ; si le terrain de départ est sous les minimums d'atterrissage, un <strong>aérodrome de dégagement au décollage</strong> est requis.</li>
<li><strong>Décollage par faible visibilité</strong> (RVR &lt; 400 m) : approbation spécifique, procédures LVP actives ; jusqu'à environ <strong>125 m</strong> avec balisage axial haute intensité et plusieurs RVR, voire <strong>75 m</strong> avec un système de guidage latéral approuvé.</li></ul>
${exam(`<ul><li>VAT : A &lt; 91, B 91–120, C 121–140, D 141–165.</li><li>Circling C : 600 ft / 2400 m ; D : 700 ft / 3600 m.</li><li>Interdiction d'approche : pas sous 1000 ft si RVR &lt; minimums.</li></ul>`)}
${quiz(
  q("À 1500 ft en approche ILS, on annonce une RVR inférieure aux minimums. Que faire ?", "Ne pas descendre sous 1000 ft au-dessus de l'aérodrome : remise des gaz ou attente, sauf si la RVR remonte."),
  q("À 600 ft, la RVR passe sous les minimums. L'approche doit-elle être interrompue ?", "Non : on est déjà sous 1000 ft ; on poursuit jusqu'à la DA et l'on atterrit seulement si les références visuelles requises sont acquises."),
)}` },
      { id: "lvo", title: "Opérations par faible visibilité", components: ["ils-ant", "radalt", "mmr"], layers: ["sondes", "feux"], view: "front",
        keywords: "LVTO 550 m 400 m LVP CAT II CAT III RVR DH hauteur d'alerte fail passive fail operational zones critiques sensibles",
        html: `<ul><li>Approbation de l'exploitant (SPA.LVO), de l'avion (certification) et de l'équipage (formation et contrôles spécifiques).</li>
<li>Procédures <strong>LVP</strong> actives à l'aérodrome : protection des zones critiques et sensibles de l'ILS, contrôle des mouvements au sol, balisage et alimentation secourue.</li>
<li><strong>CAT II</strong> : DH 100–200 ft, RVR ≥ 300 m ; <strong>CAT IIIA</strong> : DH &lt; 100 ft, RVR ≥ 175–200 m ; <strong>CAT IIIB</strong> : DH &lt; 50 ft ou sans DH, RVR ≥ 75 m (50 m selon l'approbation).</li>
<li>Règle actuelle (depuis octobre 2022) : <strong>CAT III est une catégorie unique</strong> (DH &lt; 100 ft ou sans DH, RVR &lt; 300 m ou sans limite) ; IIIA, IIIB et IIIC sont d'anciennes étiquettes, encore présentes dans les manuels et les questions.</li>
<li><strong>Décollage par faible visibilité (LVTO)</strong> : RVR &lt; <strong>550 m</strong>. L'approbation SPA.LVO n'est exigée qu'en dessous de <strong>400 m</strong>.</li>
<li>Système <strong>fail-passive</strong> : une panne désengage sans écart de trajectoire, l'équipage reprend à vue ou remet les gaz (CAT IIIA avec DH).</li>
<li>Système <strong>fail-operational</strong> : après une panne, l'atterrissage automatique se poursuit (CAT IIIB, éventuellement sans DH). La <strong>hauteur d'alerte</strong> (100 à 200 ft selon l'avion) : au-dessus, une panne d'un système redondant impose la remise des gaz ; en dessous, l'approche se poursuit sauf alarme d'atterrissage automatique.</li>
<li>Références visuelles requises à la DH : un segment de balisage d'approche, de seuil ou de zone de toucher, selon la catégorie.</li></ul>
${a350(`<p>L'A350 est certifié pour l'atterrissage automatique CAT IIIB fail-operational ; l'écran de capacité d'atterrissage indique la catégorie disponible selon l'état des systèmes.</p>`)}
${quiz(
  q("En CAT IIIB sans DH, un calculateur tombe en panne à 60 ft. Que se passe-t-il ?", "Sous la hauteur d'alerte, l'approche se poursuit : le système fail-operational assure l'atterrissage automatique avec la redondance restante."),
)}` },
      { id: "planification", title: "Aérodromes de dégagement et minimums de planification", components: ["fms"], view: "top",
        keywords: "dégagement au décollage 1 h 2 h dégagement à destination deux dégagements minimums de planification +200 ft +800 m +400 ft +1500 m +1000 m type A type B aérodrome isolé CAT.OP.MPA.182",
        html: `<h2>Dégagement au décollage</h2>
<p>Requis si les conditions au départ ne permettent pas de revenir s'y poser. Distance : <strong>1 h</strong> de vol à la vitesse de croisière moteur en panne (air calme) pour un biréacteur ; <strong>2 h</strong> tous moteurs en fonctionnement pour un avion de 3 moteurs ou plus ; pour un biréacteur ETOPS, le temps de diversion approuvé, plafonné à 2 h. Météo prévue : au moins égale aux minimums d'atterrissage, de 1 h avant à 1 h après l'heure prévue.</p>
<h2>Dégagement à destination</h2>
<ul><li>Au moins <strong>un</strong> dégagement à destination en IFR, sauf exceptions (vol court, deux pistes séparées et météo favorable, aérodrome isolé).</li>
<li><strong>Deux</strong> dégagements si, à l'heure prévue ±1 h, la météo de destination est inférieure aux minimums de planification ou si aucune information météo n'est disponible.</li>
<li><strong>Aérodrome isolé</strong> (pas de dégagement) : carburant supplémentaire (2 h de vol au régime de croisière normal au-dessus de la destination, réserve finale incluse, pour les turboréacteurs) et point de non-retour.</li></ul>
<h2>Minimums de planification (dégagement à destination)</h2>
<p><strong>Règle actuelle</strong>, politique carburant de base (AMC6 CAT.OP.MPA.182, applicable depuis le 30 octobre 2022). Elle vaut pour le dégagement à destination, l'aérodrome en route de carburant (ERA) et l'aérodrome isolé :</p>
<div class="tw"><table><thead><tr><th>Approche disponible</th><th>Plafond</th><th>RVR / visibilité</th></tr></thead><tbody>
<tr><td>Type B (DH &lt; 250 ft : ILS CAT I, LPV 200…)</td><td>DA/H + <strong>200 ft</strong></td><td>+ <strong>800 m</strong></td></tr>
<tr><td>Type A (DH ou MDH ≥ 250 ft : VOR, LNAV…)</td><td>DA/H ou MDA/H + <strong>400 ft</strong></td><td>+ <strong>1500 m</strong></td></tr></tbody></table></div>
<p>Des variantes approuvées réduisent ces marges. <strong>Ancienne règle</strong>, encore posée dans beaucoup de questions :</p>
<div class="tw"><table><thead><tr><th>Approche disponible</th><th>Météo exigée</th></tr></thead><tbody>
<tr><td>CAT II/III</td><td>Minimums CAT I</td></tr>
<tr><td>CAT I</td><td>Minimums d'approche classique</td></tr>
<tr><td>Approche classique</td><td>Minimums + <strong>200 ft</strong> de plafond et + <strong>1000 m</strong> de visibilité</td></tr>
<tr><td>Approche indirecte</td><td>Minimums d'approche indirecte</td></tr></tbody></table></div>
<p>La MDH est rapportée au seuil de piste si celui-ci est à plus de 2 m (7 ft) sous l'altitude de l'aérodrome.</p>
${exam(`<ul><li>Dégagement au décollage : biréacteur 1 h OEI ; tri/quadri 2 h AEO.</li><li>Deux dégagements si destination sous minimums de planification ±1 h.</li><li>Minimums de planification : type B +200 ft/+800 m, type A +400 ft/+1500 m. Ancienne règle : approche classique +200 ft/+1000 m. Lire l'énoncé pour savoir laquelle est demandée.</li></ul>`)}
${quiz(
  q("Biréacteur au départ par brouillard (RVR 150 m), aucun moyen pour revenir. Que faut-il ?", "Un dégagement au décollage à moins d'une heure de vol moteur en panne, avec une météo au moins égale aux minimums d'atterrissage entre −1 h et +1 h de l'heure prévue."),
  q("Le seul dégagement possède une approche VOR (MDH 400 ft, 1500 m). Météo minimale de planification ?", "Règle actuelle (type A : +400 ft, +1500 m) : plafond 800 ft et visibilité 3000 m. Ancienne règle (+200 ft, +1000 m) : 600 ft et 2500 m."),
)}` },
    ] },
    { id: "longs-courriers", title: "Vols long-courriers", topics: [
      { id: "etops", title: "ETOPS (vols prolongés des biréacteurs)", parts: ["engine-*"], components: ["fms", "satcom"], view: "overview",
        keywords: "ETOPS EDTO 60 min 120 180 temps de diversion dégagement en route minimums carburant critique moteur en panne approbation",
        html: `<ul><li>Concerne les avions à <strong>deux turbomachines</strong> qui s'éloignent au-delà d'un seuil d'un aérodrome adapté, en temps de vol moteur en panne en air calme : <strong>60 min</strong> pour les avions de 20 sièges ou plus ou de masse maximale ≥ 45 360 kg ; 120 min (180 min pour les turboréacteurs selon l'approbation) pour les autres.</li>
<li>Au-delà : approbation <strong>ETOPS</strong> (temps de diversion maximal approuvé : 120, 180 min ou plus), fondée sur la fiabilité de l'avion (moteurs, systèmes ETOPS significatifs), la maintenance et les procédures.</li>
<li>Planification : chaque point de la route doit rester à moins du temps approuvé d'un <strong>dégagement en route ETOPS</strong> adéquat ; la météo de ces dégagements doit satisfaire des minimums majorés pendant toute la fenêtre d'utilisation possible :</li></ul>
<div class="tw"><table><tbody>
<tr><td>Approche de précision</td><td>DA/DH + 200 ft, RVR/visibilité + 800 m</td></tr>
<tr><td>Approche classique ou indirecte</td><td>MDA/MDH + 400 ft, RVR/visibilité + 1500 m</td></tr></tbody></table></div>
<ul><li><strong>Carburant critique ETOPS</strong> : scénario le plus pénalisant au point critique (dépressurisation seule ou avec panne moteur, descente à 10 000 ft, givrage, marge), comparé au carburant prévu.</li>
<li>Le temps de diversion maximal est aussi limité par les systèmes les plus contraignants (extinction en soute, par exemple).</li>
<li>Les dégagements ETOPS doivent disposer de services de secours et d'informations météo ; leur état est vérifié en vol.</li></ul>
${a350(`<p>L'A350 a été conçu pour l'ETOPS dès sa mise en service, avec des temps de diversion approuvés supérieurs à 180 min ; la protection incendie des soutes et l'oxygène sont dimensionnés en conséquence.</p>`)}
${exam(`<ul><li>Seuil 60 min (≥ 20 sièges ou ≥ 45 360 kg) ; temps OEI en air calme.</li><li>Dégagements ETOPS : +200 ft/+800 m (précision), +400 ft/+1500 m (classique).</li></ul>`)}
${quiz(
  q("Pourquoi le seuil ETOPS est-il exprimé en temps moteur en panne et non en distance ?", "Le temps reflète l'exposition au risque d'une seconde panne ; la distance correspondante dépend de la vitesse de croisière OEI approuvée."),
)}` },
      { id: "nat", title: "Atlantique Nord, RVSM et vols polaires", components: ["hf", "satcom", "fms", "compass"], layers: ["sondes"], view: "top",
        keywords: "NAT HLA MNPS FL285 FL420 OTS tracks clairance océanique OCR RCL 40 min SLOP SAND contingence déviation météo 300 ft RVSM 1000 ft PBCS CPDLC ADS-C 123,45 polaire nord vrai",
        html: `<h2>Espace NAT HLA</h2>
<ul><li>Atlantique Nord, entre <strong>FL285 et FL420</strong> : approbation spécifique (anciennement MNPS) ; deux systèmes de navigation à longue portée, RNP 10 ou RNP 4 selon les routes. Sous FL285, pas d'exigence HLA.</li>
<li><strong>Système de routes organisées (OTS)</strong> publié deux fois par jour selon les vents : vers l'ouest de jour (≈ 11:30–19:00 UTC au 30°W), vers l'est de nuit (≈ 01:00–08:00 UTC au 30°W).</li>
<li><strong>Clairance océanique</strong> demandée au moins 40 min avant l'entrée (par liaison de données de préférence) ; route, niveau et nombre de Mach à respecter (Mach constant pour l'espacement longitudinal). Un écart d'heure estimée de plus de 3 min est signalé.</li>
<li><strong>Depuis décembre 2024</strong>, la clairance océanique n'existe plus dans la plupart des centres (« Oceanic Clearance Removal ») : l'équipage envoie toujours un message <strong>RCL</strong> avant l'entrée (par exemple 90 à 60 min avant pour Gander), puis suit la route et le niveau autorisés par le contrôle. <strong>Shanwick</strong> délivre toujours une clairance après le RCL (envoyé 90 à 30 min avant) selon l'édition 2026 du NAT Doc 007 ; vérifier l'édition en vigueur et les NOTAM. À l'examen, la règle des 40 min reste la référence.</li>
<li>Communications : HF (avec SELCAL vérifié avant l'entrée), CPDLC et ADS-C ; certaines routes exigent les performances de communication et de surveillance (PBCS). Fréquence air-air 123,45 MHz, veille 121,5 MHz.</li>
<li><strong>SLOP</strong> (décalage latéral stratégique) : sur l'axe, ou 1 ou 2 NM <strong>à droite</strong>, jamais à gauche, pour réduire le risque de collision lié à la grande précision de navigation.</li>
<li>Transpondeur : code 2000 après l'entrée dans l'espace océanique, sauf instruction contraire.</li></ul>
<h2>Procédures de contingence (sans clairance)</h2>
<ul><li>Quitter la route en virant d'au moins 30° pour établir un décalage de 5 NM, informer (121,5 / 123,45 MHz, feux), puis s'écarter verticalement de <strong>500 ft</strong> une fois décalé (1000 ft au-dessus du FL410), ou descendre sous le FL290.</li>
<li><strong>Déviation pour orage</strong> sans clairance de plus de 5 NM : selon la direction de la route et le côté de la déviation, monter ou descendre de <strong>300 ft</strong> :</li></ul>
<div class="tw"><table><thead><tr><th>Route</th><th>Déviation au nord</th><th>Déviation au sud</th></tr></thead><tbody>
<tr><td>Vers l'est (000–179° magn.)</td><td>Descendre 300 ft</td><td>Monter 300 ft</td></tr>
<tr><td>Vers l'ouest (180–359° magn.)</td><td>Descendre 300 ft</td><td>Monter 300 ft</td></tr></tbody></table></div>
<p>Le sens ne dépend donc que du côté, pas de la direction du vol. Mnémonique <strong>SAND</strong> : <em>South Ascend, North Descend</em>. Le changement de niveau se fait dès 5 NM d'écart ; on revient au niveau initial en repassant à moins de 5 NM de la route.</p>
<h2>RVSM</h2>
<p>Espacement vertical de <strong>1000 ft</strong> entre FL290 et FL410. Exigences : deux systèmes indépendants de mesure d'altitude, un système de maintien automatique d'altitude, une alerte d'écart d'altitude (±200 ft environ), un transpondeur avec report d'altitude. Écart maximal entre altimètres principaux vérifié avant l'entrée. Toute panne est signalée à l'ATC (« UNABLE RVSM »).</p>
<h2>Vols polaires</h2>
<ul><li>Près du pôle magnétique, le compas est inutilisable : navigation en <strong>vrai</strong> ou en grille ; dans le nord canadien, les VOR et les routes sont orientés au nord vrai.</li>
<li>Points d'attention : température du carburant (risque de gel), rayonnement cosmique et éruptions solaires, communications HF dégradées, dégagements rares et froids, vêtements polaires.</li></ul>
${exam(`<ul><li>NAT HLA : FL285–FL420 ; clairance ≥ 40 min avant l'entrée.</li><li>SLOP : axe, 1 ou 2 NM à droite.</li><li>Déviation météo &gt; 5 NM : 300 ft, nord = descendre, sud = monter (SAND).</li><li>RVSM FL290–410 : 2 altimètres, pilote automatique, alerte, transpondeur.</li></ul>`)}
${quiz(
  q("Route vers l'ouest, déviation de 15 NM au sud d'un orage sans clairance. Niveau ?", "Monter de 300 ft : au sud de la route, on monte, quel que soit le sens du vol (SAND)."),
  q("Pourquoi le SLOP impose-t-il un décalage à droite uniquement ?", "Pour que deux avions en sens opposés sur la même route s'écartent l'un de l'autre, et que des avions de même sens se répartissent sur trois positions."),
)}` },
    ] },
    { id: "urgences", title: "Situations anormales et d'urgence", topics: [
      { id: "evacuation", title: "Atterrissage d'urgence, amerrissage et évacuation", parts: ["doors"], components: ["slide", "emer-light"], layers: ["oxygene", "feux"], view: "side",
        keywords: "évacuation toboggan armé 90 secondes issue amerrissage atterrissage d'urgence position de sécurité vidange carburant 15 min",
        html: `<h2>Évacuation</h2>
<p>Décision du commandant ; arrêt complet, frein de parc, moteurs coupés (boutons FIRE si nécessaire), annonce d'évacuation. L'équipage de cabine évalue chaque issue (feu, eau, obstacle) avant ouverture ; toboggans armés. Les passagers laissent leurs bagages.</p>
<p>Certification de l'avion : évacuation complète en <strong>90 s</strong> avec la moitié des issues, de nuit, avec la configuration maximale de sièges.</p>
<h2>Atterrissage d'urgence préparé</h2>
<ul><li>Information de l'équipage de cabine (nature, temps disponible, signal), des passagers, position de sécurité.</li>
<li>Réduire la masse si possible (consommation, vidange) ; configuration et vitesse d'approche minimales sûres.</li>
<li>Hors piste : train sorti sur terrain dur ou en forêt (il absorbe l'énergie), en visant la cime des arbres les plus bas.</li></ul>
<h2>Amerrissage</h2>
<ul><li><strong>Train rentré</strong>, volets au maximum, vitesse minimale, assiette cabrée, ailes horizontales ; parallèle à la houle principale, de préférence face au vent si la mer le permet.</li>
<li>Vannes de sortie d'air fermées (bouton ditching) pour retarder l'entrée d'eau ; gilets gonflés seulement à la sortie.</li></ul>
<h2>Vidange carburant</h2><p>Un avion dont la masse maximale au décollage dépasse nettement la masse maximale d'atterrissage doit pouvoir, si nécessaire pour satisfaire les pentes de montée à l'approche et à l'atterrissage, vidanger la quantité requise en <strong>15 min</strong>. Vidange de préférence au-dessus de 6000 ft sol, en ligne droite, hors des zones habitées, après accord de l'ATC.</p>
${quiz(
  q("Pourquoi gonfler le gilet seulement à la sortie de l'avion ?", "Gonflé à l'intérieur, il gênerait la progression et pourrait piéger l'occupant si la cabine se remplit d'eau."),
)}` },
      { id: "depressurisation", title: "Dépressurisation et descente d'urgence", components: ["crew-mask", "pax-mask", "outflow", "safety-valve"], layers: ["oxygene", "pneumatique"], view: "side",
        anim: { speedbrake: 1 }, controls: ["spoilers"],
        keywords: "descente d'urgence aérofreins MMO VMO 10 000 ft masques 7700 dépressurisation explosive lente TUC",
        html: `<h2>Types</h2>
<ul><li><strong>Lente</strong> : fuite ou panne de régulation ; détectée par l'alarme d'altitude cabine (vers 10 000 ft) ou des symptômes d'hypoxie insidieux.</li>
<li><strong>Rapide ou explosive</strong> : rupture de structure ; bruit, brouillard (condensation), refroidissement, objets projetés, douleurs d'oreilles et de sinus. Le <strong>temps de conscience utile</strong> est de quelques secondes à FL400 et diminue encore en cas de décompression rapide.</li></ul>
<h2>Actions</h2>
<ol><li><strong>Masques à oxygène</strong> (100 %, mode urgence si fumée) et communication établie.</li>
<li>Descente d'urgence : virage hors de la route ou de l'axe si nécessaire, poussée réduite, <strong>aérofreins</strong>, vitesse élevée (jusqu'à MMO/VMO si la structure est intacte, réduite si dommages ou turbulence).</li>
<li>Jusqu'à <strong>10 000 ft</strong> ou l'altitude minimale de sécurité si plus élevée ; transpondeur 7700, MAYDAY.</li>
<li>Vérification de l'état des passagers et de l'équipage de cabine (le personnel de cabine s'assoit et utilise le masque le plus proche).</li></ol>
${exam(`<p>Ordre : masques, communication, descente. Le relief impose parfois de rester plus haut : l'oxygène passagers et la route d'échappement sont alors planifiés.</p>`)}
${quiz(
  q("Pourquoi la vitesse est-elle réduite si une rupture structurale est suspectée ?", "Pour limiter les charges aérodynamiques sur une structure endommagée."),
)}` },
      { id: "feu-moteur", title: "Feu, fumée et freins surchauffés", parts: ["engine-*", "main-gear-*"], components: ["fire-loop-eng", "fire-bottle-eng", "lp-valve", "fire-sov", "cargo-bottle", "brakes"], layers: ["incendie"], view: "engine",
        keywords: "feu moteur bouton FIRE décharge agent 30 secondes classes de feu halon CO2 eau fumée cabine batteries lithium freins surchauffés soute",
        html: `<h2>Feu moteur en vol</h2>
<p>Après la phase critique (contrôle de l'avion, au-dessus d'une hauteur de sécurité) : manette du moteur en feu au ralenti, interrupteur moteur sur OFF, bouton <strong>FIRE</strong> (isolement carburant, hydraulique, prélèvement, génération), décharge de l'agent 1 (après un délai selon procédure), agent 2 si le feu persiste après 30 s. Atterrissage dès que possible. Au sol : arrêt, moteurs coupés, agents, évacuation selon la situation.</p>
<h2>Classes de feu et agents</h2>
<div class="tw"><table><thead><tr><th>Classe</th><th>Combustible</th><th>Agents</th></tr></thead><tbody>
<tr><td>A</td><td>Solides (papier, tissu, bois)</td><td>Eau, halon</td></tr>
<tr><td>B</td><td>Liquides (carburant, huile)</td><td>Halon, CO₂, poudre, mousse ; pas d'eau en jet</td></tr>
<tr><td>C</td><td>Gaz</td><td>Halon, CO₂, poudre</td></tr>
<tr><td>D</td><td>Métaux (magnésium, titane, lithium métal)</td><td>Poudre spéciale, sable</td></tr>
<tr><td>Électrique</td><td>Équipements sous tension</td><td>Halon, CO₂ ; couper l'alimentation ; jamais d'eau</td></tr></tbody></table></div>
<ul><li>Le <strong>halon</strong> (BCF) inhibe chimiquement la combustion ; il ne refroidit pas. Il est peu efficace sur les métaux réactifs.</li>
<li>Le <strong>CO₂</strong> étouffe ; à éviter dans un espace confiné occupé (asphyxie).</li>
<li><strong>Batteries au lithium</strong> (appareils portables) : halon pour les flammes, puis refroidissement abondant à l'eau ou à un liquide non inflammable pour empêcher l'emballement thermique ; ne pas déplacer l'appareil en feu.</li></ul>
<h2>Fumée</h2>
<ul><li>Au poste : <strong>masques et lunettes</strong> immédiatement (100 %, mode urgence), communication ; identification de la source, isolement électrique selon la procédure (coupure de disjoncteurs ou de barres) ; descente et atterrissage au plus vite.</li>
<li>En cabine : lutte par l'équipage de cabine (extincteur, PBE), information du poste ; fermer la ventilation de la zone concernée selon procédure.</li>
<li>Feu en soute : détection de fumée, extinction par halon à décharge initiale puis débit prolongé (durée limitante pour l'ETOPS).</li></ul>
<h2>Freins surchauffés</h2>
<ul><li>La température maximale est atteinte 20 à 30 min après le freinage.</li>
<li>Arrêt dans une zone dégagée, frein de parc relâché avec cales si possible, ventilation naturelle ou ventilateurs.</li>
<li>Approche des roues <strong>par l'avant ou l'arrière</strong>, jamais dans l'axe des moyeux (risque d'éclatement de jante) ; les bouchons fusibles dégonflent les pneus avant l'éclatement.</li>
<li>En cas de feu : poudre ou eau pulvérisée en brouillard, jamais de jet d'eau froide (choc thermique).</li>
<li>Freins carbone : supportent bien la chaleur ; peu d'applications longues valent mieux que de nombreuses courtes. Freins acier : préférer des applications fréquentes et légères.</li></ul>
${a350(`<p>Bouton FIRE par moteur et APU, deux agents par moteur ; extinction des soutes par halon ; affichage de la température de chaque frein.</p>`)}
${exam(`<ul><li>Halon : A, B, C, électrique ; CO₂ : B, C, électrique ; eau : A seulement.</li><li>Fumée : masques et lunettes d'abord.</li><li>Freins : approcher par l'avant ou l'arrière.</li></ul>`)}
${quiz(
  q("Un ordinateur portable prend feu en cabine. Séquence ?", "Halon pour éteindre les flammes, puis refroidir abondamment avec de l'eau ou une boisson non alcoolisée, surveiller la reprise ; ne pas toucher ni déplacer l'appareil."),
  q("Pourquoi ne jamais approcher un frein surchauffé par le côté ?", "Une jante ou un pneu qui éclate projette des débris latéralement, dans l'axe du moyeu."),
)}` },
      { id: "cisaillement-sillage", title: "Cisaillement de vent et turbulence de sillage", overlays: ["vortex"], view: "wake",
        keywords: "cisaillement microrafale manœuvre de sortie poussée maximale catégories de sillage L M H J séparation 2 min 3 min distances radar",
        html: `<h2>Cisaillement</h2>
<ul><li>Au décollage ou à l'approche, les signes : variation rapide de vitesse (±15 kt), de vitesse verticale (±500 ft/min), d'assiette (±5°), écart de glide d'un point, variation de poussée inhabituelle.</li>
<li>Prévention : retarder le départ ou l'approche si un cisaillement est signalé, poussée de décollage maximale, piste la plus longue, vitesse de rotation augmentée si la performance le permet.</li>
<li>Sortie : <strong>poussée maximale</strong>, assiette de sortie (ou ordres du directeur de vol) jusqu'à la limite d'incidence, <strong>configuration inchangée</strong> (ni volets ni train), aérofreins rentrés ; maintenir jusqu'à la sortie du cisaillement.</li></ul>
<h2>Turbulence de sillage</h2>
<ul><li>Les tourbillons naissent quand l'avion produit de la portance (dès la rotation) ; ils sont les plus forts derrière un avion <strong>lourd, lent et lisse</strong> (configuration propre).</li>
<li>Ils descendent (≈ 300–500 ft/min) jusqu'à environ 900 ft sous l'avion générateur, s'écartent latéralement près du sol (≈ 5 kt) ; un vent traversier faible peut maintenir un tourbillon sur l'axe.</li>
<li>Éviter : rester au-dessus de la trajectoire de l'avion qui précède, toucher après son point de toucher, décoller avant son point de rotation.</li></ul>
<h2>Catégories OACI et séparations</h2>
<p>L : ≤ 7000 kg ; M : 7000–136 000 kg ; H : ≥ 136 000 kg ; J : A380.</p>
<div class="tw"><table><thead><tr><th>Devant / derrière</th><th>Distance radar en approche</th></tr></thead><tbody>
<tr><td>J / H</td><td>5 NM</td></tr><tr><td>J / M</td><td>7 NM</td></tr><tr><td>J / L</td><td>8 NM</td></tr>
<tr><td>H / H</td><td>4 NM</td></tr><tr><td>H / M</td><td>5 NM</td></tr><tr><td>H / L</td><td>6 NM</td></tr><tr><td>M / L</td><td>5 NM</td></tr></tbody></table></div>
<p>J / H valait 6 NM avant l'amendement de 2020 du Doc 4444.</p>
<div class="tw"><table><thead><tr><th>Séparation en temps (sans radar)</th><th>Arrivée</th><th>Départ, même point</th><th>Départ d'une intersection</th></tr></thead><tbody>
<tr><td>M derrière H</td><td>2 min</td><td>2 min</td><td>3 min</td></tr>
<tr><td>L derrière H</td><td>3 min</td><td>2 min</td><td>3 min</td></tr>
<tr><td>L derrière M</td><td>3 min</td><td>2 min</td><td>3 min</td></tr></tbody></table></div>
<p>Derrière un J, ajouter en général une minute pour M et L. En Europe, la recatégorisation RECAT-EU affine ces catégories.</p>
${a350(`<p>L'A350 est classé H (« lourd ») ; il annonce « HEAVY » au premier contact.</p>`)}
${exam(`<ul><li>Sillage maximal : lourd, lent, lisse.</li><li>H/M 5 NM, H/L 6 NM, M/L 5 NM ; départ 2 min (3 min intersection).</li><li>Cisaillement : poussée max, assiette, configuration inchangée.</li></ul>`)}
${quiz(
  q("Pourquoi le sillage d'un avion en finale, volets sortis, est-il souvent moins dangereux qu'en lisse au même poids ?", "Les volets répartissent la portance différemment et diffusent les tourbillons ; le cas le plus défavorable reste lourd, lent et lisse."),
)}` },
    ] },
    { id: "hiver", title: "Opérations par temps froid et pistes contaminées", topics: [
      { id: "degivrage", title: "Dégivrage et antigivrage au sol", parts: ["wing-*", "ths-*", "fin"], layers: ["antigivrage"], view: "top",
        keywords: "fluide type I II III IV durée de protection holdover concept de l'avion propre une étape deux étapes inspection",
        html: `<p><strong>Concept de l'avion propre</strong> : décollage interdit avec givre, neige ou glace sur les surfaces critiques (aile, empennages, gouvernes) ; le commandant s'assure de leur état. Une fine couche de givre sur l'extrados peut réduire fortement la portance maximale.</p>
<h2>Fluides</h2>
<div class="tw"><table><tbody>
<tr><td><strong>Type I</strong></td><td>Peu visqueux, appliqué chaud ; dégivre, durée de protection courte</td></tr>
<tr><td><strong>Type II</strong></td><td>Épaissi (pseudo-plastique) ; protection plus longue ; s'écoule au décollage au-delà d'environ 100 kt</td></tr>
<tr><td><strong>Type III</strong></td><td>Épaissi, pour avions à vitesse de rotation plus faible</td></tr>
<tr><td><strong>Type IV</strong></td><td>Épaissi, protection la plus longue</td></tr></tbody></table></div>
<ul><li><strong>Dégivrage</strong> : enlever les dépôts (fluide chaud) ; <strong>antigivrage</strong> : empêcher leur formation (fluide appliqué froid pour les types épaissis).</li>
<li><strong>Une étape</strong> : fluide chaud qui dégivre et protège à la fois. <strong>Deux étapes</strong> : dégivrage puis antigivrage dans les 3 min (avant que le premier fluide ne gèle).</li>
<li><strong>Durée de protection</strong> (holdover time) : comptée depuis le <strong>début de la dernière application</strong> ; dépend du fluide, de sa concentration, de la température et du type et de l'intensité des précipitations. Au-delà, ou en cas de doute : inspection extérieure et nouveau traitement.</li>
<li>Traitement symétrique des deux côtés ; ne pas projeter de fluide dans les entrées d'air, sondes, prises statiques.</li>
<li>Pendant le traitement : packs coupés ou selon procédure, APU selon le constructeur, pour éviter les vapeurs de glycol en cabine.</li></ul>
${a350(`<p>L'aile composite de l'A350 suit les mêmes règles : le concept de l'avion propre s'applique, avec des points d'inspection définis par le constructeur.</p>`)}
${quiz(
  q("Antigivrage en deux étapes, le second fluide est appliqué à 10:12 après un dégivrage commencé à 10:05. Point de départ de la durée de protection ?", "10:12, début de la dernière application."),
)}` },
      { id: "pistes", title: "Pistes contaminées et aquaplanage", parts: ["main-gear-*", "nose-gear"], components: ["brakes", "antiskid", "tpis"], layers: ["train"], view: "gear",
        keywords: "piste contaminée mouillée 3 mm neige fondante RWYCC GRF RCAM SNOWTAM aquaplanage dynamique visqueux caoutchouc réverti 9√P",
        html: `<h2>États de piste</h2>
<ul><li><strong>Mouillée</strong> : humidité visible ou eau jusqu'à <strong>3 mm</strong>.</li>
<li><strong>Contaminée</strong> : plus de 25 % de la surface (dans chaque tiers) couverte d'eau stagnante ou de neige fondante de plus de 3 mm, de neige, de glace, de givre.</li>
<li>Effets : freinage réduit, distance d'accélération-arrêt et d'atterrissage allongées, résistance au roulement accrue au décollage (neige fondante), projections dans les moteurs et le train, limite de vent traversier abaissée.</li></ul>
<h2>Format global de compte rendu (GRF)</h2>
<p>Depuis novembre 2021, l'état est décrit par un <strong>code d'état de piste (RWYCC)</strong> par tiers, déterminé avec la matrice RCAM et transmis par le nouveau SNOWTAM (validité maximale 8 h) et l'ATIS :</p>
<div class="tw"><table><thead><tr><th>RWYCC</th><th>Freinage</th><th>Exemples</th></tr></thead><tbody>
<tr><td>6</td><td>—</td><td>Sèche</td></tr>
<tr><td>5</td><td>Bon</td><td>Mouillée, givre</td></tr>
<tr><td>4</td><td>Bon à moyen</td><td>Neige compactée froide</td></tr>
<tr><td>3</td><td>Moyen</td><td>Neige sèche ou mouillée &gt; 3 mm, neige compactée</td></tr>
<tr><td>2</td><td>Moyen à médiocre</td><td>Eau stagnante ou neige fondante &gt; 3 mm</td></tr>
<tr><td>1</td><td>Médiocre</td><td>Glace</td></tr>
<tr><td>0</td><td>Inférieur à médiocre</td><td>Glace mouillée, eau sur neige compactée : pas d'exploitation</td></tr></tbody></table></div>
<p>L'ancien système de coefficients de frottement mesurés (≥ 0,40 bon… ≤ 0,25 médiocre) n'est plus utilisé pour les performances.</p>
<h2>Aquaplanage</h2>
<ul><li><strong>Dynamique</strong> : une lame d'eau soulève le pneu ; vitesse de début :</li></ul>
${f("V_aquaplanage (kt) ≈ 9 × √P (pneu en rotation)  ;  ≈ 7,7 × √P (pneu non tournant)  ;  P en psi")}
<p>Exemple : pneus à 200 psi : environ 127 kt en rotation, 109 kt pour un pneu qui ne tourne pas encore au toucher. Une fois déclenché, l'aquaplanage peut persister à une vitesse plus faible.</p>
<ul><li><strong>Visqueux</strong> : fine pellicule d'eau sur une surface lisse ou sale (dépôts de gomme), à vitesse plus faible.</li>
<li><strong>Caoutchouc réverti</strong> : roue bloquée, la chaleur vaporise l'eau et fait fondre la gomme ; évité par l'antidérapage.</li>
<li>Prévention : toucher ferme, mise en œuvre rapide des aérofreins, des inverseurs et du freinage automatique ; rainurage des pistes.</li></ul>
${exam(`<ul><li>Mouillée ≤ 3 mm ; contaminée &gt; 25 % de la surface.</li><li>RWYCC 6 à 0 par tiers (GRF).</li><li>Aquaplanage : 9√P en rotation, 7,7√P sans rotation.</li></ul>`)}
${quiz(
  q("Pression des pneus 225 psi. Vitesse d'aquaplanage d'un pneu qui touche sans tourner ?", "7,7 × √225 = 7,7 × 15 ≈ <strong>116 kt</strong>."),
  q("RWYCC 5/5/2 : comment l'interpréter ?", "Les deux premiers tiers ont un freinage bon (mouillé par exemple), le dernier tiers moyen à médiocre (eau stagnante ou neige fondante de plus de 3 mm) : les performances se calculent avec l'état le plus pénalisant selon les règles de l'exploitant."),
)}` },
    ] },
    { id: "speciales", title: "Procédures spéciales et dangers", topics: [
      { id: "bruit-oiseaux", title: "Atténuation du bruit et péril animalier", parts: ["engine-*", "flap-*"], view: "side",
        keywords: "NADP 1 NADP 2 800 ft 3000 ft V2+10 réduction de poussée procédures antibruit péril aviaire impact d'oiseau",
        html: `<h2>Procédures de départ antibruit (NADP)</h2>
<div class="tw"><table><thead><tr><th>NADP 1 (proximité)</th><th>NADP 2 (éloigné)</th></tr></thead><tbody>
<tr><td>Réduction de poussée à au moins <strong>800 ft</strong> au-dessus de l'aérodrome, montée à V2 + 10 à 20 kt jusqu'à <strong>3000 ft</strong>, puis accélération et rentrée des becs et volets</td><td>À au moins 800 ft, accélération et rentrée des volets en maintenant une pente positive, réduction de poussée, montée jusqu'à 3000 ft</td></tr>
<tr><td>Protège les zones proches de l'aérodrome</td><td>Protège les zones plus éloignées</td></tr></tbody></table></div>
<ul><li>L'exploitant définit au plus deux procédures par type d'avion ; la sécurité prime toujours : le commandant peut s'écarter de la procédure.</li>
<li>Pas de virage imposé en même temps qu'une réduction de poussée ; l'utilisation des inverseurs à l'atterrissage n'est pas interdite par une procédure antibruit.</li>
<li>Une piste « préférentielle » pour le bruit n'est pas imposée si : piste contaminée, vent traversier &gt; 15 kt, vent arrière &gt; 5 kt, cisaillement signalé, plafond ou visibilité faibles, orages.</li></ul>
<h2>Péril animalier</h2>
<ul><li>La grande majorité des impacts d'oiseaux surviennent sous 1500 ft, au décollage et à l'atterrissage ; les mois de migration et l'aube et le crépuscule sont les plus exposés.</li>
<li>L'aérodrome les réduit (herbe haute, effarouchement, cris de détresse diffusés, élimination des décharges à proximité) ; l'information figure à l'AIP, dans les NOTAM et l'ATIS.</li>
<li>Après un impact : compte rendu écrit ; informer l'ATC dès que la charge de travail le permet ; inspection de l'avion.</li></ul>
${quiz(
  q("Quelle différence principale entre NADP 1 et NADP 2 ?", "NADP 1 garde les volets et monte à faible vitesse jusqu'à 3000 ft après la réduction de poussée (bruit réduit près du terrain) ; NADP 2 rentre les volets plus tôt (bruit réduit plus loin)."),
)}` },
      { id: "surete-mp", title: "Sûreté et marchandises dangereuses", components: ["xpdr-ant", "cargo-bottle"], view: "below",
        keywords: "sûreté Annexe 17 intervention illicite 7500 porte blindée fouille marchandises dangereuses Annexe 18 Doc 9284 instructions techniques classes 1 à 9 numéro ONU NOTOC glace carbonique",
        html: `<h2>Sûreté (Annexe 17)</h2>
<ul><li>L'exploitant établit un programme de sûreté : contrôle des passagers et bagages, zones réglementées, rapprochement bagages-passagers (un bagage sans passager ne voyage pas), procédure de fouille de l'avion (liste de contrôle des zones à inspecter), conduite en cas d'engin suspect (emplacement de moindre risque dans l'avion).</li>
<li>Porte de poste renforcée et verrouillée en vol ; procédure d'accès contrôlé.</li>
<li><strong>Intervention illicite</strong> : transpondeur <strong>7500</strong> ; l'exploitant rend compte à l'autorité locale et à celle de l'État de l'exploitant ; l'État où l'avion atterrit en informe l'OACI.</li>
<li>Formation sûreté de tous les membres d'équipage avant leur premier vol non supervisé.</li></ul>
<h2>Marchandises dangereuses (Annexe 18)</h2>
<ul><li>Réglementées par les <strong>Instructions techniques</strong> de l'OACI (Doc 9284) ; transport soumis à une approbation de l'exploitant.</li>
<li><strong>Classes</strong> : 1 explosifs, 2 gaz, 3 liquides inflammables, 4 solides inflammables, 5 matières comburantes et peroxydes, 6 matières toxiques et infectieuses, 7 radioactives, 8 corrosives, 9 divers (batteries au lithium, glace carbonique…).</li>
<li>Chaque matière est identifiée par un <strong>numéro ONU à 4 chiffres</strong> ; emballages, marquage et étiquettes de danger normalisés.</li>
<li>Le commandant reçoit la <strong>NOTOC</strong> (notification au commandant) : nature, quantité, emplacement.</li>
<li>Acceptation avec liste de contrôle ; conservation des documents 3 mois ; tout accident ou incident est signalé dans les <strong>72 h</strong>.</li>
<li>Les passagers peuvent emporter certains articles en quantité limitée (petites quantités de glace carbonique pour les denrées périssables, batteries de rechange en cabine uniquement).</li>
<li>Matières radioactives : chargement séparé pour protéger les personnes (catégories d'étiquettes, indice de transport).</li></ul>
${exam(`<ul><li>7500 : intervention illicite.</li><li>Doc 9284, classes 1 à 9, numéro ONU à 4 chiffres, NOTOC, rapport sous 72 h.</li></ul>`)}
${quiz(
  q("Pourquoi les batteries au lithium de rechange doivent-elles rester en cabine ?", "En cas d'emballement thermique, l'équipage peut intervenir en cabine, alors qu'en soute le feu serait détecté tardivement et difficile à éteindre."),
)}` },
    ] },
  ],
};
