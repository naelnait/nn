// 010 — Droit aérien
import { exam, a350, f, q, quiz } from "./_h.js";
export default {
  code: "010", id: "droit", name: "Droit aérien",
  chapters: [
    { id: "conventions", title: "Droit international et européen", topics: [
      { id: "chicago", title: "Convention de Chicago, OACI et libertés de l'air", view: "overview", parts: ["fuselage"],
        keywords: "Chicago 1944 OACI souveraineté article 1 annexes SARPs différences Assemblée Conseil Commission de navigation aérienne libertés de l'air cabotage IASTA IATA billet contrat de transport",
        html: `<h2>La Convention de Chicago (1944)</h2>
<p>Elle fonde le droit aérien international public et crée l'<strong>OACI</strong> (Organisation de l'aviation civile internationale, siège à Montréal, institution spécialisée de l'ONU). Elle ne s'applique qu'aux aéronefs <strong>civils</strong>, pas aux aéronefs d'État (militaires, douanes, police).</p>
<div class="tw"><table><thead><tr><th>Article</th><th>Contenu</th></tr></thead><tbody>
<tr><td>1</td><td><strong>Souveraineté complète et exclusive</strong> de chaque État sur l'espace aérien au-dessus de son territoire (terres et eaux territoriales)</td></tr>
<tr><td>5 et 6</td><td>Vols non réguliers : survol et escale sans autorisation préalable (sous réserve) ; vols réguliers : autorisation de l'État survolé nécessaire</td></tr>
<tr><td>7</td><td>Cabotage : un État peut le réserver à ses propres transporteurs</td></tr>
<tr><td>10</td><td>Atterrissage sur un aéroport douanier si l'État l'exige</td></tr>
<tr><td>12</td><td>Règles de l'air : chaque État les fait appliquer ; <strong>au-dessus de la haute mer, l'annexe 2 s'applique sans exception</strong></td></tr>
<tr><td>17 à 20</td><td>Nationalité : celle de l'État d'immatriculation ; une seule immatriculation ; marques obligatoires</td></tr>
<tr><td>29</td><td>Documents à bord</td></tr>
<tr><td>31 à 33</td><td>Certificat de navigabilité et licences délivrés ou validés par l'État d'immatriculation ; reconnaissance mutuelle s'ils respectent au moins les normes OACI</td></tr>
<tr><td>37 et 38</td><td>Adoption des normes ; obligation de notifier les <strong>différences</strong></td></tr></tbody></table></div>
<h2>L'OACI</h2>
<ul><li><strong>Assemblée</strong> : tous les États membres, tous les 3 ans ; politique générale, budget.</li>
<li><strong>Conseil</strong> : organe permanent de 36 États élus ; adopte les normes et les annexes, règle les différends.</li>
<li><strong>Commission de navigation aérienne</strong> : prépare les annexes techniques.</li>
<li>Secrétariat, bureaux régionaux (Paris pour l'Europe).</li>
<li>Rôle : forum mondial des États, élaboration des normes, audits de conformité (USOAP), assistance.</li></ul>
<p>Hiérarchie des textes : <strong>normes</strong> (« shall », application nécessaire, différence à notifier), <strong>pratiques recommandées</strong> (« should », souhaitables), ensemble les <strong>SARPs</strong>, publiées dans les <strong>19 annexes</strong>. Les <strong>PANS</strong> (Doc 4444 ATM, Doc 8168 opérations) et les procédures régionales (Doc 7030) les complètent.</p>
<div class="tw"><table><tbody>
<tr><td>1 Licences</td><td>2 Règles de l'air</td><td>3 Météorologie</td><td>4 Cartes</td></tr>
<tr><td>5 Unités de mesure</td><td>6 Exploitation</td><td>7 Nationalité et immatriculation</td><td>8 Navigabilité</td></tr>
<tr><td>9 Facilitation</td><td>10 Télécommunications</td><td>11 Services de la circulation aérienne</td><td>12 Recherche et sauvetage</td></tr>
<tr><td>13 Enquêtes</td><td>14 Aérodromes</td><td>15 Information aéronautique</td><td>16 Environnement</td></tr>
<tr><td>17 Sûreté</td><td>18 Marchandises dangereuses</td><td>19 Gestion de la sécurité</td><td></td></tr></tbody></table></div>
<h2>Libertés de l'air</h2>
<div class="tw"><table><tbody>
<tr><td>1re</td><td>Survoler un État sans atterrir</td></tr>
<tr><td>2e</td><td>Atterrir pour raison non commerciale (escale technique)</td></tr>
<tr><td>3e</td><td>Débarquer dans l'État étranger du trafic venant de l'État du transporteur</td></tr>
<tr><td>4e</td><td>Embarquer dans l'État étranger du trafic à destination de l'État du transporteur</td></tr>
<tr><td>5e</td><td>Transporter du trafic entre deux États étrangers, sur un vol qui commence ou se termine dans l'État du transporteur</td></tr>
<tr><td>6e</td><td>Relier deux États étrangers en passant par l'État du transporteur</td></tr>
<tr><td>7e</td><td>Relier deux États étrangers sans passer par l'État du transporteur</td></tr>
<tr><td>8e et 9e</td><td>Cabotage : à l'intérieur d'un État étranger, en prolongement d'un vol venant de l'État du transporteur (8e) ou de façon autonome (9e)</td></tr></tbody></table></div>
<p>Les libertés 1 et 2 sont <strong>techniques</strong> (accord de transit, IASTA) ; 3 à 5 sont <strong>commerciales</strong> (accord de transport). Seules les cinq premières sont définies par les accords de 1944 ; les autres sont accordées par accords bilatéraux. L'Union européenne constitue un marché unique où tout transporteur communautaire dispose de toutes les libertés, cabotage compris.</p>
<h2>IATA</h2>
<p>Association professionnelle des compagnies aériennes (non gouvernementale) : représentation du secteur, normes commerciales (billets, bagages, chambre de compensation), défense des intérêts des compagnies. Le billet matérialise le contrat de transport, mais sa perte ou son irrégularité n'affecte pas l'existence du contrat. Le transporteur est responsable des bagages enregistrés depuis l'enregistrement jusqu'à leur remise.</p>
${exam(`<ul><li>Art. 1 : souveraineté complète et exclusive.</li><li>Haute mer : annexe 2 sans exception.</li><li>Libertés 1–2 techniques, 3–5 commerciales ; 8–9 cabotage.</li><li>Norme = obligatoire, différence notifiée ; pratique recommandée = souhaitable.</li></ul>`)}
${quiz(
  q("Une compagnie française transporte des passagers de Paris à Tokyo avec escale commerciale à Séoul, où elle embarque des passagers pour Tokyo. Quelle liberté utilise-t-elle à Séoul ?", "La 5e liberté : trafic entre deux États étrangers (Corée–Japon) sur un vol qui commence dans l'État du transporteur."),
  q("Quelles règles s'appliquent au-dessus de la haute mer ?", "Celles de l'annexe 2 de l'OACI, sans exception (article 12)."),
  q("Un État ne peut pas appliquer une norme de l'OACI. Que doit-il faire ?", "Notifier la différence à l'OACI (article 38) ; elle est publiée dans la partie GEN de son AIP."),
)}` },
      { id: "securite-conventions", title: "Conventions de Tokyo, La Haye, Montréal et responsabilité du transporteur", view: "overview", parts: ["fuselage", "doors"],
        keywords: "Tokyo 1963 infractions à bord pouvoirs du commandant contrainte débarquement La Haye 1970 capture illicite Montréal 1971 actes illicites protocole 1988 aéroports Pékin 2010 Varsovie 1929 Montréal 1999 responsabilité DTS Rome 1952 tiers à la surface",
        html: `<h2>Conventions pénales (sûreté)</h2>
<div class="tw"><table><tbody>
<tr><td><strong>Tokyo 1963</strong></td><td>Infractions et actes commis <strong>à bord</strong> ; compétence de l'État d'immatriculation ; pouvoirs du commandant</td></tr>
<tr><td><strong>La Haye 1970</strong></td><td>Capture illicite d'aéronef (détournement)</td></tr>
<tr><td><strong>Montréal 1971</strong></td><td>Actes illicites contre la sécurité de l'aviation civile (sabotage, destruction, fausses informations)</td></tr>
<tr><td>Protocole de Montréal 1988</td><td>Actes de violence dans les aéroports</td></tr>
<tr><td>Pékin 2010, protocole de Montréal 2014</td><td>Modernisation (aéronef utilisé comme arme, passagers indisciplinés)</td></tr></tbody></table></div>
<h2>Pouvoirs du commandant (Tokyo)</h2>
<p>L'aéronef est considéré <strong>en vol</strong> de la fermeture des portes extérieures après l'embarquement jusqu'à leur ouverture pour le débarquement. Si le commandant a des motifs raisonnables de croire qu'une personne a commis ou va commettre une infraction ou un acte compromettant la sécurité, le bon ordre ou la discipline, il peut :</p>
<ul><li>lui imposer des <strong>mesures raisonnables, y compris de contrainte</strong>, pour protéger l'aéronef, les personnes et les biens, maintenir l'ordre ou la remettre aux autorités ;</li>
<li>demander ou autoriser l'aide de l'équipage, et accepter celle des passagers ;</li>
<li>la <strong>débarquer</strong> dans tout État où l'aéronef atterrit ;</li>
<li>la <strong>remettre aux autorités</strong> d'un État contractant s'il estime qu'elle a commis une infraction grave.</li></ul>
<p>Ni le commandant, ni l'équipage, ni l'exploitant n'encourent de responsabilité pour les mesures prises conformément à la convention.</p>
<h2>Responsabilité du transporteur (droit privé)</h2>
<ul><li><strong>Varsovie 1929</strong>, remplacée progressivement par la <strong>Convention de Montréal 1999</strong>, qui unifie les règles du transport international.</li>
<li>Décès ou lésion corporelle : responsabilité <strong>sans faute</strong> jusqu'à un premier plafond, révisé tous les 5 ans (151 880 DTS depuis décembre 2024) ; au-delà, responsabilité illimitée sauf si le transporteur prouve l'absence de négligence.</li>
<li>Plafonds révisés en 2024 : retard ≈ 6 300 DTS par passager, bagages ≈ 1 500 DTS par passager, fret 26 DTS par kg (DTS : droit de tirage spécial du FMI).</li>
<li><strong>Rome 1952</strong> : dommages causés aux tiers à la surface.</li>
<li>Dans l'UE, le règlement (CE) 261/2004 fixe en plus l'assistance et l'indemnisation en cas de refus d'embarquement, d'annulation ou de retard important.</li></ul>
${exam(`<ul><li>Tokyo = à bord, pouvoirs du commandant ; La Haye = détournement ; Montréal 1971 = sabotage ; Montréal 1999 = responsabilité.</li><li>« En vol » au sens de Tokyo : des portes fermées aux portes ouvertes.</li></ul>`)}
${quiz(
  q("Un passager menace la sécurité du vol. Le commandant peut-il le faire débarquer dans un État qui n'est ni celui de départ ni celui de destination ?", "Oui : la Convention de Tokyo l'autorise à débarquer la personne dans tout État où l'aéronef atterrit."),
  q("Quelle convention traite du détournement d'aéronef ?", "La Convention de La Haye (1970)."),
)}` },
      { id: "europe", title: "Réglementation européenne : EASA et textes applicables", view: "overview", parts: ["fuselage"],
        keywords: "EASA règlement de base 2018/1139 216/2008 hard law soft law règlements d'exécution délégués CS AMC GM AltMoC Part-FCL Part-MED 1178/2011 Air OPS 965/2012 Part-21 748/2012 1321/2014 SERA 923/2012 2017/373 139/2014 376/2014 996/2010",
        html: `<h2>L'architecture</h2>
<ul><li><strong>Règlement de base</strong> : règlement (UE) <strong>2018/1139</strong> (qui a remplacé le 216/2008). Adopté par le Parlement européen et le Conseil, il crée l'<strong>EASA</strong> (Agence de l'Union européenne pour la sécurité aérienne) et fixe les exigences essentielles.</li>
<li><strong>Règles contraignantes</strong> (« hard law ») : règlements d'exécution et règlements délégués de la Commission, préparés par l'EASA. Directement applicables dans tous les États membres, sans transposition.</li>
<li><strong>Textes non contraignants</strong> (« soft law »), publiés directement par l'EASA :
<ul><li><strong>CS</strong> (spécifications de certification, ex. CS-25 pour les gros avions) ;</li>
<li><strong>AMC</strong> (moyens acceptables de conformité) : les suivre garantit la conformité ; un autre moyen (<strong>AltMoC</strong>) est possible s'il est approuvé par l'autorité ;</li>
<li><strong>GM</strong> (éléments d'orientation) : explications.</li></ul></li>
<li>Les autorités nationales (DGAC en France) délivrent la plupart des licences et agréments et assurent la surveillance ; l'EASA certifie les types d'aéronefs et inspecte les autorités nationales.</li></ul>
<h2>Les principaux règlements</h2>
<div class="tw"><table><tbody>
<tr><td>(UE) 748/2012</td><td>Navigabilité initiale : Part-21 (certificats de type, organismes de conception et de production)</td></tr>
<tr><td>(UE) 1321/2014</td><td>Maintien de la navigabilité : Part-M, Part-CAMO, Part-145, Part-66, Part-147</td></tr>
<tr><td>(UE) 1178/2011</td><td>Personnel navigant : Part-FCL (licences), Part-MED (aptitude médicale), Part-ORA (organismes de formation), Part-ARA</td></tr>
<tr><td>(UE) 965/2012</td><td>Opérations aériennes (Air OPS) : ORO, CAT, SPA, NCC, NCO, SPO</td></tr>
<tr><td>(UE) 923/2012</td><td><strong>SERA</strong> : règles de l'air européennes normalisées</td></tr>
<tr><td>(UE) 2017/373</td><td>Prestataires de services ATM/ANS</td></tr>
<tr><td>(UE) 139/2014</td><td>Aérodromes</td></tr>
<tr><td>(UE) 996/2010</td><td>Enquêtes de sécurité sur les accidents et incidents</td></tr>
<tr><td>(UE) 376/2014</td><td>Comptes rendus, analyse et suivi des événements</td></tr></tbody></table></div>
<p>Le règlement de base ne couvre pas les aéronefs d'État (militaires, douanes, police, recherche et sauvetage…). Certains aéronefs légers ou historiques relèvent de la réglementation nationale.</p>
${exam(`<ul><li>Hard law : règlements (de base, d'exécution, délégués) ; soft law : CS, AMC, GM.</li><li>AMC non obligatoire, mais un moyen alternatif doit être approuvé.</li><li>FCL/MED = 1178/2011 ; OPS = 965/2012 ; SERA = 923/2012.</li></ul>`)}
${quiz(
  q("Un exploitant veut démontrer la conformité par un moyen différent de l'AMC publié. Est-ce possible ?", "Oui, s'il s'agit d'un moyen alternatif de conformité (AltMoC) approuvé par l'autorité compétente."),
  q("Quel règlement contient les règles de l'air européennes ?", "Le règlement d'exécution (UE) 923/2012, dit SERA."),
)}` },
    ] },
    { id: "navigabilite", title: "Navigabilité, immatriculation et licences", topics: [
      { id: "certificats", title: "Certificat de type et de navigabilité", parts: ["fuselage", "wing-*"], view: "overview",
        keywords: "certificat de type État de conception CS-25 Part-21 certificat de navigabilité État d'immatriculation ARC examen de navigabilité CAMO Part-145 Part-66 dommages intégrité structurale documents de bord bruit",
        html: `<h2>Les certificats</h2>
<ul><li><strong>Certificat de type</strong> (TC) : délivré par l'<strong>État de conception</strong> (l'EASA dans l'UE) quand le type satisfait aux spécifications de certification, <strong>CS-25</strong> pour les grands avions. Il couvre la conception, pas un avion particulier.</li>
<li><strong>Certificat de navigabilité</strong> (CofA) : propre à chaque avion, délivré par l'<strong>État d'immatriculation</strong>. Il atteste que l'avion est conforme à son type et en état de voler en sécurité. Sa validité dépend des lois de l'État d'immatriculation, qui impose des inspections périodiques ou un système de maintien de la navigabilité équivalent.</li>
<li>Dans l'UE, le CofA n'expire pas tant que l'avion est entretenu conformément aux règles et que son <strong>certificat d'examen de navigabilité</strong> (ARC) est valide (revu annuellement).</li>
<li>Un certificat délivré par un État est reconnu par les autres s'il respecte au moins les normes de l'annexe 8.</li>
<li>Certificat acoustique (annexe 16), certificat d'immatriculation, licence de station radio : autres documents propres à l'avion.</li></ul>
<h2>Dommages</h2>
<p>Après un dommage, l'<strong>État d'immatriculation</strong> juge si l'avion reste navigable. Si le dommage survient à l'étranger, l'État où il se trouve peut l'empêcher de repartir, en informant l'État d'immatriculation ; un vol de convoyage sans passagers peut être autorisé.</p>
<h2>Maintien de la navigabilité</h2>
<ul><li>L'<strong>État de conception</strong> transmet les informations obligatoires (consignes de navigabilité) ; pour les avions de plus de 5 700 kg, il s'assure qu'existe un programme de maintien de l'intégrité structurale, incluant la prévention de la corrosion.</li>
<li>L'exploitant est responsable du maintien de la navigabilité, par un organisme agréé (<strong>CAMO</strong>). L'entretien est réalisé par un organisme <strong>Part-145</strong>, avec des techniciens licenciés <strong>Part-66</strong> qui signent l'approbation pour remise en service (CRS).</li></ul>
<h2>Documents à bord (vol international)</h2>
<p>Certificat d'immatriculation, certificat de navigabilité, licences des membres d'équipage, carnet de route ou équivalent, licence de station radio, certificat acoustique, copie du CTA, manifestes passagers et fret si nécessaire, et documents exigés par l'exploitation (manuel d'exploitation, MEL, plan de vol exploitation…).</p>
${a350(`<p>Certifié par l'EASA et la FAA en 2014 selon la CS-25.</p>`)}
${exam(`<ul><li>TC : État de conception ; CofA : État d'immatriculation.</li><li>Navigabilité après dommage : jugée par l'État d'immatriculation.</li><li>Intégrité structurale > 5 700 kg : État de conception.</li></ul>`)}
${quiz(
  q("Qui délivre le certificat de navigabilité d'un avion construit en France et immatriculé aux États-Unis ?", "Les États-Unis, État d'immatriculation."),
  q("Qui décide si un avion endommagé reste navigable ?", "L'État d'immatriculation."),
)}` },
      { id: "immatriculation", title: "Marques de nationalité et d'immatriculation", parts: ["fuselage", "fin", "wing-l"], view: "below",
        keywords: "annexe 7 marques de nationalité immatriculation dimensions 50 cm 30 cm aile gauche intrados plaque d'identification ignifugée marque commune une seule immatriculation SOS PAN XXX TTT",
        html: `<ul><li>Chaque aéronef porte une <strong>marque de nationalité</strong> (lettres attribuées par l'OACI : F pour la France, D pour l'Allemagne, N pour les États-Unis…) suivie d'une <strong>marque d'immatriculation</strong> (lettres et/ou chiffres) attribuée par l'État d'immatriculation. Si le premier caractère de l'immatriculation est une lettre, un trait d'union la précède (F-HTYA) ; s'il est un chiffre, il n'y en a pas (N12345).</li>
<li>Un aéronef ne peut être valablement immatriculé que dans <strong>un seul État</strong> ; il peut changer d'immatriculation.</li>
<li><strong>Marque commune</strong> : attribuée par l'OACI à une autorité d'immatriculation commune, pour les aéronefs d'une agence d'exploitation internationale immatriculés sur une base autre que nationale.</li>
<li>Sont interdites les combinaisons pouvant être confondues avec les signaux de détresse ou d'urgence (SOS, PAN, XXX, TTT) ou avec les codes Q à trois lettres.</li></ul>
<h2>Emplacement et dimensions (aérodynes)</h2>
<div class="tw"><table><tbody>
<tr><td>Ailes</td><td>Une fois, sur l'<strong>intrados de l'aile gauche</strong> (sauf si elle couvre toute l'envergure), sommet des lettres vers le bord d'attaque. Hauteur ≥ <strong>50 cm</strong></td></tr>
<tr><td>Fuselage ou dérive</td><td>De chaque côté du fuselage entre ailes et empennage, ou sur la dérive. Hauteur ≥ <strong>30 cm</strong></td></tr></tbody></table></div>
<p>Les caractères sont pleins, de même hauteur, contrastés et lisibles. Une <strong>plaque d'identification</strong> ignifugée portant nationalité et immatriculation est fixée en évidence près de l'entrée principale.</p>
${exam(`<ul><li>Aile gauche, intrados, ≥ 50 cm ; fuselage ou dérive ≥ 30 cm.</li><li>Une seule immatriculation ; marque commune possible.</li></ul>`)}
${quiz(
  q("Où se trouve la marque d'immatriculation sur la voilure d'un avion ?", "Sur l'intrados de l'aile gauche, en lettres d'au moins 50 cm."),
  q("Pourquoi l'immatriculation F-SOSA serait-elle refusée ?", "Elle contient SOS, combinaison qui pourrait être confondue avec un signal de détresse."),
)}` },
      { id: "licences", title: "Licences, qualifications et aptitude médicale", parts: ["cockpit"], view: "cockpit",
        keywords: "Part-FCL ATPL 1500 h 500 h multipilote 250 h CDB 200 h voyage 75 h instruments 100 h nuit 21 ans CPL MPL qualification de type IR prorogation renouvellement expérience récente 3 décollages 90 jours compétence linguistique niveau 4 5 6 Part-MED classe 1 classe 2 validité 12 mois 60 ans 65 ans AeMC AME documents à emporter",
        html: `<h2>Licences avion (Part-FCL)</h2>
<div class="tw"><table><thead><tr><th>Licence</th><th>Âge</th><th>Privilèges</th></tr></thead><tbody>
<tr><td>LAPL / PPL</td><td>17 ans</td><td>Vols non rémunérés</td></tr>
<tr><td>CPL</td><td>18 ans</td><td>Commandant sur avion monopilote en transport commercial, copilote en transport commercial</td></tr>
<tr><td>MPL</td><td>18 ans</td><td>Copilote sur avion multipilote en transport commercial (formation directement en équipage)</td></tr>
<tr><td><strong>ATPL</strong></td><td>21 ans</td><td>Commandant de bord sur avion multipilote en transport commercial</td></tr></tbody></table></div>
<p>Conditions d'expérience de l'ATPL(A) : au moins <strong>1 500 h</strong> de vol sur avion, dont :</p>
<ul><li>500 h en opérations multipilotes ;</li>
<li>250 h comme commandant de bord, ou 70 h de commandant complétées par du temps de commandant sous supervision ;</li>
<li>200 h de voyage, dont 100 h comme commandant ou sous supervision ;</li>
<li>75 h de vol aux instruments, dont 30 h au maximum au sol (simulateur) ;</li>
<li>100 h de nuit comme commandant ou copilote.</li></ul>
<p>Avant d'avoir ces heures, le titulaire d'un CPL ou MPL avec qualification de type et IR et les examens théoriques ATPL réussis détient un « ATPL gelé ».</p>
<h2>Qualifications</h2>
<ul><li><strong>Qualification de type</strong> (avion multipilote) : validité 1 an ; prorogation par contrôle de compétence dans les 3 mois précédant l'échéance.</li>
<li><strong>Qualification de vol aux instruments</strong> (IR) : validité 1 an. Conditions d'accès : PPL avec privilèges de nuit, ou CPL ; 50 h de voyage comme commandant.</li>
<li><strong>Prorogation</strong> (revalidation) : action administrative <em>pendant</em> la validité, qui la prolonge. <strong>Renouvellement</strong> : après expiration.</li>
<li><strong>Expérience récente</strong> : pour transporter des passagers comme commandant ou copilote, 3 décollages, approches et atterrissages dans les 90 jours précédents sur le type ou un simulateur qualifié.</li>
<li><strong>Compétence linguistique</strong> (anglais ou langue utilisée) : niveau 4 valable 4 ans, niveau 5 valable 6 ans, niveau 6 sans limite.</li>
<li>Âge : en transport commercial, pas de fonction de pilote au-delà de 65 ans ; entre 60 et 65 ans, seulement en équipage multipilote (FCL.065). L'ancienne condition « l'autre pilote a moins de 60 ans » a été supprimée en 2015 ; elle figure encore dans des banques de questions anciennes.</li></ul>
<h2>Aptitude médicale (Part-MED)</h2>
<ul><li><strong>Classe 1</strong> : CPL, MPL, ATPL. Validité <strong>12 mois</strong>, réduite à 6 mois à partir de 40 ans en transport commercial de passagers monopilote, et à partir de 60 ans.</li>
<li><strong>Classe 2</strong> : PPL. Validité 60 mois jusqu'à 40 ans, 24 mois de 40 à 50 ans, 12 mois au-delà.</li>
<li>Examen initial classe 1 : en centre d'expertise (AeMC) ; prorogations : AeMC ou médecin agréé (AME).</li>
<li>Diminution d'aptitude : le titulaire ne doit pas exercer ses privilèges s'il se sait inapte (perte d'acuité visuelle, maux de tête chroniques…) et consulte sans délai un AME en cas d'opération, d'hospitalisation, de traitement régulier, de grossesse.</li></ul>
<h2>Documents à emporter</h2>
<p>Licence valide, certificat médical valide et pièce d'identité avec photo. Le carnet de vol n'est pas exigé à bord.</p>
${exam(`<ul><li>ATPL : 21 ans, 1 500 h (500 multi, 250 CDB, 200 voyage, 75 IFR dont 30 sol, 100 nuit).</li><li>Classe 1 : 12 mois (6 mois ≥ 60 ans ou ≥ 40 ans monopilote passagers).</li><li>Prorogation = avant échéance ; renouvellement = après.</li><li>3 atterrissages en 90 jours.</li></ul>`)}
${quiz(
  q("Une qualification de type expire le 30 juin. Le contrôle est passé le 15 mai. Est-ce une prorogation ou un renouvellement ?", "Une prorogation : elle intervient pendant la période de validité (et dans les 3 mois précédant l'échéance, la nouvelle validité court donc à partir du 30 juin)."),
  q("Quelle classe médicale exige un ATPL, et quelle est sa durée de validité pour un pilote de 35 ans ?", "La classe 1, valable 12 mois."),
  q("Combien d'heures de vol aux instruments au sol peuvent compter pour l'ATPL ?", "30 h au maximum sur les 75 h exigées."),
)}` },
    ] },
    { id: "regles", title: "Règles de l'air (annexe 2 et SERA)", topics: [
      { id: "regles-air", title: "Règles générales, VMC, hauteurs minimales et niveaux", parts: ["fuselage", "wing-*"], view: "overview",
        keywords: "SERA commandant de bord autorité règles générales priorité face à face convergence dépassement planeur ballon VMC visibilité distance des nuages espace aérien classe 8 km 5 km 1500 m 1000 ft vol VFR spécial hauteurs minimales 1000 ft 600 m 500 ft IFR 8 km 2000 ft région montagneuse règle semi-circulaire niveaux pairs impairs 250 kt plan de vol compte rendu de position TAS 5 % 2 min",
        html: `<h2>Principes</h2>
<ul><li>Le <strong>commandant de bord</strong> est responsable de la conduite de l'aéronef et a l'autorité finale, qu'il tienne ou non les commandes. Il peut s'écarter des règles si la sécurité l'exige absolument (et le signale) ; il peut demander une autre autorisation s'il ne peut pas se conformer à celle reçue.</li>
<li>Avant un vol IFR ou hors des abords d'un aérodrome : étude des bulletins et prévisions météorologiques en vigueur, du carburant nécessaire et d'une solution de repli.</li>
<li>Pas de vol à une proximité dangereuse d'un autre aéronef ; pas de vol en formation sans accord ; pas de largage, remorquage ou acrobatie hors conditions prévues.</li></ul>
<h2>Priorités</h2>
<ul><li><strong>Face à face</strong> : chacun oblique vers sa <strong>droite</strong>.</li>
<li><strong>Routes convergentes</strong> à peu près à la même altitude : l'aéronef qui a l'autre <strong>à sa droite</strong> cède le passage.</li>
<li><strong>Dépassement</strong> (à moins de 70° de l'axe arrière de l'autre) : l'aéronef dépassé est prioritaire ; le dépassant passe par la <strong>droite</strong>.</li>
<li>Ordre de priorité entre catégories : les aérodynes motorisés cèdent aux dirigeables, planeurs et ballons ; les dirigeables aux planeurs et ballons ; les planeurs aux ballons ; les aérodynes motorisés cèdent aussi à ceux qui remorquent. Le moins manœuvrant est prioritaire.</li>
<li>À l'atterrissage : priorité à l'aéronef en vol ou au sol qui atterrit ou est en approche finale ; entre deux, au plus bas (sans couper la route de l'autre). Un aéronef en détresse est prioritaire sur tous.</li>
<li>Au sol : un aéronef qui roule cède le passage à ceux qui décollent ou atterrissent ; les véhicules cèdent aux aéronefs.</li></ul>
<h2>Conditions VMC (SERA.5001)</h2>
<div class="tw"><table><thead><tr><th>Bande d'altitude</th><th>Classe</th><th>Visibilité en vol</th><th>Distance des nuages</th></tr></thead><tbody>
<tr><td>Au-dessus du FL100</td><td>A* à G</td><td>8 km</td><td>1 500 m horizontalement, 1 000 ft verticalement</td></tr>
<tr><td>Sous le FL100, au-dessus de 3 000 ft AMSL ou 1 000 ft sol (le plus haut)</td><td>A* à G</td><td>5 km</td><td>1 500 m, 1 000 ft</td></tr>
<tr><td rowspan="2">Jusqu'à 3 000 ft AMSL ou 1 000 ft sol (le plus haut)</td><td>A* à E</td><td>5 km</td><td>1 500 m, 1 000 ft</td></tr>
<tr><td>F et G</td><td>5 km (réductible, par exemple à 1 500 m à 140 kt ou moins)</td><td>Hors des nuages et en vue de la surface</td></tr></tbody></table></div>
<p>* Le vol VFR est interdit en classe A. Sauf autorisation (<strong>VFR spécial</strong>), un VFR ne décolle pas, n'entre pas dans la zone de circulation ni ne pénètre dans une CTR si le plafond est inférieur à 1 500 ft ou la visibilité au sol inférieure à 5 km. VFR spécial en CTR : visibilité ≥ 1 500 m, plafond ≥ 600 ft, vitesse ≤ 140 kt, hors des nuages et en vue de la surface.</p>
<h2>Hauteurs minimales</h2>
<ul><li>VFR : au-dessus des agglomérations ou des rassemblements de personnes en plein air, <strong>1 000 ft</strong> au-dessus de l'obstacle le plus élevé dans un rayon de 600 m ; ailleurs, <strong>500 ft</strong> au-dessus du sol ou de l'eau. Ces hauteurs doivent permettre un atterrissage d'urgence sans danger pour les tiers.</li>
<li>IFR : sauf pour le décollage et l'atterrissage ou sur autorisation, <strong>1 000 ft</strong> au-dessus de l'obstacle le plus élevé dans un rayon de <strong>8 km</strong> autour de la position estimée ; <strong>2 000 ft</strong> en région montagneuse.</li></ul>
<h2>Niveaux de croisière (règle semi-circulaire)</h2>
<div class="tw"><table><thead><tr><th>Route magnétique</th><th>IFR</th><th>VFR</th></tr></thead><tbody>
<tr><td>000° à 179°</td><td>Niveaux impairs : FL 70, 90… 290, 310…</td><td>Impairs + 500 ft : FL 35, 55, 75…</td></tr>
<tr><td>180° à 359°</td><td>Niveaux pairs : FL 80, 100… 300, 320…</td><td>Pairs + 500 ft : FL 45, 65, 85…</td></tr></tbody></table></div>
<p>Entre FL290 et FL410 (RVSM), la séparation est de 1 000 ft : niveaux impairs 290, 310…410 à l'est, pairs 300, 320…400 à l'ouest. Au-dessus du FL410, 2 000 ft. Un vol IFR respecte ces niveaux même en espace non contrôlé, sauf instruction ATC. Limite de vitesse : <strong>250 kt IAS sous le FL100</strong>, sauf en classes A et B, et pour les IFR en classe C.</p>
<h2>Plan de vol et comptes rendus</h2>
<ul><li>Plan de vol obligatoire pour tout vol contrôlé, tout vol IFR en espace consultatif, tout vol transfrontière, et lorsque l'autorité l'exige. Déposé au moins 60 min avant le départ (davantage pour certains flux) ; un vol retardé de plus de 30 min (vol contrôlé) ou 60 min (non contrôlé) modifie ou annule son plan de vol.</li>
<li>En vol contrôlé, informer l'ATC si la vitesse au niveau de croisière s'écarte du plan de vol de <strong>± 10 kt de TAS ou ± Mach 0,02</strong> ou plus (SERA.8020 ; l'ancien seuil était ± 5 % de la TAS), ou si l'estimée au prochain point, limite de FIR ou destination change de plus de <strong>2 min</strong>.</li>
<li>Comptes rendus de position aux points obligatoires : identification, position, heure, niveau, point suivant et heure estimée, point significatif suivant.</li>
<li>Clôture du plan de vol à l'arrivée : identification, aérodromes de départ, de destination (en cas de déroutement) et d'arrivée, heure d'arrivée.</li>
<li>Passage IFR → VFR : le commandant annonce « annulation de mon vol IFR » ; l'ATC ne le propose pas. Un vol VFR contrôlé qui ne peut plus rester en VMC demande un VFR spécial (en CTR) ou passe en IFR.</li></ul>
${exam(`<ul><li>Convergence : céder à l'aéronef de droite ; face à face et dépassement : à droite.</li><li>VMC : 8 km au-dessus du FL100, 5 km en dessous ; 1 500 m / 1 000 ft.</li><li>IFR : 1 000 ft / 2 000 ft dans 8 km.</li><li>Route 000–179 : impair ; 180–359 : pair ; VFR + 500.</li><li>Écart de vitesse : ± 10 kt TAS ou M 0,02 (ancienne règle : ± 5 %) ; estimée ± 2 min.</li></ul>`)}
${quiz(
  q("Un vol IFR suit une route magnétique de 185°. Peut-il voler au FL370 ?", "Non : de 180° à 359°, les niveaux IFR sont pairs (FL360 ou FL380)."),
  q("Quelle est la visibilité VMC minimale au FL120 en classe E ?", "8 km, avec 1 500 m horizontalement et 1 000 ft verticalement des nuages."),
  q("Un planeur et un avion convergent à la même altitude, le planeur à gauche de l'avion. Qui cède le passage ?", "L'avion : les aérodynes motorisés cèdent toujours le passage aux planeurs, quelle que soit leur position."),
)}` },
      { id: "feux", title: "Feux, signaux visuels et placeurs", layers: ["feux"], view: "top",
        keywords: "SERA feux de navigation 110° 140° anticollision nuit beacon signaux lumineux tour vert fixe rouge fixe vert clignotant rouge clignotant blanc clignotant pyrotechnique rouge signaux sol balancement des ailes placeur marshaller",
        html: `<h2>Feux des aéronefs</h2>
<ul><li><strong>Feux de navigation</strong> : rouge à gauche et vert à droite, chacun sur 110° vers l'avant ; blanc arrière sur 140° (70° de chaque côté). Total : 110 + 110 + 140 = 360°.</li>
<li><strong>Feux anticollision</strong> : obligatoires de nuit en vol ; de jour selon l'équipement. Au sol de nuit sur l'aire de mouvement : feux de navigation et feu signalant que les moteurs tournent.</li>
<li>Le pilote peut éteindre ou réduire les feux à éclats s'ils gênent (éblouissement dans les nuages), mais pas les feux de navigation.</li>
<li>Voir le feu <strong>rouge</strong> d'un autre aéronef, c'est voir son côté gauche : en route convergente, il vient de notre droite et nous devons céder. Voir son feu <strong>vert</strong>, c'est voir son côté droit : il vient de notre gauche, voit notre feu rouge et doit céder. Rouge et vert ensemble : face à face, chacun s'écarte à droite.</li></ul>
<h2>Signaux lumineux de la tour</h2>
<div class="tw"><table><thead><tr><th>Signal</th><th>Aéronef en vol</th><th>Aéronef au sol</th></tr></thead><tbody>
<tr><td>Vert fixe</td><td>Autorisé à atterrir</td><td>Autorisé à décoller</td></tr>
<tr><td>Rouge fixe</td><td>Céder le passage et continuer à tourner</td><td>Arrêtez</td></tr>
<tr><td>Vert clignotant</td><td>Revenez pour atterrir (l'autorisation suivra)</td><td>Autorisé à rouler</td></tr>
<tr><td>Rouge clignotant</td><td>Aérodrome dangereux, n'atterrissez pas</td><td>Dégagez l'aire d'atterrissage</td></tr>
<tr><td>Blanc clignotant</td><td>Atterrissez à cet aérodrome et gagnez l'aire de trafic</td><td>Retournez à votre point de départ</td></tr>
<tr><td>Artifice rouge</td><td>Malgré toute instruction antérieure, n'atterrissez pas pour le moment</td><td></td></tr></tbody></table></div>
<p>Accusé de réception par l'aéronef : de jour, en balançant les ailes (en vol) ou en bougeant les ailerons ou la gouverne de direction (au sol) ; de nuit, en allumant et éteignant deux fois les phares ou les feux de navigation.</p>
<h2>Signaux du placeur (marshaller)</h2>
<ul><li>Bras levés, paumes vers l'intérieur : « ce poste ». Bras repliés, mouvement vers soi : « avancez tout droit ».</li>
<li>Bras croisés au-dessus de la tête : « arrêtez » ; croisement rapide : arrêt d'urgence.</li>
<li>Bras tendus vers le bas, mouvement de haut en bas : « ralentissez ».</li>
<li>Bras tendus, poings qui se rejoignent : « cales mises » ; qui s'écartent : « cales enlevées ».</li>
<li>Un placeur en bout d'aile indique que le mouvement vers le poste reste dégagé de ce côté.</li></ul>
${exam(`<ul><li>Navigation : 110° / 110° / 140°.</li><li>Vert clignotant au sol : rouler ; en vol : revenir atterrir.</li><li>Blanc clignotant au sol : retour au point de départ.</li><li>Rouge clignotant en vol : n'atterrissez pas, aérodrome dangereux.</li></ul>`)}
${quiz(
  q("De nuit, vous voyez un feu vert et un feu rouge à la même hauteur droit devant. Que se passe-t-il ?", "Un aéronef vient en face (on voit ses deux feux latéraux) : chacun oblique vers sa droite."),
  q("Au sol, la tour vous adresse un signal blanc clignotant. Que faire ?", "Retourner à votre point de départ sur l'aérodrome."),
)}` },
      { id: "transpondeur", title: "Transpondeur, ACAS et interception", components: ["xpdr-ant", "aess"], layers: ["sondes"], view: "below",
        keywords: "transpondeur 7500 7600 7700 2000 7000 1000 mode A C S IDENT ACAS TCAS TA RA priorité sur l'ATC interception balancement des ailes 121,5 MHz signaux d'interception phraséologie WILCO CAN NOT AM LOST YOU LAND",
        html: `<h2>Codes et utilisation</h2>
<div class="tw"><table><tbody>
<tr><td><strong>7700</strong></td><td>Urgence (détresse)</td></tr>
<tr><td><strong>7600</strong></td><td>Panne de radiocommunication</td></tr>
<tr><td><strong>7500</strong></td><td>Intervention illicite</td></tr>
<tr><td>2000</td><td>Entrée dans une zone où le SSR est utilisé, sans code attribué</td></tr>
<tr><td>7000</td><td>Code de visibilité VFR en Europe (sans code attribué)</td></tr>
<tr><td>1000</td><td>Code de conspicuité utilisé en Europe avec l'identification Mode S</td></tr></tbody></table></div>
<ul><li>Sauf instruction contraire, le pilote affiche en permanence le mode le plus complet disponible (altitude-pression comprise).</li>
<li>« IDENT » : seulement sur demande de l'ATC.</li>
<li>Transpondeur en panne avant le départ : informer l'ATC au plus tôt et l'indiquer dans le plan de vol ; l'ATC peut autoriser le vol jusqu'à un aérodrome de réparation.</li>
<li><strong>Mode S</strong> : adresse unique de 24 bits par aéronef ; transmet aussi des données de vol (cap, vitesse, niveau sélectionné) et sert à l'ADS-B.</li></ul>
<h2>ACAS (TCAS II)</h2>
<ul><li><strong>TA</strong> (avis de trafic) : signale un intrus qui pourrait devenir menaçant ; améliore la conscience de la situation. Le pilote cherche le trafic à vue mais ne manœuvre pas sur la seule base d'un TA. Un RA n'est pas toujours précédé d'un TA.</li>
<li><strong>RA</strong> (avis de résolution, vertical) : à suivre <strong>immédiatement</strong>, même s'il contredit une instruction ATC, et même si l'autre avion est vu. Manœuvrer juste ce qu'il faut. Signaler à l'ATC (« TCAS RA ») dès que possible ; l'ATC n'est plus responsable de la séparation avec l'avion concerné jusqu'au retour annoncé (« clear of conflict, returning to… »).</li></ul>
<h2>Interception d'un aéronef civil</h2>
<p>Elle n'intervient qu'en dernier recours : écart de route non expliqué, pénétration sans autorisation d'une zone réglementée, identification nécessaire. L'aéronef intercepté doit immédiatement :</p>
<ol><li>suivre les instructions de l'intercepteur, interpréter ses signaux et y répondre ;</li>
<li>prévenir l'organisme ATS si possible ;</li>
<li>tenter d'établir le contact radio sur <strong>121,5 MHz</strong> (fréquence d'urgence) ;</li>
<li>afficher <strong>7700</strong> (mode A), sauf instruction contraire.</li></ol>
<div class="tw"><table><thead><tr><th>Signal de l'intercepteur</th><th>Signification</th><th>Réponse de l'intercepté</th></tr></thead><tbody>
<tr><td>Balancement des ailes devant et un peu au-dessus (en général à gauche), puis virage lent</td><td>« Vous êtes intercepté, suivez-moi »</td><td>Balancer les ailes et suivre</td></tr>
<tr><td>Dégagement brusque en virage montant de 90° ou plus, sans couper la route</td><td>« Vous pouvez continuer »</td><td>Balancer les ailes</td></tr>
<tr><td>Tourner autour de l'aérodrome, sortir le train, survoler la piste</td><td>« Atterrissez ici »</td><td>Sortir le train, suivre et atterrir</td></tr></tbody></table></div>
<p>Phraséologie de l'intercepté : CALL SIGN (mon indicatif est…), WILCO, CAN NOT, REPEAT, AM LOST, MAYDAY, HIJACK, LAND (nom du lieu), DESCEND. Ordres de l'intercepteur : FOLLOW, DESCEND, YOU LAND, PROCEED.</p>
${exam(`<ul><li>7500 illicite, 7600 radio, 7700 urgence.</li><li>RA : obéir immédiatement, même contre l'ATC, puis informer.</li><li>Intercepté : suivre, 121,5, 7700.</li></ul>`)}
${quiz(
  q("L'ATC demande de descendre au FL200 ; simultanément le TCAS ordonne « CLIMB ». Que faire ?", "Suivre immédiatement le RA (monter), puis informer l'ATC ; l'avis de résolution a priorité sur l'instruction de contrôle."),
  q("Quel code affiche un aéronef intercepté qui n'a pas reçu d'instruction particulière ?", "7700 en mode A."),
  q("Un intercepteur effectue un brusque virage montant de 90° sans couper votre route. Que signifie-t-il ?", "Vous pouvez poursuivre votre route."),
)}` },
    ] },
    { id: "procedures", title: "Procédures de vol aux instruments (PANS-OPS)", topics: [
      { id: "departs-approches", title: "Départs, segments d'approche et minimums", components: ["ils-ant", "mmr", "radalt"], view: "front",
        keywords: "PANS-OPS Doc 8168 départ rectiligne 15° départ en virage 394 ft PDG 3,3 % omnidirectionnel catégories d'aéronefs Vat A B C D E segments arrivée initial intermédiaire final interrompue IAF IF FAF FAP MAPt MOC MSA 25 NM 1000 ft OCA OCH DA DH MDA MDH manœuvre à vue circling approche directe 30°",
        html: `<h2>Départs</h2>
<ul><li><strong>Départ rectiligne</strong> : route initiale à moins de <strong>15°</strong> de l'axe de piste. <strong>Départ en virage</strong> : plus de 15° ; pas de virage avant <strong>120 m (394 ft)</strong> au-dessus de l'extrémité de piste (DER), en pratique 400 ft.</li>
<li>Pente de calcul de procédure (<strong>PDG</strong>) standard : <strong>3,3 %</strong>, soit une surface d'identification des obstacles à 2,5 % et une marge de 0,8 % de la distance parcourue. Une pente supérieure est publiée si des obstacles l'exigent.</li>
<li><strong>Départ omnidirectionnel</strong> : sans guidage de route, il protège dans toutes les directions, avec éventuellement des secteurs à éviter ou des pentes particulières.</li>
<li>Le pilote ne doit pas accepter un vecteur radar qui le ferait passer sous les altitudes minimales ; en dehors du guidage radar, la séparation avec les obstacles reste de sa responsabilité.</li></ul>
<h2>Catégories d'aéronefs</h2>
<p>Classement selon <strong>Vat</strong> (1,3 × vitesse de décrochage en configuration d'atterrissage à la masse maximale d'atterrissage, ou 1,23 × VSR) : A &lt; 91 kt ; B 91–120 kt ; C 121–140 kt ; D 141–165 kt ; E 166–210 kt. Elle détermine les vitesses et les aires de manœuvre (approche indirecte, approche interrompue) et donc les minimums.</p>
<h2>Segments d'une approche aux instruments</h2>
<div class="tw"><table><thead><tr><th>Segment</th><th>De … à</th><th>Rôle</th></tr></thead><tbody>
<tr><td>Arrivée</td><td>Dernier point en route → IAF</td><td>Transition depuis la croisière, souvent par une STAR</td></tr>
<tr><td>Initial</td><td>IAF → IF</td><td>Manœuvres d'entrée (arc DME, procédure inverse, hippodrome) ; marge de franchissement d'obstacles (MOC) 300 m (984 ft)</td></tr>
<tr><td>Intermédiaire</td><td>IF → FAF ou FAP</td><td>Ajustement de la vitesse et de la configuration ; MOC 150 m (492 ft)</td></tr>
<tr><td>Final</td><td>FAF (approche classique) ou FAP (précision) → MAPt ou piste</td><td>Alignement et descente ; pente optimale 3° (5,2 %)</td></tr>
<tr><td>Interrompue</td><td>MAPt → point d'attente ou nouvelle approche</td><td>Pente nominale de montée 2,5 %</td></tr></tbody></table></div>
<p>Le <strong>FAP</strong> est le point où l'altitude d'approche intermédiaire intercepte l'alignement de descente nominal. Une approche interrompue peut être commencée avant le MAPt, mais le MAPt doit être franchi à une hauteur au moins égale à celle prévue.</p>
<h2>Minimums</h2>
<ul><li><strong>OCA/OCH</strong> : altitude (hauteur) de franchissement d'obstacles, calculée par le concepteur pour chaque catégorie. L'OCH se rapporte au <strong>seuil de piste</strong> pour une approche de précision ou une approche directe dont le seuil est à plus de 2 m (7 ft) sous l'altitude de l'aérodrome, sinon à l'<strong>altitude de l'aérodrome</strong>, et toujours à celle-ci pour une manœuvre à vue.</li>
<li><strong>DA/DH</strong> (approche de précision ou avec guidage vertical) : altitude ou hauteur à laquelle l'approche interrompue doit être commencée si les références visuelles requises ne sont pas acquises.</li>
<li><strong>MDA/MDH</strong> (approche classique ou indirecte) : altitude ou hauteur sous laquelle on ne descend pas sans références visuelles.</li>
<li>L'exploitant fixe DA/DH ou MDA/MDH au moins égales à l'OCA/OCH, augmentées des marges opérationnelles et jamais inférieures aux minimums réglementaires (200 ft pour une CAT I…).</li>
<li><strong>MSA</strong> (altitude minimale de secteur) : franchissement d'au moins <strong>1 000 ft (300 m)</strong> de tous les obstacles dans un secteur de <strong>25 NM</strong> autour d'une aide radio ou d'un point.</li></ul>
${f(`OCA = OCH + altitude de référence (seuil ou aérodrome)   ·   DA = OCA + marges de l'exploitant`)}
<h2>Approche directe et manœuvre à vue</h2>
<ul><li>Approche <strong>directe</strong> si l'angle entre la trajectoire finale et l'axe de piste est de <strong>30° au plus</strong> (catégories A et B) ou <strong>15° au plus</strong> (C, D et E) et si la pente de descente le permet.</li>
<li>Sinon, <strong>manœuvre à vue</strong> (circling) : l'approche se termine par une prise de terrain à vue dans une aire protégée qui dépend de la catégorie. Si les références visuelles sont perdues, on commence l'approche interrompue de la procédure initiale par un virage montant vers la piste d'atterrissage, puis on rejoint la trajectoire publiée.</li>
<li>Si l'alignement de descente ILS est perdu en approche, poursuivre en approche LOC seule si elle est publiée et si le temps le permet, sinon remettre les gaz.</li></ul>
${exam(`<ul><li>Départ rectiligne ≤ 15° ; pas de virage avant 394 ft.</li><li>PDG 3,3 %.</li><li>MOC : initial 300 m, intermédiaire 150 m.</li><li>MSA : 1 000 ft dans 25 NM.</li><li>Précision : FAP et DA/DH ; classique : FAF et MDA/MDH.</li></ul>`)}
${quiz(
  q("Une approche classique a une OCH de 420 ft et l'aérodrome est à 350 ft. Quelle est l'OCA ?", "770 ft (OCH + altitude de l'aérodrome, référence des approches classiques dont le seuil n'est pas à plus de 7 ft sous l'altitude de l'aérodrome)."),
  q("Un avion a une Vat de 138 kt. Quelle est sa catégorie ?", "Catégorie C (121 à 140 kt)."),
  q("Quelle marge garantit la MSA ?", "1 000 ft au-dessus de tous les obstacles dans un rayon de 25 NM."),
)}` },
      { id: "attente-altimetrie", title: "Circuits d'attente et calage altimétrique", components: ["static", "adiru"], view: "cockpit",
        keywords: "circuit d'attente hippodrome virage à droite 1 min 1 min 30 14000 ft vitesses 230 240 265 kt Mach 0,83 inclinaison 25° 3°/s entrée parallèle décalée directe secteurs 110° 70° 180° altitude de transition niveau de transition couche de transition QNH QFE 1013,25 calage",
        html: `<h2>Circuit d'attente</h2>
<ul><li>Forme d'hippodrome, virages à <strong>droite</strong> sauf indication contraire, rapprochement vers le point d'attente.</li>
<li>Virages au taux de 3°/s ou à 25° d'inclinaison, la plus faible des deux inclinaisons.</li>
<li>Temps de l'éloignement : <strong>1 min</strong> jusqu'à 14 000 ft inclus, <strong>1 min 30</strong> au-dessus. Avec une distance DME, l'éloignement se termine à la distance limite.</li>
<li>Le chronométrage de l'éloignement commence <strong>à la verticale ou au travers du point</strong>, selon ce qui survient en dernier (à la fin du virage si le travers ne peut être déterminé).</li>
<li>Le pilote corrige le cap et le temps pour compenser le vent et rester dans l'espace protégé.</li>
<li>L'altitude minimale d'attente assure le franchissement des obstacles. Les avions sont empilés à 1 000 ft d'intervalle ; le premier arrivé est au niveau le plus bas.</li>
<li>Si une heure de sortie est donnée, le pilote ajuste son circuit pour quitter le point d'attente à cette heure.</li></ul>
<div class="tw"><table><thead><tr><th>Niveau</th><th>Vitesse maximale (OACI)</th></tr></thead><tbody>
<tr><td>Jusqu'à 14 000 ft inclus</td><td>230 kt (170 kt pour les catégories A et B)</td></tr>
<tr><td>14 000 à 20 000 ft</td><td>240 kt</td></tr>
<tr><td>20 000 à 34 000 ft</td><td>265 kt</td></tr>
<tr><td>Au-dessus de 34 000 ft</td><td>Mach 0,83</td></tr></tbody></table></div>
<h2>Entrées (circuit à droite)</h2>
<p>Les secteurs se repèrent par rapport au cap d'arrivée sur le point, de part et d'autre d'une ligne à 70° de la route de rapprochement, avec ± 5° de tolérance.</p>
<ul><li><strong>Secteur 1, entrée parallèle</strong> (110°) : au point, virage vers l'extérieur sur le cap d'éloignement parallèle pendant le temps prévu, puis virage du côté de l'attente pour rejoindre la route de rapprochement ou le point ; au second passage, virage à droite dans le circuit.</li>
<li><strong>Secteur 2, entrée décalée</strong> (70°) : au point, route à 30° de la route inverse de rapprochement, du côté de l'attente, pendant le temps prévu, puis virage à droite vers la route de rapprochement.</li>
<li><strong>Secteur 3, entrée directe</strong> (180°) : au point, virage à droite directement dans le circuit.</li></ul>
<h2>Calage altimétrique</h2>
<ul><li><strong>Altitude de transition</strong> (TA) : altitude à laquelle ou au-dessous de laquelle la position verticale s'exprime en <strong>altitude</strong> (calage QNH). Publiée dans l'AIP et sur les cartes (pas dans l'ATIS) ; en général pas inférieure à 3 000 ft.</li>
<li><strong>Niveau de transition</strong> (TL) : premier niveau de vol utilisable au-dessus de l'altitude de transition ; fixé par l'ATC selon le QNH et annoncé (ATIS, autorisation d'approche).</li>
<li><strong>Couche de transition</strong> : entre TA et TL. En montée, on passe au calage standard (1013,25 hPa) à la TA et l'on parle en niveaux ; en descente, au QNH au passage du TL et l'on parle en altitudes.</li>
<li>Le QNH est donné dans l'autorisation de roulage, l'autorisation d'approche et l'entrée dans le circuit ; il est arrondi à l'hectopascal entier <strong>inférieur</strong>.</li>
<li>Une fois autorisé à l'approche et la descente commencée, le pilote peut afficher le QNH au-dessus du TL, sauf si un niveau de vol au-dessus de la TA est prévu.</li>
<li>QFE : pression au niveau de l'aérodrome (hauteur au sol), utilisé dans certains pays.</li></ul>
${exam(`<ul><li>1 min ≤ 14 000 ft, 1 min 30 au-dessus.</li><li>230 / 240 / 265 kt / M0,83.</li><li>Parallèle 110°, décalée 70° (30°), directe 180°.</li><li>Montée : 1013 à la TA ; descente : QNH au TL.</li></ul>`)}
${quiz(
  q("À quel moment commence le chronométrage de l'éloignement dans un circuit d'attente ?", "À la verticale ou au travers du point d'attente, selon ce qui survient en dernier."),
  q("En montée, quand passe-t-on du QNH au calage standard ?", "À l'altitude de transition."),
  q("Quel angle fait la route d'une entrée décalée avec la route inverse de rapprochement ?", "30°, du côté de l'attente."),
)}` },
    ] },
    { id: "ats", title: "Services de la circulation aérienne", topics: [
      { id: "espaces", title: "Espaces aériens, services ATS et phases d'urgence", view: "overview", parts: ["fuselage"],
        keywords: "annexe 11 classes d'espace A B C D E F G séparation information de trafic service consultatif contrôle d'aérodrome d'approche régional FIS alerte CTR 5 NM CTA TMA FIR UIR ATIS INCERFA ALERFA DETRESFA 30 min 5 min",
        html: `<h2>Les services ATS</h2>
<ul><li><strong>Contrôle de la circulation aérienne</strong> : prévenir les collisions entre aéronefs, et sur l'aire de manœuvre avec les obstacles, accélérer et ordonner la circulation. Assuré par le contrôle d'<strong>aérodrome</strong> (tour), d'<strong>approche</strong> et <strong>régional</strong> (en route).</li>
<li><strong>Information de vol</strong> (FIS) : avis et renseignements utiles (météo, état des installations, trafic).</li>
<li><strong>Alerte</strong> : prévenir les organismes de recherche et sauvetage et les assister.</li>
<li><strong>Consultatif</strong> : en espace F, il propose des séparations aux IFR ; il ne délivre pas d'autorisations mais des avis (« advise », « suggest »).</li></ul>
<p>La tour contrôle aussi les personnes et véhicules sur l'aire de manœuvre. L'aire de mouvement comprend l'aire de manœuvre (pistes et voies de circulation) et les aires de trafic. Une piste est « dégagée » quand l'avion entier a franchi le point d'attente correspondant.</p>
<h2>Classes d'espace</h2>
<div class="tw"><table><thead><tr><th>Classe</th><th>Vols admis</th><th>Séparation</th><th>Autorisation, radio</th></tr></thead><tbody>
<tr><td>A</td><td>IFR seulement</td><td>Tous séparés</td><td>Autorisation, contact radio permanent</td></tr>
<tr><td>B</td><td>IFR et VFR</td><td>Tous séparés de tous</td><td>Autorisation, radio pour tous</td></tr>
<tr><td>C</td><td>IFR et VFR</td><td>IFR séparés des IFR et VFR ; VFR séparés des IFR, information sur les autres VFR</td><td>Autorisation, radio pour tous</td></tr>
<tr><td>D</td><td>IFR et VFR</td><td>IFR séparés des IFR ; information de trafic pour le reste</td><td>Autorisation, radio pour tous</td></tr>
<tr><td>E</td><td>IFR et VFR</td><td>IFR séparés des IFR ; information autant que possible</td><td>Autorisation et radio pour les IFR seulement</td></tr>
<tr><td>F</td><td>IFR et VFR</td><td>Service consultatif pour les IFR participants</td><td>Pas d'autorisation</td></tr>
<tr><td>G</td><td>IFR et VFR</td><td>Aucune ; information de vol</td><td>Pas d'autorisation (radio exigée pour les IFR selon SERA)</td></tr></tbody></table></div>
<h2>Structures</h2>
<ul><li><strong>FIR/UIR</strong> : régions d'information de vol (inférieure et supérieure).</li>
<li><strong>CTA</strong> (région de contrôle) et <strong>TMA</strong> (région de contrôle terminale) : limite inférieure d'au moins 200 m (700 ft) au-dessus du sol.</li>
<li><strong>CTR</strong> (zone de contrôle) : part du sol ; s'étend latéralement à au moins <strong>5 NM</strong> du centre de l'aérodrome dans les directions d'approche.</li>
<li><strong>ATIS</strong> : diffusion automatique d'informations (piste en service, type d'approche, vent, visibilité, temps présent, nuages, température, QNH, informations essentielles), identifiée par une lettre, de préférence sur une fréquence VHF propre (ou VOR).</li>
<li>Avant le roulage, l'avion reçoit dans l'ordre : piste, vent, QNH, température (turbomachines), visibilité ou RVR, heure.</li></ul>
<h2>Phases d'urgence (service d'alerte)</h2>
<div class="tw"><table><tbody>
<tr><td><strong>INCERFA</strong> (incertitude)</td><td>Aucune communication dans les <strong>30 min</strong> suivant l'heure prévue, ou aéronef non arrivé 30 min après l'heure estimée</td></tr>
<tr><td><strong>ALERFA</strong> (alerte)</td><td>Échec des recherches de la phase d'incertitude ; aéronef autorisé à atterrir qui ne l'a pas fait dans les <strong>5 min</strong> suivant l'heure prévue sans contact rétabli ; capacité d'exploitation compromise ; intervention illicite</td></tr>
<tr><td><strong>DETRESFA</strong> (détresse)</td><td>Échec des recherches de la phase d'alerte ; carburant présumé épuisé ; atterrissage forcé probable ou effectué</td></tr></tbody></table></div>
${exam(`<ul><li>A : IFR seuls ; B : tous séparés ; C : IFR séparés de tous ; D : IFR/IFR ; E : VFR sans autorisation.</li><li>CTR ≥ 5 NM ; CTA plancher ≥ 700 ft.</li><li>INCERFA 30 min ; ALERFA 5 min après l'heure d'atterrissage prévue.</li></ul>`)}
${quiz(
  q("En classe D, un IFR est-il séparé d'un VFR ?", "Non : en classe D, les IFR ne sont séparés que des IFR ; ils reçoivent une information de trafic sur les VFR."),
  q("Un avion autorisé à atterrir ne s'est pas posé 5 min après l'heure prévue et ne répond plus. Quelle phase est déclenchée ?", "La phase d'alerte (ALERFA)."),
  q("Un VFR a-t-il besoin d'une autorisation pour traverser un espace de classe E ?", "Non : en classe E, seuls les IFR sont contrôlés."),
)}` },
      { id: "separation", title: "Séparations, turbulence de sillage et procédures ATC (Doc 4444)", overlays: ["vortex"], view: "wake",
        keywords: "Doc 4444 séparation verticale 1000 ft RVSM FL290 FL410 2000 ft séparation horizontale longitudinale latérale radar 5 NM 3 NM technique du nombre de Mach catégories de sillage H M L J 136 000 kg 7 000 kg minima 4 5 6 NM 2 min 3 min guidage radar cap contrôle de vitesse 4 NM collationnement compte rendu de position vidange carburant",
        html: `<h2>Séparations</h2>
<ul><li><strong>Verticale</strong> : 1 000 ft jusqu'au FL290 ; de FL290 à FL410, 1 000 ft entre avions agréés <strong>RVSM</strong> (sinon 2 000 ft) ; 2 000 ft au-dessus du FL410.</li>
<li><strong>Horizontale longitudinale</strong> : intervalle en temps ou en distance sur la même route ; avec la <strong>technique du nombre de Mach</strong>, le pilote tient le Mach vrai autorisé et demande l'accord de l'ATC avant toute modification ; un changement temporaire imposé (turbulence) est signalé au plus tôt.</li>
<li><strong>Latérale</strong> : routes différentes ou zones géographiques distinctes ; par exemple au moins 15° d'écart et 15 NM d'un VOR, 30° et 15 NM d'un NDB.</li>
<li><strong>Radar</strong> : en général 5 NM, réductible à 3 NM en approche, voire 2,5 NM en finale selon les conditions.</li></ul>
<h2>Turbulence de sillage</h2>
<div class="tw"><table><thead><tr><th>Catégorie OACI</th><th>Masse maximale au décollage</th></tr></thead><tbody>
<tr><td>Super (J)</td><td>A380 (désigné spécifiquement)</td></tr>
<tr><td>Lourd (H)</td><td>≥ 136 000 kg</td></tr>
<tr><td>Moyen (M)</td><td>Entre 7 000 et 136 000 kg</td></tr>
<tr><td>Léger (L)</td><td>≤ 7 000 kg</td></tr></tbody></table></div>
<div class="tw"><table><thead><tr><th>Précédent → suivant</th><th>Minimum radar</th></tr></thead><tbody>
<tr><td>H → H</td><td>4 NM</td></tr><tr><td>H → M</td><td>5 NM</td></tr><tr><td>H → L</td><td>6 NM</td></tr><tr><td>M → L</td><td>5 NM</td></tr>
<tr><td>J → H / M / L</td><td>5 / 7 / 8 NM</td></tr></tbody></table></div>
<p>J → H valait 6 NM avant l'amendement de 2020 du Doc 4444. Départs (sans radar) : 2 min derrière un avion lourd pour un avion moyen ou léger partant de la même piste ; 3 min s'il part d'une intersection plus loin sur la piste. En Europe, le système <strong>RECAT-EU</strong> affine ces catégories (6 catégories de A à F).</p>
<h2>Procédures du contrôle</h2>
<ul><li><strong>Guidage radar</strong> : par des <strong>caps</strong> (l'ATC corrige du vent), pas des routes. Pendant le guidage d'un IFR, l'ATC assure le franchissement des obstacles. Fin : « reprenez votre navigation », avec la position.</li>
<li>Interception du localizer : angle ≤ 30° pour des approches parallèles indépendantes ; ≤ 45° sinon (en pratique 30° recherché).</li>
<li><strong>Contrôle de vitesse</strong> : pas d'ajustement imposé après <strong>4 NM</strong> du seuil en finale.</li>
<li>Niveau de transition communiqué avant le début de l'approche initiale.</li>
<li>Identification radar : code transpondeur particulier, IDENT, ou changement de cap d'au moins 30°.</li>
<li><strong>Collationnement</strong> obligatoire : autorisations de route, autorisations d'entrer, d'atterrir, de décoller, de traverser, d'attendre avant ou de remonter une piste, piste en service, calages altimétriques, codes SSR, niveaux, caps et vitesses, niveaux de transition.</li>
<li>Compte rendu de position : identification, position, heure, niveau, point suivant et heure, point significatif suivant (ni cap ni TAS).</li>
<li><strong>Vidange de carburant</strong> en espace contrôlé : prévenir l'ATC, qui coordonne la route (loin des villes, si possible au-dessus de l'eau), le niveau (pas moins de 6 000 ft) et la durée.</li>
<li>Après la diffusion d'une descente d'urgence d'un autre avion : poursuivre selon l'autorisation en vigueur et écouter les instructions.</li>
<li>Le commandant peut refuser une piste proposée pour des raisons de bruit s'il la juge dangereuse.</li></ul>
${a350(`<p>Masse maximale au décollage d'environ 280 t : catégorie OACI « lourd » (H) ; en RECAT-EU, catégorie B (« Upper Heavy »).</p>`)}
${exam(`<ul><li>H ≥ 136 t ; L ≤ 7 t.</li><li>H→M 5 NM, H→L 6 NM, H→H 4 NM.</li><li>Pas de contrôle de vitesse à moins de 4 NM.</li><li>Guidage = caps ; obstacles à la charge de l'ATC pendant le guidage.</li></ul>`)}
${quiz(
  q("Un A320 (catégorie M) suit un A350 en approche. Quel est l'espacement radar minimal ?", "5 NM (H → M)."),
  q("L'ATC demande de réduire la vitesse à 3 NM du seuil. Est-ce conforme ?", "Non : aucun ajustement de vitesse ne doit être imposé à moins de 4 NM du seuil en finale."),
  q("Qui assure le franchissement des obstacles pendant un guidage radar IFR ?", "Le contrôleur."),
)}` },
    ] },
    { id: "aerodromes", title: "Information aéronautique et aérodromes", topics: [
      { id: "ais", title: "Information aéronautique : AIP, NOTAM, AIRAC", parts: ["cockpit"], view: "cockpit",
        keywords: "annexe 15 AIS AIP GEN ENR AD amendement supplément AIRAC 28 jours 42 jours NOTAM 3 mois liste récapitulative SNOWTAM GRF RWYCC ASHTAM AIC PIB aire de mouvement aire de manœuvre",
        html: `<h2>Le service d'information aéronautique (AIS)</h2>
<p>Il fournit les données et informations aéronautiques nécessaires à la sécurité, la régularité et l'efficacité de la navigation aérienne. Chaque État est responsable de l'information qu'il publie.</p>
<h2>Les produits</h2>
<div class="tw"><table><tbody>
<tr><td><strong>AIP</strong></td><td>Publication d'information aéronautique, à caractère durable. Trois parties : <strong>GEN</strong> (généralités, réglementation, <strong>différences avec l'OACI</strong>, unités, redevances), <strong>ENR</strong> (en route : espaces, routes, zones réglementées, aides radio), <strong>AD</strong> (aérodromes)</td></tr>
<tr><td><strong>Amendement d'AIP</strong></td><td>Changements permanents</td></tr>
<tr><td><strong>Supplément d'AIP</strong> (SUP)</td><td>Changements temporaires de longue durée (3 mois ou plus) ou de courte durée avec beaucoup de texte ou de graphiques</td></tr>
<tr><td><strong>NOTAM</strong></td><td>Avis diffusé par télécommunication (réseau fixe AFS) : établissement, état ou modification d'une installation, d'un service, d'une procédure ou d'un danger, dont la connaissance à temps est essentielle. Temporaire ; au-delà de 3 mois, un supplément d'AIP le remplace. En anglais pour la diffusion internationale</td></tr>
<tr><td><strong>AIC</strong></td><td>Circulaire d'information : informations qui ne justifient ni NOTAM ni AIP (explications, prévisions de changements). Numérotation annuelle consécutive ; liste des AIC en vigueur au moins une fois par an</td></tr>
<tr><td><strong>PIB</strong></td><td>Bulletin d'information prévol : NOTAM et informations utiles pour le vol, préparés avant le départ</td></tr></tbody></table></div>
<ul><li>Une <strong>liste récapitulative des NOTAM</strong> en vigueur est diffusée au moins une fois par mois.</li>
<li><strong>AIRAC</strong> : les changements importants (espaces, procédures, fréquences…) prennent effet à des dates communes, tous les <strong>28 jours</strong>. Ils sont diffusés au moins <strong>42 jours</strong> à l'avance (56 jours recommandés pour les changements majeurs).</li></ul>
<h2>NOTAM particuliers</h2>
<ul><li><strong>SNOWTAM</strong> : état des pistes (neige, glace, neige fondante, eau, givre) au format GRF depuis novembre 2021 : code d'état de piste (<strong>RWYCC</strong>, de 6 à 0) par tiers de piste, type, épaisseur et couverture des contaminants. Validité maximale 8 h. Les anciennes fiches qui associent un coefficient de frottement mesuré à une « efficacité de freinage » décrivent l'ancien format, aujourd'hui remplacé.</li>
<li><strong>ASHTAM</strong> : activité volcanique : nom du volcan, date et heure (UTC) de l'éruption, code couleur, étendue du nuage de cendres, niveaux, routes et FIR concernés.</li>
<li>Doivent être signalés à l'AIS : présence de faune dangereuse, panne de l'alimentation électrique secondaire de l'aérodrome, changements des aides et des feux, etc.</li></ul>
${exam(`<ul><li>AIP GEN : différences avec l'OACI.</li><li>Amendement = permanent ; SUP = temporaire ≥ 3 mois ; NOTAM = temporaire.</li><li>AIRAC : 28 jours, diffusion ≥ 42 jours avant.</li><li>Liste récapitulative des NOTAM : mensuelle.</li></ul>`)}
${quiz(
  q("Une piste sera fermée pendant 5 mois pour travaux. Quel support d'information sera utilisé ?", "Un supplément d'AIP (changement temporaire de 3 mois ou plus), éventuellement annoncé par un NOTAM déclencheur."),
  q("Dans quelle partie de l'AIP trouve-t-on les différences d'un État avec les normes OACI ?", "Dans la partie GEN."),
)}` },
      { id: "aerodromes-infra", title: "Aérodromes : caractéristiques, balisage et lutte contre l'incendie", parts: ["main-gear-*", "nose-gear"], layers: ["feux"], view: "gear",
        keywords: "annexe 14 code de référence chiffre lettre envergure distance de référence ACN PCN ACR PCR TORA TODA ASDA LDA prolongement d'arrêt prolongement dégagé bande RESA seuil décalé marques point d'attente A B panneaux obligatoires rouges feux de bord de piste blancs jaunes axe rouge vert bleu rampe d'approche 900 m 420 m PAPI SSLIA catégorie temps d'intervention 3 min",
        html: `<h2>Code de référence d'aérodrome</h2>
<div class="tw"><table><thead><tr><th>Chiffre</th><th>Distance de référence de l'avion</th><th>Lettre</th><th>Envergure</th></tr></thead><tbody>
<tr><td>1</td><td>&lt; 800 m</td><td>A</td><td>&lt; 15 m</td></tr>
<tr><td>2</td><td>800 à 1 200 m</td><td>B</td><td>15 à 24 m</td></tr>
<tr><td>3</td><td>1 200 à 1 800 m</td><td>C</td><td>24 à 36 m</td></tr>
<tr><td>4</td><td>≥ 1 800 m</td><td>D</td><td>36 à 52 m</td></tr>
<tr><td></td><td></td><td>E</td><td>52 à 65 m</td></tr>
<tr><td></td><td></td><td>F</td><td>65 à 80 m</td></tr></tbody></table></div>
<p>La lettre dépendait autrefois aussi de la largeur hors tout du train principal ; elle ne dépend plus que de l'envergure.</p>
<h2>Résistance des chaussées</h2>
<ul><li>Méthode <strong>ACR-PCR</strong> (qui remplace ACN-PCN depuis fin 2024) pour les avions de plus de 5 700 kg : l'avion peut utiliser la chaussée sans restriction si son <strong>ACR ≤ PCR</strong>. Le PCR est publié avec le type de chaussée (R rigide, F souple), la résistance du sol support (A à D), la pression maximale des pneus (W à Z) et la méthode d'évaluation (T technique, U expérience).</li>
<li>Pour 5 700 kg ou moins : masse maximale admissible et pression maximale des pneus.</li></ul>
<h2>Distances déclarées et aires</h2>
<ul><li><strong>TORA</strong> : longueur de piste utilisable au décollage. <strong>TODA</strong> = TORA + prolongement dégagé (clearway). <strong>ASDA</strong> = TORA + prolongement d'arrêt (stopway). <strong>LDA</strong> : longueur utilisable à l'atterrissage, réduite par un seuil décalé.</li>
<li><strong>Prolongement d'arrêt</strong> : même largeur que la piste, capable de supporter l'avion lors d'un décollage interrompu.</li>
<li><strong>Prolongement dégagé</strong> : aire rectangulaire au-dessus de laquelle l'avion peut effectuer une partie de sa montée initiale.</li>
<li><strong>Bande de piste</strong> : englobe la piste et le prolongement d'arrêt ; réduit les dommages en cas de sortie de piste et protège les avions qui la survolent.</li>
<li><strong>RESA</strong> (aire de sécurité d'extrémité de piste) : au-delà de la bande, au moins 90 m (240 m recommandés pour les codes 3 et 4), contre les atterrissages trop courts et les sorties en bout de piste.</li>
<li><strong>Voies de sortie rapide</strong> : réduisent le temps d'occupation de piste (sortie jusqu'à 50–60 kt selon la conception).</li>
<li>Les voies de circulation sont élargies dans les virages pour que, le poste de pilotage restant sur l'axe, les roues extérieures gardent une marge suffisante avec le bord. Les balises de bord et objets proches des pistes sont <strong>frangibles</strong> et de hauteur limitée (hélices, nacelles).</li></ul>
<h2>Marques et panneaux</h2>
<ul><li>Marques de piste : blanches ; de voie de circulation : jaunes.</li>
<li><strong>Point d'attente avant piste</strong> : schéma A (deux lignes continues et deux discontinues jaunes ; on s'arrête du côté des lignes continues) ; schéma B (« échelle ») pour les points d'attente ILS / CAT II–III. Point d'attente intermédiaire : une ligne discontinue.</li>
<li>Panneaux <strong>d'instruction obligatoire</strong> : inscription blanche sur fond <strong>rouge</strong> (désignation de piste, point d'attente CAT I/II/III, point d'attente sur route, entrée interdite). Panneaux d'information : emplacement en jaune sur fond noir, direction et destination en noir sur fond jaune.</li>
<li>Zone pavée de plus de 60 m avant un seuil, impropre à la circulation : chevrons jaunes. Accotements non porteurs : paire de lignes continues de la couleur de l'axe. Véhicules de service : jaunes.</li></ul>
<h2>Feux</h2>
<div class="tw"><table><tbody>
<tr><td>Rampe d'approche de précision</td><td>Ligne de feux dans le prolongement de l'axe sur <strong>900 m</strong>, barre transversale à 300 m ; en CAT II/III, barrettes latérales rouges dans les 300 derniers mètres</td></tr>
<tr><td>Rampe simple</td><td>Au moins <strong>420 m</strong>, barre transversale à 300 m</td></tr>
<tr><td>Seuil</td><td>Vert ; extrémité de piste : rouge</td></tr>
<tr><td>Bord de piste</td><td>Blanc ; jaune sur les 600 derniers mètres (ou le dernier tiers) des pistes aux instruments</td></tr>
<tr><td>Axe de piste</td><td>Blanc ; alternance rouge et blanc de 900 à 300 m de l'extrémité ; rouge sur les 300 derniers mètres</td></tr>
<tr><td>Voies de circulation</td><td>Axe vert, bords bleus</td></tr>
<tr><td>PAPI</td><td>4 feux : 2 blancs et 2 rouges = sur le plan ; 3 blancs = un peu haut ; 4 blancs = trop haut ; 3 rouges = un peu bas ; 4 rouges = trop bas</td></tr></tbody></table></div>
<p>Phare d'aérodrome si l'aérodrome est utilisé de nuit. Les feux peuvent être éteints mais doivent être rallumés au moins 1 h avant l'arrivée prévue d'un aéronef. Indicateur de vent visible en vol et depuis l'aire de mouvement.</p>
<h2>Sauvetage et lutte contre l'incendie (SSLIA)</h2>
<ul><li>Niveau de protection (catégorie 1 à 10) déterminé par la <strong>longueur hors tout</strong> et la <strong>largeur maximale du fuselage</strong> des avions qui utilisent l'aérodrome.</li>
<li><strong>Temps d'intervention</strong> : entre l'appel initial et l'arrivée du premier véhicule en position d'appliquer la mousse ; objectif 2 min, au plus <strong>3 min</strong> jusqu'à chaque extrémité de piste.</li>
<li>Avitaillement avec passagers à bord ou en cours d'embarquement : matériel au sol placé de façon à laisser libres suffisamment d'issues pour une évacuation rapide.</li></ul>
${a350(`<p>Envergure de 64,75 m : <strong>lettre de code E</strong> (juste sous la limite de 65 m). Longueur d'environ 66,8 m et fuselage de moins de 7 m de large : <strong>catégorie SSLIA 9</strong>.</p>`)}
${exam(`<ul><li>Lettre de code = envergure.</li><li>ACR ≤ PCR.</li><li>TODA = TORA + clearway ; ASDA = TORA + stopway.</li><li>Rampe de précision 900 m, simple 420 m.</li><li>Panneau obligatoire rouge ; bord de piste jaune sur les 600 derniers m ; axe rouge sur les 300 derniers m.</li><li>SSLIA : longueur et largeur ; 3 min.</li></ul>`)}
${quiz(
  q("Une piste a une TORA de 3 000 m, un prolongement d'arrêt de 200 m et un prolongement dégagé de 400 m. Quelles sont l'ASDA et la TODA ?", "ASDA = 3 200 m ; TODA = 3 400 m."),
  q("Vous voyez 3 feux blancs et 1 rouge au PAPI. Que faire ?", "Vous êtes légèrement au-dessus du plan : augmenter légèrement le taux de descente pour revenir à 2 blancs et 2 rouges."),
  q("En roulant, les feux d'axe de piste deviennent rouges. Qu'est-ce que cela indique ?", "Il reste moins de 300 m de piste."),
)}` },
    ] },
    { id: "autres", title: "Facilitation, sûreté, recherche et sauvetage, enquêtes", topics: [
      { id: "surete-facilitation", title: "Facilitation (annexe 9) et sûreté (annexe 17)", parts: ["doors", "cockpit", "cargo-doors"], view: "side",
        keywords: "annexe 9 facilitation déclaration générale certificat de membre d'équipage manifeste lettre de transport aérien passeport personne non admissible désinsectisation annexe 17 sûreté programme de sûreté d'exploitant contrôle de sûreté inspection filtrage porte du poste de pilotage armes passager sous escorte judiciaire agent armé intervention illicite 7500 500 ft 1000 ft poste isolé 100 m",
        html: `<h2>Facilitation (annexe 9)</h2>
<p>Objectif : accélérer les formalités (douane, immigration, santé) tout en respectant les lois des États.</p>
<ul><li><strong>Déclaration générale</strong> : peut être exigée par un État ; elle comporte notamment l'itinéraire et une déclaration de santé. Elle est signée par le <strong>commandant</strong> ou un agent autorisé.</li>
<li><strong>Certificat de membre d'équipage</strong> (CMC) : carte d'identification lisible à la machine, qui facilite l'entrée et la sortie des équipages ; la licence atteste, elle, la qualification professionnelle.</li>
<li><strong>Manifeste de fret</strong> et <strong>lettre de transport aérien</strong> (document qui accompagne chaque envoi de fret) : sous la responsabilité de l'exploitant ou de son agent.</li>
<li>Un passeport distinct est délivré à chaque personne, quel que soit son âge.</li>
<li>Personne <strong>non admissible</strong> : l'exploitant la ramène, en principe à son point d'embarquement ; l'État lui indique les raisons.</li>
<li>Désinsectisation selon les méthodes recommandées par l'OMS.</li></ul>
<h2>Sûreté (annexe 17)</h2>
<ul><li>Chaque État établit un <strong>programme national de sûreté</strong> ; chaque exploitant de transport commercial établit, applique et tient à jour un <strong>programme de sûreté d'exploitant écrit</strong> conforme à celui de l'État.</li>
<li><strong>Contrôle de sûreté</strong> : ensemble de moyens pour <strong>empêcher l'introduction</strong> d'armes, d'explosifs ou d'articles dangereux. <strong>Inspection-filtrage</strong> : moyens techniques (rayons X, détecteurs) pour les <strong>détecter</strong>. <strong>Vérification de sûreté de l'aéronef</strong> : fouille de la cabine et des soutes accessibles.</li>
<li>Bagages de soute : pas de transport des bagages d'un passager qui n'est pas à bord, sauf s'ils ont fait l'objet de contrôles adaptés (rapprochement passagers-bagages).</li>
<li><strong>Porte du poste de pilotage</strong> renforcée, verrouillable et déverrouillable depuis chaque siège pilote ; fermée et verrouillée de la fermeture des portes extérieures à leur ouverture, sauf pour les personnes autorisées.</li>
<li><strong>Armes</strong> : en cabine, seulement pour des agents autorisés (l'État informe le commandant du nombre de personnes armées et de leurs sièges) ; sinon, en soute, <strong>déchargées</strong> et inaccessibles pendant le vol.</li>
<li>Personne sous contrainte judiciaire ou administrative : l'exploitant et le commandant en sont informés.</li>
<li>Aéronef ayant subi une intervention illicite au sol : <strong>poste de stationnement isolé</strong> à au moins <strong>100 m</strong> des autres postes, bâtiments et zones publiques.</li></ul>
<h2>Intervention illicite en vol</h2>
<ul><li>Afficher 7500 si possible ; informer l'ATC de toute circonstance significative.</li>
<li>Objectif du commandant : atterrir dès que possible à l'aérodrome approprié le plus proche ou à un aérodrome désigné par l'autorité.</li>
<li>S'il doit quitter sa route ou son niveau sans contact radio : diffuser des avertissements sur la fréquence VHF en usage ou 121,5 MHz, appliquer les procédures régionales (Doc 7030) ; à défaut, voler à un niveau décalé de <strong>500 ft</strong> des niveaux IFR là où la séparation verticale est de 1 000 ft, de <strong>1 000 ft</strong> là où elle est de 2 000 ft.</li></ul>
${exam(`<ul><li>Déclaration générale signée par le commandant.</li><li>Contrôle de sûreté = empêcher ; inspection-filtrage = détecter.</li><li>Poste isolé ≥ 100 m.</li><li>Décalage 500 ft (RVSM) / 1 000 ft.</li><li>Armes en soute déchargées.</li></ul>`)}
${quiz(
  q("Un avion détourné doit quitter son niveau sans contact radio, dans un espace où la séparation verticale est de 1 000 ft. À quel niveau doit-il voler, à défaut de procédure régionale ?", "À un niveau décalé de 500 ft des niveaux IFR normalement utilisés."),
  q("Qui doit être informé de la présence d'agents armés à bord ?", "Le commandant de bord, avec leur nombre et leurs sièges."),
)}` },
      { id: "sar-enquetes", title: "Recherche et sauvetage (annexe 12) et enquêtes (annexe 13)", components: ["elt", "fdr", "cvr"], view: "side",
        keywords: "annexe 12 recherche et sauvetage RCC centre de coordination région SRR interception d'un message de détresse signaux sol-air V X N Y balise ELT 406 MHz 121,5 annexe 13 accident incident grave incident définition État d'occurrence d'immatriculation de l'exploitant de conception de construction rapport préliminaire 30 jours rapport final 12 mois 996/2010 376/2014 72 h",
        html: `<h2>Recherche et sauvetage (annexe 12)</h2>
<ul><li>Chaque État assure le service dans des <strong>régions de recherche et de sauvetage</strong> (SRR), y compris en haute mer selon des accords régionaux.</li>
<li>Le <strong>RCC</strong> (centre de coordination de sauvetage) organise le service et coordonne les opérations dans sa région ; il peut s'appuyer sur des centres secondaires.</li>
<li>Commandant qui intercepte un message de détresse : <strong>accuser réception</strong>, <strong>noter la position</strong> de l'aéronef en détresse, relever si possible un relèvement, informer l'organisme ATS ou le RCC, puis, à sa discrétion, se diriger vers la position.</li>
<li>Le premier aéronef arrivé sur les lieux, s'il n'est pas un aéronef SAR, prend la direction des activités sur place des aéronefs suivants jusqu'à l'arrivée des moyens spécialisés.</li>
<li>Balise de détresse <strong>ELT</strong> : émission sur 406 MHz (détectée par satellite, avec identification) et 121,5 MHz (radioralliement).</li></ul>
<div class="tw"><table><thead><tr><th>Signal sol-air (survivants)</th><th>Signification</th></tr></thead><tbody>
<tr><td>V</td><td>Besoin d'assistance</td></tr><tr><td>X</td><td>Besoin d'assistance médicale</td></tr>
<tr><td>N</td><td>Non</td></tr><tr><td>Y</td><td>Oui</td></tr><tr><td>↑</td><td>Nous partons dans cette direction</td></tr></tbody></table></div>
<p>Message compris par l'aéronef : de jour, balancement des ailes ; de nuit, allumage et extinction deux fois des phares ou des feux de navigation.</p>
<h2>Enquêtes (annexe 13)</h2>
<p>Le <strong>seul objectif</strong> est la prévention des accidents et incidents, pas la détermination des fautes ou des responsabilités.</p>
<div class="tw"><table><tbody>
<tr><td><strong>Accident</strong></td><td>Entre l'embarquement et le débarquement : une personne est <strong>mortellement ou grièvement blessée</strong> (du fait de l'aéronef ou du souffle des réacteurs, hors causes naturelles ou passagers clandestins) ; l'aéronef subit des <strong>dommages ou une rupture structurelle</strong> qui altèrent ses caractéristiques et nécessitent une réparation importante (sauf panne ou dommage limité à un moteur, aux hélices, aux saumons d'aile, aux antennes, aux pneus, aux freins…) ; ou l'aéronef a <strong>disparu</strong> ou est inaccessible</td></tr>
<tr><td><strong>Incident grave</strong></td><td>Circonstances indiquant qu'un accident a failli se produire : quasi-collision, impact sans perte de contrôle évité de justesse, décollage interrompu sur une piste fermée ou occupée, incendie, incapacité d'un pilote, carburant nécessitant une déclaration de détresse, incursion sur piste à risque élevé…</td></tr>
<tr><td><strong>Incident</strong></td><td>Autre événement lié à l'exploitation qui compromet ou pourrait compromettre la sécurité</td></tr></tbody></table></div>
<ul><li>L'<strong>État d'occurrence</strong> ouvre et conduit l'enquête (il peut la déléguer). Si le lieu n'est sur le territoire d'aucun État, c'est l'<strong>État d'immatriculation</strong>.</li>
<li>Les États d'immatriculation, de l'exploitant, de conception et de construction peuvent désigner un représentant accrédité.</li>
<li><strong>Rapport préliminaire</strong> dans les 30 jours ; <strong>rapport final</strong> rendu public dès que possible, si possible dans les 12 mois, sinon déclaration intermédiaire à chaque anniversaire. Il est adressé aux États concernés (et à l'OACI pour les avions de plus de 5 700 kg).</li>
<li>Les enregistreurs de vol et les preuves sont préservés ; le commandant veille à ne pas effacer les enregistrements.</li>
<li>Dans l'UE : règlement 996/2010 (enquêtes de sécurité, aéronefs militaires exclus) ; règlement 376/2014 : compte rendu obligatoire des événements dans les <strong>72 h</strong>, protection du déclarant, culture juste.</li></ul>
${exam(`<ul><li>Intercepter une détresse : accuser réception, noter la position.</li><li>V assistance, X médical, N non, Y oui.</li><li>Enquête : État d'occurrence (sinon État d'immatriculation) ; objectif prévention.</li><li>Rapport préliminaire 30 jours ; final 12 mois.</li></ul>`)}
${quiz(
  q("Un mécanicien est grièvement blessé par une hélice après l'embarquement des passagers. Accident ou incident ?", "Un accident : une personne est grièvement blessée par l'aéronef entre l'embarquement et le débarquement."),
  q("Un avion se pose à destination avec moins que la réserve finale après avoir déclaré une détresse carburant. Comment est classé l'événement ?", "En incident grave."),
  q("Qui conduit l'enquête sur un accident survenu en haute mer ?", "L'État d'immatriculation."),
)}` },
    ] },
  ],
};
