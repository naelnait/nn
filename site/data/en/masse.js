// 031 — Mass and balance
import { exam, a350, f, q, quiz } from "../_h.js";
export default {
  code: "031", id: "masse", name: "Mass and balance",
  chapters: [
    { id: "masses", title: "Masses", topics: [
      { id: "definitions", title: "Limiting and structural masses", parts: ["wing-*", "main-gear-*", "fuselage"], layers: ["carburant"], view: "overview",
        keywords: "MTOM MLM MZFM MRM DOM BEM TOM ZFM traffic load useful load operating mass performance-limited mass",
        html: `<h2>Definitions</h2>
<div class="tw"><table><tbody>
<tr><td><strong>Basic empty mass</strong> (BEM)</td><td>Aircraft with fixed equipment, non-consumable fluids, unusable fuel, oil; obtained by weighing</td></tr>
<tr><td><strong>Dry operating mass</strong> (DOM)</td><td>BEM + crew and their baggage + catering and removable passenger service equipment: everything except usable fuel and traffic load</td></tr>
<tr><td><strong>Traffic load</strong></td><td>Passengers, baggage, cargo, mail (including non-revenue load)</td></tr>
<tr><td><strong>Zero fuel mass</strong> (ZFM)</td><td>DOM + traffic load</td></tr>
<tr><td><strong>Operating mass</strong> (OM)</td><td>DOM + take-off fuel</td></tr>
<tr><td><strong>Take-off mass</strong> (TOM)</td><td>ZFM + take-off fuel (= OM + traffic load)</td></tr>
<tr><td><strong>Landing mass</strong> (LM)</td><td>TOM − trip fuel</td></tr>
<tr><td><strong>Ramp / taxi mass</strong></td><td>TOM + taxi fuel</td></tr></tbody></table></div>
<h2>Structural limits</h2>
<ul><li><strong>MZFM</strong>: with no fuel in the wing, nothing offsets the lift bending the wing: the bending moment at the wing root is greatest. Any mass above it must be (wing) fuel.</li>
<li><strong>MTOM</strong>: structure (flight and ground loads); it may be reduced by performance (runway, climb, obstacles, tyres, brakes): the lowest is the <strong>regulated take-off mass</strong>.</li>
<li><strong>MLM</strong>: strength of the gear and structure on impact (certified touchdown rate of descent); may also be limited by landing performance.</li>
<li><strong>MRM / MTW</strong> (maximum ramp/taxi mass): ground strength, slightly above the MTOM.</li></ul>
${f("Max TOM = min( regulated MTOM ; MZFM + take-off fuel ; MLM + trip fuel )")}
${f("Max traffic load = max TOM − DOM − take-off fuel")}
<h2>Example</h2>
<p>MTOM 280 t, MLM 207 t, MZFM 195 t, DOM 140 t, take-off fuel 80 t, trip 70 t.</p>
<ul><li>By MZFM: 195 − 140 = <strong>55 t</strong>.</li>
<li>By MTOM: 280 − 80 − 140 = 60 t.</li>
<li>By MLM: TOM ≤ 207 + 70 = 277 t → 277 − 80 − 140 = 57 t.</li></ul>
<p>Maximum traffic load: <strong>55 t</strong>, limited by the MZFM.</p>
${a350(`<p>MTOW up to 283 t depending on the weight variant; MLW and MZFW also depend on the certified variant.</p>`)}
${exam(`<ul><li>DOM = BEM + crew + catering.</li><li>Max traffic load = the smallest of the three margins (MZFM, MTOM, MLM) once fuel is fixed.</li><li>The MZFM protects the wing root.</li></ul>`)}
${quiz(
  q("Why does an MZFM exist when the MTOM is higher?", "Fuel in the wing opposes lift and reduces bending at the root; without it, the fuselage mass must be lower so as not to overload the wing-fuselage junction."),
  q("Take-off mass 255 t, trip 60 t, MLM 190 t. Is this possible?", "No: the landing mass would be 195 t, above the MLM; the TOM must be reduced by at least 5 t (traffic load or fuel not required)."),
)}` },
      { id: "standards", title: "Standard masses and weighing", parts: ["cabin-windows", "cargo-doors"], view: "side",
        keywords: "standard masses adult 84 kg child 35 kg infant baggage 13 kg 15 kg crew 85 kg 75 kg weighing 4 years 9 years fleet 0.5 %",
        html: `<h2>Standard masses (Europe, 30 seats or more)</h2>
<div class="tw"><table><tbody>
<tr><td>Adult</td><td><strong>84 kg</strong> (hand baggage included)</td></tr>
<tr><td>Child (2 to 12 years)</td><td><strong>35 kg</strong></td></tr>
<tr><td>Infant (under 2, on a lap)</td><td>Included in the adult's mass</td></tr>
<tr><td>Checked baggage</td><td>Domestic flights 11 kg; within the European region 13 kg; intercontinental 15 kg; others 13 kg</td></tr>
<tr><td>Crew</td><td>Flight crew 85 kg, cabin crew 75 kg (baggage included)</td></tr></tbody></table></div>
<ul><li>For fewer than 30 seats, different values (male/female) apply; below 10 seats, a declared or estimated mass may be used.</li>
<li>Atypical groups (sports team, military): actual masses or specific standard masses. The operator may establish its own values by statistical survey.</li>
<li>Cargo and mail are always weighed.</li></ul>
<h2>Aircraft weighing</h2>
<ul><li>On entry into service, then every <strong>4 years</strong> when individual masses are used, every <strong>9 years</strong> for fleet sample weighing.</li>
<li>Re-weigh (or calculate) if accumulated changes exceed ±0.5 % of the MLM or move the CG by more than 0.5 % MAC.</li>
<li>A fleet mass may be used if each aircraft's DOM stays within ±0.5 % of the MLM from the fleet mean and its CG within ±0.5 % MAC.</li>
<li>Weighing is done in a hangar, aircraft level, on three points; empty mass and CG arm are derived.</li></ul>
${exam(`<ul><li>Adult 84 kg, child 35 kg; baggage 13 kg (Europe), 15 kg (intercontinental).</li><li>Weighing: 4 years (individual), 9 years (fleet).</li></ul>`)}
${quiz(
  q("Intercontinental flight, 280 adults, 10 children, 290 bags. Standard mass?", "280 × 84 + 10 × 35 + 290 × 15 = 23,520 + 350 + 4350 = <strong>28,220 kg</strong>."),
)}` },
    ] },
    { id: "centrage", title: "Balance", topics: [
      { id: "cg", title: "Centre of gravity, moments and %MAC", parts: ["fuselage", "wing-*", "ths-*"], overlays: ["forces"], view: "side",
        keywords: "datum arm station moment index MAC mean aerodynamic chord mass shift adding mass forward aft limits",
        html: `<h2>Concepts</h2>
<ul><li><strong>Datum</strong>: vertical reference plane chosen by the manufacturer; <strong>arm</strong>: distance of a mass from the datum (positive aft); <strong>station</strong>: a location identified by its arm.</li>
<li><strong>Moment</strong> = mass × arm. The CG is the point where the total mass acts.</li></ul>
${f("CG arm = Σ moments / Σ masses")}
${f("%MAC = (CG arm − arm of the MAC leading edge) / MAC length × 100")}
<p>Load sheets use <strong>indices</strong> to avoid large numbers:</p>
${f("Index = mass × (arm − reference arm) / C + K")}
<h2>Moving, adding or removing a mass</h2>
${f("Shift: Δx = m × d / M     ;     mass to move: m = M × Δx / d")}
${f("Add or remove: x_new = (M·x + m·x_m) / (M ± m)")}
<p>Example: 180,000 kg aircraft, CG at 30.0 m. 1500 kg of cargo is moved 20 m forward: Δx = 1500 × 20 / 180,000 ≈ 0.17 m → CG at 29.83 m.</p>
<p>Example: MAC 10 m, leading edge at 27 m, CG at 29.83 m: %MAC = 2.83 / 10 × 100 ≈ <strong>28.3 %</strong>.</p>
<h2>Effects</h2>
<div class="tw"><table><thead><tr><th>Forward CG</th><th>Aft CG</th></tr></thead><tbody>
<tr><td>More stability, larger elevator forces (rotation and flare harder)</td><td>Less stability, more sensitive aircraft; at the aft limit, neutral stability</td></tr>
<tr><td>More tail download: higher Vs, more drag and fuel burn</td><td>Lower Vs, lower fuel burn</td></tr>
<tr><td>Forward limit: elevator authority (rotation, flare), nose gear load</td><td>Aft limit: stability, controllability, tail tipping on the ground</td></tr></tbody></table></div>
${exam(`<ul><li>Δx = m·d/M.</li><li>%MAC = (CG − LEMAC)/MAC × 100.</li><li>Forward CG: Vs and fuel burn ↑; aft: stability ↓.</li></ul>`)}
${a350(`<p>The take-off THS setting depends on the CG; a CG error makes rotation abnormal. The FMS receives the ZFW and zero-fuel CG entered by the crew, then computes the in-flight CG with the remaining fuel.</p>`)}
${quiz(
  q("M = 200 t, CG 0.2 m too far aft. What mass must be moved 25 m forward?", "m = 200,000 × 0.2 / 25 = <strong>1600 kg</strong>."),
  q("Why does an aft CG reduce fuel burn?", "The horizontal tail must produce less download: the wing carries less lift and induced drag falls."),
)}` },
      { id: "carburant", title: "Loading, holds and the effect of fuel", layers: ["carburant"], parts: ["cargo-doors"], view: "below",
        keywords: "fuel burn CG shift holds ULD containers pallets running load area load restraint tail tipping",
        html: `<h2>Fuel</h2>
<p>In flight, fuel burn moves the centre of gravity according to tank locations and the order of use; the load sheet checks the CG at ZFM, TOM and LM, and the fuel curve must stay within the envelope.</p>
<h2>Holds</h2>
<ul><li><strong>Running (linear) load</strong> (kg per metre of length): limits a package's load according to its length; a short, heavy item is placed on shoring to spread the mass.</li>
<li><strong>Area load</strong> (kg/m²): limits the pressure on the floor; compute mass / contact area.</li>
<li>Limits per compartment and cumulative (forward, aft and bulk holds).</li>
<li><strong>ULDs</strong> (containers and pallets) locked by the floor rails and locks; bulk cargo restrained by nets. An unrestrained package that shifts can take the CG out of limits.</li>
<li>During ground loading: load forward before aft (and unload in reverse) to avoid <strong>tail tipping</strong>; tail stand on some types.</li></ul>
<h2>Dangerous goods and live animals</h2>
<p>Segregation of incompatible classes, separation from animals and radioactive material, notification to the commander (NOTOC).</p>
${quiz(
  q("A 600 kg package rests on 0.4 m². Floor limited to 1200 kg/m². Acceptable?", "600 / 0.4 = 1500 kg/m² &gt; 1200: no; a spreader plate of at least 0.5 m² is needed."),
)}` },
      { id: "devis", title: "Mass and balance documentation (load sheet)", parts: ["cockpit"], view: "cockpit",
        keywords: "load sheet trim sheet last minute change LMC commander signature DOI envelope",
        html: `<p>The <strong>mass and balance documentation</strong> is prepared for each flight by the person responsible for loading and accepted (signed) by the commander before departure.</p>
<h2>Contents</h2>
<ul><li>Registration, flight, date, names of the preparer and the commander.</li>
<li>DOM and dry operating index (DOI), take-off and trip fuel, traffic load by category (adults, children, infants; baggage, cargo, mail) and by compartment.</li>
<li>ZFM, TOM, LM compared with the limits; the margin below the most restrictive limit ("underload").</li>
<li>CG at ZFM, TOM (and LM) as an index and %MAC, within the envelope; take-off stabiliser trim setting.</li>
<li>Passenger distribution by cabin zone (influences the CG).</li></ul>
<h2>Last minute changes (LMC)</h2>
<p>They may be added without a new load sheet if they stay within the operator's limits (number of passengers, baggage mass); beyond, a new load sheet. They are entered on the load sheet and in the planning system.</p>
<p>The load sheet and associated documents are kept for <strong>3 months</strong>. It may be sent by data link (ACARS) and accepted electronically.</p>
${exam(`<ul><li>Load sheet signed by the commander before departure.</li><li>LMC within the operator's limits, otherwise a new load sheet.</li><li>Kept for 3 months.</li></ul>`)}
${quiz(
  q("Five extra passengers board after the load sheet has been issued. What do you do?", "Enter them as a last minute change if within the operator's LMC limit and the mass and balance limits; otherwise issue a new load sheet."),
)}` },
      { id: "exemple", title: "Complete worked example using indices", parts: ["fuselage", "cargo-doors"], layers: ["carburant"], view: "side",
        keywords: "index DOI worked example cabin zones holds ZFM TOM %MAC arm fuel index envelope",
        html: `<p>Fictitious example, rounded figures, to follow the whole chain of an index-based load sheet.</p>
${f("Index = mass (kg) × (arm − 25.0 m) / 2000 + 50   ;   LEMAC = 24.0 m ; MAC = 7.0 m")}
<h2>Data</h2><div class="tw"><table><thead><tr><th>Item</th><th>Mass (kg)</th><th>Arm (m)</th><th>Δ index</th></tr></thead><tbody>
<tr><td>DOM (DOI = 60)</td><td>130,000</td><td>25.15</td><td>—</td></tr>
<tr><td>Cabin A: 60 adults</td><td>5,040</td><td>15</td><td>−25.2</td></tr>
<tr><td>Cabin B: 150 adults</td><td>12,600</td><td>30</td><td>+31.5</td></tr>
<tr><td>Cabin C: 80 adults</td><td>6,720</td><td>40</td><td>+50.4</td></tr>
<tr><td>Forward hold</td><td>6,000</td><td>18</td><td>−21.0</td></tr>
<tr><td>Aft hold</td><td>4,000</td><td>36</td><td>+22.0</td></tr></tbody></table></div>
<h2>Zero fuel</h2><p>ZFM = 164,360 kg; index = 60 − 25.2 + 31.5 + 50.4 − 21.0 + 22.0 = <strong>117.7</strong>.</p>
${f("Arm = 25.0 + (index − 50) × 2000 / mass")}
<p>ZF arm = 25.0 + 67.7 × 2000 / 164,360 ≈ 25.82 m → %MAC = (25.82 − 24.0) / 7.0 ≈ <strong>26.1 %</strong>.</p>
<h2>At take-off</h2><p>Take-off fuel 60,000 kg, fuel index read from the table: −8.0. TOM = 224,360 kg; index = 109.7; arm = 25.0 + 59.7 × 2000 / 224,360 ≈ 25.53 m → <strong>21.9 % MAC</strong>. The fuel, located forward of the zero-fuel CG, moves the CG forward.</p>
<h2>Checks</h2><ul><li>Each mass (ZFM, TOM, LM) below its limit; each point (mass, index) inside the corresponding envelope.</li><li>The take-off CG is used to set the stabiliser.</li><li>If a point is outside the envelope: move cargo or passengers (Δx = m·d/M), or reduce the load.</li></ul>
${quiz(
  q("In the example, the 4,000 kg in the aft hold are moved to the forward hold (18 m). New ZF index?", "Δ = 4000 × (18 − 36) / 2000 = −36 → index 81.7; arm ≈ 25.0 + 31.7 × 2000 / 164,360 ≈ 25.39 m, i.e. ≈ 19.8 % MAC."),
  q("Why use indices rather than moments?", "Moments are very large numbers; the index (scaled and offset) is easy to handle and is plotted directly on the load sheet envelope."),
)}` },
    ] },
  ],
};
