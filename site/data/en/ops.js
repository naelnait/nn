// 070 — Operational procedures
import { exam, a350 } from "../_h.js";
export default {
  code: "070", id: "ops", name: "Operational procedures",
  chapters: [
    { id: "hiver", title: "Cold weather operations", topics: [
      { id: "degivrage", title: "Ground de-icing and anti-icing", parts: ["wing-*", "ths-*", "fin"], layers: ["antigivrage"], view: "top",
        keywords: "fluid type I II IV holdover time clean aircraft concept one step two step",
        html: `<p><strong>Clean aircraft concept</strong>: take-off is prohibited with frost, snow or ice on the critical surfaces (wing, tail, control surfaces).</p>
<ul><li><strong>Type I</strong> fluid (heated, low viscosity): de-ices, little protection.</li><li><strong>Types II and IV</strong> (thickened): longer protection; they shear off during the take-off run above a certain speed.</li><li><strong>One step</strong> (hot diluted fluid) or <strong>two steps</strong> (de-icing then anti-icing within 3 min).</li><li><strong>Holdover time</strong> counted from the start of the final application; beyond it, inspection or a new treatment.</li></ul>
<p>During treatment: bleed air (packs) off or as per procedure, APU as per the manufacturer, to avoid glycol fumes in the cabin.</p>` },
    ] },
    { id: "urgences", title: "Abnormal situations", topics: [
      { id: "evacuation", title: "Emergency evacuation", parts: ["doors"], components: ["slide", "emer-light"], layers: ["oxygene", "feux"], view: "side",
        keywords: "evacuation armed slide 90 seconds exit engine fire",
        html: `<p>The commander decides; full stop, parking brake, engines shut down (FIRE pushbuttons if needed), evacuation announcement. Cabin crew assess each exit (fire, water, obstruction) before opening it; slides armed.</p>
<p>Aircraft certification: 90 s using half of the exits; in service, the speed depends on passenger discipline (no baggage).</p>` },
      { id: "depressurisation", title: "Depressurisation and emergency descent", components: ["crew-mask", "pax-mask", "outflow", "safety-valve"], layers: ["oxygene", "pneumatique"], view: "side",
        anim: { speedbrake: 1 }, controls: ["spoilers"],
        keywords: "emergency descent speed brakes MMO VMO 10000 ft masks 7700",
        html: `<ol><li>Oxygen masks on, communication established.</li><li>Emergency descent: turn off the airway if needed, thrust idle, <strong>speed brakes</strong>, high speed (up to MMO/VMO if the structure is intact, reduced if damaged).</li><li>Towards <strong>10,000 ft</strong> or the minimum safe altitude if higher; transponder 7700, MAYDAY.</li></ol>` },
      { id: "feu-moteur", title: "Engine fire in flight", parts: ["engine-*"], components: ["fire-loop-eng", "fire-bottle-eng", "lp-valve", "fire-sov"], layers: ["incendie"], view: "engine",
        keywords: "engine fire FIRE pushbutton agent discharge 30 seconds",
        html: `<p>After the critical phase (aircraft under control, above a safe height): thrust lever of the affected engine to idle, engine master switch OFF, <strong>FIRE</strong> pushbutton (isolates fuel, hydraulics, bleed, generation), discharge agent 1 (after a delay per procedure), agent 2 if the fire persists after 30 s. Land as soon as possible.</p>
${a350(`<p>One FIRE pushbutton per engine and for the APU, two agents per engine.</p>`)}` },
    ] },
    { id: "speciales", title: "Special operations", topics: [
      { id: "lvo", title: "Low visibility operations", components: ["ils-ant", "radalt", "mmr"], layers: ["sondes"], view: "front",
        keywords: "LVP CAT II CAT III RVR DH alert height fail operational",
        html: `<p>Approval of the operator, the aircraft and the crew; LVP in force at the aerodrome (ILS sensitive areas protected). CAT III: automatic landing with a "fail-passive" system (a failure disconnects without an unwanted manoeuvre) or a "fail-operational" one (a failure does not prevent the automatic landing).</p>` },
    ] },
  ],
};
