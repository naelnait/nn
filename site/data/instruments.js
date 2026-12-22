// 022 — Instrumentation
import { exam, a350, f, q, quiz } from "./_h.js";
export default {
  code: "022", id: "instruments", name: "Instrumentation",
  chapters: [
    { id: "capteurs", title: "Capteurs et instruments moteur", topics: [
      { id: "pression-temperature", title: "Mesure des pressions et des températures", components: ["tat", "egt", "oil-sensors"], layers: ["sondes"], view: "engine",
        keywords: "capsule anéroïde soufflet diaphragme tube de Bourdon transmetteur thermomètre à résistance thermocouple chromel alumel soudure froide bilame SAT TAT RAT coefficient de récupération échauffement cinétique",
        html: `<h2>Éléments sensibles à la pression</h2>
<div class="tw"><table><thead><tr><th>Élément</th><th>Plage</th><th>Usage typique</th></tr></thead><tbody>
<tr><td><strong>Capsule anéroïde</strong> (vide, scellée)</td><td>Basses pressions, mesure absolue</td><td>Altimètre, pression d'admission, basse pression carburant</td></tr>
<tr><td><strong>Capsule ouverte / soufflet</strong></td><td>Pressions moyennes, mesure différentielle</td><td>Anémomètre, variomètre, pression d'admission (moteur à pistons)</td></tr>
<tr><td><strong>Diaphragme</strong></td><td>Faibles pressions</td><td>Instruments à faible écart de pression</td></tr>
<tr><td><strong>Tube de Bourdon</strong> (tube courbe qui se redresse sous pression)</td><td>Hautes pressions</td><td>Pression d'huile, hydraulique ; aussi températures (thermomètre à tension de vapeur)</td></tr></tbody></table></div>
<p>Les hautes pressions (hydraulique, ≈ 3000 à 5000 psi) sont mesurées par un <strong>transmetteur</strong> à distance : le fluide sous pression ne pénètre pas dans le poste. Conversions : 1 bar = 100 000 Pa ≈ 14,5 psi.</p>
<h2>Températures</h2>
<ul><li><strong>Thermomètre à résistance</strong> : la résistance d'un fil métallique augmente avec la température ; mesure par pont de Wheatstone. Alimentation électrique nécessaire. Températures modérées (huile, carburant, air extérieur).</li>
<li><strong>Thermocouple</strong> : deux métaux différents (souvent chromel/alumel) soudés ; la différence de température entre la soudure chaude et la soudure froide crée une tension (effet thermoélectrique). <strong>Aucune alimentation</strong> nécessaire. Hautes températures (jusqu'à environ 1000 °C et plus) : <strong>EGT</strong> (température des gaz d'échappement), mesurée par plusieurs sondes en parallèle donnant une moyenne. La soudure froide doit être compensée.</li>
<li><strong>Bilame</strong> : deux métaux de dilatations différentes ; simple, limité aux températures modérées (thermomètre d'air extérieur des avions légers).</li></ul>
<h2>Température de l'air : SAT et TAT</h2>
<ul><li><strong>SAT</strong> (statique) : température de l'air non perturbé ; elle ne peut pas être mesurée directement en vol rapide.</li>
<li><strong>TAT</strong> (totale) : air arrêté par la sonde, réchauffé par compression adiabatique (échauffement cinétique). La sonde mesure la <strong>RAT</strong> (ram air temperature), légèrement inférieure car l'échauffement n'est pas récupéré en totalité : le coefficient de récupération <em>kr</em> (proche de 1 sur les sondes modernes) s'applique à l'échauffement, pas à la température.</li></ul>
${f(`TAT = SAT × (1 + 0,2 · M²)      RAT = SAT × (1 + 0,2 · kr · M²)      (en kelvins)`)}
<p>Avec kr = 1, RAT = TAT : c'est l'hypothèse habituelle des exercices.</p>
<p>Exemple : SAT = −56,5 °C (216,65 K), M 0,85, kr = 1 → TAT = 216,65 × 1,1445 ≈ 248 K, soit −25 °C. Au sol à l'arrêt, TAT = SAT. La sonde TAT est chauffée (le chauffage est conçu pour ne pas fausser la mesure) et ventilée au sol par effet d'éjection sur certaines sondes.</p>
${exam(`<ul><li>Bourdon : hautes pressions ; capsule anéroïde : pression absolue (altimètre).</li><li>Thermocouple : pas d'alimentation, EGT ; résistance : alimentation, pont de Wheatstone.</li><li>TAT > SAT en vol ; facteur 1 + 0,2 M² en kelvins (0,2 kr M² pour la température mesurée).</li></ul>`)}
${quiz(
  q("Pourquoi l'EGT est-elle mesurée par thermocouples plutôt que par thermomètre à résistance ?", "Le thermocouple supporte les très hautes températures et produit sa propre tension, sans alimentation."),
  q("À M 0,80 et SAT = 223 K, kr = 1 : quelle TAT ?", "223 × (1 + 0,2 × 0,64) = 223 × 1,128 ≈ 251,5 K (≈ −21,5 °C)."),
  q("Quel élément sensible équipe un manomètre de pression hydraulique ?", "Un tube de Bourdon (haute pression), en général via un transmetteur à distance."),
)}` },
      { id: "moteur", title: "Instruments moteur et carburant", components: ["speed", "egt", "vib", "fadec", "fqi-probe"], layers: ["moteur", "carburant"], view: "engine",
        keywords: "N1 N2 tachymètre coupelle magnétique génératrice triphasée roue phonique EPR couplemètre puissance synchroscope vibrations accéléromètre jaugeage capacitif flotteur masse volume densité débitmètre massique codes couleur arc vert jaune rouge",
        html: `<h2>Vitesse de rotation</h2>
<ul><li>Les vitesses des attelages des turboréacteurs (N1 basse pression, N2 haute pression) sont affichées en <strong>% d'une vitesse de référence</strong> (100 % n'est pas une limite : on peut dépasser 100 %).</li>
<li><strong>Tachymètre mécanique</strong> (« à coupelle magnétique ») : un aimant tournant entraîne par courants de Foucault une coupelle retenue par un ressort.</li>
<li><strong>Tachymètre électrique</strong> : une génératrice triphasée entraînée par le moteur alimente un <strong>moteur synchrone</strong> dans l'indicateur ; la fréquence est proportionnelle à la vitesse, l'indication est indépendante de la tension.</li>
<li><strong>Capteur électronique</strong> (« roue phonique ») : une roue dentée défile devant un capteur à réluctance variable ; les impulsions sont comptées. Pas d'alimentation pour le capteur, signal à fréquence proportionnelle à la vitesse ; c'est le capteur des FADEC.</li></ul>
<h2>Poussée et puissance</h2>
<ul><li><strong>N1</strong> : paramètre de poussée des moteurs à fort taux de dilution (la soufflante produit l'essentiel de la poussée).</li>
<li><strong>EPR</strong> (engine pressure ratio) = pression totale en sortie de turbine / pression totale en entrée du compresseur, mesurées par des sondes. Une obstruction de la sonde d'entrée fait sur-indiquer l'EPR : la poussée réelle est plus faible que prévu.</li>
<li><strong>Couplemètre</strong> (turbopropulseurs, turbomoteurs) : puissance = couple × vitesse angulaire. Mesure hydraulique (la poussée axiale de pignons hélicoïdaux dans le réducteur est équilibrée par une pression d'huile proportionnelle au couple) ou électronique (déphasage entre deux roues dentées aux extrémités d'un arbre de torsion).</li>
<li><strong>Synchroscope</strong> (multimoteurs à hélices) : compare la vitesse d'un moteur à celle d'un moteur maître et indique l'écart, pour réduire vibrations et bruit.</li>
<li><strong>Vibrations</strong> : accéléromètres (souvent piézoélectriques) sur les carters ; le signal est filtré autour des fréquences de N1 et N2 pour éliminer le bruit de fond. Affichage en unités sans dimension (0 à 10).</li></ul>
<h2>Carburant</h2>
<ul><li>La quantité utile est une <strong>masse</strong> (l'énergie dépend de la masse, pas du volume, qui varie avec la température).</li>
<li><strong>Jaugeage à flotteur</strong> : mesure un volume, simple, sensible à l'assiette et aux accélérations.</li>
<li><strong>Jaugeage capacitif</strong> : des sondes forment des condensateurs ; la constante diélectrique du carburant (≈ 2,1) est environ le double de celle de l'air (1,0) et varie comme sa masse volumique. La capacité totale donne la <strong>masse</strong>, avec un densimètre ou une compensation. Une panne (court-circuit) fait tomber l'indication à zéro.</li>
<li><strong>Débitmètre massique</strong> : mesure la masse de carburant par unité de temps ; le carburant consommé est obtenu par <strong>intégration</strong> dans le temps.</li></ul>
<h2>Codes couleur</h2>
<p>Vert : fonctionnement normal. Jaune / ambre : plage de précaution ou exceptionnelle. Rouge : limite (trait rouge) ou dépassement. Sur les instruments électroniques, l'indication change de couleur au dépassement, et un dépassement peut rester mémorisé.</p>
${a350(`<p>Moteurs Trent XWB pilotés par FADEC ; paramètre de poussée principal affiché : <strong>THR %</strong>, la poussée en pourcentage de la poussée maximale disponible dans les conditions du jour, avec N1 et TGT. Le calculateur moteur (EEC) régule sur le N1 ; en mode dégradé, le N1 redevient la référence. Quantité carburant calculée par le système de gestion carburant à partir de sondes et de densimètres dans chaque réservoir.</p>`)}
${exam(`<ul><li>Tachymètre électrique : fréquence → indépendant de la tension.</li><li>EPR = P sortie turbine / P entrée compresseur.</li><li>Jaugeage capacitif → masse ; flotteur → volume.</li><li>Carburant consommé = intégration du débit.</li></ul>`)}
${quiz(
  q("Pourquoi le jaugeage capacitif peut-il donner une masse sans mesurer la densité séparément ?", "La constante diélectrique du carburant varie dans le même sens que sa masse volumique ; la capacité mesurée reflète donc la masse (une compensation affine le résultat)."),
  q("La sonde de pression d'entrée de l'EPR est obstruée par du givre. Conséquence ?", "La pression d'entrée lue est trop faible : l'EPR sur-indique et la poussée réelle est inférieure à celle affichée."),
  q("Quelle grandeur mesure un tachymètre à génératrice triphasée ?", "La fréquence du courant produit, proportionnelle à la vitesse de rotation."),
)}` },
    ] },
    { id: "anemobaro", title: "Instruments anémobarométriques", topics: [
      { id: "pitot-statique", title: "Circuit Pitot-statique et centrale anémobarométrique", components: ["pitot", "static", "adm", "adiru", "aoa", "tat", "probe-heat"], layers: ["sondes"], view: "front",
        keywords: "pitot statique ADC ADR ADIRU obstruction drain prise statique de secours erreur de position pression totale dynamique entrées sorties",
        html: `<ul><li>La sonde <strong>Pitot</strong> capte la <strong>pression totale</strong> (statique + dynamique). Les <strong>prises statiques</strong>, de chaque côté du fuselage (pour compenser les dérapages), captent la pression statique.</li>
<li>Pression dynamique = totale − statique : elle donne la vitesse ; la statique seule donne l'altitude.</li>
<li>Sondes et prises sont <strong>chauffées</strong> ; un drain évacue l'eau de la sonde Pitot.</li>
<li><strong>Erreur de position</strong> : l'écoulement autour du fuselage perturbe la pression mesurée, surtout la statique. Elle dépend de la vitesse, de la configuration et de l'incidence ; elle est corrigée par le calculateur.</li></ul>
<h2>Centrale anémobarométrique (ADC)</h2>
<div class="tw"><table><thead><tr><th>Entrées</th><th>Sorties</th></tr></thead><tbody>
<tr><td>Pression totale, pression statique, TAT, incidence (pour corriger l'erreur de position), calage altimétrique</td><td>Altitude pression et altitude barométrique, CAS, Mach, TAS, vitesse verticale, SAT, TAT ; altitude pression vers le transpondeur, données vers EFIS, FMS, pilote automatique, pressurisation</td></tr></tbody></table></div>
<p>Le transpondeur transmet toujours l'<strong>altitude pression</strong> (référence 1013,25 hPa), quel que soit le calage affiché.</p>
<h2>Pannes typiques</h2>
<div class="tw"><table><thead><tr><th>Obstruction</th><th>Anémomètre</th><th>Altimètre</th><th>Variomètre</th></tr></thead><tbody>
<tr><td>Pitot, drain ouvert</td><td>Tend vers 0</td><td>Normal</td><td>Normal</td></tr>
<tr><td>Pitot et drain bouchés</td><td>Se comporte comme un altimètre : sur-indique en montée, sous-indique en descente</td><td>Normal</td><td>Normal</td></tr>
<tr><td>Prise statique</td><td>Sous-indique en montée, sur-indique en descente</td><td>Figé</td><td>Zéro</td></tr>
<tr><td>Prise statique de secours (en cabine, pression plus basse)</td><td>Sur-indique</td><td>Sur-indique</td><td>Indique brièvement une montée à la commutation</td></tr></tbody></table></div>
${a350(`<p>Trois ADIRU (ADR + IR) et des sondes multifonctions ; les ADM numérisent les pressions près des sondes. Les calculateurs comparent les sources et rejettent une valeur aberrante. Procédure « vitesse non fiable » : assiette et poussée de référence, puis identification de la source valable.</p>`)}
${exam(`<ul><li>Statique bouchée : altimètre figé, vario à zéro, anémomètre faux (sous-indique en montée).</li><li>Pitot + drain bouchés : anémomètre = altimètre.</li><li>Statique de secours en cabine : tout sur-indique.</li><li>Transpondeur : altitude pression.</li></ul>`)}
${quiz(
  q("En montée, la sonde Pitot et son drain gèlent. Que fait l'anémomètre ?", "Il sur-indique : la pression totale piégée reste constante tandis que la statique diminue, la différence augmente."),
  q("Pourquoi les prises statiques sont-elles disposées de chaque côté du fuselage ?", "Pour moyenner les pressions et compenser l'erreur due au dérapage."),
)}` },
      { id: "vitesses", title: "Anémomètre : IAS, CAS, EAS, TAS", components: ["pitot", "static", "tat"], layers: ["sondes"], view: "front",
        keywords: "anémomètre vitesse indiquée conventionnelle équivalente vraie compressibilité Saint-Venant erreur de position arc blanc vert jaune trait rouge VNE VNO VFE VSO VS1 barber pole VMO trait bleu VYSE",
        html: `<p>L'anémomètre mesure la pression dynamique (totale − statique) et l'affiche en vitesse, étalonné pour l'atmosphère type au niveau de la mer et en tenant compte de la compressibilité (formule de Saint-Venant).</p>
<div class="tw"><table><tbody>
<tr><td><strong>IAS</strong></td><td>Vitesse lue sur l'instrument</td></tr>
<tr><td><strong>CAS</strong></td><td>IAS corrigée des erreurs d'instrument et de <strong>position</strong></td></tr>
<tr><td><strong>EAS</strong></td><td>CAS corrigée de la <strong>compressibilité</strong> ; la correction est <strong>toujours soustractive</strong> (EAS ≤ CAS) et augmente avec la vitesse et l'altitude ; négligeable sous environ 200 kt et 10 000 ft</td></tr>
<tr><td><strong>TAS</strong></td><td>EAS corrigée de la densité : TAS = EAS / √(ρ/ρ0)</td></tr></tbody></table></div>
<p>Ordre de grandeur : la TAS dépasse la CAS d'environ 2 % par 1000 ft. Au niveau de la mer en ISA, sans erreurs, IAS = CAS = EAS = TAS.</p>
<h2>Codes couleur (avions légers)</h2>
<ul><li><strong>Arc blanc</strong> : plage d'utilisation des volets, de VSO (décrochage en configuration d'atterrissage) à VFE.</li>
<li><strong>Arc vert</strong> : plage normale, de VS1 (décrochage lisse) à VNO.</li>
<li><strong>Arc jaune</strong> : de VNO à VNE, uniquement en air calme.</li>
<li><strong>Trait rouge</strong> : VNE. Sur bimoteur léger : <strong>trait rouge</strong> VMCA et <strong>trait bleu</strong> VYSE (meilleur taux de montée sur un moteur).</li></ul>
<p>Sur avion de transport, une aiguille rayée (« <strong>barber pole</strong> ») indique VMO/MMO, qui varie avec l'altitude.</p>
${exam(`<ul><li>I → C (instrument, position) → E (compressibilité, toujours négative) → T (densité).</li><li>Arc blanc VSO–VFE ; vert VS1–VNO ; jaune VNO–VNE.</li><li>Trait bleu : VYSE.</li></ul>`)}
${quiz(
  q("La correction de compressibilité est-elle ajoutée ou retranchée pour passer de la CAS à l'EAS ?", "Retranchée : l'EAS est toujours inférieure ou égale à la CAS."),
  q("À quoi correspond le bas de l'arc blanc ?", "À VSO, vitesse de décrochage en configuration d'atterrissage, à la masse maximale."),
  q("CAS 250 kt au FL100 : ordre de grandeur de la TAS ?", "Environ 290 à 300 kt (règle approximative de +2 % par 1000 ft)."),
)}` },
      { id: "altimetre", title: "Altimètre et altimétrie", components: ["static", "adiru"], layers: ["sondes"], view: "side",
        keywords: "altimètre sensible capsules servo-altimètre détecteur à induction QNH QFE QNE 1013 altitude pression altitude densité erreur de température hystérésis retard erreur barométrique",
        html: `<h2>Principe</h2>
<ul><li>L'altimètre mesure la <strong>pression statique</strong> et la convertit en altitude selon l'atmosphère type (ISA). Il indique l'altitude vraie seulement en atmosphère standard.</li>
<li><strong>Altimètre sensible</strong> : deux ou trois capsules anéroïdes en série, transmission mécanique, échelle de calage.</li>
<li><strong>Servo-altimètre</strong> : le mouvement des capsules est détecté par un <strong>capteur à induction</strong> (sans contact) et un servomoteur entraîne l'affichage ; moins de frottements, donc moins de retard et une meilleure précision, notamment en altitude.</li></ul>
<h2>Calages</h2>
<ul><li><strong>QNH</strong> : altitude au-dessus du niveau moyen de la mer. <strong>QFE</strong> : hauteur au-dessus du terrain. <strong>1013,25 hPa</strong> : altitude pression, niveaux de vol.</li>
<li>Ordre de grandeur : 1 hPa ≈ 27 à 30 ft près du niveau de la mer.</li>
<li><strong>Altitude densité</strong> : altitude de l'atmosphère type où la masse volumique serait égale à la masse volumique réelle ; ≈ altitude pression + 120 ft par °C d'écart à l'ISA.</li></ul>
<h2>Erreurs</h2>
<ul><li><strong>Instrument</strong> (fabrication) et <strong>position</strong> (prise statique).</li>
<li><strong>Retard / hystérésis</strong> : les capsules répondent avec retard ; l'altimètre sous-indique en montée et sur-indique en descente pendant les variations rapides.</li>
<li><strong>Barométrique</strong> : vers une basse pression avec un calage inchangé, l'altimètre <strong>sur-indique</strong> (l'avion est plus bas que lu) : « du haut vers le bas, attention en bas ».</li>
<li><strong>Température</strong> : dans un air plus froid que l'ISA, l'avion est plus bas que l'altitude affichée (≈ 4 % de la hauteur par 10 °C d'écart). Les altitudes minimales (DA/DH, MDA, paliers d'approche) sont corrigées par grand froid.</li></ul>
${exam(`<ul><li>Servo-altimètre : capteur à induction, plus précis.</li><li>Du haut vers le bas (pression ou température) : l'avion est plus bas qu'indiqué.</li><li>Correction froid ≈ 4 % par 10 °C ; altitude densité ≈ +120 ft/°C.</li></ul>`)}
${quiz(
  q("QNH 1013 au départ, 1003 à l'arrivée, calage non changé. Erreur à l'arrivée ?", "L'altimètre sur-indique d'environ 270 à 300 ft : l'avion est plus bas qu'affiché."),
  q("Altitude minimale 3000 ft au-dessus d'un aérodrome, température ISA −30 °C. Correction approximative ?", "≈ 4 % × 3 × 3000 ft ≈ 360 ft à ajouter."),
  q("Altitude pression 5000 ft, température ISA + 20 °C. Altitude densité ?", "≈ 5000 + 20 × 120 = 7400 ft."),
)}` },
      { id: "vario-mach", title: "Variomètre, machmètre et incidence", components: ["static", "pitot", "aoa", "adiru"], layers: ["sondes"], view: "front",
        keywords: "variomètre VSI fuite calibrée retard IVSI accélérométrique machmètre capsule altimétrique vitesse du son 38,94 crossover MMO montée CAS constante Mach constant tropopause sonde d'incidence girouette sonde conique",
        html: `<h2>Variomètre (VSI)</h2>
<ul><li>Une capsule reçoit directement la pression statique ; le boîtier la reçoit à travers une <strong>fuite calibrée</strong>. En montée ou descente, la différence de pression mesure la vitesse verticale.</li>
<li>Défaut : <strong>retard</strong> de quelques secondes. Le variomètre instantané (<strong>IVSI</strong>) ajoute un petit accéléromètre (pistons) qui anticipe l'indication ; il est sensible en virage.</li>
<li>Statique bouchée : indication zéro.</li></ul>
<h2>Machmètre</h2>
${f(`M = TAS / a   ·   a = 38,94 · √T(K) kt   (661 kt en ISA au niveau de la mer)`)}
<ul><li>Il combine une capsule anémométrique (pression dynamique) et une capsule altimétrique (pression statique) : M est une fonction de (Pt − Ps)/Ps. Il est donc <strong>indépendant de la température</strong>.</li>
<li>Erreurs : instrument et position (y compris statique). Statique bouchée : sous-indique en montée, sur-indique en descente.</li>
<li>Montée à <strong>CAS constante</strong> : TAS et Mach augmentent. Montée à <strong>Mach constant</strong> : CAS diminue ; TAS diminue jusqu'à la tropopause (température qui baisse), puis reste constante.</li>
<li><strong>Altitude de transition (crossover)</strong> : altitude où la CAS de montée et le Mach de montée correspondent à la même TAS ; au-dessus, la limite est MMO, au-dessous VMO. La TAS maximale est atteinte à l'altitude où VMO et MMO coïncident.</li></ul>
<h2>Incidence (AoA)</h2>
<ul><li>Angle entre la corde de référence et l'écoulement. Mesurée par une <strong>girouette</strong> (la plus répandue) ou une <strong>sonde conique</strong> à fentes qui tourne jusqu'à égaliser les pressions (« recherche du zéro »). Les sondes sont chauffées.</li>
<li>Utilisations : alarme de décrochage, protections des commandes de vol électriques, correction de l'erreur de position.</li></ul>
${exam(`<ul><li>Vario : fuite calibrée, retard ; IVSI : accéléromètre.</li><li>Machmètre indépendant de la température.</li><li>Montée à Mach constant : CAS ↓ ; montée à CAS constante : Mach ↑.</li></ul>`)}
${quiz(
  q("Pourquoi le machmètre n'a-t-il pas besoin de la température ?", "Le nombre de Mach est fonction du rapport (Pt − Ps)/Ps seulement ; les deux capsules suffisent."),
  q("Un avion descend à Mach constant. Comment évolue la CAS ?", "Elle augmente : attention à VMO en dessous de l'altitude de transition."),
  q("SAT −56,5 °C, M 0,80 : quelle TAS ?", "a = 38,94 × √216,65 ≈ 573 kt ; TAS ≈ 0,80 × 573 ≈ 459 kt."),
)}` },
    ] },
    { id: "magnetisme", title: "Magnétisme et compas", topics: [
      { id: "compas", title: "Champ magnétique terrestre et compas magnétique", components: ["compass"], view: "cockpit",
        keywords: "champ magnétique terrestre inclinaison composante horizontale déclinaison variation déviation fer dur fer doux compensation régulation carte de déviation erreur d'accélération ANDS erreur de virage UNOS apériodique",
        html: `<h2>Champ terrestre</h2>
<ul><li>Les lignes de champ sortent près du pôle sud géographique et entrent près du pôle nord ; le pôle magnétique nord (actuellement dans l'Arctique, en déplacement vers la Sibérie) ne coïncide pas avec le pôle géographique.</li>
<li><strong>Inclinaison</strong> (dip) : angle entre le champ et l'horizontale ; 0° à l'équateur magnétique, 90° aux pôles magnétiques.</li>
<li>La <strong>composante horizontale H</strong>, qui oriente le compas (force directrice), est maximale à l'équateur et nulle aux pôles : le compas devient inutilisable aux hautes latitudes magnétiques.</li>
<li><strong>Déclinaison</strong> (variation) : angle entre nord vrai et nord magnétique ; les lignes d'égale déclinaison sont les isogones (déclinaison nulle : agone).</li></ul>
<h2>Déviation</h2>
<ul><li>Écart dû au magnétisme de l'avion : <strong>fer dur</strong> (aimantation permanente, varie avec le cap) et <strong>fer doux</strong> (aimantation induite par le champ terrestre, varie avec le cap et la latitude).</li>
<li><strong>Régulation</strong> (compass swing) : sur une aire dédiée, l'avion est placé à différents caps pour mesurer et compenser la déviation ; la <strong>déviation résiduelle</strong> est notée sur une carte de déviation. À faire après installation ou remplacement, après une modification électrique ou un foudroiement, après un long stationnement ou un changement important de latitude, et selon le programme d'entretien.</li>
<li>Déviation maximale admise pour un compas à lecture directe : de l'ordre de 10°.</li></ul>
<h2>Compas à lecture directe</h2>
<ul><li>Équipage aimanté pendulaire flottant dans un liquide ; <strong>apériodique</strong> (amorti, pas d'oscillation), aimants proches du pivot pour limiter l'inertie. Ne nécessite aucune alimentation.</li>
<li><strong>Erreurs d'accélération</strong> (hémisphère nord), maximales sur les caps est et ouest, nulles sur les caps nord et sud : une accélération fait indiquer un virage vers le nord, une décélération vers le sud (moyen mnémotechnique ANDS : Accelerate North, Decelerate South).</li>
<li><strong>Erreurs de virage</strong>, maximales sur les caps nord et sud et augmentant avec la latitude et l'inclinaison : en virage vers le nord, arrêter le virage <strong>avant</strong> le cap affiché (le compas retarde) ; vers le sud, <strong>après</strong> (le compas anticipe). Mnémotechnique UNOS : Undershoot North, Overshoot South. Inverse dans l'hémisphère sud. Le liquide entraîné (« swirl ») aggrave l'erreur.</li></ul>
${exam(`<ul><li>Inclinaison 0° à l'équateur, 90° aux pôles ; H maximale à l'équateur.</li><li>ANDS (caps E/W) ; UNOS (caps N/S) ; hémisphère sud inversé.</li><li>Fer dur : permanent ; fer doux : induit, dépend de la latitude.</li></ul>`)}
${quiz(
  q("Hémisphère nord, cap 090, l'avion accélère. Que montre le compas ?", "Un virage apparent vers le nord."),
  q("Hémisphère nord, virage à gauche du cap 090 vers le cap 360. Quand arrêter le virage ?", "Avant que le compas n'indique 360 (le compas retarde en virage vers le nord)."),
  q("Pourquoi le compas magnétique est-il peu fiable près des pôles magnétiques ?", "La composante horizontale du champ, qui l'oriente, devient très faible."),
)}` },
      { id: "vanne-flux", title: "Vanne de flux et compas télécommandé", components: ["compass", "adiru"], layers: ["sondes"], view: "top",
        keywords: "vanne de flux flux gate détecteur 3 bobines excitation 400 Hz 800 Hz compas télécommandé asservissement gyroscope directionnel détecteur d'erreur amplificateur moteur couple précession indicateur d'asservissement free slaved",
        html: `<ul><li>La <strong>vanne de flux</strong> détecte électriquement la direction de la composante horizontale du champ terrestre. Trois branches à 120° portent chacune une bobine de détection ; une bobine primaire, alimentée en courant alternatif, sature périodiquement le noyau. Le champ terrestre modifie la saturation et fait apparaître un signal à fréquence double dans les bobines de détection.</li>
<li>Elle est placée loin des perturbations (bout d'aile ou dérive), suspendue de façon pendulaire (libre en tangage et roulis, fixe en cap) ; elle donne des erreurs en virage et en accélération, d'où l'intérêt de la coupler à un gyroscope.</li></ul>
<h2>Compas télécommandé (asservi)</h2>
<ul><li>Le signal de la vanne de flux est comparé, dans un <strong>détecteur d'erreur</strong> (synchro), à la position du gyroscope directionnel ; l'écart est amplifié et commande un <strong>moteur couple</strong> qui fait précesser le gyroscope vers le cap magnétique, lentement (quelques degrés par minute).</li>
<li>Chaîne à retenir : vanne de flux → détecteur d'erreur → amplificateur → moteur couple → gyroscope → affichage.</li>
<li>Avantages : combine la stabilité du gyroscope (pas d'erreurs d'accélération ou de virage) et la référence magnétique à long terme (pas de dérive). Le cap peut alimenter plusieurs instruments et le pilote automatique.</li>
<li><strong>Indicateur d'asservissement</strong> (annunciator) : montre que l'asservissement fonctionne (oscillation légère normale).</li>
<li>Sélecteur <strong>SLAVED / FREE</strong> : en FREE (hautes latitudes, vanne inutilisable), le gyroscope fonctionne en directionnel libre, recalé manuellement.</li></ul>
${exam(`<ul><li>Vanne de flux : détecte la direction de H ; pendulaire ; 3 bobines.</li><li>Chaîne d'asservissement : détecteur d'erreur, amplificateur, moteur couple, précession du gyro.</li><li>FREE : mode directionnel aux hautes latitudes.</li></ul>`)}
${quiz(
  q("Quel élément fait tourner le gyroscope vers le cap magnétique dans un compas asservi ?", "Le moteur couple, qui applique un couple de précession commandé par le signal d'erreur amplifié."),
  q("Pourquoi l'asservissement est-il lent ?", "Pour filtrer les erreurs passagères de la vanne de flux en virage et en accélération."),
)}` },
    ] },
    { id: "gyro", title: "Gyroscopes et références inertielles", topics: [
      { id: "gyroscopes", title: "Gyroscopes : indicateur de virage, horizon, directionnel", components: ["adiru"], view: "cockpit",
        keywords: "rigidité précession degrés de liberté indicateur de virage coordinateur taux 1 3°/s inclinaison TAS/10+7 bille horizon artificiel érection palettes pendulaires conservateur de cap dérive apparente 15 sin latitude dérive de transport",
        html: `<h2>Propriétés</h2>
<ul><li><strong>Rigidité</strong> : le rotor conserve la direction de son axe dans l'espace ; elle augmente avec la vitesse de rotation et la masse placée en périphérie (moment d'inertie).</li>
<li><strong>Précession</strong> : une force appliquée sur l'axe agit à 90° plus loin dans le sens de rotation ; la vitesse de précession est proportionnelle au couple et inversement proportionnelle à la rigidité.</li>
<li><strong>Dérive</strong> (drift) : mouvement de l'axe dans le plan horizontal ; <strong>basculement</strong> (topple) : dans le plan vertical.</li></ul>
<h2>Indicateur de virage et bille</h2>
<ul><li><strong>Gyromètre</strong> à un degré de liberté, axe de rotation parallèle à l'axe de tangage ; la précession due au lacet, retenue par un ressort, mesure le <strong>taux de virage</strong>. Le <strong>coordinateur de virage</strong> a un axe incliné (≈ 30°) et réagit aussi au roulis.</li>
<li>Taux 1 (standard) : <strong>3°/s</strong>, 360° en 2 min. Inclinaison approximative : <strong>TAS/10 + 7</strong> (en degrés, TAS en kt).</li>
<li>Rotor en sous-vitesse : l'instrument sous-indique le taux de virage.</li>
<li><strong>Bille</strong> : virage dérapé (bille vers l'extérieur : trop de palonnier côté virage) ou glissé (bille vers l'intérieur : pas assez) ; on corrige au palonnier du côté de la bille.</li></ul>
<h2>Horizon artificiel</h2>
<ul><li>Gyroscope à axe <strong>vertical</strong>, deux degrés de liberté ; il donne assiette et inclinaison. Érection : palettes pendulaires (instruments pneumatiques) ou interrupteurs de niveau et moteurs couples (électriques).</li>
<li>Erreurs des horizons pneumatiques : une accélération fait indiquer une montée et un léger virage ; en virage, erreurs d'assiette et d'inclinaison qui s'annulent après 360°.</li></ul>
<h2>Conservateur de cap (gyroscope directionnel)</h2>
<ul><li>Axe <strong>horizontal</strong>, deux degrés de liberté ; il n'a pas de référence nord : il faut le recaler sur le compas (environ toutes les 15 min).</li>
<li><strong>Dérive apparente</strong> due à la rotation de la Terre : <strong>15° × sin(latitude) par heure</strong> (15°/h aux pôles, nulle à l'équateur), en partie compensée par un écrou de latitude.</li>
<li>Autres causes : <strong>dérive de transport</strong> (déplacement sur la Terre, convergence des méridiens), dérive mécanique (frottements, balourd), erreurs de cardan en inclinaison.</li></ul>
${exam(`<ul><li>Précession à 90° dans le sens de rotation.</li><li>Taux 1 = 3°/s ; inclinaison ≈ TAS/10 + 7.</li><li>Dérive apparente = 15 sin(lat) °/h.</li><li>Horizon : axe vertical ; directionnel : axe horizontal.</li></ul>`)}
${quiz(
  q("Inclinaison pour un virage au taux 1 à 160 kt TAS ?", "≈ 160/10 + 7 = 23°."),
  q("Dérive apparente d'un gyroscope directionnel non compensé à 30° de latitude ?", "15 × sin 30° = 7,5° par heure."),
  q("Le rotor de l'indicateur de virage tourne trop lentement. Effet ?", "La rigidité diminue, la précession pour un taux donné est moindre : l'instrument sous-indique le taux de virage."),
)}` },
      { id: "irs", title: "Centrales inertielles (INS, IRS) et AHRS", components: ["adiru", "fms", "gnss-ant"], layers: ["sondes"], view: "front",
        keywords: "plateforme stabilisée strapdown gyrolaser Sagnac verrouillage dither accéléromètre intégration Schuler 84 minutes alignement gyrocompas latitude longitude OFF ALIGN NAV ATT dérive 1 à 2 NM/h AHRS MEMS ADIRU",
        html: `<h2>Principe</h2>
<ul><li>Des <strong>accéléromètres</strong> mesurent les accélérations ; deux intégrations successives donnent la vitesse puis la distance parcourue. Des <strong>gyroscopes</strong> fournissent l'orientation du trièdre de mesure.</li>
<li><strong>INS à plateforme stabilisée</strong> (ancienne technologie) : trois gyroscopes et des accéléromètres sur une plateforme maintenue horizontale et orientée (nord) par des cardans et des moteurs couples ; l'accord de Schuler (période de 84,4 min) maintient la plateforme horizontale malgré le déplacement sur la Terre.</li>
<li><strong>IRS à composants liés</strong> (strapdown, technologie actuelle) : trois gyrolasers et trois accéléromètres fixés à la structure ; le calculateur reconstitue mathématiquement le trièdre local. Moins de pièces mobiles, plus fiable, alignement plus rapide.</li></ul>
<h2>Gyrolaser</h2>
<p>Deux faisceaux laser parcourent une cavité triangulaire en sens opposés. En rotation, l'un parcourt un chemin plus long : la <strong>différence de fréquence</strong> mesure la vitesse de rotation (effet Sagnac). Aux très faibles vitesses, les faisceaux se verrouillent (<strong>lock-in</strong>) ; une vibration mécanique (« dither ») l'évite. Le gyrolaser mesure une rotation autour d'un seul axe ; il n'a pas de rotor, démarre immédiatement et dure plus longtemps.</p>
<h2>Alignement et modes</h2>
<ul><li>Sélecteur <strong>OFF – ALIGN – NAV – ATT</strong>. L'alignement se fait avion <strong>immobile</strong> : l'IRS détermine la verticale (gravité) et le nord vrai par la rotation de la Terre (gyrocompas).</li>
<li>Durée : environ 10 min aux latitudes moyennes ; plus longue aux hautes latitudes (composante horizontale de la rotation terrestre plus faible) ; impossible près des pôles.</li>
<li>La <strong>latitude</strong> est calculée par l'IRS et comparée à celle entrée par le pilote ; une erreur importante est rejetée. La <strong>longitude</strong> ne peut pas être vérifiée : une erreur de longitude reste constante pendant tout le vol, une erreur de latitude perturbe le calcul.</li>
<li>Mode <strong>ATT</strong> (après perte d'alignement en vol) : attitude seule, le cap doit être entré manuellement ; plus de navigation.</li></ul>
<h2>Erreurs et sorties</h2>
<ul><li>Dérive de position de l'ordre de <strong>1 à 2 NM/h</strong> ; erreurs bornées liées à l'accord de Schuler et erreurs croissantes. La position est recalée par le FMS (GNSS, DME), l'IRS elle-même n'étant pas recalée en vol.</li>
<li>Sorties : attitude, cap vrai et magnétique (table de déclinaison), vitesse sol, route, vent (avec la TAS de l'ADC), position, accélérations et vitesses angulaires, écart de route (XTK) et erreur d'angle de route (TKE).</li></ul>
<h2>AHRS</h2>
<p>Système de référence d'attitude et de cap à capteurs <strong>MEMS</strong> (micro-gyroscopes et accéléromètres sur puce) et magnétomètres ; moins précis qu'une IRS pour la navigation, très répandu sur les avions légers et en secours.</p>
${a350(`<p>Trois ADIRU (fonction ADR + fonction IR à gyrolasers), hybridées avec le GNSS dans les calculs de position ; instrument de secours intégré avec sa propre référence d'attitude.</p>`)}
${exam(`<ul><li>Gyrolaser : effet Sagnac, lock-in évité par dither.</li><li>Alignement : avion immobile, plus long aux hautes latitudes.</li><li>Latitude vérifiée, longitude non.</li><li>Dérive ≈ 1 à 2 NM/h ; Schuler 84,4 min.</li></ul>`)}
${quiz(
  q("Pourquoi l'alignement est-il plus long à 70° de latitude qu'à 30° ?", "Le nord est trouvé grâce à la composante horizontale de la rotation terrestre, qui diminue avec la latitude (proportionnelle au cosinus)."),
  q("Le pilote entre une longitude erronée de 1°. Conséquence ?", "L'IRS ne peut pas la détecter : toutes les positions calculées seront décalées de 1° en longitude."),
  q("Qu'est-ce que le verrouillage (lock-in) d'un gyrolaser ?", "Aux très faibles vitesses de rotation, les deux faisceaux se couplent et la différence de fréquence disparaît ; on le prévient par vibration (dither)."),
)}` },
    ] },
    { id: "automatismes", title: "Automatismes de vol", topics: [
      { id: "pilote-auto", title: "Pilote automatique et directeur de vol", components: ["fms", "prim", "sidestick", "adiru"], layers: ["commandes"], view: "cockpit",
        keywords: "AFCS boucle interne stabilisation boucle externe guidage servomécanisme synchronisation CWS TCS modes latéraux verticaux HDG LOC NAV ALT V/S FPA glide armé capture suivi déconnexion directeur de vol FMA",
        html: `<h2>Architecture</h2>
<ul><li>Le pilote automatique (PA) est un <strong>servomécanisme en boucle fermée</strong> : il compare la valeur voulue à la valeur mesurée et commande les gouvernes selon l'écart (loi de commande).</li>
<li><strong>Boucle interne</strong> (stabilisation) : tient l'attitude autour du centre de gravité (tangage, roulis, éventuellement lacet).</li>
<li><strong>Boucle externe</strong> (guidage) : contrôle la trajectoire du centre de gravité dans l'espace (cap, route, altitude, vitesse verticale, ILS, FMS).</li>
<li>Éléments : calculateurs, capteurs (ADC, références d'attitude, radionavigation, radioaltimètre), servomoteurs (actionneurs), panneau de sélection (FCU/MCP), annonciateur de modes (FMA).</li>
<li><strong>Synchronisation</strong> : à l'engagement, le PA reprend la situation présente pour éviter tout à-coup.</li></ul>
<h2>Modes</h2>
<div class="tw"><table><thead><tr><th>Latéraux</th><th>Verticaux</th></tr></thead><tbody>
<tr><td>Maintien d'inclinaison / ailes horizontales, HDG ou TRK, VOR, LOC, NAV/LNAV (route FMS)</td><td>Maintien d'assiette, ALT, V/S (vitesse verticale), FPA (pente), IAS/Mach par la profondeur (montée/descente), G/S, VNAV</td></tr></tbody></table></div>
<ul><li>Phases d'un mode de guidage : <strong>armé</strong> (en attente), <strong>capture</strong> (trajectoire de raccordement), <strong>suivi</strong> (tenue).</li>
<li>V/S et FPA : V/S tient une vitesse verticale (en ft/min), FPA une pente par rapport au sol ; seule la vitesse verticale change avec la vitesse sol pour une même pente.</li>
<li><strong>CWS</strong> (control wheel steering) : le pilote manœuvre au manche, le PA tient la nouvelle attitude au relâchement. <strong>TCS</strong> : débrayage temporaire pendant l'action du pilote.</li>
<li>Interception LOC : en cap jusqu'à la capture, puis passage automatique en suivi des écarts radio.</li>
<li>Déconnexion : bouton de déconnexion sur le manche (déconnexion instinctive), effort sur les commandes, mise en œuvre du trim ou panne ; une alarme sonore et visuelle confirme la déconnexion.</li></ul>
<h2>Directeur de vol</h2>
<p>Le directeur de vol calcule les mêmes ordres que le PA et les présente sur le PFD (barres de tendance ou symbole de trajectoire) ; le pilote les suit manuellement, ou le PA les exécute. Les modes actifs (vert) et armés (bleu, selon les constructeurs) sont affichés sur le <strong>FMA</strong> : toujours lire et annoncer leurs changements.</p>
${exam(`<ul><li>Boucle interne = stabilisation ; boucle externe = guidage de trajectoire.</li><li>Armé → capture → suivi.</li><li>Synchronisation : pas d'à-coup à l'engagement.</li><li>FMA : référence de ce que fait l'automatisme.</li></ul>`)}
${quiz(
  q("Quelle boucle du PA gère la tenue d'un cap ?", "La boucle externe (guidage), qui envoie des ordres d'inclinaison à la boucle interne."),
  q("À quoi sert la synchronisation ?", "À aligner les ordres du PA sur l'état actuel de l'avion avant engagement, pour éviter un mouvement brusque."),
)}` },
      { id: "autoland", title: "Atterrissage automatique et automanette", components: ["radalt", "mmr", "fadec", "fms"], layers: ["sondes", "moteur"], view: "below",
        keywords: "atterrissage automatique fail passive fail operational hybride CAT II CAT III hauteur d'alerte DH radioaltimètre arrondi retard automanette SPEED MACH THR N1 EPR IDLE alpha floor",
        html: `<h2>Niveaux de redondance</h2>
<div class="tw"><table><thead><tr><th>Type</th><th>Après une panne</th><th>Usage</th></tr></thead><tbody>
<tr><td><strong>Fail passive</strong> (en général 2 PA)</td><td>Pas d'écart significatif de trajectoire ni d'assiette, mais l'atterrissage automatique ne peut pas se poursuivre : le pilote termine ou remet les gaz</td><td>CAT II, CAT IIIA avec hauteur de décision</td></tr>
<tr><td><strong>Fail operational</strong> (3 PA ou 2 PA avec surveillance croisée)</td><td>L'atterrissage automatique continue</td><td>CAT IIIB, hauteur d'alerte, parfois sans hauteur de décision</td></tr>
<tr><td><strong>Hybride</strong></td><td>Un système fail passive principal + un système indépendant (par exemple guidage HUD) pour terminer manuellement</td><td>Équivalent fail operational</td></tr></tbody></table></div>
<ul><li>L'atterrissage automatique utilise le <strong>radioaltimètre</strong> (arrondi, réduction des gaz, annonces) et le guidage ILS ou GLS ; avec un seul PA, la remise de gaz est manuelle ; avec deux PA engagés, elle peut être automatique.</li>
<li>La surveillance par le pilote reste essentielle : en cas de doute après la hauteur d'alerte, poursuite si fail operational, sinon remise de gaz.</li></ul>
<h2>Automanette (auto-poussée)</h2>
<ul><li>Deux familles de modes : <strong>SPEED / MACH</strong> (la poussée tient une vitesse) et <strong>THRUST</strong> (poussée fixée : montée, ralenti, décollage), la vitesse étant alors tenue par la profondeur.</li>
<li>Paramètres commandés : N1 ou EPR selon les moteurs ; limites calculées par le FADEC ou le FMS (base de performances).</li>
<li>Au décollage : poussée tenue (N1/EPR) ; en montée en V/S, l'automanette est en mode SPEED.</li>
<li>Protections : en loi normale, l'automatisme peut appliquer la pleine poussée à forte incidence (alpha floor sur Airbus).</li>
<li>L'automanette n'intervient pas dans le démarrage des moteurs (géré par le FADEC).</li></ul>
${exam(`<ul><li>Fail passive : pas d'écart, mais pas de poursuite ; fail operational : poursuite après une panne.</li><li>Radioaltimètre indispensable à l'autoland.</li><li>Automanette : mode vitesse ou mode poussée.</li></ul>`)}
${quiz(
  q("Après une panne sous la hauteur d'alerte, un système fail operational…", "…poursuit l'atterrissage automatique."),
  q("En montée en mode V/S, que contrôle l'automanette ?", "La vitesse (mode SPEED), puisque la profondeur tient la vitesse verticale."),
)}` },
      { id: "compensateurs", title: "Trims automatiques, amortisseur de lacet, protections", components: ["ths-jack", "servo-rud", "prim", "adiru"], parts: ["ths-*", "rudder"], layers: ["commandes"], view: "tail",
        keywords: "trim automatique de profondeur Mach trim Mach tuck amortisseur de lacet roulis hollandais gyromètre filtre passe-haut protections du domaine de vol survitesse incidence stick pusher inclinaison",
        html: `<ul><li><strong>Trim automatique de profondeur</strong> : quand le PA est engagé, il déplace le plan horizontal réglable pour annuler l'effort sur la gouverne de profondeur ; à la déconnexion, l'avion reste équilibré (pas d'à-coup).</li>
<li><strong>Mach trim</strong> : au-delà d'un certain Mach, le centre de poussée recule et l'avion tend à piquer (« Mach tuck ») ; le Mach trim applique automatiquement un moment cabreur proportionnel au Mach.</li>
<li><strong>Amortisseur de lacet</strong> : un gyromètre de lacet détecte les oscillations ; le calculateur commande la gouverne de direction (sans déplacer les palonniers) pour amortir le <strong>roulis hollandais</strong>. Un filtre passe-haut (« washout ») laisse passer les oscillations mais ignore le taux de lacet constant d'un virage. Il ne sert pas à coordonner les virages.</li>
<li><strong>Protections du domaine de vol</strong> : survitesse (ordre de cabré automatique), protection d'incidence (sur avion classique : vibreur de manche puis <strong>pousseur de manche</strong> ; sur commandes électriques : loi qui limite l'incidence), protection d'inclinaison et d'assiette. Le pilote peut ou non les contourner selon la philosophie du constructeur.</li></ul>
${a350(`<p>Commandes de vol électriques : la loi normale assure trim automatique, amortissement du roulis hollandais et protections (incidence, vitesse, assiette, inclinaison, facteur de charge). En lois dégradées, certaines protections disparaissent.</p>`)}
${exam(`<ul><li>Mach trim : contre le Mach tuck (moment cabreur).</li><li>Amortisseur de lacet : roulis hollandais, filtre passe-haut, palonniers immobiles.</li><li>Trim auto : évite l'à-coup à la déconnexion du PA.</li></ul>`)}
${quiz(
  q("Pourquoi l'amortisseur de lacet ne contre-t-il pas un virage stabilisé ?", "Son filtre passe-haut élimine le taux de lacet constant ; seules les oscillations sont amorties."),
  q("Quel phénomène le Mach trim corrige-t-il ?", "La tendance à piquer à haut Mach (recul du centre de poussée)."),
)}` },
    ] },
    { id: "systemes", title: "Affichages, gestion du vol et alarmes", topics: [
      { id: "efis", title: "Écrans : PFD, ND, ECAM/EICAS, HUD, EFB", parts: ["cockpit"], view: "cockpit",
        keywords: "EFIS PFD ND modes ARC ROSE PLAN ECAM EICAS LCD CRT HUD SVS EVS EFVS EFB type A type B installé portable DH MDA",
        html: `<ul><li>Écrans <strong>LCD</strong> : faible consommation, peu de chaleur, mais noirs moins profonds et angle de vision limité ; les anciens CRT chauffaient beaucoup.</li>
<li><strong>PFD</strong> : horizon, vitesse (tendance, vitesses caractéristiques, bandes de protection), altitude, vitesse verticale, cap, FMA, déviations ILS. Minima : <strong>DH</strong> référencée au radioaltimètre, <strong>MDA/DA</strong> à l'altitude barométrique.</li>
<li><strong>ND</strong>, modes : ARC ou ROSE NAV (route FMS, avion en position réelle), ROSE VOR/ILS (écarts radio), <strong>PLAN</strong> (carte orientée nord, centrée sur un point choisi, pour vérifier le plan de vol). Superpositions : radar météo, terrain, trafic.</li>
<li><strong>ECAM</strong> (Airbus) / <strong>EICAS</strong> (Boeing) : paramètres moteurs, alarmes et procédures, synoptiques des systèmes.</li>
<li><strong>HUD</strong> : symbologie superposée au paysage (avec désencombrement possible). <strong>SVS</strong> : image synthétique du terrain tirée d'une base de données. <strong>EVS</strong> : image d'une caméra (souvent infrarouge) ; un EFVS homologué peut donner un crédit opérationnel en approche.</li>
<li><strong>EFB</strong> (organiseur électronique de vol) : matériel portable ou installé ; logiciels de <strong>type A</strong> (sans effet sur la sécurité : documentation) et <strong>type B</strong> (effet mineur en cas de panne : cartes, calculs de masse et centrage, performances).</li></ul>
${a350(`<p>Six grands écrans identiques et interchangeables (PFD, ND, EWD, SD, MFD), affichage tête haute selon configuration, listes de vérification électroniques, EFB intégré aux écrans latéraux.</p>`)}
${exam(`<ul><li>DH : radioaltimètre ; MDA : baro.</li><li>Mode PLAN : vérification du plan de vol, orienté nord.</li><li>EFB type A : sans effet sécurité ; type B : effet mineur.</li></ul>`)}
${quiz(
  q("Quel mode du ND permet de parcourir le plan de vol orienté nord ?", "Le mode PLAN."),
  q("Différence entre SVS et EVS ?", "SVS : image synthétique issue d'une base de données ; EVS : image réelle d'un capteur (infrarouge)."),
)}` },
      { id: "fms", title: "FMS : gestion du vol", components: ["fms", "adiru", "gnss-ant", "mmr"], layers: ["sondes"], view: "cockpit",
        keywords: "FMS FMGS MCDU base de données navigation performances AIRAC 28 jours filtre de Kalman position IRS GNSS DME/DME RAIM VNAV LNAV XTK point PBD facteur de performance indice de coût double FMS maître esclave",
        html: `<h2>Fonctions</h2>
<ul><li>Navigation : calcul de position, plan de vol, guidage latéral (LNAV) et vertical (VNAV), radionavigation automatique.</li>
<li>Performances : vitesses optimales (indice de coût CI = coût du temps / coût du carburant ; CI 0 = distance maximale), niveaux optimaux et maximaux, prédictions de carburant et d'heures, point de début de descente.</li>
<li>Bases de données : <strong>navigation</strong> (aérodromes, balises, routes, procédures ; mise à jour selon le cycle AIRAC de 28 jours, la base active doit être en cours de validité) et <strong>performances</strong> (modèles de traînée et de consommation). Le <strong>facteur de performance</strong> ajuste les prédictions de débit au vieillissement de l'avion.</li></ul>
<h2>Calcul de position</h2>
<ul><li>Position IRS mixée avec le <strong>GNSS</strong>, puis DME/DME, VOR/DME, LOC, par un <strong>filtre de Kalman</strong> qui pondère les sources selon leur précision.</li>
<li>Le DME/DME est le recalage radio privilégié ; la perte du GNSS (ou de son intégrité, RAIM) dégrade la précision et peut interdire certaines procédures RNP.</li>
<li>VNAV utilise l'altitude barométrique de l'ADC.</li></ul>
<h2>Interface</h2>
<ul><li><strong>MCDU</strong> : saisies dans le bloc-notes (scratchpad), pages de plan de vol (LEG/F-PLN : route, distances, heures, altitudes et contraintes, carburant), IDENT, POS. Points définis par relèvement/distance (<strong>PBD</strong>) ou intersection de deux relèvements (PB/PB).</li>
<li>Messages : alerte, erreur de saisie, conseil (par exemple « vérifier la position »).</li>
<li><strong>Double FMS</strong> en fonctionnement synchronisé ; en cas de panne de l'un, l'autre poursuit seul.</li>
<li>Le FMS ne connaît pas la LME/MEL : le pilote doit adapter les données (par exemple consommation supplémentaire).</li></ul>
${a350(`<p>FMS (dans les modules avioniques intégrés) avec modes managés (trajectoire FMS) et sélectés (valeurs du FCU), interfacé par les MFD avec clavier et boule de commande.</p>`)}
${exam(`<ul><li>Filtre de Kalman ; priorité GNSS puis DME/DME.</li><li>Base navigation AIRAC 28 jours.</li><li>CI 0 = MRC.</li><li>Facteur de performance : corrige le débit carburant.</li></ul>`)}
${quiz(
  q("Pourquoi le FMS utilise-t-il un filtre de Kalman ?", "Pour combiner les positions issues de capteurs de précisions différentes (IRS, GNSS, DME) en une estimation optimale."),
  q("La base de navigation est expirée. Que faire ?", "Elle ne doit pas être utilisée sans vérification et selon les règles de l'exploitant ; normalement, charger la base en cours de validité."),
)}` },
      { id: "communications", title: "Communications et liaisons de données", components: ["vhf-ant", "hf", "satcom", "xpdr-ant"], layers: ["sondes"], view: "top",
        keywords: "ACARS VHF HF SATCOM CPDLC DCL clairance océanique D-ATIS FANS 1/A ADS-C contrat périodique événement demande ADS-B squitter étendu Inmarsat Iridium pôles",
        html: `<ul><li><strong>Voix</strong> : VHF (portée optique), HF (longue portée, qualité dépendant de l'ionosphère), <strong>SATCOM</strong> (pas de limite d'horizon ni d'effet ionosphérique ; les satellites géostationnaires ne couvrent pas les pôles, contrairement aux constellations en orbite basse).</li>
<li><strong>ACARS</strong> : liaison de données de la compagnie, par VHF, HF ou SATCOM ; messages techniques (pannes, paramètres moteur), opérationnels (heures, carburant), et services ATS : clairance de départ (DCL), <strong>clairance océanique</strong>, <strong>D-ATIS</strong>.</li>
<li><strong>CPDLC</strong> : échange de messages pilote-contrôleur normalisés à la place de la voix (clairances, demandes, accusés de réception) ; réduit l'encombrement des fréquences et les erreurs de compréhension.</li>
<li><strong>FANS</strong> (Future Air Navigation System) : concept OACI de CNS/ATM par satellite ; <strong>FANS 1/A</strong> regroupe CPDLC et ADS-C sur ACARS, utilisé en espace océanique.</li>
<li><strong>ADS-C</strong> (contrat) : l'avion envoie automatiquement sa position et ses intentions selon un contrat : <strong>périodique</strong>, sur <strong>événement</strong> (écart de route ou d'altitude, passage d'un point) ou sur <strong>demande</strong>.</li>
<li><strong>ADS-B</strong> (diffusion) : position GNSS, altitude, vitesse et identification diffusées en continu (squitter étendu en mode S, 1090 MHz) vers le sol et les autres aéronefs.</li></ul>
${exam(`<ul><li>ADS-C : contrats périodique, événement, demande ; ADS-B : diffusion.</li><li>FANS 1/A : CPDLC + ADS-C sur ACARS.</li><li>SATCOM géostationnaire : pas de couverture polaire.</li></ul>`)}
${quiz(
  q("Quelle différence entre ADS-C et ADS-B ?", "ADS-C : rapports envoyés à un organisme selon un contrat ; ADS-B : diffusion permanente à tous les récepteurs."),
  q("Quel moyen de communication reste disponible sur une route transpolaire hors couverture VHF et satellites géostationnaires ?", "La HF (ou un SATCOM en orbite basse)."),
)}` },
      { id: "alertes", title: "Alarmes, alerte de décrochage, radioaltimètre", components: ["aoa", "radalt", "aess"], layers: ["sondes"], view: "below",
        keywords: "rouge ambre vert alarme précaution priorités alerte de décrochage 5 kt 5 % vibreur pousseur avertissement de survitesse configuration au décollage alerte d'altitude radioaltimètre 4,2 4,4 GHz 2500 ft",
        html: `<h2>Philosophie des alarmes</h2>
<ul><li><strong>Rouge</strong> (warning) : action immédiate. <strong>Ambre</strong> (caution) : prise de conscience immédiate, action différée possible. <strong>Vert / blanc / bleu</strong> : information, fonctionnement normal.</li>
<li>Priorités usuelles des alarmes sonores : décrochage, cisaillement de vent, GPWS, puis TCAS.</li></ul>
<h2>Alarmes particulières</h2>
<ul><li><strong>Alerte de décrochage</strong> : à partir de l'incidence (ou d'une vitesse corrigée de la configuration volets/becs). Elle doit commencer avec une marge d'au moins <strong>5 kt ou 5 % de CAS</strong> (la plus grande) avant le décrochage ; sonore et souvent vibreur de manche. Sur avion léger : simple palette sur le bord d'attaque. Sur commandes électriques, elle est complétée par la protection d'incidence.</li>
<li><strong>Survitesse</strong> : au-delà de VMO/MMO, alarme sonore (et rouge).</li>
<li><strong>Configuration au décollage</strong> (sonore) : déclenchée à l'avance des manettes si volets/becs, aérofreins, trim de profondeur ou frein de parc ne sont pas en position de décollage.</li>
<li><strong>Alerte d'altitude</strong> : à l'approche de l'altitude sélectionnée, puis en cas d'écart après l'avoir atteinte.</li></ul>
<h2>Radioaltimètre</h2>
<ul><li>Émet en <strong>4,2–4,4 GHz</strong> (bande SHF), onde modulée en fréquence ; la différence de fréquence entre émission et retour donne la hauteur. Une antenne émission et une antenne réception par système.</li>
<li>Domaine utile jusqu'à environ <strong>2500 ft</strong> ; très précis à basse hauteur.</li>
<li>Utilisé par GPWS, TCAS (inhibitions à basse hauteur), atterrissage automatique (arrondi, réduction des gaz), annonces de hauteur, DH. Sa panne affecte donc ces systèmes.</li></ul>
${exam(`<ul><li>Alerte de décrochage : marge ≥ 5 kt ou 5 % CAS.</li><li>Radioaltimètre : 4,2–4,4 GHz, ≈ 2500 ft, FMCW.</li><li>Rouge = action immédiate.</li></ul>`)}
${quiz(
  q("Vitesse de décrochage 120 kt : à partir de quelle vitesse au plus tard l'alerte doit-elle se déclencher ?", "126 kt : 5 % de 120 = 6 kt, supérieur à 5 kt."),
  q("Quels systèmes sont affectés par une panne de radioaltimètre ?", "GPWS/TAWS, TCAS (inhibitions), atterrissage automatique et automanette (réduction à l'arrondi), annonces de hauteur."),
)}` },
      { id: "taws", title: "TAWS / EGPWS", components: ["radalt", "aess", "gnss-ant"], layers: ["sondes"], view: "below",
        keywords: "GPWS EGPWS TAWS modes 1 à 7 sink rate pull up terrain don't sink too low gear flaps glideslope bank angle windshear base de données terrain alerte anticipée 40 à 60 s 20 à 30 s affichage ND",
        html: `<p>Le <strong>GPWS</strong> utilise le radioaltimètre, l'ADC, l'ILS et la configuration (train, volets). L'<strong>EGPWS</strong> (forme de TAWS) ajoute une <strong>base de données du terrain</strong> et la position (GNSS/FMS) pour regarder devant l'avion.</p>
<div class="tw"><table><thead><tr><th>Mode</th><th>Situation</th><th>Annonce type</th></tr></thead><tbody>
<tr><td>1</td><td>Taux de descente excessif</td><td>SINK RATE, PULL UP</td></tr>
<tr><td>2</td><td>Rapprochement excessif du relief</td><td>TERRAIN TERRAIN, PULL UP</td></tr>
<tr><td>3</td><td>Perte d'altitude après décollage ou remise de gaz</td><td>DON'T SINK</td></tr>
<tr><td>4</td><td>Marge insuffisante avec le sol hors configuration d'atterrissage</td><td>TOO LOW GEAR / FLAPS / TERRAIN</td></tr>
<tr><td>5</td><td>Descente sous le glide</td><td>GLIDESLOPE</td></tr>
<tr><td>6</td><td>Annonces de hauteur, inclinaison excessive</td><td>MINIMUMS, BANK ANGLE</td></tr>
<tr><td>7</td><td>Cisaillement de vent réactif</td><td>WINDSHEAR</td></tr></tbody></table></div>
<ul><li>Fonctions anticipées (EGPWS) : <strong>précaution</strong> environ 40 à 60 s avant l'impact (« TERRAIN AHEAD »), <strong>alarme</strong> environ 20 à 30 s avant (« TERRAIN AHEAD, PULL UP ») ; affichage du relief sur le ND ; plancher de franchissement du terrain près des pistes.</li>
<li>Une position imprécise rend l'affichage et les alertes anticipées peu fiables (pas les modes de base, qui reposent sur le radioaltimètre).</li>
<li>Le GPWS n'est pas un détecteur prédictif de cisaillement (c'est le rôle du radar météo) ; le mode 7 réagit au cisaillement rencontré.</li>
<li>Réaction à « PULL UP » : action immédiate, pleine poussée, assiette maximale compatible avec l'alerte de décrochage, sans attendre de confirmation visuelle.</li></ul>
${exam(`<ul><li>Mode 1 descente, 2 relief, 3 perte après décollage, 4 configuration, 5 glide, 6 annonces/inclinaison, 7 cisaillement.</li><li>Alerte anticipée : base de données + position.</li></ul>`)}
${quiz(
  q("Après un décollage, l'avion perd de l'altitude. Quel mode et quelle annonce ?", "Mode 3 : « DON'T SINK »."),
  q("Pourquoi l'alerte anticipée nécessite-t-elle une bonne position ?", "Elle compare la trajectoire prévue au relief de la base de données autour de la position calculée."),
)}` },
      { id: "tcas", title: "Transpondeur et TCAS II", components: ["xpdr-ant", "aess"], layers: ["sondes"], view: "top",
        keywords: "radar secondaire 1030 MHz 1090 MHz mode A 4096 codes mode C altitude pression mode S adresse 24 bits TCAS II antenne directionnelle TA RA vertical coordination inversion trafic proche autre trafic symboles",
        html: `<h2>Transpondeur</h2>
<ul><li>Principe du <strong>radar secondaire</strong> : interrogation sol sur <strong>1030 MHz</strong>, réponse de l'avion sur <strong>1090 MHz</strong>.</li>
<li><strong>Mode A</strong> : code d'identification à 4 chiffres (4096 codes). <strong>Mode C</strong> : altitude pression, par pas de 100 ft. <strong>Mode S</strong> : interrogation sélective par adresse unique (24 bits), altitude par pas de 25 ft, liaison de données (identification, paramètres de vol, ADS-B par squitter étendu).</li></ul>
<h2>TCAS II</h2>
<ul><li>Interroge les transpondeurs voisins indépendamment du sol ; antennes <strong>directionnelles</strong> au-dessus et en dessous du fuselage (gisement), distance par le temps de réponse, altitude par la réponse mode C/S.</li>
<li><strong>TA</strong> (avis de trafic, environ 20 à 48 s avant le point de rapprochement maximal) : prise de conscience, pas de manœuvre. <strong>RA</strong> (avis de résolution, environ 15 à 35 s avant) : manœuvre <strong>verticale</strong> uniquement (« CLIMB », « DESCEND », « ADJUST VERTICAL SPEED », « MONITOR VERTICAL SPEED »).</li>
<li>Le seuil est fondé sur le <strong>temps</strong> avant rapprochement (tau) plutôt que sur la distance.</li>
<li>Cible avec transpondeur mode A seul : TA uniquement. Cible <strong>sans transpondeur</strong> : invisible. Deux avions équipés de TCAS II coordonnent leurs RA en mode S. Un RA peut être renforcé ou <strong>inversé</strong> (« CLIMB, CLIMB NOW » après « DESCEND »).</li>
<li>À basse hauteur, les RA sont progressivement inhibés (TA seuls sous environ 1000 ft).</li>
<li>Conduite : suivre le RA promptement et précisément, même contre une clairance ATC ou un autre avis du contrôle ; prévenir le contrôle ; revenir à la clairance après « CLEAR OF CONFLICT ». En TA ONLY, aucun RA.</li></ul>
<h2>Symboles</h2>
<p>Losange blanc vide : autre trafic. Losange blanc plein : trafic proche (dans 6 NM et ±1200 ft). Cercle ambre plein : TA. Carré rouge plein : RA. Chiffres : altitude relative en centaines de pieds, flèche pour une vitesse verticale significative.</p>
${a350(`<p>TCAS intégré au système de surveillance AESS (avec TAWS, radar météo et transpondeur) ; mode AP/FD TCAS : le pilote automatique ou le directeur de vol peut suivre le RA.</p>`)}
${exam(`<ul><li>1030 interrogation / 1090 réponse.</li><li>RA uniquement vertical ; cible mode A : TA seul ; sans transpondeur : invisible.</li><li>RA prioritaire sur l'ATC.</li><li>Symboles : losange vide/plein, cercle ambre, carré rouge.</li></ul>`)}
${quiz(
  q("Un intrus a un transpondeur mode A sans report d'altitude. Quels avis possibles ?", "Uniquement des TA : sans altitude, aucun RA ne peut être calculé."),
  q("Le contrôleur ordonne une descente alors que le TCAS ordonne « CLIMB ». Que faire ?", "Suivre le RA (montée) et en informer le contrôle."),
  q("Que représente un carré rouge plein sur le ND ?", "Un intrus générant un RA."),
)}` },
      { id: "enregistreurs", title: "Enregistreurs, maintenance et calculateurs", components: ["cvr", "fdr", "elt"], layers: ["sondes"], view: "tail",
        keywords: "FDR 25 h CVR 2 h 25 h balise sous-marine 90 jours ELT 406 MHz ACMS QAR suivi des données de vol bus de données ARINC 429 AFDX mémoire ROM RAM EEPROM niveaux de criticité logiciel DAL A catastrophique",
        html: `<h2>Enregistreurs</h2>
<ul><li>Placés à l'arrière, zone la mieux préservée ; coques orange résistant au choc, au feu et à l'immersion, munies d'une balise sous-marine (ULB, autonomie portée à 90 jours sur les avions récents).</li>
<li><strong>FDR</strong> : paramètres de vol, au moins les <strong>25 dernières heures</strong> ; mémoire statique (les anciens utilisaient une bande magnétique). Démarre avant que l'avion se déplace par ses propres moyens.</li>
<li><strong>CVR</strong> : conversations, radio, micro d'ambiance du poste. Durée historique 30 min puis 2 h ; <strong>25 h</strong> pour les avions lourds récents (règle européenne en vigueur depuis 2021). La valeur de 30 min, encore citée dans certains supports, est dépassée.</li>
<li><strong>ELT</strong> : balise de détresse sur <strong>406 MHz</strong> (satellites), avec souvent un signal de radioralliement sur 121,5 MHz.</li>
<li>Maintenance : systèmes de surveillance (ACMS) et enregistreurs à accès rapide (QAR) pour le suivi des données de vol de l'exploitant et l'analyse des tendances ; les rapports de pannes sont transmis par ACARS.</li></ul>
<h2>Calculateurs numériques</h2>
<ul><li>Le processeur échange avec la mémoire par trois bus : <strong>adresses</strong>, <strong>données</strong>, <strong>commande</strong>. Mémoires : ROM (programmes figés), RAM (travail, volatile), EPROM/EEPROM (reprogrammables, non volatiles).</li>
<li>Entre équipements : bus série, par exemple <strong>ARINC 429</strong> (unidirectionnel, un émetteur, plusieurs récepteurs) ou réseaux de type Ethernet redondant (<strong>AFDX</strong>).</li>
<li>Niveaux de criticité logicielle : <strong>A</strong> (panne catastrophique), B (dangereuse), C (majeure), D (mineure), E (sans effet).</li></ul>
${a350(`<p>Avionique modulaire intégrée (IMA) reliée par un réseau AFDX ; enregistreurs combinés et maintenance centralisée avec transmission des pannes au sol.</p>`)}
${exam(`<ul><li>FDR 25 h ; CVR 2 h, 25 h sur avions lourds récents.</li><li>ELT 406 MHz.</li><li>Bus d'adresses, de données, de commande ; ARINC 429 unidirectionnel.</li><li>DAL A = catastrophique.</li></ul>`)}
${quiz(
  q("Pourquoi les enregistreurs sont-ils placés à l'arrière ?", "C'est la partie de l'avion statistiquement la moins détruite lors d'un accident."),
  q("Quel niveau de criticité pour un logiciel dont la panne peut être catastrophique ?", "Niveau A."),
)}` },
    ] },
  ],
};
