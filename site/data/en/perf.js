// 032 — Performance
import { exam, a350, f } from "../_h.js";
export default {
  code: "032", id: "perf", name: "Performance",
  chapters: [
    { id: "decollage", title: "Take-off", topics: [
      { id: "distances-declarees", title: "Declared distances: TORA, TODA, ASDA, LDA", scene: "declared", parts: [],
        keywords: "TORA TODA ASDA LDA stopway clearway displaced threshold declared distances runway",
        html: `<p>The view shows a 3000 m runway with a 300 m displaced threshold, a 200 m stopway and a 400 m clearway. The coloured bars beside the runway are the four distances published by the aerodrome operator (AIP).</p>
<figure class="rwy-fig"><svg viewBox="0 0 640 250" role="img" aria-label="Declared distances diagram">
<style>.t{font:600 12px Inter,system-ui,sans-serif;fill:#e6edf5}.s{font:11px Inter,system-ui,sans-serif;fill:#9fb0c3}</style>
<rect x="0" y="0" width="640" height="250" fill="#14211a" rx="8"/>
<rect x="40" y="60" width="480" height="34" fill="#34373c"/>
<rect x="520" y="60" width="32" height="34" fill="#55585d"/>
<path d="M524 66l10 11-10 11M536 66l10 11-10 11" stroke="#e0b12a" stroke-width="3" fill="none"/>
<rect x="520" y="40" width="64" height="74" fill="none" stroke="#6fe0a0" stroke-dasharray="5 4"/>
<line x1="88" y1="60" x2="88" y2="94" stroke="#fff" stroke-width="3"/>
<g stroke="#fff" stroke-width="2"><path d="M50 77h26M70 72l7 5-7 5"/></g>
<line x1="40" y1="77" x2="520" y2="77" stroke="#fff" stroke-dasharray="8 6" opacity=".55"/>
<text class="s" x="40" y="30">Displaced threshold</text><text class="s" x="470" y="30">Stopway</text><text class="s" x="560" y="30">Clearway</text>
<g font-family="Inter,system-ui,sans-serif">
<line x1="40" y1="128" x2="520" y2="128" stroke="#4cc2ff" stroke-width="5"/><text class="t" x="44" y="146">TORA = 3000 m</text>
<line x1="40" y1="160" x2="552" y2="160" stroke="#ff9f43" stroke-width="5"/><text class="t" x="44" y="178">ASDA = TORA + stopway = 3200 m</text>
<line x1="40" y1="192" x2="584" y2="192" stroke="#5ee08f" stroke-width="5"/><text class="t" x="44" y="210">TODA = TORA + clearway = 3400 m</text>
<line x1="88" y1="224" x2="520" y2="224" stroke="#c58bff" stroke-width="5"/><text class="t" x="92" y="242">LDA = from the displaced threshold = 2700 m</text>
</g>
<text class="s" x="300" y="52">Runway 09 →</text>
</svg><figcaption>Example runway: 3000 m, displaced threshold 300 m, stopway 200 m, clearway 400 m.</figcaption></figure>
<ul><li><strong>TORA</strong> (take-off run available): runway length usable for the take-off ground run.</li>
<li><strong>ASDA</strong> (accelerate-stop distance available) = TORA + stopway. Used for the rejected take-off.</li>
<li><strong>TODA</strong> (take-off distance available) = TORA + clearway. Used for the distance to 35 ft.</li>
<li><strong>LDA</strong> (landing distance available): from the threshold (displaced here) to the end of the runway.</li></ul>
<p>The <strong>stopway</strong> must be able to support the aircraft during a stop; it is not usable for the normal take-off run. The <strong>clearway</strong> is an obstacle-free area (above a plane rising at 1.25 %) under the control of the aerodrome; the aircraft does not roll on it, it flies over it.</p>
${exam(`<p>Always TORA ≤ ASDA and TORA ≤ TODA. In the calculations, the usable clearway is limited to half of the airborne distance between VLOF and 35 ft ("TORA + ½ airborne segment" rule).</p>`)}` },
      { id: "vitesses", title: "V1, VR, V2 and take-off distances", scene: "takeoff", parts: ["flap-*", "slat-*", "engine-*"], anim: { slats: 0.75, flaps: 0.3, fan: 1 }, controls: [],
        keywords: "V1 VR V2 VEF TODA ASDA TORA rejected continued take-off",
        html: `<p>The animation shows an all-engines take-off (accelerated time): V1, VR and VLOF marks on the runway, rotation to the climb attitude, 35 ft gate. Indicative values (V1 140 kt, VR 145 kt, V2 ≈ 157 kt); they depend on mass and conditions.</p>
<ul><li><strong>V1</strong>: decision speed; beyond it, the take-off is continued after an engine failure. VMCG ≤ V1 ≤ VR, and V1 ≤ VMBE (brake energy).</li><li><strong>VR</strong>: rotation speed (≥ 1.05 VMCA).</li><li><strong>V2</strong>: take-off safety speed, reached at 35 ft with one engine inoperative (≥ 1.13 VSR and ≥ 1.1 VMCA).</li></ul>
<p>Available distances: <strong>TORA</strong> (ground run), <strong>TODA</strong> = TORA + clearway, <strong>ASDA</strong> = TORA + stopway. The required take-off distance is the greater of: one engine failed at VEF (up to 35 ft) and all engines × 1.15.</p>
${exam(`<p>Mass ↑, altitude ↑, temperature ↑, tailwind, upslope, contaminated runway → distances ↑.</p>`)}` },
      { id: "configuration", title: "Configuration choice and reduced thrust", parts: ["flap-*", "slat-*"], view: "wingRear", anim: { slats: 0.85, flaps: 0.5 }, controls: ["flaps"],
        keywords: "CONF 1+F 2 3 flex assumed temperature derate",
        html: `<p>More flap: speeds and ground-run distances ↓, but climb gradient ↓ (drag). Short runway → a more extended configuration; distant obstacles or long runway → a cleaner configuration for the climb.</p>
<p><strong>Reduced thrust</strong> (FLEX / assumed temperature): thrust is computed for a fictitious temperature higher than the ambient one when the runway allows; it reduces wear and EGT. Prohibited on a contaminated runway (per manufacturer); maximum thrust remains available at all times.</p>
${a350(`<p>Take-off configurations 1+F, 2 or 3 depending on runway and obstacles.</p>`)}` },
    ] },
    { id: "montee", title: "Climb and cruise", topics: [
      { id: "segments", title: "Climb segments (twin-engine)", parts: ["engine-*", "main-gear-*"], view: "side", anim: { gear: 0 }, controls: ["gear"],
        keywords: "second segment 2.4 % gross net gradient obstacles 35 ft 1500 ft",
        html: `<div class="tw"><table><thead><tr><th>Segment</th><th>Configuration</th><th>Min gross gradient (twin)</th></tr></thead><tbody>
<tr><td>1st</td><td>Gear retracting, take-off flaps, V2 (V_LOF→)</td><td>&gt; 0 %</td></tr><tr><td><strong>2nd</strong></td><td>Gear up, take-off flaps, V2</td><td><strong>2.4 %</strong> (often limiting)</td></tr><tr><td>3rd</td><td>Level acceleration and flap retraction</td><td>—</td></tr><tr><td>Final</td><td>Clean, maximum continuous thrust, up to 1500 ft</td><td>1.2 %</td></tr></tbody></table></div>
<p>Obstacle clearance: <strong>net</strong> flight path = gross − 0.8 % (twin), clearing obstacles by at least 35 ft.</p>` },
      { id: "croisiere", title: "Cruise, ceiling and cost index", parts: ["wing-*", "engine-*"], view: "top",
        keywords: "optimum altitude step climb cost index LRC MRC specific range",
        html: `<ul><li><strong>Specific range</strong> (NM/kg) = TAS / fuel flow.</li><li><strong>MRC</strong> (maximum range cruise): maximum specific range; <strong>LRC</strong>: 1 % less range for a noticeably higher speed.</li><li><strong>Cost index</strong> (CI) = cost of time / cost of fuel: CI 0 = MRC, high CI = faster.</li><li>The optimum altitude rises as mass decreases (step climbs).</li></ul>` },
    ] },
    { id: "atterrissage", title: "Landing", topics: [
      { id: "distances", title: "Landing distances and contaminated runways", scene: "landing", parts: ["spoiler-*", "reverser-*", "main-gear-*"], components: ["brakes", "antiskid"], anim: { slats: 1, flaps: 1 }, controls: [],
        keywords: "LDA VREF 1.23 VSR 60 % 1.67 1.15 contaminated wet RCAM",
        html: `<p>The animation shows an approach on a 3° path, crossing the threshold at 50 ft, the flare, touchdown (spoilers then reversers) and braking to a stop. Beside the runway: certified distance, required distance (÷ 0.6) and LDA.</p>
<ul><li><strong>VREF</strong> ≥ 1.23 VSR0 (landing configuration).</li><li>Required distance at dispatch (dry runway): certified distance / <strong>0.6</strong> (i.e. × 1.67), from 50 ft.</li><li>Wet runway: a further × 1.15. Contaminated: specific data (and at least the wet value).</li><li>Means of deceleration: ground spoilers (essential), brakes with anti-skid, reversers (not credited on a dry runway).</li></ul>
${exam(`<p>In flight, the landing distance is checked at the time of the approach (in-flight landing distance, 15 % margin according to the surface condition reported via RCAM / GRF).</p>`)}` },
    ] },
  ],
};
