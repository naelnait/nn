// 031 — Masse et centrage
import { exam, a350, f } from "./_h.js";
export default {
  code: "031", id: "masse", name: "Masse et centrage",
  chapters: [
    { id: "masses", title: "Masses", topics: [
      { id: "definitions", title: "Masses limites et structurales", parts: ["wing-*", "main-gear-*", "fuselage"], layers: ["carburant"], view: "overview",
        keywords: "MTOW MLW MZFW DOM TOW masse à vide de base charge marchande",
        html: `<ul><li><strong>Masse de base</strong> (DOM, dry operating mass) : avion équipé + équipage + armement commercial, sans carburant ni charge marchande.</li><li><strong>ZFM</strong> = DOM + charge marchande ; limitée par la <strong>MZFW</strong> (flexion à l'emplanture : le carburant dans l'aile soulage la voilure).</li><li><strong>TOM</strong> = ZFM + carburant au décollage ; limitée par la <strong>MTOW</strong> (structure, performances).</li><li><strong>LM</strong> = TOM − carburant d'étape ; limitée par la <strong>MLW</strong> (train, structure à l'impact).</li></ul>
${f("TOM max = min( MTOW ; MZFW + carburant décollage ; MLW + carburant d'étape ; masse limitée performances )")}
${a350(`<p>MTOW jusqu'à 283 t selon la variante de masse ; les MLW et MZFW dépendent aussi de la variante certifiée.</p>`)}
${exam(`<p>Charge marchande max = la plus petite des trois marges (MZFW, MTOW, MLW) une fois le carburant fixé.</p>`)}` },
    ] },
    { id: "centrage", title: "Centrage", topics: [
      { id: "cg", title: "Centre de gravité, moments et %MAC", parts: ["fuselage", "wing-*", "ths-*"], overlays: ["forces"], view: "side",
        keywords: "bras de levier moment index MAC corde aérodynamique moyenne limites",
        html: `${f("Bras du CG = Σ moments / Σ masses ; moment = masse × bras")}
<p>Le centrage s'exprime souvent en <strong>% de MAC</strong> (corde aérodynamique moyenne) : %MAC = (bras CG − bras du bord d'attaque de la MAC) / longueur MAC × 100. Les devis utilisent des <strong>indices</strong> (moments réduits) pour simplifier les additions.</p>
<p>Déplacer une masse m d'une distance d : ΔCG = m·d / masse totale.</p>
<ul><li>Centrage avant : stabilité ↑, Vs ↑, consommation ↑, efforts de rotation ↑.</li><li>Centrage arrière : stabilité ↓, risque de basculement au sol (tail tipping) en chargement.</li></ul>
${exam(`<p>Le calage du THS au décollage dépend du centrage ; une erreur de centrage peut fausser la rotation.</p>`)}` },
      { id: "carburant", title: "Effet du carburant et du chargement", layers: ["carburant"], parts: ["cargo-doors"], view: "below",
        keywords: "consommation déplacement CG soutes ULD conteneurs limites de plancher",
        html: `<p>Pendant le vol, la consommation déplace le centre de gravité selon l'implantation des réservoirs ; le devis vérifie le centrage à la ZFM et à la TOM, et la courbe de carburant reste dans l'enveloppe.</p>
<p>Soutes : limites de charge linéaire (kg/m) et surfacique (kg/m²) du plancher, conteneurs et palettes (ULD) arrimés, compartiments à respecter. Marchandises dangereuses : séparation et notification au commandant (NOTOC).</p>` },
    ] },
  ],
};
