// 031 — Masse et centrage
import { exam, a350, f, q, quiz } from "./_h.js";
export default {
  code: "031", id: "masse", name: "Masse et centrage",
  chapters: [
    { id: "masses", title: "Masses", topics: [
      { id: "definitions", title: "Masses limites et structurales", parts: ["wing-*", "main-gear-*", "fuselage"], layers: ["carburant"], view: "overview",
        keywords: "MTOM MLM MZFM MRM DOM BEM TOM ZFM charge marchande charge utile masse opérationnelle masse limitée performances",
        html: `<h2>Définitions</h2>
<div class="tw"><table><tbody>
<tr><td><strong>Masse de base à vide</strong> (BEM)</td><td>Avion avec équipements fixes, fluides non consommables, carburant inutilisable, huile ; obtenue par pesée</td></tr>
<tr><td><strong>Masse de base</strong> (DOM)</td><td>BEM + équipage et ses bagages + armement commercial (repas, eau potable, équipements de cabine) : tout sauf le carburant utilisable et la charge marchande</td></tr>
<tr><td><strong>Charge marchande</strong> (traffic load)</td><td>Passagers, bagages, fret, courrier (y compris les charges non commerciales)</td></tr>
<tr><td><strong>Masse sans carburant</strong> (ZFM)</td><td>DOM + charge marchande</td></tr>
<tr><td><strong>Masse opérationnelle</strong> (OM)</td><td>DOM + carburant au décollage</td></tr>
<tr><td><strong>Masse au décollage</strong> (TOM)</td><td>ZFM + carburant au décollage (= OM + charge marchande)</td></tr>
<tr><td><strong>Masse à l'atterrissage</strong> (LM)</td><td>TOM − carburant d'étape</td></tr>
<tr><td><strong>Masse au roulage</strong> (ramp/taxi)</td><td>TOM + carburant de roulage</td></tr></tbody></table></div>
<h2>Limites structurales</h2>
<ul><li><strong>MZFM</strong> : sans carburant dans l'aile, rien ne compense la portance qui fléchit la voilure : le moment de flexion à l'emplanture est maximal. Toute masse au-delà doit être du carburant (d'aile).</li>
<li><strong>MTOM</strong> : structure (charges en vol et au roulement) ; elle peut être réduite par les performances (piste, montée, obstacles, pneus, freins) : la plus faible est la <strong>masse réglementaire au décollage</strong>.</li>
<li><strong>MLM</strong> : résistance du train et de la structure à l'impact (vitesse verticale de certification au toucher) ; peut aussi être limitée par la performance à l'atterrissage.</li>
<li><strong>MRM / MTW</strong> (masse maximale au roulage) : résistance au sol, un peu supérieure à la MTOM.</li></ul>
${f("TOM max = min( MTOM réglementaire ; MZFM + carburant décollage ; MLM + carburant d'étape )")}
${f("Charge marchande max = TOM max − DOM − carburant décollage")}
<h2>Exemple</h2>
<p>MTOM 280 t, MLM 207 t, MZFM 195 t, DOM 140 t, carburant au décollage 80 t, étape 70 t.</p>
<ul><li>Par la MZFM : 195 − 140 = <strong>55 t</strong>.</li>
<li>Par la MTOM : 280 − 80 − 140 = 60 t.</li>
<li>Par la MLM : TOM ≤ 207 + 70 = 277 t → 277 − 80 − 140 = 57 t.</li></ul>
<p>Charge marchande maximale : <strong>55 t</strong>, limitée par la MZFM.</p>
${a350(`<p>MTOW jusqu'à 283 t selon la variante de masse ; les MLW et MZFW dépendent aussi de la variante certifiée.</p>`)}
${exam(`<ul><li>DOM = BEM + équipage + armement commercial.</li><li>Charge marchande max = la plus petite des trois marges (MZFM, MTOM, MLM) une fois le carburant fixé.</li><li>La MZFM protège l'emplanture de l'aile.</li></ul>`)}
${quiz(
  q("Pourquoi la MZFM existe-t-elle alors que la MTOM est plus élevée ?", "Le carburant dans l'aile s'oppose à la portance et réduit la flexion à l'emplanture ; sans lui, la masse du fuselage doit être plus faible pour ne pas surcharger la jonction aile-fuselage."),
  q("Masse au décollage 255 t, étape 60 t, MLM 190 t. Est-ce possible ?", "Non : la masse à l'atterrissage serait de 195 t, supérieure à la MLM ; il faut réduire la TOM d'au moins 5 t (charge marchande ou carburant non requis)."),
)}` },
      { id: "standards", title: "Masses forfaitaires et pesée", parts: ["cabin-windows", "cargo-doors"], view: "side",
        keywords: "masses forfaitaires adulte 84 kg enfant 35 kg bébé bagages 13 kg 15 kg équipage 85 kg 75 kg pesée 4 ans 9 ans flotte 0,5 %",
        html: `<h2>Masses forfaitaires (Europe, 30 sièges ou plus)</h2>
<div class="tw"><table><tbody>
<tr><td>Adulte</td><td><strong>84 kg</strong> (bagage à main compris)</td></tr>
<tr><td>Enfant (2 à 12 ans)</td><td><strong>35 kg</strong></td></tr>
<tr><td>Bébé (moins de 2 ans, sur les genoux)</td><td>Masse comprise dans celle de l'adulte</td></tr>
<tr><td>Bagages enregistrés</td><td>Vols intérieurs 11 kg ; à l'intérieur de la région européenne 13 kg ; intercontinentaux 15 kg ; autres 13 kg</td></tr>
<tr><td>Équipage</td><td>Navigant technique 85 kg, navigant commercial 75 kg (bagages compris)</td></tr></tbody></table></div>
<ul><li>Pour moins de 30 sièges, des valeurs différentes (hommes/femmes) s'appliquent ; sous 10 sièges, une masse déclarée ou estimée peut être utilisée.</li>
<li>Groupes atypiques (équipe sportive, militaires) : masses réelles ou forfaitaires spécifiques. L'exploitant peut établir ses propres valeurs par enquête statistique.</li>
<li>Le fret et le courrier sont toujours pesés.</li></ul>
<h2>Pesée de l'avion</h2>
<ul><li>À la mise en service, puis tous les <strong>4 ans</strong> si l'on utilise des masses individuelles, tous les <strong>9 ans</strong> pour la pesée d'échantillon d'une flotte.</li>
<li>Nouvelle pesée (ou calcul) si les modifications cumulées dépassent ±0,5 % de la MLM ou déplacent le centre de gravité de plus de 0,5 % de MAC.</li>
<li>Une masse de flotte peut être utilisée si la DOM de chaque avion reste à ±0,5 % de la MLM de la moyenne de flotte et son CG dans ±0,5 % de MAC.</li>
<li>La pesée se fait en hangar, avion de niveau, sur trois points ; on en déduit la masse et le bras du CG à vide.</li></ul>
${exam(`<ul><li>Adulte 84 kg, enfant 35 kg ; bagages 13 kg (Europe), 15 kg (intercontinental).</li><li>Pesée : 4 ans (individuelle), 9 ans (flotte).</li></ul>`)}
${quiz(
  q("Vol intercontinental, 280 adultes, 10 enfants, 290 bagages. Masse forfaitaire ?", "280 × 84 + 10 × 35 + 290 × 15 = 23 520 + 350 + 4350 = <strong>28 220 kg</strong>."),
)}` },
    ] },
    { id: "centrage", title: "Centrage", topics: [
      { id: "cg", title: "Centre de gravité, moments et %MAC", parts: ["fuselage", "wing-*", "ths-*"], overlays: ["forces"], view: "side",
        keywords: "origine bras de levier station moment index MAC corde aérodynamique moyenne déplacement de masse ajout de masse limites avant arrière",
        html: `<h2>Notions</h2>
<ul><li><strong>Origine</strong> (datum) : plan vertical de référence choisi par le constructeur ; <strong>bras</strong> : distance d'une masse à l'origine (positif vers l'arrière) ; <strong>station</strong> : position repérée par son bras.</li>
<li><strong>Moment</strong> = masse × bras. Le CG est le point où s'applique la somme des masses.</li></ul>
${f("Bras du CG = Σ moments / Σ masses")}
${f("%MAC = (bras CG − bras du bord d'attaque de la MAC) / longueur MAC × 100")}
<p>Les devis utilisent des <strong>indices</strong> pour éviter les grands nombres :</p>
${f("Indice = masse × (bras − bras de référence) / C + K")}
<h2>Déplacer, ajouter ou retirer une masse</h2>
${f("Déplacement : Δx = m × d / M     ;     masse à déplacer : m = M × Δx / d")}
${f("Ajout ou retrait : x_nouveau = (M·x + m·x_m) / (M ± m)")}
<p>Exemple : avion de 180 000 kg, CG à 30,0 m. On déplace 1500 kg de fret de 20 m vers l'avant : Δx = 1500 × 20 / 180 000 ≈ 0,17 m → CG à 29,83 m.</p>
<p>Exemple : MAC de 10 m, bord d'attaque à 27 m, CG à 29,83 m : %MAC = 2,83 / 10 × 100 ≈ <strong>28,3 %</strong>.</p>
<h2>Effets</h2>
<div class="tw"><table><thead><tr><th>Centrage avant</th><th>Centrage arrière</th></tr></thead><tbody>
<tr><td>Stabilité accrue, efforts de profondeur plus grands (rotation, arrondi plus difficiles)</td><td>Stabilité réduite, avion plus sensible ; à la limite arrière, stabilité nulle</td></tr>
<tr><td>Déportance de l'empennage plus grande : Vs plus élevée, traînée et consommation accrues</td><td>Vs plus faible, consommation plus faible</td></tr>
<tr><td>Limite avant : autorité de la profondeur (rotation, arrondi), charge sur le train avant</td><td>Limite arrière : stabilité, contrôlabilité, basculement au sol (tail tipping)</td></tr></tbody></table></div>
${exam(`<ul><li>Δx = m·d/M.</li><li>%MAC = (CG − LEMAC)/MAC × 100.</li><li>Centrage avant : Vs et consommation ↑ ; arrière : stabilité ↓.</li></ul>`)}
${a350(`<p>Le calage du THS au décollage dépend du centrage ; une erreur de centrage fausse la rotation. Le FMS reçoit la ZFW et le centrage sans carburant saisis par l'équipage, puis calcule le centrage en vol avec le carburant restant.</p>`)}
${quiz(
  q("M = 200 t, CG 0,2 m trop en arrière. Quelle masse déplacer de 25 m vers l'avant ?", "m = 200 000 × 0,2 / 25 = <strong>1600 kg</strong>."),
  q("Pourquoi un centrage arrière réduit-il la consommation ?", "L'empennage horizontal doit produire moins de déportance : l'aile porte moins, la traînée induite diminue."),
)}` },
      { id: "carburant", title: "Chargement, soutes et effet du carburant", layers: ["carburant"], parts: ["cargo-doors"], view: "below",
        keywords: "consommation déplacement CG soutes ULD conteneurs palettes charge linéaire charge surfacique arrimage basculement au sol",
        html: `<h2>Carburant</h2>
<p>Pendant le vol, la consommation déplace le centre de gravité selon l'implantation des réservoirs et la séquence d'utilisation ; le devis vérifie le centrage à la ZFM, à la TOM et à la LM, et la courbe du carburant reste dans l'enveloppe.</p>
<h2>Soutes</h2>
<ul><li><strong>Charge linéaire</strong> (kg par m de longueur, running load) : limite la charge d'un colis selon sa longueur ; un objet court et lourd se pose sur des madriers (shoring) pour répartir la masse.</li>
<li><strong>Charge surfacique</strong> (kg/m²) : limite la pression sur le plancher ; on calcule masse / surface de contact.</li>
<li>Limite par compartiment et cumulée (soute avant, arrière, vrac).</li>
<li><strong>ULD</strong> (conteneurs et palettes) verrouillés par les rails et verrous du plancher ; le fret en vrac est arrimé par filets. Un colis mal arrimé qui se déplace peut sortir le CG des limites.</li>
<li>Pendant le chargement au sol : charger l'avant avant l'arrière (et décharger dans l'ordre inverse) pour éviter le <strong>basculement sur la queue</strong> ; béquille arrière sur certains types.</li></ul>
<h2>Marchandises dangereuses et animaux</h2>
<p>Séparation entre classes incompatibles, éloignement des animaux et des matières radioactives, notification au commandant (NOTOC).</p>
${quiz(
  q("Un colis de 600 kg repose sur 0,4 m². Plancher limité à 1200 kg/m². Est-ce acceptable ?", "600 / 0,4 = 1500 kg/m² &gt; 1200 : non ; il faut une plaque de répartition d'au moins 0,5 m²."),
)}` },
      { id: "devis", title: "Devis de masse et centrage (load sheet)", parts: ["cockpit"], view: "cockpit",
        keywords: "devis de masse load sheet trim sheet changement de dernière minute LMC signature commandant DOI enveloppe",
        html: `<p>Le <strong>devis de masse et centrage</strong> est établi pour chaque vol par la personne responsable du chargement et accepté (signé) par le commandant avant le départ.</p>
<h2>Contenu</h2>
<ul><li>Immatriculation, vol, date, identité du préparateur et du commandant.</li>
<li>DOM et indice de base (DOI), carburant au décollage et d'étape, charge marchande par catégorie (passagers adultes, enfants, bébés ; bagages, fret, courrier) et par compartiment.</li>
<li>ZFM, TOM, LM comparées aux limites ; la marge sous la limite la plus contraignante (« underload »).</li>
<li>Centrage à la ZFM, à la TOM (et LM) en indice et en %MAC, dans l'enveloppe ; calage du stabilisateur au décollage.</li>
<li>Répartition des passagers par zone de cabine (influence sur le centrage).</li></ul>
<h2>Changements de dernière minute (LMC)</h2>
<p>Ils peuvent être ajoutés sans refaire le devis s'ils restent dans les limites fixées par l'exploitant (nombre de passagers, masse de bagages) ; au-delà, nouveau devis. Ils sont reportés sur le devis et dans le système de préparation.</p>
<p>Le devis et les documents associés sont conservés <strong>3 mois</strong>. Il peut être transmis par liaison de données (ACARS) et accepté électroniquement.</p>
${exam(`<ul><li>Devis signé par le commandant avant le départ.</li><li>LMC dans les limites de l'exploitant, sinon nouveau devis.</li><li>Conservation 3 mois.</li></ul>`)}
${quiz(
  q("Cinq passagers supplémentaires embarquent après l'édition du devis. Que faire ?", "Les inscrire comme changement de dernière minute si l'on reste dans la limite LMC de l'exploitant et dans les limites de masse et de centrage ; sinon, refaire le devis."),
)}` },
      { id: "exemple", title: "Exemple complet de calcul en indices", parts: ["fuselage", "cargo-doors"], layers: ["carburant"], view: "side",
        keywords: "indice DOI exemple calcul zones cabine soutes ZFM TOM %MAC bras indice carburant enveloppe",
        html: `<p>Exemple fictif, chiffres arrondis, pour suivre toute la chaîne d'un devis en indices.</p>
${f("Indice = masse (kg) × (bras − 25,0 m) / 2000 + 50   ;   LEMAC = 24,0 m ; MAC = 7,0 m")}
<h2>Données</h2><div class="tw"><table><thead><tr><th>Élément</th><th>Masse (kg)</th><th>Bras (m)</th><th>Δ indice</th></tr></thead><tbody>
<tr><td>DOM (DOI = 60)</td><td>130 000</td><td>25,15</td><td>—</td></tr>
<tr><td>Cabine A : 60 adultes</td><td>5 040</td><td>15</td><td>−25,2</td></tr>
<tr><td>Cabine B : 150 adultes</td><td>12 600</td><td>30</td><td>+31,5</td></tr>
<tr><td>Cabine C : 80 adultes</td><td>6 720</td><td>40</td><td>+50,4</td></tr>
<tr><td>Soute avant</td><td>6 000</td><td>18</td><td>−21,0</td></tr>
<tr><td>Soute arrière</td><td>4 000</td><td>36</td><td>+22,0</td></tr></tbody></table></div>
<h2>Sans carburant</h2><p>ZFM = 164 360 kg ; indice = 60 − 25,2 + 31,5 + 50,4 − 21,0 + 22,0 = <strong>117,7</strong>.</p>
${f("Bras = 25,0 + (indice − 50) × 2000 / masse")}
<p>Bras ZF = 25,0 + 67,7 × 2000 / 164 360 ≈ 25,82 m → %MAC = (25,82 − 24,0) / 7,0 ≈ <strong>26,1 %</strong>.</p>
<h2>Au décollage</h2><p>Carburant au décollage 60 000 kg, indice carburant lu dans la table : −8,0. TOM = 224 360 kg ; indice = 109,7 ; bras = 25,0 + 59,7 × 2000 / 224 360 ≈ 25,53 m → <strong>21,9 % MAC</strong>. Le carburant, placé en avant du CG sans carburant, avance le centrage.</p>
<h2>Contrôles</h2><ul><li>Chaque masse (ZFM, TOM, LM) sous sa limite ; chaque point (masse, indice) dans l'enveloppe correspondante.</li><li>Le centrage au décollage sert à régler le stabilisateur.</li><li>Si un point sort de l'enveloppe : déplacer du fret ou des passagers (Δx = m·d/M), ou réduire la charge.</li></ul>
${quiz(
  q("Dans l'exemple, on déplace les 4 000 kg de la soute arrière vers la soute avant (18 m). Nouvel indice ZF ?", "Δ = 4000 × (18 − 36) / 2000 = −36 → indice 81,7 ; bras ≈ 25,0 + 31,7 × 2000 / 164 360 ≈ 25,39 m, soit ≈ 19,8 % MAC."),
  q("Pourquoi utiliser des indices plutôt que des moments ?", "Les moments sont de très grands nombres ; l'indice (réduit et décalé) se manipule facilement et se reporte directement sur l'enveloppe du devis."),
)}` },
    ] },
  ],
};
