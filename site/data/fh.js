// 040 — Performances humaines et limitations
import { exam, a350, f, q, quiz } from "./_h.js";
export default {
  code: "040", id: "fh", name: "Facteurs humains",
  chapters: [
    { id: "bases", title: "Notions de base et sécurité", topics: [
      { id: "securite", title: "Facteurs humains, modèle SHELL, culture de sécurité et SMS", parts: ["cockpit"], components: ["cvr", "fdr"], view: "cockpit",
        keywords: "facteurs humains compétences SHELL software hardware environment liveware culture de sécurité culture juste compte rendu SMS politique gestion des risques assurance promotion modèle de Reason fromage suisse défaillances actives conditions latentes",
        html: `<h2>Pourquoi les facteurs humains</h2>
<p>La grande majorité des accidents comporte une contribution humaine. L'objectif n'est pas de supprimer l'erreur, impossible, mais de <strong>concevoir un système qui la tolère</strong> : la prévenir, la détecter, en limiter les conséquences.</p>
<p>Les compétences attendues d'un pilote (référentiel EASA/OACI) dépassent le pilotage :</p>
<ul><li>Techniques : connaissances, application des procédures, pilotage manuel, pilotage automatique.</li>
<li>Non techniques : communication, <strong>conscience de la situation</strong>, gestion de la charge de travail, résolution de problèmes et prise de décision, leadership et travail en équipe.</li>
<li>Le tout sous-tendu par l'<strong>attitude</strong> : le savoir-faire ne suffit pas si l'on ne l'applique pas.</li></ul>
<h2>Modèle SHELL</h2>
<p>L'humain (<strong>L</strong>iveware, au centre) est en interface avec quatre éléments ; c'est aux interfaces que naissent les erreurs.</p>
<div class="tw"><table><thead><tr><th>Interface</th><th>Contenu</th><th>Exemple de problème</th></tr></thead><tbody>
<tr><td>L–S (Software)</td><td>Procédures, check-lists, symboles, logiciels</td><td>Check-list ambiguë, abréviations confuses</td></tr>
<tr><td>L–H (Hardware)</td><td>Commandes, écrans, sièges</td><td>Deux leviers identiques côte à côte</td></tr>
<tr><td>L–E (Environment)</td><td>Bruit, température, éclairage, décalage horaire, contexte économique</td><td>Fatigue de nuit, pression commerciale</td></tr>
<tr><td>L–L (Liveware)</td><td>Équipage, contrôleur, mécanicien</td><td>Pente d'autorité, mauvaise communication</td></tr></tbody></table></div>
<h2>Modèle de Reason (« fromage suisse »)</h2>
<ul><li>Chaque barrière (conception, organisation, formation, procédures, équipage) a des trous.</li>
<li><strong>Défaillances actives</strong> : erreurs des opérateurs en première ligne, effet immédiat.</li>
<li><strong>Conditions latentes</strong> : décisions de conception ou d'organisation (sous-effectif, formation insuffisante, procédure mal écrite) qui dorment dans le système jusqu'à ce qu'une défaillance active les révèle.</li>
<li>L'accident survient quand les trous s'alignent. Agir sur les conditions latentes est plus efficace que de blâmer l'opérateur.</li></ul>
<h2>Culture de sécurité</h2>
<p>Elle se construit au sein de l'organisation, mais elle est influencée par la culture nationale et professionnelle. Une bonne culture de sécurité est à la fois :</p>
<ul><li><strong>Informée</strong> : l'organisation sait où sont ses risques ; c'est ce qui rend la gestion des risques efficace.</li>
<li><strong>De compte rendu</strong> : chacun signale erreurs et événements sans crainte.</li>
<li><strong>Juste</strong> : pas de sanction pour une erreur honnête, mais pas d'impunité pour la négligence grave ou la violation délibérée. La ligne est tracée à l'avance.</li>
<li><strong>Flexible</strong> et <strong>apprenante</strong> : elle s'adapte et tire les leçons.</li></ul>
<p>À l'opposé, une culture <strong>fermée</strong> (« le commandant crie, personne ne parle ») ou punitive étouffe les signaux faibles. La responsabilité de l'acte reste individuelle ; la responsabilité du système (rendre compte) incombe à la direction.</p>
<h2>Système de gestion de la sécurité (SMS)</h2>
<div class="tw"><table><tbody>
<tr><td>1. Politique et objectifs</td><td>Engagement de la direction, responsabilités, dirigeant responsable, plan d'urgence</td></tr>
<tr><td>2. Gestion des risques</td><td>Identification des dangers, évaluation (probabilité × gravité), mesures d'atténuation</td></tr>
<tr><td>3. Assurance de la sécurité</td><td>Surveillance des performances (indicateurs, analyse des vols), gestion du changement, amélioration continue</td></tr>
<tr><td>4. Promotion de la sécurité</td><td>Formation, communication, retour d'expérience</td></tr></tbody></table></div>
${exam(`<ul><li>SHELL : le L central ; erreurs aux interfaces.</li><li>Reason : défaillances actives (immédiates) + conditions latentes (organisationnelles).</li><li>Culture juste ≠ culture sans sanction.</li><li>SMS : 4 piliers (politique, gestion des risques, assurance, promotion).</li></ul>`)}
${quiz(
  q("Une procédure mal rédigée depuis des années conduit un jour à une erreur. De quel type de défaillance s'agit-il ?", "D'une condition latente (organisationnelle), révélée par une défaillance active de l'équipage."),
  q("Quelle interface SHELL est concernée par deux sélecteurs de forme identique placés côte à côte ?", "L–H (Liveware–Hardware)."),
  q("Dans une culture juste, une violation délibérée est-elle sanctionnée ?", "Oui. La culture juste protège l'erreur honnête, pas la négligence grave ni la violation délibérée."),
)}` },
      { id: "tem", title: "Gestion des menaces et des erreurs (TEM)", parts: ["cockpit"], components: ["fms", "radalt"], view: "cockpit",
        keywords: "TEM menaces erreurs état indésirable de l'avion UAS menace latente environnementale organisationnelle erreur de pilotage procédurale communication contre-mesures matérielles systémiques ACAS GPWS SOP check-list",
        html: `<p>Le modèle TEM décrit le vol comme une suite de <strong>menaces</strong> à gérer, d'<strong>erreurs</strong> à détecter et d'<strong>états indésirables de l'avion</strong> (UAS) à récupérer.</p>
<h2>Menaces</h2>
<p>Événements ou erreurs extérieurs à l'équipage qui augmentent la complexité et doivent être gérés.</p>
<ul><li><strong>Environnementales</strong> : météo, relief, trafic, piste contaminée, ATC (changement de piste tardif, autorisation complexe).</li>
<li><strong>Organisationnelles</strong> : pression commerciale, cartes périmées, documentation erronée, maintenance (MEL), horaires.</li>
<li><strong>Latentes</strong> : non visibles d'emblée, par exemple une erreur de conception du poste de pilotage ou un indicatif proche d'un autre.</li>
<li>Anticipées (briefing), inattendues (panne) ou latentes.</li></ul>
<h2>Erreurs</h2>
<p>Actions ou inactions de l'équipage qui s'écartent de l'intention ou de l'attendu.</p>
<ul><li><strong>De manipulation</strong> (handling) : pilotage manuel, automatismes, systèmes. Exemple : mauvaise vitesse sélectionnée.</li>
<li><strong>Procédurales</strong> : check-list omise, annonce absente, mauvaise valeur saisie dans le FMS.</li>
<li><strong>De communication</strong> : collationnement erroné, mauvaise compréhension entre pilotes.</li></ul>
<h2>États indésirables de l'avion (UAS)</h2>
<p>Écart de position, de vitesse ou de configuration qui réduit les marges : sortie de la trajectoire autorisée, vitesse excessive en approche, mauvaise configuration, carburant plus bas que prévu. L'UAS est le dernier moment où l'équipage peut récupérer avant l'incident ou l'accident. Erreur → UAS mal géré → nouvelle erreur : c'est la chaîne d'accident.</p>
<h2>Contre-mesures</h2>
<ul><li><strong>Matérielles</strong> (hard) : ACAS, GPWS/TAWS, alarmes, protections du domaine de vol.</li>
<li><strong>Systémiques</strong> : SOP, check-lists, briefings, formation, MEL.</li>
<li><strong>Individuelles et d'équipage</strong> : planification (briefing des menaces), exécution (contrôle croisé, surveillance), revue (réévaluer et modifier le plan).</li></ul>
${exam(`<ul><li>Menace = externe ; erreur = équipage ; UAS = état de l'avion.</li><li>ACAS et GPWS : contre-mesures matérielles. SOP et check-lists : contre-mesures systémiques.</li></ul>`)}
${quiz(
  q("Une approche se poursuit 15 kt au-dessus de la vitesse cible. Menace, erreur ou UAS ?", "Un état indésirable de l'avion (UAS), à récupérer par une remise des gaz si les critères de stabilisation ne sont pas atteints."),
  q("Un changement de piste tardif imposé par le contrôle est classé comme…", "Une menace environnementale (ATC)."),
)}` },
    ] },
    { id: "physiologie", title: "Physiologie aéronautique", topics: [
      { id: "respiration", title: "Atmosphère, respiration et circulation", components: ["crew-o2", "crew-mask"], layers: ["oxygene"], view: "cockpit",
        keywords: "atmosphère azote oxygène pression partielle loi de Dalton Henry Boyle Fick respiration externe interne volume courant fréquence respiratoire hémoglobine saturation tension artérielle débit cardiaque hyperventilation alcalose monoxyde de carbone",
        html: `<h2>Composition et pression</h2>
<p>L'air sec contient environ <strong>78 % d'azote, 21 % d'oxygène</strong>, 0,9 % d'argon et 0,04 % de CO₂. Ces proportions restent constantes jusqu'aux altitudes de vol ; c'est la pression qui baisse.</p>
<div class="tw"><table><thead><tr><th>Altitude</th><th>Pression (fraction du niveau de la mer)</th></tr></thead><tbody>
<tr><td>8 000 ft</td><td>≈ 3/4</td></tr><tr><td>18 000 ft</td><td>≈ 1/2</td></tr><tr><td>27 000 ft</td><td>≈ 1/3</td></tr><tr><td>34 000 ft</td><td>≈ 1/4</td></tr></tbody></table></div>
<h2>Les lois des gaz utiles</h2>
<ul><li><strong>Dalton</strong> : la pression totale est la somme des pressions partielles. La pression partielle d'O₂ vaut 21 % de la pression ambiante : elle baisse avec l'altitude → <strong>hypoxie</strong>.</li>
<li><strong>Henry</strong> : la quantité de gaz dissous dans un liquide est proportionnelle à sa pression partielle → <strong>accident de décompression</strong>.</li>
<li><strong>Boyle-Mariotte</strong> : à température constante, le volume d'un gaz varie à l'inverse de la pression → <strong>gaz piégés</strong> (oreilles, sinus, dents, intestins).</li>
<li><strong>Fick</strong> : la diffusion à travers une membrane dépend de la différence de pression partielle, de la surface et de l'épaisseur → échange alvéolaire.</li></ul>
<h2>Respiration</h2>
<ul><li><strong>Externe</strong> : échange O₂/CO₂ entre les alvéoles et le sang, par diffusion passive. Volume courant ≈ 0,5 L ; fréquence au repos ≈ 12 à 16 cycles/min ; volume résiduel ≈ 1,2 L (les poumons ne se vident jamais entièrement) ; capacité pulmonaire totale ≈ 5 à 6 L.</li>
<li><strong>Interne</strong> : échange entre le sang et les cellules, selon le même gradient de pression.</li>
<li>Le rythme respiratoire est commandé surtout par le <strong>taux de CO₂</strong> du sang, pas par le manque d'O₂ : c'est pourquoi l'hypoxie ne donne pas de sensation d'étouffement.</li>
<li>L'O₂ est transporté par l'<strong>hémoglobine</strong> des globules rouges. Saturation ≈ 97 % au niveau de la mer, ≈ 90 % à 10 000 ft, chute rapide au-delà (courbe de dissociation en S).</li></ul>
<h2>Circulation</h2>
<ul><li>Le cœur droit envoie le sang aux poumons (artère pulmonaire : sang pauvre en O₂) ; le cœur gauche l'envoie au corps.</li>
<li><strong>Débit cardiaque</strong> = volume d'éjection × fréquence ≈ 5 L/min au repos.</li>
<li><strong>Tension artérielle</strong> normale ≈ 120/80 mmHg (systolique : contraction du cœur ; diastolique : repos). Hypertension à partir d'environ 140/90 : risque d'infarctus et d'AVC ; certains traitements sont incompatibles avec le vol. Hypotension : choc, certains médicaments contre l'hypertension. Mesurée à hauteur du cœur.</li>
<li>Anémie : manque d'hémoglobine → moindre transport d'O₂. Plasma : sang sans les cellules.</li>
<li>Infarctus : obstruction d'une artère coronaire → mort d'une partie du muscle cardiaque. AVC : interruption de l'irrigation d'une partie du cerveau.</li></ul>
<h2>Hyperventilation</h2>
<ul><li>Respiration trop rapide ou trop profonde (stress, peur, douleur, aussi hypoxie) → élimination excessive de CO₂ → sang <strong>alcalin</strong> → vasoconstriction cérébrale.</li>
<li>Symptômes : vertiges, picotements des extrémités et autour de la bouche, sensation de froid ou de chaleur, crampes des mains, accélération du cœur, jusqu'à la perte de conscience.</li>
<li>Les symptômes ressemblent à ceux de l'hypoxie. Au-dessus d'environ 10 000 ft, en cas de doute, <strong>traiter comme une hypoxie</strong> : oxygène à 100 %. Sinon : ralentir volontairement la respiration, parler (cela ralentit le rythme), respirer dans un sac.</li></ul>
<h2>Monoxyde de carbone (CO)</h2>
<p>Gaz incolore et inodore (fuite d'échappement, chauffage, fumée de cigarette). Son affinité pour l'hémoglobine est environ <strong>200 à 250 fois</strong> celle de l'O₂ : hypoxie anémique. Symptômes : maux de tête, nausées, somnolence, sans fièvre. Effets cumulatifs avec l'altitude ; plusieurs jours peuvent être nécessaires pour éliminer entièrement le CO fixé. Traitement : couper la source, aérer, oxygène à 100 %.</p>
${exam(`<ul><li>Pression ½ à 18 000 ft ; ¼ vers 34 000 ft.</li><li>Dalton → hypoxie ; Henry → décompression ; Boyle → gaz piégés.</li><li>Commande respiratoire = CO₂.</li><li>Hyperventilation = trop peu de CO₂, sang alcalin ; au doute en altitude → oxygène.</li></ul>`)}
${quiz(
  q("Pourquoi un pilote en hypoxie ne ressent-il pas de manque d'air ?", "Parce que la respiration est commandée surtout par le taux de CO₂, qui reste normal ; le manque d'O₂ n'est pas perçu."),
  q("Quelle loi explique les douleurs d'oreille en descente ?", "La loi de Boyle-Mariotte : le gaz de l'oreille moyenne se contracte quand la pression augmente."),
  q("Au FL300 cabine dépressurisée, un pilote a des fourmillements et des vertiges. Hypoxie ou hyperventilation ?", "Impossible de trancher sur les symptômes : on applique l'oxygène à 100 % (traiter comme une hypoxie)."),
)}` },
      { id: "hypoxie", title: "Hypoxie, temps de conscience utile et oxygène", components: ["crew-mask", "pax-mask", "outflow", "crew-o2"], layers: ["oxygene", "pneumatique"], view: "side",
        keywords: "hypoxie hypoxique anémique stagnante histotoxique stades indifférent compensatoire perturbation critique TUC temps de conscience utile altitude cabine oxygène 100 % dilution surpression décompression",
        html: `<p>L'hypoxie est un manque d'oxygène dans les tissus. Le cerveau et la rétine y sont les plus sensibles. Elle est <strong>insidieuse</strong> : euphorie et perte de jugement empêchent le sujet de s'en apercevoir.</p>
<h2>Les quatre types</h2>
<div class="tw"><table><tbody>
<tr><td><strong>Hypoxique</strong></td><td>Pression partielle d'O₂ trop faible (altitude, décompression)</td></tr>
<tr><td><strong>Anémique</strong></td><td>Sang incapable de transporter l'O₂ : CO, anémie, tabac, don de sang</td></tr>
<tr><td><strong>Stagnante</strong> (ischémique)</td><td>Circulation insuffisante : facteur de charge, froid, insuffisance cardiaque</td></tr>
<tr><td><strong>Histotoxique</strong></td><td>Cellules incapables d'utiliser l'O₂ : alcool, certaines drogues, cyanure</td></tr></tbody></table></div>
<h2>Stades (sans oxygène, au repos)</h2>
<div class="tw"><table><thead><tr><th>Stade</th><th>Altitude</th><th>Effets</th></tr></thead><tbody>
<tr><td>Indifférent</td><td>0 à 10 000 ft</td><td>Vision nocturne dégradée dès environ 5 000 ft ; sinon peu de signes</td></tr>
<tr><td>Compensatoire</td><td>10 000 à 15 000 ft</td><td>Respiration et cœur accélérés ; fatigue, maux de tête, jugement et mémoire déjà atteints</td></tr>
<tr><td>Perturbation</td><td>15 000 à 20 000 ft</td><td>Euphorie, troubles du jugement et de la coordination, vision tubulaire, cyanose (lèvres, ongles), mémoire à court terme défaillante</td></tr>
<tr><td>Critique</td><td>au-delà de 20 000 ft</td><td>Confusion, perte de conscience rapide, mort</td></tr></tbody></table></div>
<p>Les seuils baissent avec la fatigue, le tabac, l'alcool, le froid, l'effort et une mauvaise condition physique.</p>
<h2>Temps de conscience utile (TUC)</h2>
<p>Temps pendant lequel le pilote reste capable d'agir efficacement après la privation d'oxygène. Valeurs indicatives, au repos :</p>
<div class="tw"><table><tbody>
<tr><td>18 000 ft</td><td>20 à 30 min</td></tr><tr><td>22 000 ft</td><td>5 à 10 min</td></tr><tr><td>25 000 ft</td><td>3 à 5 min</td></tr><tr><td>30 000 ft</td><td>1 à 2 min</td></tr><tr><td>35 000 ft</td><td>30 à 60 s</td></tr><tr><td>40 000 ft</td><td>15 à 20 s</td></tr></tbody></table></div>
<p>Le TUC est réduit d'environ <strong>moitié en décompression rapide</strong> (l'expiration forcée vide les poumons) et à l'effort. D'où la règle : <strong>masque d'abord</strong>, puis communication et descente.</p>
<h2>Oxygène et altitude équivalente</h2>
<div class="tw"><table><thead><tr><th>Altitude</th><th>Mode de respiration nécessaire</th></tr></thead><tbody>
<tr><td>Niveau de la mer à 10 000 ft</td><td>Air ambiant</td></tr>
<tr><td>10 000 à 34 000 ft</td><td>Mélange air + O₂ (régulateur « diluteur à la demande »)</td></tr>
<tr><td>34 000 à 40 000 ft</td><td>O₂ pur : à 34 000 ft il redonne la pression partielle du niveau de la mer</td></tr>
<tr><td>au-delà de 40 000 ft</td><td>O₂ pur <strong>en surpression</strong> : à 40 000 ft, l'O₂ pur ne donne plus que l'équivalent de 10 000 ft</td></tr></tbody></table></div>
<p>Le masque d'équipage à pose rapide propose trois positions : <em>N</em> (diluteur), <em>100 %</em> et <em>Emergency</em> (surpression, aussi contre la fumée).</p>
${a350(`<p>L'altitude cabine maximale en croisière est d'environ 6 000 ft (contre 8 000 ft, valeur réglementaire maximale, sur de nombreux avions), et l'humidité cabine est plus élevée : moins de fatigue et de troubles du sommeil sur les longs vols. Les masques passagers tombent automatiquement si l'altitude cabine dépasse environ 14 000 ft.</p>`)}
${exam(`<ul><li>Hypoxique / anémique (CO) / stagnante (g) / histotoxique (alcool).</li><li>Stades : 10 000 / 15 000 / 20 000 ft.</li><li>TUC FL350 ≈ 30–60 s, FL400 ≈ 15–20 s ; ÷ 2 en décompression rapide.</li><li>O₂ pur à 34 000 ft ≈ niveau de la mer ; à 40 000 ft ≈ 10 000 ft.</li></ul>`)}
${quiz(
  q("Quel type d'hypoxie provoque une intoxication au CO ?", "Une hypoxie anémique : le CO prend la place de l'O₂ sur l'hémoglobine."),
  q("Pourquoi faut-il de l'oxygène en surpression au-delà de 40 000 ft ?", "Parce que même l'O₂ pur à la pression ambiante ne fournit plus une pression partielle suffisante : l'équivalent physiologique dépasse 10 000 ft."),
  q("Quelle fonction se dégrade en premier, dès environ 5 000 ft ?", "La vision nocturne (la rétine est très sensible au manque d'O₂)."),
)}` },
      { id: "pressions", title: "Gaz piégés, décompression, accélérations et rayonnements", components: ["outflow", "safety-valve"], layers: ["pneumatique"], view: "side",
        keywords: "barotraumatisme oreille trompe d'Eustache Valsalva sinus barodontalgie gaz intestinaux accident de décompression bends chokes creeps staggers plongée 12 h 24 h accélération facteur de charge voile gris voile noir G-LOC rayonnement cosmique mSv ozone humidité",
        html: `<h2>Gaz piégés (loi de Boyle)</h2>
<ul><li><strong>Oreille moyenne</strong> : elle communique avec le pharynx par la <strong>trompe d'Eustache</strong>. En montée, l'air en excès s'échappe facilement ; en <strong>descente</strong>, la trompe s'ouvre mal et le tympan est enfoncé (barotraumatisme, douleur, surdité temporaire). Remède : déglutir, bâiller, manœuvre de <strong>Valsalva</strong> (souffler nez et bouche fermés), ralentir la descente. Ne pas voler enrhumé.</li>
<li><strong>Sinus</strong> : même mécanisme, douleur au front ou aux joues, surtout en descente.</li>
<li><strong>Dents</strong> (barodontalgie) : air piégé sous un soin dentaire ou une carie, douleur surtout en montée.</li>
<li><strong>Intestins</strong> : les gaz se dilatent en montée → douleurs, gêne respiratoire. Éviter avant le vol les aliments et boissons gazeux.</li></ul>
<h2>Accident de décompression (loi de Henry)</h2>
<p>L'azote dissous dans les tissus forme des bulles quand la pression baisse trop vite ou trop bas. Rare en dessous d'une altitude cabine de 18 000 ft.</p>
<ul><li><strong>Bends</strong> : douleurs articulaires (la forme la plus fréquente).</li>
<li><strong>Chokes</strong> : bulles dans les poumons, toux, douleur thoracique.</li>
<li><strong>Creeps</strong> : bulles sous la peau, démangeaisons, marbrures.</li>
<li><strong>Staggers</strong> : atteinte neurologique (troubles visuels, paralysie), la plus grave.</li></ul>
<p>Traitement : oxygène 100 %, descendre, atterrir, recompression en caisson. Après une <strong>plongée sous-marine</strong>, la plongée a déjà saturé les tissus en azote : attendre au moins <strong>12 h</strong> sans palier de décompression, <strong>24 h</strong> après une plongée avec paliers (ou plusieurs plongées).</p>
<h2>Accélérations</h2>
<ul><li>+Gz (facteur de charge positif, sang vers les pieds) : <strong>voile gris</strong> (perte de la vision périphérique et des couleurs), puis <strong>voile noir</strong>, puis perte de conscience (G-LOC). La vision disparaît avant la conscience car la rétine a une pression intraoculaire à vaincre.</li>
<li>−Gz : sang vers la tête, « voile rouge ». Les accélérations longitudinales et latérales sont mieux tolérées.</li></ul>
<h2>Rayonnement cosmique</h2>
<ul><li>Rayonnement cosmique galactique : constant et prévisible, plus fort en haute altitude et aux hautes latitudes (le champ magnétique terrestre protège moins près des pôles).</li>
<li>Éruptions solaires : brèves et imprévisibles, parfois intenses.</li>
<li>L'exploitant évalue l'exposition des équipages susceptibles de dépasser 1 mSv/an, adapte les plannings et informe les personnels. Limite professionnelle : 20 mSv/an. Grossesse : 1 mSv au plus pour le reste de la grossesse. Un équipage long-courrier reçoit typiquement quelques mSv par an.</li></ul>
<h2>Ozone et humidité</h2>
<ul><li>L'<strong>ozone</strong> est concentré dans la basse stratosphère : irritation des yeux et des voies respiratoires. Des convertisseurs catalytiques le détruisent dans l'air prélevé ; les concentrations en cabine sont limitées par la réglementation.</li>
<li>L'air extérieur en croisière est très froid donc très sec : l'<strong>humidité cabine</strong> est faible (souvent 10 à 20 %). Effets : yeux secs (lentilles mal tolérées), gorge irritée, déshydratation. Boire de l'eau régulièrement, limiter l'alcool et la caféine.</li></ul>
${exam(`<ul><li>Oreille : problème en descente ; dents : en montée.</li><li>Plongée : 12 h (sans paliers) / 24 h (avec paliers).</li><li>Bends = articulations ; chokes = poumons ; creeps = peau ; staggers = système nerveux.</li><li>Voile gris → voile noir → G-LOC.</li></ul>`)}
${quiz(
  q("Pourquoi les douleurs d'oreille apparaissent-elles surtout en descente ?", "Parce que la trompe d'Eustache laisse facilement sortir l'air en montée, mais s'ouvre mal pour laisser entrer l'air quand la pression extérieure augmente."),
  q("Un passager a plongé avec paliers ce matin. Peut-il prendre un vol cet après-midi ?", "Non : il faut attendre au moins 24 h après une plongée avec paliers de décompression."),
  q("Pourquoi l'exposition au rayonnement est-elle plus forte sur les routes polaires ?", "Le champ magnétique terrestre dévie moins les particules près des pôles, et la protection atmosphérique y est plus faible en haute altitude."),
)}` },
      { id: "sens", title: "Vision, audition et équilibre", parts: ["cockpit", "cabin-windows"], view: "cockpit",
        keywords: "œil cornée cristallin accommodation muscles ciliaires rétine fovéa cônes bâtonnets rhodopsine vitamine A adaptation à l'obscurité point aveugle vision binoculaire monoculaire myopie hypermétropie presbytie astigmatisme glaucome cataracte lentilles oreille osselets cochlée presbyacousie bruit vestibule canaux semi-circulaires otolithes utricule saccule mal des transports",
        html: `<h2>L'œil</h2>
<ul><li><strong>Cornée</strong> : partie transparente avant, elle assure l'essentiel de la réfraction. La <strong>pupille</strong> règle la quantité de lumière.</li>
<li><strong>Cristallin</strong> : sa forme est modifiée par les <strong>muscles ciliaires</strong> pour faire la mise au point (<strong>accommodation</strong>). Il durcit avec l'âge.</li>
<li><strong>Rétine</strong> : porte les photorécepteurs et transforme la lumière en signal nerveux.
<ul><li><strong>Cônes</strong> : concentrés dans la <strong>fovéa</strong> (environ 2° au centre du champ), vision des couleurs et des détails, de jour (vision photopique). L'acuité baisse très vite en s'écartant de la fovéa.</li>
<li><strong>Bâtonnets</strong> : en périphérie, sensibles à la faible lumière et au mouvement, sans couleur (vision scotopique). Leur pigment, la <strong>rhodopsine</strong>, nécessite de la vitamine A et est détruit par une lumière vive.</li></ul></li>
<li><strong>Adaptation à l'obscurité</strong> : cônes ≈ 7 min, bâtonnets ≈ 30 min. Un éclair blanc la détruit en un instant ; l'éclairage rouge la préserve (mais fausse la lecture des cartes colorées).</li>
<li><strong>Point aveugle</strong> : là où le nerf optique quitte la rétine, sans récepteurs. La vision binoculaire le masque ; un montant de pare-brise peut cacher un avion en collision qui reste immobile dans le champ.</li>
<li>La nuit, la fovéa (cônes seuls) devient une zone aveugle : regarder un objet <strong>légèrement à côté</strong> (10 à 15°).</li></ul>
<h2>Profondeur et balayage</h2>
<ul><li>Indices <strong>binoculaires</strong> (convergence, disparité) : efficaces à courte distance seulement.</li>
<li>Indices <strong>monoculaires</strong>, les seuls utiles en vol : perspective linéaire, taille relative, recouvrement, texture, perspective aérienne (les objets lointains paraissent plus flous et bleutés), parallaxe de mouvement.</li>
<li><strong>Myopie du champ vide</strong> : sans rien à fixer (ciel uniforme), l'œil accommode à 1 ou 2 m et ne voit pas un avion lointain. Balayer le ciel par secteurs d'environ 10°, en fixant chaque secteur environ 1 s.</li>
<li>Un avion en <strong>route de collision</strong> reste immobile dans le pare-brise et ne grossit qu'au dernier moment.</li></ul>
<h2>Défauts de la vision</h2>
<div class="tw"><table><tbody>
<tr><td>Myopie</td><td>Œil trop long : image en avant de la rétine, flou de loin ; verres divergents</td></tr>
<tr><td>Hypermétropie</td><td>Œil trop court : image en arrière, flou de près ; verres convergents</td></tr>
<tr><td>Presbytie</td><td>Perte d'élasticité du cristallin avec l'âge (vers 40–45 ans), baisse de l'accommodation ; verres progressifs ou demi-lunes</td></tr>
<tr><td>Astigmatisme</td><td>Cornée de courbure irrégulière : déformation de l'image</td></tr>
<tr><td>Glaucome</td><td>Hausse de la pression interne de l'œil, atteinte du nerf optique et perte du champ périphérique, souvent sans symptôme au début</td></tr>
<tr><td>Cataracte</td><td>Opacification du cristallin</td></tr></tbody></table></div>
<p>Les lentilles de contact sont acceptées si elles sont bien tolérées (lentilles souples en général ; elles supportent mal la faible humidité et l'hypoxie). Le pilote qui doit porter une correction a une paire de lunettes de rechange à bord. Les lunettes de soleil polarisantes sont déconseillées (elles masquent certains affichages et reflets utiles).</p>
<h2>L'oreille et l'audition</h2>
<ul><li>Oreille externe → tympan → oreille moyenne (osselets : marteau, enclume, étrier) → fenêtre ovale → <strong>cochlée</strong>, remplie de liquide, dont les cellules ciliées codent les fréquences.</li>
<li>Domaine audible ≈ 20 à 20 000 Hz ; parole ≈ 500 à 3 000 Hz.</li>
<li>Surdité de <strong>conduction</strong> (oreille externe ou moyenne : bouchon, otite, barotraumatisme) ou de <strong>perception</strong> (oreille interne ou nerf : bruit, âge).</li>
<li>Bruit : exposition prolongée au-delà d'environ 85–90 dB(A) → perte auditive progressive et irréversible, d'abord vers 4 000 Hz. Protection : casque avec réduction de bruit.</li>
<li><strong>Presbyacousie</strong> : perte des sons aigus avec l'âge.</li></ul>
<h2>Équilibre (vestibule)</h2>
<ul><li><strong>Trois canaux semi-circulaires</strong>, perpendiculaires entre eux : détectent les <strong>accélérations angulaires</strong> (rotations). Une rotation constante n'est plus perçue après quelques secondes (seuil ≈ 2°/s²).</li>
<li><strong>Otolithes</strong> (utricule et saccule) : détectent la <strong>gravité et les accélérations linéaires</strong>, sans pouvoir les distinguer.</li>
<li><strong>Proprioception</strong> (« sens du siège ») : récepteurs des muscles et articulations, trompeurs en vol car le facteur de charge plaque le pilote au siège en virage coordonné.</li>
<li><strong>Mal des transports</strong> : conflit entre vision et vestibule. Nausées, sueurs, parfois hyperventilation. Fixer l'horizon, aérer ; les médicaments contre le mal des transports sont en général incompatibles avec le pilotage.</li></ul>
${exam(`<ul><li>Cônes = fovéa, jour, couleurs ; bâtonnets = périphérie, nuit, mouvement, rhodopsine (vitamine A).</li><li>Adaptation à l'obscurité ≈ 30 min.</li><li>Canaux semi-circulaires = rotations ; otolithes = linéaire + gravité.</li><li>Presbytie = cristallin (âge) ; astigmatisme = cornée.</li></ul>`)}
${quiz(
  q("Pourquoi faut-il regarder légèrement à côté d'une lumière faible la nuit ?", "Parce que la fovéa ne contient que des cônes, peu sensibles à la faible lumière ; les bâtonnets sont en périphérie."),
  q("Un autre avion reste fixe au même endroit du pare-brise et grossit lentement. Que signifie-t-il ?", "Il est en route de collision : l'absence de mouvement relatif rend la détection difficile."),
  q("Quel organe détecte une accélération longitudinale au décollage ?", "Les otolithes, qui ne savent pas la distinguer d'une inclinaison de la gravité (d'où l'illusion somatogravique)."),
)}` },
      { id: "desorientation", title: "Désorientation spatiale et illusions", parts: ["cockpit"], view: "cockpit",
        keywords: "désorientation somatogravique somatogyre spirale de la mort leans Coriolis inversion ascenseur illusion visuelle trou noir piste en pente piste étroite large brume pluie faux horizon autocinèse",
        html: `<p>La désorientation survient quand l'information de l'oreille interne et du corps contredit la réalité, surtout sans références visuelles extérieures. Elle frappe tous les pilotes, quelle que soit leur expérience. Seule parade fiable : <strong>croire les instruments</strong>, contrôle croisé entre pilotes, recours au pilote automatique.</p>
<h2>Illusions vestibulaires</h2>
<div class="tw"><table><thead><tr><th>Illusion</th><th>Cause</th><th>Danger</th></tr></thead><tbody>
<tr><td><strong>Somatogravique</strong></td><td>Accélération linéaire forte (décollage, remise des gaz) perçue par les otolithes comme une assiette à cabrer</td><td>Le pilote pousse sur le manche → piqué vers le sol après un décollage de nuit ou une remise des gaz</td></tr>
<tr><td>Somatogravique inverse</td><td>Décélération (sortie des aérofreins, réduction des gaz)</td><td>Sensation de piqué → cabré excessif</td></tr>
<tr><td><strong>Somatogyre</strong> (spirale de la mort)</td><td>Rotation prolongée non plus perçue ; en sortie, sensation de rotation inverse</td><td>Le pilote reprend la rotation initiale et la spirale se resserre</td></tr>
<tr><td><strong>Leans</strong></td><td>Inclinaison lente sous le seuil, puis retour aux ailes horizontales</td><td>Sensation d'inclinaison du côté opposé ; le pilote se penche</td></tr>
<tr><td><strong>Coriolis</strong></td><td>Mouvement de tête pendant une rotation (chercher un objet au sol)</td><td>Sensation de culbute très violente</td></tr>
<tr><td>Inversion</td><td>Passage brutal de montée en palier</td><td>Sensation de tomber à la renverse</td></tr>
<tr><td>Ascenseur</td><td>Ascendance ou descendance verticale</td><td>Sensation de cabrer ou de piquer</td></tr></tbody></table></div>
<h2>Illusions visuelles en approche</h2>
<div class="tw"><table><thead><tr><th>Situation</th><th>Impression</th><th>Tendance</th></tr></thead><tbody>
<tr><td>Piste montante</td><td>Trop haut</td><td>Approche trop basse</td></tr>
<tr><td>Piste descendante</td><td>Trop bas</td><td>Approche trop haute</td></tr>
<tr><td>Piste plus étroite ou plus longue que d'habitude</td><td>Trop haut</td><td>Approche trop basse</td></tr>
<tr><td>Piste plus large que d'habitude</td><td>Trop bas</td><td>Approche trop haute, arrondi trop haut</td></tr>
<tr><td><strong>Trou noir</strong> (nuit, eau ou désert sans lumières, ville en arrière-plan)</td><td>Trop haut</td><td>Approche trop basse, impact avant la piste</td></tr>
<tr><td>Brume, pluie sur le pare-brise</td><td>Plus loin et plus haut</td><td>Approche trop basse</td></tr>
<tr><td>Terrain montant vers la piste</td><td>Trop haut</td><td>Approche trop basse</td></tr></tbody></table></div>
<ul><li><strong>Faux horizon</strong> : couche nuageuse inclinée, rangée de lumières au sol prise pour l'horizon, aurores.</li>
<li><strong>Autocinèse</strong> : une lumière fixe fixée longtemps dans le noir semble bouger.</li>
<li>Parade : utiliser les aides à la trajectoire (ILS, PAPI, VASI, guidage vertical) et les annonces d'altitude.</li></ul>
${exam(`<ul><li>Décollage ou remise des gaz de nuit : illusion de cabré → risque de piqué.</li><li>Piste montante, étroite, trou noir, brume → impression d'être haut → approche trop basse.</li><li>Piste large ou descendante → impression d'être bas → approche trop haute.</li></ul>`)}
${quiz(
  q("De nuit, juste après une remise des gaz, le pilote a la sensation d'un cabré excessif. Que doit-il faire ?", "Vérifier l'horizon artificiel et maintenir l'assiette commandée : c'est l'illusion somatogravique, céder à la sensation ferait piquer vers le sol."),
  q("Une piste plus large que celles dont le pilote a l'habitude entraîne quelle erreur ?", "Une impression d'être trop bas, donc une approche trop haute et un arrondi trop haut."),
)}` },
      { id: "sante", title: "Santé, hygiène de vie et aptitude", parts: ["cockpit", "fuselage"], view: "side",
        keywords: "aptitude médicale AME alcool 0,2 g/l 8 h élimination tabac caféine médicaments automédication anesthésie don de sang IMC obésité diabète apnée du sommeil nutrition déshydratation intoxication alimentaire climats tropicaux paludisme dengue désinsectisation grossesse",
        html: `<h2>Aptitude</h2>
<p>Le certificat médical atteste l'aptitude au moment de l'examen. Entre deux visites, le pilote doit <strong>s'abstenir de voler</strong> s'il se sait diminué, et consulter un médecin aéronautique (AME) en cas de maladie, blessure, hospitalisation, traitement régulier ou grossesse. Avant chaque vol, la liste mnémonique anglaise <strong>IMSAFE</strong> sert d'auto-contrôle : maladie (Illness), médicaments, stress, alcool, fatigue, alimentation (Eating).</p>
<h2>Alcool</h2>
<ul><li>Hypoxie histotoxique : il réduit la capacité des cellules à utiliser l'oxygène et aggrave les effets de l'altitude. Il trouble le jugement, la coordination et l'oreille interne (le vestibule peut rester perturbé plus longtemps que l'alcoolémie).</li>
<li>Élimination ≈ <strong>0,1 à 0,15 g/L par heure</strong>, à vitesse constante : ni le café, ni la douche, ni l'effort ne l'accélèrent.</li>
<li>Règle européenne : pas de fonction à bord avec une alcoolémie supérieure à <strong>0,2 g/L</strong> (0,2 ‰), et pas d'alcool dans les <strong>8 h</strong> précédant la prise de service (les exploitants imposent souvent davantage).</li>
<li>Après une forte consommation, on peut encore être au-dessus de la limite le lendemain matin.</li></ul>
<h2>Tabac, caféine et autres</h2>
<ul><li><strong>Tabac</strong> : le CO fixe quelques % de l'hémoglobine (5 à 8 % chez un gros fumeur) → hypoxie anémique, comme si l'on était déjà à plusieurs milliers de pieds ; maladies cardiovasculaires et pulmonaires à long terme.</li>
<li><strong>Caféine</strong> : stimulant efficace à dose modérée ; les manuels retiennent environ 250 mg/j (2 à 3 tasses). Au-delà : nervosité, tremblements, troubles du rythme et du sommeil, effet diurétique.</li>
<li><strong>Médicaments</strong> : pas d'automédication. Antihistaminiques, somnifères, antalgiques puissants, médicaments du mal des transports : souvent incompatibles avec le vol. Tester un nouveau traitement au sol. Anesthésie : délais usuels de 12 h (locale, dentaire) et 48 h (générale), à valider par l'AME.</li>
<li><strong>Don de sang</strong> : moindre capacité de transport d'O₂ ; pas de vol pendant au moins 24 h (plus pour un don de moelle ou de plasma selon l'avis médical).</li>
<li>Drogues : interdites ; certaines persistent plusieurs jours dans l'organisme.</li></ul>
<h2>Nutrition et maladies</h2>
<ul><li><strong>Hypoglycémie</strong> : sauter un repas → baisse de la vigilance, irritabilité, tremblements. Les pilotes ne prennent pas le même repas, ou le prennent à des moments différents, pour éviter une intoxication alimentaire simultanée.</li>
<li><strong>Déshydratation</strong> : air cabine sec, chaleur ; fatigue et maux de tête. Boire régulièrement.</li>
<li><strong>IMC</strong> = masse (kg) / taille² (m²). 25 à 30 : surpoids ; au-delà de 30 : obésité, avec risques d'hypertension, de diabète de type 2, de maladie coronarienne et d'<strong>apnée du sommeil</strong> (somnolence diurne).</li>
<li><strong>Diabète</strong> : type 1 (insulinodépendant, souvent dès la jeunesse), type 2 (lié au surpoids, à l'âge). Le traitement par insuline ou certains médicaments hypoglycémiants pose des problèmes d'aptitude.</li>
<li>Gastro-entérite, rhume, otite, sinusite : arrêt de vol (barotraumatisme, malaise).</li></ul>
<h2>Climats tropicaux</h2>
<ul><li>Hygiène de l'eau et des aliments (dysenterie, choléra, hépatite A) ; vaccins à jour (fièvre jaune obligatoire dans certains pays).</li>
<li>Maladies transmises par les moustiques : paludisme (prophylaxie selon avis médical, compatibilité avec le vol à vérifier), dengue. Certaines peuvent tuer en peu de temps.</li>
<li><strong>Désinsectisation</strong> de la cabine exigée par certains pays, par exemple avant la descente, au moins 30 min avant l'atterrissage, ou au sol.</li>
<li>Chaleur : déshydratation, coup de chaleur ; acclimatation sur plusieurs jours.</li></ul>
${exam(`<ul><li>Alcool : 0,2 g/L, 8 h ; élimination ≈ 0,1–0,15 g/L/h, non accélérable.</li><li>Alcool = hypoxie histotoxique ; tabac (CO) = hypoxie anémique.</li><li>IMC > 30 = obésité.</li><li>Don de sang : pas de vol pendant 24 h.</li></ul>`)}
${quiz(
  q("Un pilote a une alcoolémie de 0,8 g/L à minuit. Vers quelle heure sera-t-il sous 0,2 g/L, au plus tôt ?", "Il doit éliminer 0,6 g/L à 0,1–0,15 g/L/h, soit 4 à 6 h : entre 4 h et 6 h du matin. Avec un rythme lent, plutôt 6 h ; et la règle des 8 h sans alcool s'applique aussi."),
  q("Pourquoi les deux pilotes évitent-ils de manger le même plat ?", "Pour qu'une intoxication alimentaire ne les mette pas hors d'état en même temps."),
)}` },
    ] },
    { id: "psychologie", title: "Psychologie aéronautique", topics: [
      { id: "information", title: "Traitement de l'information, mémoire et attention", parts: ["cockpit"], components: ["fms"], view: "cockpit",
        keywords: "traitement de l'information mémoire sensorielle iconique échoïque mémoire à court terme 7 ± 2 20 s mémoire de travail long terme épisodique sémantique procédurale schéma attention sélective partagée vigilance perception ascendante descendante attente Gestalt conscience de la situation Endsley Anderson cognitive associative autonome",
        html: `<h2>Le modèle de traitement de l'information</h2>
<p>Stimulus → <strong>récepteurs sensoriels</strong> → <strong>mémoire sensorielle</strong> → <strong>perception</strong> (interprétation) → <strong>décision</strong> → <strong>action</strong>, avec une boucle de retour. Le système a une capacité limitée : c'est l'<strong>attention</strong> qui choisit ce qui est traité.</p>
<h2>Mémoires</h2>
<div class="tw"><table><thead><tr><th>Mémoire</th><th>Durée</th><th>Capacité</th></tr></thead><tbody>
<tr><td>Sensorielle : iconique (vue) / échoïque (ouïe)</td><td>≈ 0,5 à 1 s / ≈ 2 à 8 s</td><td>Grande, non consciente</td></tr>
<tr><td>Court terme (de travail)</td><td>≈ 20 s sans répétition</td><td><strong>7 ± 2 éléments</strong> ; le regroupement (fréquence 121.375 retenue en « 121 » « 375 ») augmente la capacité</td></tr>
<tr><td>Long terme</td><td>Illimitée</td><td>Illimitée</td></tr></tbody></table></div>
<ul><li>Mémoire à long terme <strong>épisodique</strong> : événements vécus, reconstruits à chaque rappel, déformée par les suggestions et le temps.</li>
<li><strong>Sémantique</strong> : sens des mots, connaissances générales, très stable.</li>
<li><strong>Procédurale</strong> : savoir-faire, gestes, difficile à verbaliser.</li>
<li><strong>Schémas mentaux</strong> : modèles organisés de situations connues (ex. : « une approche normale ») ; ils accélèrent le traitement mais font voir ce que l'on attend.</li></ul>
<p>Conséquence pratique : une autorisation longue doit être notée ; une interruption fait perdre le contenu de la mémoire de travail (check-list interrompue = reprendre au début de la section).</p>
<h2>Attention</h2>
<ul><li><strong>Sélective</strong> : choisir un signal parmi d'autres (entendre son indicatif dans le trafic radio).</li>
<li><strong>Partagée</strong> : deux tâches ne peuvent être menées en parallèle que si l'une au moins est automatisée.</li>
<li><strong>Vigilance</strong> : capacité à maintenir l'attention sur une longue durée, mauvaise dans les tâches monotones de surveillance.</li>
<li>Pièges : <strong>focalisation</strong> (fixation sur un problème, oubli du reste, comme pour une ampoule de train grillée), <strong>cécité d'inattention</strong>.</li></ul>
<h2>Perception</h2>
<ul><li><strong>Ascendante</strong> (bottom-up) : guidée par les données des sens.</li>
<li><strong>Descendante</strong> (top-down) : guidée par l'expérience et l'attente. En visibilité réduite, le cerveau complète l'image ; on entend l'autorisation attendue plutôt que celle donnée. Avantage : rapidité. Risque : ignorer les détails incohérents.</li>
<li><strong>Lois de la Gestalt</strong> : le cerveau organise ce qu'il voit en formes (proximité, similitude, continuité, fermeture).</li></ul>
<h2>Conscience de la situation (Endsley)</h2>
<p>Trois niveaux : <strong>percevoir</strong> les éléments, <strong>comprendre</strong> leur signification, <strong>anticiper</strong> leur évolution. Signes de perte : confusion, sensation que « quelque chose ne va pas », écarts non expliqués, focalisation, procédure non suivie. Réponse : le dire, prendre du recul, revenir aux bases (piloter, naviguer, communiquer).</p>
<h2>Apprentissage d'une compétence (Anderson)</h2>
<ol><li><strong>Cognitive</strong> : le débutant raisonne chaque étape, lentement, avec beaucoup d'erreurs (l'élève, le stagiaire en qualification de type).</li>
<li><strong>Associative</strong> : enchaînement des étapes, erreurs moins nombreuses.</li>
<li><strong>Autonome</strong> : geste automatisé, rapide, peu coûteux en attention (le pilote expérimenté), mais exposé aux erreurs de routine.</li></ol>
${exam(`<ul><li>Mémoire à court terme : 7 ± 2 éléments, ≈ 20 s.</li><li>Épisodique = événements (influençable) ; sémantique = sens ; procédurale = gestes.</li><li>Top-down : on perçoit ce que l'on attend.</li><li>Endsley : percevoir, comprendre, anticiper.</li></ul>`)}
${quiz(
  q("Pourquoi un pilote collationne-t-il parfois le niveau qu'il attendait au lieu de celui donné ?", "À cause de la perception descendante (top-down) : l'attente complète ou remplace l'information reçue."),
  q("Combien d'éléments la mémoire de travail retient-elle environ ?", "7 ± 2 éléments, pendant une vingtaine de secondes sans répétition."),
)}` },
      { id: "erreur-decision", title: "Erreur humaine et prise de décision", parts: ["cockpit"], components: ["fms"], view: "cockpit",
        keywords: "erreur humaine raté lapsus faute violation routine situationnelle exceptionnelle Rasmussen habiletés règles connaissances capture par l'habitude environnementale décision DECIDE FORDEC biais confirmation ancrage poursuite du plan disponibilité groupe attitudes dangereuses anti-autorité impulsivité invulnérabilité macho résignation",
        html: `<h2>Classification des erreurs (Reason)</h2>
<div class="tw"><table><thead><tr><th>Type</th><th>Définition</th><th>Exemple</th></tr></thead><tbody>
<tr><td><strong>Raté</strong> (slip)</td><td>Bonne intention, mauvaise exécution</td><td>Sélectionner le cap au lieu de la vitesse</td></tr>
<tr><td><strong>Oubli</strong> (lapse)</td><td>Défaillance de mémoire</td><td>Oublier de remettre le transpondeur</td></tr>
<tr><td><strong>Faute</strong> (mistake)</td><td>Le plan lui-même est mauvais</td><td>Décider de poursuivre sous un orage par mauvaise analyse</td></tr>
<tr><td><strong>Violation</strong></td><td>Écart <strong>délibéré</strong> à une règle</td><td>Ne pas faire la check-list « parce qu'on la connaît »</td></tr></tbody></table></div>
<p>Violations <strong>de routine</strong> (devenues l'habitude, tolérées), <strong>situationnelles</strong> (la règle paraît impossible à respecter dans le contexte), <strong>exceptionnelles</strong> (rare, souvent en situation d'urgence).</p>
<h2>Niveaux de comportement (Rasmussen)</h2>
<ul><li><strong>Basé sur les habiletés</strong> : gestes automatiques. Erreurs : ratés et oublis. La <strong>capture par l'habitude</strong> (environnementale) : le geste fréquent remplace le geste voulu, par exemple un réflexe de l'ancien type d'avion sur le nouveau, ou la sortie habituelle prise au lieu de la bonne.</li>
<li><strong>Basé sur les règles</strong> : application de procédures, check-lists, « si… alors… ». Erreurs : mauvaise règle appliquée, bonne règle mal appliquée.</li>
<li><strong>Basé sur les connaissances</strong> : situation nouvelle, raisonnement à partir des connaissances. Lent, coûteux, sujet à erreurs. Exemple : panne inédite.</li></ul>
<p>Plus la situation est routinière, plus l'erreur est un raté ; plus elle est nouvelle, plus c'est une faute de raisonnement.</p>
<h2>Prise de décision</h2>
<p>Modèle <strong>DECIDE</strong> : <strong>D</strong>étecter le changement, <strong>E</strong>stimer la nécessité de réagir, <strong>C</strong>hoisir l'objectif, <strong>I</strong>dentifier les options, <strong>D</strong>o (agir), <strong>É</strong>valuer le résultat. Variante répandue : <strong>FORDEC</strong> (faits, options, risques et avantages, décision, exécution, contrôle).</p>
<h2>Biais de décision</h2>
<ul><li><strong>Confirmation</strong> : rechercher les informations qui confirment son idée, ignorer les autres.</li>
<li><strong>Poursuite du plan</strong> (get-there-itis) : continuer une approche ou un vol malgré les signaux, d'autant plus que l'on approche du but.</li>
<li><strong>Ancrage</strong> : rester sur la première estimation.</li>
<li><strong>Disponibilité</strong> : surestimer ce dont on se souvient facilement (événement récent).</li>
<li><strong>Effet de groupe</strong> (groupthink) : rechercher l'accord plutôt que la meilleure solution ; <strong>déplacement du risque</strong> : un groupe prend des décisions plus risquées qu'un individu seul.</li>
<li><strong>Coût irrécupérable</strong> : ne pas renoncer à cause de ce qui a déjà été investi.</li></ul>
<h2>Attitudes dangereuses et antidotes</h2>
<div class="tw"><table><tbody>
<tr><td>Anti-autorité : « Ne me dites pas quoi faire. »</td><td>Les règles sont généralement justes.</td></tr>
<tr><td>Impulsivité : « Vite, il faut agir. »</td><td>Pas si vite, réfléchir d'abord.</td></tr>
<tr><td>Invulnérabilité : « Ça ne m'arrivera pas. »</td><td>Ça peut m'arriver.</td></tr>
<tr><td>Macho : « J'en suis capable. »</td><td>Prendre des risques est imprudent.</td></tr>
<tr><td>Résignation : « À quoi bon ? »</td><td>Je ne suis pas impuissant, je peux agir.</td></tr></tbody></table></div>
<p>L'<strong>image de soi</strong> (self-concept), l'ensemble des attitudes envers soi-même, influence le comportement : un commandant récemment promu peut être tenté de surcompenser par l'autoritarisme.</p>
${exam(`<ul><li>Raté et oubli = exécution ; faute = planification ; violation = délibérée.</li><li>Rasmussen : habiletés (ratés), règles, connaissances (fautes).</li><li>DECIDE : Detect, Estimate, Choose, Identify, Do, Evaluate.</li><li>Cinq attitudes dangereuses et leurs antidotes.</li></ul>`)}
${quiz(
  q("Un pilote passé d'un type à un autre actionne par réflexe le levier situé là où se trouvait celui de son ancien avion. Quel type d'erreur ?", "Un raté par capture par l'habitude (environnementale), au niveau des habiletés."),
  q("Continuer une approche non stabilisée parce que la piste est en vue relève de quel biais ?", "De la poursuite du plan (plan continuation bias)."),
  q("Quel est l'antidote de l'attitude « Ça ne m'arrivera pas » ?", "« Ça peut m'arriver. »"),
)}` },
      { id: "stress", title: "Stress, charge de travail et vigilance", parts: ["cockpit"], view: "cockpit",
        keywords: "stress stresseurs syndrome général d'adaptation Selye alarme résistance épuisement système nerveux autonome Yerkes-Dodson courbe en U inversé surcharge sous-charge charge de travail stratégies d'adaptation stress aigu chronique",
        html: `<h2>Stress et stresseurs</h2>
<p>Le stress est la réponse de l'organisme à une exigence perçue. Il naît d'un <strong>déséquilibre perçu</strong> entre la demande et la capacité à y faire face : la même situation stresse un pilote et pas un autre.</p>
<ul><li>Stresseurs <strong>physiques</strong> : bruit, chaleur, froid, vibrations, hypoxie, faim, fatigue.</li>
<li><strong>Psychologiques et sociaux</strong> : conflits, deuil, difficultés familiales, examens.</li>
<li><strong>Économiques et organisationnels</strong> : pression commerciale, retard, crainte de perdre son emploi.</li>
<li>Le stress de la vie privée s'ajoute au stress opérationnel : les effets sont cumulatifs.</li></ul>
<h2>Syndrome général d'adaptation (Selye)</h2>
<p>Réponse commandée par le <strong>système nerveux autonome</strong> (sympathique) et les hormones (adrénaline, cortisol).</p>
<ol><li><strong>Alarme</strong> : brève baisse, puis mobilisation : cœur et respiration accélérés, bouche sèche, sueurs, muscles tendus, sucre libéré dans le sang. Le stress favorise d'abord les capacités physiques plus que mentales.</li>
<li><strong>Résistance</strong> : l'organisme tient en puisant dans ses réserves (graisses transformées en sucre). Si cela dure, apparaissent des troubles psychosomatiques (digestion, sommeil, tension).</li>
<li><strong>Épuisement</strong> : les réserves sont vidées ; effondrement des performances, maladie.</li></ol>
<p>Stress <strong>aigu</strong> (événement ponctuel, par exemple une panne) ou <strong>chronique</strong> (durable, vie privée ou professionnelle).</p>
<h2>Performance et éveil (Yerkes-Dodson)</h2>
<p>La performance suit une courbe en <strong>U inversé</strong> en fonction du niveau d'éveil : trop peu (ennui, sous-charge, vol de croisière de nuit) comme trop (surcharge, panne grave) la dégradent. L'optimum est plus bas pour une tâche complexe que pour une tâche simple.</p>
<ul><li><strong>Surcharge</strong> : focalisation, vision en tunnel, oubli des tâches de faible priorité, retour à des comportements anciens, erreurs de communication. Parade : hiérarchiser (piloter, naviguer, communiquer), déléguer, utiliser les automatismes, gagner du temps (attente, déroutement).</li>
<li><strong>Sous-charge</strong> : baisse de vigilance, complaisance, somnolence. Parade : surveillance active, échanges, activités de contrôle planifiées.</li></ul>
<h2>Gérer le stress</h2>
<ul><li>Agir sur la cause : préparation, entraînement, procédures connues (le stress baisse quand on sait quoi faire).</li>
<li>Agir sur la perception : prendre du recul, recadrer.</li>
<li>Agir sur les symptômes : respiration lente, relaxation, activité physique, sommeil. Pas d'alcool ni de médicaments pour « se détendre ».</li></ul>
${exam(`<ul><li>Stress = déséquilibre <em>perçu</em> demande/capacité.</li><li>Selye : alarme → résistance → épuisement.</li><li>Yerkes-Dodson : U inversé ; optimum plus bas pour une tâche complexe.</li><li>Effets cumulatifs des stresseurs.</li></ul>`)}
${quiz(
  q("Pourquoi deux pilotes ne ressentent-ils pas le même stress face à une même panne ?", "Parce que le stress dépend de l'écart perçu entre la demande et la capacité, qui varie avec l'expérience, l'entraînement et l'état du moment."),
  q("Dans quelle phase du syndrome général d'adaptation apparaissent les troubles psychosomatiques ?", "Dans la phase de résistance, quand le stress se prolonge."),
)}` },
      { id: "crm", title: "CRM : communication, leadership et travail en équipage", components: ["fms", "prim"], layers: ["commandes"], view: "cockpit",
        keywords: "CRM communication verbale non verbale paralangage métacommunication collationnement briefing assertivité leadership autocratique laissez-faire synergique pente d'autorité PF PM contrôle croisé conformité conflit",
        html: `<p>Le <strong>CRM</strong> (gestion des ressources de l'équipage) vise l'utilisation de toutes les ressources disponibles (équipage, PNC, contrôle, maintenance, automatismes, procédures) pour un vol sûr. Il est intégré à la formation et aux contrôles (évaluation des compétences non techniques).</p>
<h2>Communication</h2>
<ul><li>Message émis ≠ message reçu : bruit, attente, vocabulaire, culture, langue. Le <strong>collationnement</strong> et la phraséologie standard ferment la boucle.</li>
<li><strong>Paralangage</strong> : ton, intonation, débit, pauses ou phrases interrompues. Il porte une grande part du sens.</li>
<li><strong>Métacommunication</strong> (non verbale) : gestes, expressions, posture. Une grande partie de la communication en face à face passe par là ; elle est absente à la radio.</li>
<li>Bonnes pratiques : messages courts, précis, adressés par le nom ou la fonction ; vérifier la compréhension ; ne pas interrompre pendant les phases critiques (<strong>cockpit stérile</strong> sous 10 000 ft).</li>
<li><strong>Briefings</strong> : interactifs, centrés sur les menaces réelles, pas une récitation.</li></ul>
<h2>Assertivité</h2>
<p>Exprimer clairement une inquiétude, de façon respectueuse mais ferme, quel que soit le rang. Échelle classique : attirer l'attention (« Commandant… »), exposer le problème, proposer une solution, obtenir une réponse. Si la sécurité est directement menacée et que rien ne change, des procédures prévoient la prise de commandes par l'autre pilote.</p>
<h2>Leadership et pente d'autorité</h2>
<div class="tw"><table><tbody>
<tr><td><strong>Autocratique</strong> (pente raide)</td><td>Le commandant décide seul ; le copilote n'ose pas parler. Efficace en urgence brève, dangereux sinon ; le commandant est vite surchargé.</td></tr>
<tr><td><strong>Laissez-faire</strong> (pente plate)</td><td>Personne ne décide ; dérive, décisions tardives.</td></tr>
<tr><td><strong>Synergique</strong> (pente modérée)</td><td>Le commandant écoute, consulte puis décide et assume. Style recherché.</td></tr></tbody></table></div>
<p>Personnalités : un copilote trop conciliant (pente raide subie) ne signale pas ; un pilote trop dominant n'écoute pas. Le conflit se règle sur le <strong>« quoi est juste »</strong> et non sur le <strong>« qui a raison »</strong>.</p>
<h2>Répartition des tâches</h2>
<ul><li><strong>PF</strong> (pilot flying) : trajectoire, pilotage. <strong>PM</strong> (pilot monitoring) : surveillance, radio, check-lists, annonces des écarts.</li>
<li>Le PM qui surveille mal est une barrière perdue : la surveillance est une tâche active à part entière.</li>
<li>Contrôle croisé de toute modification (altitude sélectionnée, FMS) : l'un modifie, l'autre vérifie.</li></ul>
${exam(`<ul><li>Pente d'autorité raide = copilote muet ; plate = pas de décision ; synergique = idéal.</li><li>Paralangage = ton, débit ; métacommunication = non verbal.</li><li>Cockpit stérile sous 10 000 ft.</li></ul>`)}
${quiz(
  q("Quel style de leadership crée une pente d'autorité trop raide ?", "Le style autocratique : le copilote n'ose plus intervenir."),
  q("Le copilote constate une erreur d'altitude sélectionnée. Quelle démarche assertive adopter ?", "Attirer l'attention, énoncer le fait (« altitude sélectionnée 5000, autorisés 4000 »), proposer la correction, obtenir une réponse."),
)}` },
      { id: "fatigue", title: "Sommeil, fatigue et décalage horaire", parts: ["cockpit", "fuselage"], view: "side",
        keywords: "sommeil cycles 90 min sommeil lent profond paradoxal REM rythme circadien 25 h libre cours WOCL 2 h 6 h crédit de sommeil dette fatigue aiguë chronique micro-sommeil décalage horaire est ouest resynchronisation repos contrôlé sieste FRMS",
        html: `<h2>Le sommeil</h2>
<ul><li>Une nuit compte 4 à 6 <strong>cycles</strong> d'environ <strong>90 min</strong>.</li>
<li>Chaque cycle : sommeil léger (stades 1 et 2), <strong>sommeil lent profond</strong> (stades 3–4 : récupération physique, surtout en début de nuit), puis <strong>sommeil paradoxal</strong> (REM : rêves, mémoire, récupération psychique), dont la part augmente en fin de nuit.</li>
<li>Se réveiller en sommeil profond donne une <strong>inertie du sommeil</strong> (somnolence, désorientation) de 15 à 30 min : sieste courte (≤ 30 min) ou d'un cycle complet.</li>
<li><strong>Crédit/dette</strong> : en ordre de grandeur, 1 h de sommeil « finance » 2 h d'éveil. Une dette s'accumule si les nuits sont courtes, et ne se rattrape pas entièrement en une nuit.</li></ul>
<h2>Rythme circadien</h2>
<ul><li>Horloge interne synchronisée chaque jour par la lumière (principal synchroniseur), les repas, l'activité sociale. Sans repères, elle tourne en <strong>libre cours</strong> sur environ <strong>25 h</strong>.</li>
<li>La température corporelle est minimale vers 4–5 h du matin : c'est le creux de vigilance. La réglementation définit la <strong>WOCL</strong> (fenêtre de moindre vigilance circadienne) de <strong>2 h à 5 h 59</strong> à l'heure où l'organisme est acclimaté. Un second creux, plus faible, survient en début d'après-midi.</li>
<li>La mélatonine, sécrétée dans l'obscurité, favorise le sommeil.</li></ul>
<h2>Fatigue</h2>
<ul><li><strong>Aiguë</strong> : après une longue période de veille ou d'effort ; récupérée par une bonne nuit.</li>
<li><strong>Chronique</strong> : accumulation sur des semaines (dette de sommeil, stress) ; nécessite un repos prolongé.</li>
<li>Effets : temps de réaction allongé, attention réduite, mémoire défaillante, communication appauvrie, acceptation de standards plus bas, <strong>micro-sommeils</strong> non perçus. 17 à 19 h d'éveil continu dégradent la performance autant qu'une alcoolémie de l'ordre de 0,5 g/L.</li>
<li>La personne fatiguée évalue mal sa propre fatigue.</li></ul>
<h2>Décalage horaire</h2>
<ul><li>Le corps se resynchronise d'environ 1 h à 1 h 30 par jour.</li>
<li>Vers l'<strong>ouest</strong>, la journée s'allonge : cela va dans le sens du rythme libre (25 h), l'adaptation est plus facile. Vers l'<strong>est</strong>, la journée raccourcit : plus difficile.</li>
<li>Sur une escale courte, il vaut souvent mieux rester sur l'heure de base.</li>
<li>Parades : gestion de la lumière, horaires de sommeil réguliers, siestes, hydratation, pas d'alcool ni de somnifères sans avis médical.</li></ul>
<h2>Moyens opérationnels</h2>
<ul><li>Limitations de temps de vol et de repos (FTL), équipages renforcés avec couchettes de repos.</li>
<li><strong>Repos contrôlé</strong> au poste, si l'exploitant l'autorise : un seul pilote à la fois, durée courte, l'autre est informé et la cabine prévenue, réveil prévu avant la descente.</li>
<li>Gestion du risque de fatigue (<strong>FRMS</strong>) : approche fondée sur les données, compte rendu de fatigue sans sanction.</li></ul>
${a350(`<p>Sur les vols très longs, l'équipage renforcé utilise un compartiment de repos équipage avec couchettes, situé au-dessus de la cabine ; l'altitude cabine plus basse et l'humidité plus élevée réduisent aussi la fatigue.</p>`)}
${exam(`<ul><li>Cycle ≈ 90 min ; sommeil profond en début de nuit, paradoxal en fin de nuit.</li><li>Rythme libre ≈ 25 h ; WOCL 2 h–5 h 59.</li><li>Vers l'est = plus difficile.</li><li>1 h de sommeil pour 2 h d'éveil.</li></ul>`)}
${quiz(
  q("Pourquoi un vol vers l'est fatigue-t-il davantage que vers l'ouest ?", "Parce qu'il raccourcit la journée, à l'inverse du rythme libre d'environ 25 h ; il faut avancer l'horloge interne, ce qui est plus difficile."),
  q("Quel est le risque d'une sieste de 60 min en vol ?", "Se réveiller en sommeil profond : inertie du sommeil pendant 15 à 30 min. Préférer une sieste courte."),
)}` },
      { id: "automatisation", title: "Automatisation et poste de pilotage moderne", components: ["fms", "prim", "adiru"], layers: ["commandes"], view: "cockpit",
        keywords: "automatisation complaisance surconfiance perte de compétences surprise de mode confusion de mode hors de la boucle FMA niveaux d'automatisation ironies de l'automatisation charge de travail ergonomie alarmes conception centrée utilisateur",
        html: `<h2>Ce que l'automatisation change</h2>
<ul><li>Elle réduit la charge de travail dans les phases calmes, améliore la précision et libère de l'attention pour la surveillance.</li>
<li>Elle déplace la charge : beaucoup de saisies FMS au moment où la charge est déjà élevée (changement de piste tardif). C'est l'automatisation « maladroite ».</li>
<li>Elle transforme le pilote en <strong>surveillant</strong>, une tâche pour laquelle l'humain est peu performant sur la durée (vigilance).</li></ul>
<h2>Les pièges</h2>
<ul><li><strong>Complaisance et surconfiance</strong> : faire confiance au système sans vérifier.</li>
<li><strong>Hors de la boucle</strong> (out of the loop) : le pilote ne suit plus mentalement le vol ; lors d'une déconnexion, il lui faut du temps pour reconstruire la situation.</li>
<li><strong>Surprise et confusion de mode</strong> : le système ne fait pas ce que le pilote croit (mode armé non engagé, transition automatique de mode). Parade : <strong>lire et annoncer le FMA</strong> à chaque changement.</li>
<li><strong>Perte des compétences manuelles</strong> : entraînement régulier au pilotage manuel quand les conditions s'y prêtent.</li>
<li>« Qu'est-ce qu'il fait maintenant ? » : signe de perte de conscience de la situation.</li></ul>
<h2>Bonnes pratiques</h2>
<ol><li>Piloter, naviguer, communiquer, dans cet ordre.</li>
<li>Choisir le <strong>niveau d'automatisation adapté</strong> : réduire ce niveau si le système ne fait pas ce qui est attendu (sélecté plutôt que managé, puis pilotage manuel).</li>
<li>Toujours savoir quel mode est engagé et ce qui va se passer ensuite.</li>
<li>Une seule personne « tête dans le FMS » à la fois ; le PF ne programme pas pendant les phases critiques.</li></ol>
<h2>Ergonomie</h2>
<ul><li>Alarmes hiérarchisées (avertissement rouge, précaution ambre), sons et voix distincts, sans surcharger (trop d'alarmes saturent l'attention).</li>
<li>Commandes de formes et couleurs différentes, logique de mouvement naturelle (le levier se lève pour monter), réduction des erreurs de lecture (affichages numériques et analogiques combinés).</li>
<li>Œil de référence : réglage du siège pour voir les instruments et l'extérieur (visibilité de la piste en approche).</li></ul>
${exam(`<ul><li>Risques : complaisance, hors de la boucle, surprise de mode, perte des compétences manuelles.</li><li>Parade : FMA lu et annoncé ; réduire le niveau d'automatisation en cas de doute.</li></ul>`)}
${quiz(
  q("L'avion ne capture pas l'altitude attendue. Quelle est la première réaction recommandée ?", "Lire le FMA et, si le comportement n'est pas compris, réduire le niveau d'automatisation (mode sélecté ou pilotage manuel) pour reprendre le contrôle de la trajectoire."),
  q("Pourquoi l'humain est-il mauvais surveillant d'un système automatique ?", "Parce que la vigilance baisse dans les tâches monotones, avec peu d'événements : la détection d'une anomalie rare devient lente."),
)}` },
    ] },
  ],
};
