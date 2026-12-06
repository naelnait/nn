// 031 — Mass and balance
import { exam, a350, f } from "../_h.js";
export default {
  code: "031", id: "masse", name: "Mass and balance",
  chapters: [
    { id: "masses", title: "Masses", topics: [
      { id: "definitions", title: "Limiting and structural masses", parts: ["wing-*", "main-gear-*", "fuselage"], layers: ["carburant"], view: "overview",
        keywords: "MTOW MLW MZFW DOM TOW dry operating mass traffic load",
        html: `<ul><li><strong>Dry operating mass</strong> (DOM): equipped aircraft + crew + catering and service equipment, without fuel or traffic load.</li><li><strong>ZFM</strong> = DOM + traffic load; limited by the <strong>MZFW</strong> (bending at the wing root: fuel in the wing relieves the wing).</li><li><strong>TOM</strong> = ZFM + take-off fuel; limited by the <strong>MTOW</strong> (structure, performance).</li><li><strong>LM</strong> = TOM − trip fuel; limited by the <strong>MLW</strong> (landing gear, structure at impact).</li></ul>
${f("Max TOM = min( MTOW ; MZFW + take-off fuel ; MLW + trip fuel ; performance-limited mass )")}
${a350(`<p>MTOW up to 283 t depending on the weight variant; MLW and MZFW also depend on the certified variant.</p>`)}
${exam(`<p>Max traffic load = the smallest of the three margins (MZFW, MTOW, MLW) once the fuel is fixed.</p>`)}` },
    ] },
    { id: "centrage", title: "Centre of gravity", topics: [
      { id: "cg", title: "Centre of gravity, moments and %MAC", parts: ["fuselage", "wing-*", "ths-*"], overlays: ["forces"], view: "side",
        keywords: "arm moment index MAC mean aerodynamic chord limits",
        html: `${f("CG arm = Σ moments / Σ masses ; moment = mass × arm")}
<p>The CG is often expressed in <strong>% of MAC</strong> (mean aerodynamic chord): %MAC = (CG arm − arm of the MAC leading edge) / MAC length × 100. Load sheets use <strong>indices</strong> (reduced moments) to simplify the sums.</p>
<p>Moving a mass m through a distance d: ΔCG = m·d / total mass.</p>
<ul><li>Forward CG: stability ↑, Vs ↑, fuel burn ↑, rotation forces ↑.</li><li>Aft CG: stability ↓, risk of tail tipping on the ground during loading.</li></ul>
${exam(`<p>The take-off THS setting depends on the CG; a CG error can upset the rotation.</p>`)}` },
      { id: "carburant", title: "Effect of fuel and loading", layers: ["carburant"], parts: ["cargo-doors"], view: "below",
        keywords: "fuel burn CG shift holds ULD containers floor limits",
        html: `<p>In flight, fuel burn moves the centre of gravity according to the tank layout; the load sheet checks the CG at ZFM and TOM, and the fuel curve stays inside the envelope.</p>
<p>Holds: running load (kg/m) and area load (kg/m²) limits of the floor, containers and pallets (ULD) secured, compartment limits respected. Dangerous goods: segregation and notification to the commander (NOTOC).</p>` },
    ] },
  ],
};
