// 033 — Flight planning and monitoring
import { exam, a350 } from "../_h.js";
export default {
  code: "033", id: "prep", name: "Flight planning",
  chapters: [
    { id: "carburant", title: "Fuel", topics: [
      { id: "politique", title: "Fuel calculation (EASA policy)", layers: ["carburant"], view: "top",
        keywords: "fuel planning taxi trip contingency 5 % alternate final reserve 30 min discretionary",
        html: `<div class="tw"><table><thead><tr><th>Item</th><th>Basic rule (CAT.OP.MPA.181, standard scheme)</th></tr></thead><tbody>
<tr><td>Taxi</td><td>Start-up, taxi, APU</td></tr><tr><td>Trip</td><td>Take-off → landing at destination</td></tr>
<tr><td>Contingency</td><td>Usually 5 % of trip fuel (with a minimum, e.g. 5 min holding at 1500 ft)</td></tr>
<tr><td>Alternate</td><td>Go-around → landing at the alternate</td></tr>
<tr><td>Final reserve</td><td><strong>30 min</strong> holding at 1500 ft above the aerodrome (jets)</td></tr>
<tr><td>Additional / discretionary</td><td>As required (EDTO, failure) / commander's decision</td></tr></tbody></table></div>
<p>The minimum fuel at landing protects the final reserve: if it may be used, declare "MINIMUM FUEL", then "MAYDAY FUEL" if the landing will be below it.</p>
${a350(`<p>Capacity ≈ 141,000 L; converted to mass with the actual density at fuelling.</p>`)}` },
    ] },
    { id: "edto", title: "Long-haul", topics: [
      { id: "edto", title: "EDTO / ETOPS and critical points", parts: ["engine-*"], components: ["cargo-bottle"], layers: ["incendie"], view: "overview",
        keywords: "ETOPS EDTO 60 minutes diversion time adequate aerodrome critical point PNR ETP",
        html: `<p>A twin that flies more than <strong>60 min</strong> (at one-engine-inoperative speed, still air) from an adequate aerodrome must be approved for <strong>EDTO</strong> (ETOPS): engine reliability, systems, procedures and critical fuel.</p>
<ul><li>The maximum approved diversion time depends in particular on the capacity of cargo fire suppression and on the time-limited systems.</li><li><strong>Equal time point (ETP)</strong>: same time to reach two aerodromes; it moves into the wind.</li><li><strong>Point of no return (PNR)</strong>: the last point from which the aircraft can return to departure with its reserves.</li><li>Critical fuel scenario: depressurisation + engine failure at the critical point, descent to 10,000 ft.</li></ul>
${a350(`<p>Designed for long EDTO approvals (up to 370 min depending on the approval).</p>`)}` },
    ] },
    { id: "plan", title: "Flight plan", topics: [
      { id: "fpl", title: "ICAO flight plan and NOTAM", parts: ["cockpit"], view: "cockpit",
        keywords: "FPL item 10 equipment PBN RVSM NOTAM filing 3 h",
        html: `<ul><li>File the flight plan at least 60 min before departure (up to 3 h before for IFR flights subject to flow management in Europe).</li><li>Item 10: equipment (radio, navigation, surveillance); item 18: PBN, RVSM, etc.</li><li>Flight folder: weather (TAF, METAR, significant weather charts, winds), NOTAM, performance, mass and balance, fuel.</li></ul>` },
    ] },
  ],
};
