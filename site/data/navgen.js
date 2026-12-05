// 061 — Navigation générale
import { exam, a350, f } from "./_h.js";
export default {
  code: "061", id: "navgen", name: "Navigation générale",
  chapters: [
    { id: "terre", title: "La Terre et les routes", topics: [
      { id: "orthodromie", title: "Orthodromie, loxodromie et convergence", components: ["fms", "adiru"], layers: ["sondes"], view: "top",
        keywords: "grand cercle orthodromie loxodromie convergence des méridiens mille nautique",
        html: `<ul><li><strong>Orthodromie</strong> : arc de grand cercle, plus court chemin ; la route vraie change le long du trajet.</li><li><strong>Loxodromie</strong> : route vraie constante, plus longue (sauf sur l'équateur et les méridiens).</li><li><strong>Convergence</strong> des méridiens entre deux longitudes : Δlong × sin(latitude moyenne). La correction de conversion (orthodromie → loxodromie) vaut la moitié.</li><li>1 NM = 1 minute d'arc de grand cercle ≈ 1852 m.</li></ul>
<p>Le FMS vole des segments orthodromiques entre les points du plan de vol : c'est pourquoi les vols Europe–Amérique du Nord remontent vers les hautes latitudes.</p>
${exam(`<p>Dans l'hémisphère nord, l'orthodromie est toujours du côté du pôle par rapport à la loxodromie.</p>`)}` },
      { id: "temps", title: "Temps, fuseaux et lever/coucher du soleil", parts: ["cockpit"], view: "cockpit",
        keywords: "UTC heure locale 15° par heure ligne de changement de date crépuscule",
        html: `<p>15° de longitude = 1 h. Heure locale moyenne = UTC + longitude Est (en heures) ; heure légale selon le fuseau de l'État. Le franchissement de la ligne de changement de date vers l'ouest ajoute un jour. Le crépuscule civil correspond au soleil à 6° sous l'horizon.</p>` },
    ] },
    { id: "estime", title: "Navigation à l'estime et inertielle", topics: [
      { id: "triangle", title: "Triangle des vitesses", components: ["adiru", "pitot"], layers: ["sondes"], view: "top",
        keywords: "dérive vent cap route vitesse sol TAS règle 1 sur 60",
        html: `<p>Cap + TAS (vecteur air) + vent = route + vitesse sol (vecteur sol). La <strong>dérive</strong> est l'angle entre cap et route.</p>
${f("Dérive max ≈ 60 × Vvent / TAS   ;   règle du 1 sur 60 : 1° d'écart ≈ 1 NM à 60 NM")}
<p>Les centrales inertielles donnent directement vitesse sol, route et dérive ; le vent est calculé par différence avec le vecteur air (ADR).</p>` },
    ] },
  ],
};
