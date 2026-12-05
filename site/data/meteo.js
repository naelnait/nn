// 050 — Météorologie
import { exam, a350, f } from "./_h.js";
export default {
  code: "050", id: "meteo", name: "Météorologie",
  chapters: [
    { id: "atmosphere", title: "Atmosphère", topics: [
      { id: "isa", title: "Atmosphère type (ISA) et température", components: ["tat", "static"], layers: ["sondes"], view: "front",
        keywords: "ISA 15 °C 1013,25 gradient 2 °C 1000 ft tropopause 36090 ft -56,5",
        html: `<ul><li>Niveau de la mer : <strong>15 °C</strong>, <strong>1013,25 hPa</strong>, ρ = 1,225 kg/m³.</li><li>Gradient : <strong>−1,98 °C / 1000 ft</strong> (−6,5 °C/km) jusqu'à la tropopause (<strong>11 km, 36 090 ft</strong>), puis −56,5 °C constant jusqu'à 20 km.</li><li>Pression : environ 1 hPa par 27 ft près du sol ; 500 hPa vers 18 000 ft.</li></ul>
${f("TAT = SAT + échauffement cinétique ;  SAT(K) ≈ TAT(K) / (1 + 0,2·M²)")}
<p>La sonde TAT de l'avion mesure l'air freiné ; les calculateurs en déduisent la SAT, utilisée pour la vitesse du son, la TAS et les performances.</p>` },
    ] },
    { id: "phenomenes", title: "Phénomènes dangereux", topics: [
      { id: "givrage", title: "Givrage en vol", components: ["ice-det", "wai-valve", "eai-valve", "piccolo"], layers: ["antigivrage"], view: "wing",
        keywords: "eau surfondue givre blanc transparent verglas 0 -40 SLD cristaux de glace",
        html: `<p>Le givrage survient quand des gouttelettes d'<strong>eau surfondue</strong> (liquides sous 0 °C) gèlent au contact de l'avion. Plage la plus favorable : 0 à −15 °C ; rare sous −40 °C.</p>
<ul><li><strong>Givre transparent</strong> (clear ice) : grosses gouttes, congélation lente, glace dense qui s'étale et déforme le profil : le plus dangereux.</li><li><strong>Givre blanc</strong> (rime) : petites gouttes, congélation instantanée, glace poreuse sur le bord d'attaque.</li><li><strong>Pluie verglaçante</strong> : pluie sous inversion (couche chaude en altitude) ; très dangereuse.</li><li><strong>Cristaux de glace</strong> à haute altitude près des orages : givrage moteur et sondes (perte de vitesse indiquée).</li></ul>
${exam(`<p>Le givre réduit CL max et l'incidence de décrochage, augmente la traînée et la masse : Vs ↑ sans avertissement fiable.</p>`)}` },
      { id: "orages", title: "Orages, cisaillement et radar météo", components: ["wxr", "aess"], layers: ["sondes"], view: "front",
        keywords: "cumulonimbus microrafale cisaillement grêle radar réflectivité tilt windshear",
        html: `<p>Le cumulonimbus réunit turbulence sévère, givrage, grêle, foudre, <strong>microrafales</strong> (courant descendant qui s'étale au sol : vent de face puis vent arrière violent) et cisaillement.</p>
<ul><li>Le radar voit l'<strong>eau liquide</strong> : la grêle sèche et les cristaux réfléchissent peu. Contourner les échos forts d'au moins 20 NM, au vent de préférence ; ne pas survoler un sommet de près.</li><li>Réglage de l'inclinaison d'antenne (tilt) pour explorer les niveaux utiles ; atténuation : un écho fort peut masquer ce qui est derrière.</li><li>Cisaillement à basse altitude : alarme prédictive (radar) et réactive ; manœuvre de sortie : poussée max, assiette de référence, configuration inchangée.</li></ul>` },
      { id: "turbulence", title: "Courant-jet et turbulence en air clair", parts: ["wing-*"], view: "overview",
        keywords: "jet stream CAT tropopause 60 kt cisaillement vertical",
        html: `<p>Le <strong>courant-jet</strong> est un vent fort (≥ 60 kt) près de la tropopause, au-dessus des zones de fort contraste thermique (fronts polaires). La <strong>turbulence en air clair</strong> (CAT) se trouve surtout du côté froid (polaire), sous l'axe, et là où le cisaillement vertical est fort.</p>
<p>En long-courrier, on exploite le jet vers l'est et on l'évite vers l'ouest ; en turbulence, réduire à la vitesse de pénétration recommandée et garder l'automanette selon les procédures.</p>` },
    ] },
  ],
};
