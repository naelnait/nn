// 033 — Flight planning and monitoring
import { exam, a350, f, q, quiz } from "../_h.js";
export default {
  code: "033", id: "prep", name: "Flight planning",
  chapters: [
    { id: "carburant", title: "Fuel", topics: [
      { id: "politique", title: "Fuel calculation (EASA policy)", layers: ["carburant"], view: "top",
        keywords: "taxi trip contingency 5 % 3 % 5 min alternate final reserve 30 min 45 min additional discretionary extra isolated aerodrome decision point predetermined point MINIMUM FUEL",
        html: `<div class="tw"><table><thead><tr><th>Item</th><th>Basic rule (standard scheme, turbine aeroplanes)</th></tr></thead><tbody>
<tr><td><strong>Taxi</strong></td><td>Start-up, taxi, APU, up to take-off</td></tr>
<tr><td><strong>Trip</strong></td><td>Take-off, climb, cruise, descent, approach and landing at destination, according to the planned route and winds</td></tr>
<tr><td><strong>Contingency</strong></td><td>The higher of: <strong>5 %</strong> of trip fuel (3 % with an en-route alternate, or 20 min of flight based on monitored consumption data) and <strong>5 min</strong> holding at 1500 ft above destination (ISA)</td></tr>
<tr><td><strong>Alternate</strong></td><td>Go-around at destination, climb, cruise, descent, approach and landing at the alternate (or at the more demanding of two if two are required)</td></tr>
<tr><td><strong>Final reserve</strong></td><td><strong>30 min</strong> holding at 1500 ft above the aerodrome (turbine aeroplanes); 45 min for piston engines</td></tr>
<tr><td><strong>Additional</strong></td><td>If the rest is not enough for: engine failure or depressurisation at the most critical point (ETOPS), isolated aerodrome, etc.</td></tr>
<tr><td><strong>Extra / discretionary</strong></td><td>Commander's or operator's decision (weather, traffic, tankering)</td></tr></tbody></table></div>
${f("Block fuel = taxi + trip + contingency + alternate + final reserve + additional + extra")}
<h2>Special cases</h2>
<ul><li><strong>No alternate</strong>: alternate fuel replaced by 15 min holding at 1500 ft above destination (specific conditions: two separate runways, good weather).</li>
<li><strong>Isolated aerodrome</strong>: instead of alternate fuel and final reserve, fuel for 2 h of normal cruise above the destination (final reserve included).</li>
<li><strong>Decision point procedure</strong> (reclearance): contingency is calculated only on the remaining leg after a chosen point; at the decision point, the crew checks that the final destination can be reached with the reserves, otherwise lands at a planned intermediate aerodrome.</li>
<li><strong>Predetermined point procedure</strong>: for an isolated destination, at the set point the aircraft must still be able to reach an en-route alternate.</li></ul>
<h2>In flight</h2>
<p>Minimum fuel on landing protects the final reserve: if it may be eaten into, declare "MINIMUM FUEL" (no further delay acceptable), then "MAYDAY FUEL" if landing will be made with less than the final reserve.</p>
${a350(`<p>Capacity ≈ 141,000 L; mass computed with the actual density at uplift. The FMS predicts fuel remaining at destination and alerts if the reserve is threatened.</p>`)}
${exam(`<ul><li>Contingency: max(5 % trip, 5 min at 1500 ft).</li><li>Final reserve: 30 min at 1500 ft (turbine), 45 min (piston).</li><li>Isolated aerodrome: 2 h of cruise above the destination.</li></ul>`)}
${quiz(
  q("Trip 60,000 kg, 5 min hold = 900 kg. Contingency?", "5 % of 60,000 = 3000 kg, greater than 900 kg: <strong>3000 kg</strong>."),
  q("Trip 8000 kg, 5 min hold = 600 kg. Contingency?", "5 % = 400 kg &lt; 600 kg: <strong>600 kg</strong>."),
  q("What is \"additional\" fuel for on an ETOPS route?", "To cover the critical scenario (depressurisation and/or engine failure at the critical point, icing) if the other items are not enough."),
)}` },
      { id: "conversions", title: "Units, density and consumption", layers: ["carburant"], components: ["fqi-probe", "fuel-temp"], view: "wing",
        keywords: "density 0.8 kg/L US gallon 3.785 L imperial gallon 4.546 L pound 2.2046 air distance ground distance NAM NGM specific range fuel flow",
        html: `<h2>Conversions</h2>
<div class="tw"><table><tbody>
<tr><td>1 US gallon (USG)</td><td>3.785 L</td></tr>
<tr><td>1 imperial gallon (IG)</td><td>4.546 L</td></tr>
<tr><td>1 kg</td><td>2.2046 lb</td></tr>
<tr><td>Jet A-1 density</td><td>≈ 0.775–0.84 kg/L; ≈ <strong>0.80</strong> on average (varies with temperature)</td></tr></tbody></table></div>
${f("Mass (kg) = volume (L) × density (kg/L)     ;     1 USG of Jet A-1 ≈ 3.03 kg (6.7 lb)")}
<p>Example: 25,000 USG at 0.80 kg/L: 25,000 × 3.785 × 0.80 ≈ 75,700 kg.</p>
<h2>Air and ground distances</h2>
${f("NGM = NAM × GS / TAS     ;     time = ground distance / GS = air distance / TAS")}
<p>With a headwind, air distance is greater than ground distance; with a tailwind, smaller. Fuel flow depends on mass, altitude, temperature and power setting, <strong>not on wind</strong>; wind changes the distance covered per kilogram.</p>
${f("Specific range (air) = TAS / fuel flow     ;     (ground) = GS / fuel flow")}
<h2>Factors</h2>
<ul><li><strong>Mass</strong>: the heavier the aircraft, the more it burns; part of the fuel carried is used to carry the fuel itself.</li>
<li><strong>Altitude</strong>: a jet is more efficient at high altitude, up to the optimum altitude, which rises as mass decreases (step climbs).</li>
<li><strong>Temperature</strong>: warm air = higher TAS at the same Mach, but higher thrust and fuel flow; the effect on range is small in constant-Mach cruise.</li>
<li><strong>Tankering</strong>: carrying fuel for the return leg pays off only if the price difference outweighs the extra burn (a few % of the extra mass per flight hour).</li></ul>
${exam(`<ul><li>Mass = volume × density.</li><li>NGM = NAM × GS/TAS.</li><li>Wind changes distance, not fuel flow.</li></ul>`)}
${quiz(
  q("TAS 480 kt, headwind 60 kt. How many NAM do 1000 ground miles represent?", "GS = 420 kt; NAM = 1000 × 480 / 420 ≈ <strong>1143 NAM</strong>."),
  q("The gauge shows 50,000 kg at a density of 0.79. Volume?", "50,000 / 0.79 ≈ <strong>63,300 L</strong>."),
)}` },
    ] },
    { id: "edto", title: "Long range and critical points", topics: [
      { id: "edto", title: "EDTO / ETOPS: critical fuel", parts: ["engine-*"], components: ["cargo-bottle"], layers: ["incendie", "carburant"], view: "overview",
        keywords: "ETOPS EDTO 60 minutes diversion time adequate aerodrome critical point critical fuel depressurisation 10,000 ft icing APU",
        html: `<p>A twin flying more than <strong>60 min</strong> (at one-engine-inoperative speed, still air) from an adequate aerodrome must be <strong>EDTO</strong> (ETOPS) approved: engine reliability, systems, procedures and critical fuel (see also "Operational procedures").</p>
<h2>Preparation</h2>
<ul><li>Choose the <strong>en-route alternates</strong> and check their weather (increased minima) and services over the possible window of use.</li>
<li>Draw the <strong>range circles</strong> for the approved diversion time, at the chosen diversion speed, around each alternate: the route must stay inside them.</li>
<li>Calculate the <strong>equal-time points</strong> between successive alternates: the <strong>critical point</strong> is the one where the diversion scenario requires the most fuel.</li></ul>
<h2>Critical fuel scenario</h2>
<p>At the critical point, compute the fuel needed to reach the alternate in the most penalising case among:</p>
<ol><li>depressurisation, all engines operating, descent to <strong>10,000 ft</strong> (limited passenger oxygen);</li>
<li>depressurisation <strong>and</strong> engine failure, descent to 10,000 ft;</li>
<li>engine failure alone, descent to the one-engine cruise altitude.</li></ol>
<p>Add: 15 min holding at 1500 ft, an approach and landing, 5 % contingency on the diversion, <strong>icing</strong> (anti-ice and accretion), APU use if required, engine performance deterioration. If this total exceeds the fuel planned at the critical point, <strong>additional fuel</strong> is loaded.</p>
${a350(`<p>Designed for long-duration EDTO approvals (beyond 180 min depending on the operator's approval); the FMS computes equal-time points to the defined alternates.</p>`)}
${exam(`<ul><li>Threshold 60 min OEI still air.</li><li>Critical point = the most penalising equal-time point; scenarios: depressurisation (± engine failure) to 10,000 ft, engine failure alone.</li></ul>`)}
${quiz(
  q("Why is depressurisation often a more penalising scenario than engine failure alone?", "It requires flying at 10,000 ft, where a jet's fuel burn is very high, whereas with an engine failure alone the aircraft stays higher."),
)}` },
      { id: "pet-psr", title: "Equal-time point and point of safe return", view: "top",
        keywords: "equal time point ETP PET point of no return PNR PSR safe endurance groundspeed out home formula wind",
        html: `<h2>Equal-time point (ETP, PET)</h2>
<p>The point on the route where the time to <strong>continue</strong> to the destination (or an aerodrome ahead) equals the time to <strong>return</strong> to the departure (or an aerodrome behind).</p>
${f("Distance to PET = D × H / (O + H)     ;     time to PET = distance / GS out")}
<p>D: total distance; <strong>O</strong>: groundspeed to continue ("on"); <strong>H</strong>: groundspeed to return ("home"), calculated in the scenario's conditions (all engines, engine failure, depressurisation: corresponding TAS and level).</p>
<ul><li>With no wind, the PET is at the midpoint. With wind, it moves <strong>into the wind</strong> (headwind outbound: PET closer to the destination).</li></ul>
<p>Example: D = 2000 NM, TAS 480 kt, 60 kt headwind outbound: O = 420, H = 540. Distance = 2000 × 540 / 960 = <strong>1125 NM</strong>; time = 1125 / 420 ≈ 2 h 41.</p>
<h2>Point of safe return (PNR, PSR)</h2>
<p>The furthest point the aircraft can fly to and still return to the departure with its reserves intact.</p>
${f("Time to PSR = E × H / (O + H)     ;     distance to PSR = time × O")}
<p>E: <strong>safe endurance</strong> (usable fuel excluding reserves / fuel flow). Example: E = 6 h, O = 420, H = 540: time = 6 × 540 / 960 = 3 h 22; distance ≈ 1418 NM.</p>
<ul><li>Wind, whatever its direction, <strong>brings the PSR closer</strong> to the departure (more is lost flying home into wind than is gained outbound).</li>
<li>With different fuel flows out and back, work in fuel: equate fuel available with fuel out plus fuel back.</li></ul>
${exam(`<ul><li>PET = D·H/(O+H), moves into wind.</li><li>PSR: t = E·H/(O+H); any wind reduces the PSR distance.</li></ul>`)}
${quiz(
  q("D = 1200 NM, O = 400 kt, H = 500 kt. Distance to PET?", "1200 × 500 / 900 ≈ <strong>667 NM</strong> from departure."),
  q("Safe endurance 5 h, O = 450 kt, H = 450 kt (no wind). Distance to PSR?", "t = 5 × 450 / 900 = 2.5 h; distance = <strong>1125 NM</strong>."),
)}` },
    ] },
    { id: "plan", title: "Flight plan and documentation", topics: [
      { id: "fpl", title: "ICAO flight plan", parts: ["cockpit"], components: ["fms"], view: "cockpit",
        keywords: "FPL item 7 8 9 10 13 15 16 18 19 flight rules I V Y Z type of flight equipment PBN RVSM speed N0450 level F350 filing 60 min 3 h delay DLA slot CTOT",
        html: `<h2>Main items</h2>
<div class="tw"><table><tbody>
<tr><td>7</td><td>Aircraft identification (call sign)</td></tr>
<tr><td>8</td><td>Flight rules: <strong>I</strong> (IFR), <strong>V</strong> (VFR), <strong>Y</strong> (IFR then VFR), <strong>Z</strong> (VFR then IFR); type of flight: S scheduled, N non-scheduled, G general aviation, M military, X other</td></tr>
<tr><td>9</td><td>Number, aircraft type (ICAO code: A359), wake turbulence category (L, M, H, J)</td></tr>
<tr><td>10</td><td>Equipment: radio and navigation (S = standard VHF, VOR, ILS; G = GNSS; R = PBN approved; W = RVSM; J… = data link; Z = other, detailed in 18) / surveillance (C, S, E, H, L; ADS-B B1, B2; ADS-C D1, G1)</td></tr>
<tr><td>13</td><td>Departure aerodrome and estimated off-block time (<strong>EOBT</strong>)</td></tr>
<tr><td>15</td><td>Cruising speed (N0480 = 480 kt TAS; M084 = Mach 0.84; K0880 = km/h), level (F350; A045; S1130 in metres; VFR), route (SID, airways, points, DCT, speed or level changes)</td></tr>
<tr><td>16</td><td>Destination, total estimated elapsed time (EET), alternates</td></tr>
<tr><td>18</td><td>Other information: PBN/, NAV/, DOF/ (date), REG/, EET/, SEL/, STS/, RMK/…</td></tr>
<tr><td>19</td><td>Supplementary information: endurance (E/), persons on board (P/), emergency radios, survival equipment, life jackets, dinghies, colours, pilot in command (not transmitted, kept by the originator)</td></tr></tbody></table></div>
<h2>Filing and changes</h2>
<ul><li>File at least <strong>60 min</strong> before EOBT; in Europe, for IFR flights subject to flow management, preferably <strong>3 h</strong> before. Centralised processing (IFPS) checks route consistency.</li>
<li>Delay: in Europe, a modification (DLA or CHG message) once EOBT is exceeded by more than <strong>15 min</strong>; general ICAO rule: 30 min for a controlled flight.</li>
<li><strong>Slot</strong> (CTOT) allocated by flow management: tolerance −5 to +10 min.</li>
<li>Repetitive flight plan (RPL) for scheduled flights; cancellation: CNL.</li>
<li>Under VFR, closing the flight plan is mandatory: with no news 30 min after the estimated time of arrival, search action begins (uncertainty phase).</li></ul>
${exam(`<ul><li>Y = IFR then VFR; Z = VFR then IFR.</li><li>File ≥ 60 min before EOBT; CTOT −5/+10 min.</li><li>Item 19: endurance and persons on board.</li></ul>`)}
${quiz(
  q("What does \"M085F370\" mean in item 15?", "Cruise at Mach 0.85 at FL370."),
  q("A flight departs VFR and then changes to IFR. Flight rules in item 8?", "<strong>Z</strong>."),
)}` },
      { id: "briefing", title: "NOTAM, aeronautical information and flight documents", parts: ["cockpit"], view: "cockpit",
        keywords: "NOTAM Q line items A B C D E F G PIB AIP AIRAC 28 days AIC SNOWTAM NANU flight documents OFP",
        html: `<h2>Aeronautical information</h2>
<ul><li><strong>AIP</strong>: permanent information (GEN, ENR, AD); planned changes follow the <strong>AIRAC</strong> cycle (28 days, published at least 42 days in advance, 56 for major changes).</li>
<li><strong>NOTAM</strong>: temporary or urgent information. <strong>AIC</strong>: general information (explanations, forthcoming changes).</li>
<li><strong>SNOWTAM</strong> (runway condition, GRF format), ASHTAM (volcanic ash), GNSS outage notices (NANU for GPS).</li></ul>
<h2>NOTAM structure</h2>
<div class="tw"><table><tbody>
<tr><td>Q)</td><td>FIR, code (subject and condition), traffic (I/V), purpose, scope (aerodrome, en route, warning), lower and upper limits, coordinates and radius</td></tr>
<tr><td>A)</td><td>Location (ICAO indicator)</td></tr>
<tr><td>B) / C)</td><td>Start and end of validity (UTC, YYMMDDHHMM; EST = estimated, PERM = permanent)</td></tr>
<tr><td>D)</td><td>Schedule</td></tr>
<tr><td>E)</td><td>Text</td></tr>
<tr><td>F) / G)</td><td>Lower and upper limits (air activities)</td></tr></tbody></table></div>
<p>The <strong>pre-flight information bulletin</strong> (PIB) gathers the NOTAM relevant to the route, the aerodromes and the FIRs crossed.</p>
<h2>Flight documents</h2>
<ul><li><strong>Operational flight plan</strong> (OFP): route, levels, winds and temperatures, time and fuel per leg, minimum fuel, checkpoints; completed in flight (times, actual fuel).</li>
<li>Weather: TAF and METAR for departure, destination, alternates and en-route alternates; significant weather charts, upper winds and temperatures; SIGMET.</li>
<li>NOTAM, aircraft status (tech log, MEL), mass and balance, performance, NOTOC.</li></ul>
${quiz(
  q("A NOTAM shows \"C) 2412312359 EST\". What does EST mean?", "The end is estimated: a new NOTAM will confirm or replace that date."),
)}` },
      { id: "altitudes", title: "Minimum altitudes and routes", components: ["fms"], view: "side",
        keywords: "MSA 25 NM 1000 ft MEA MOCA MORA grid MORA minimum IFR altitude 1000 ft 2000 ft 8 km charts conventional routes RNAV",
        html: `<div class="tw"><table><tbody>
<tr><td><strong>MSA</strong> (minimum sector altitude)</td><td>1000 ft (300 m) above obstacles within <strong>25 NM</strong> (46 km) of a navaid or fix; may be divided into sectors</td></tr>
<tr><td><strong>MEA</strong> (minimum en-route altitude)</td><td>Guarantees navaid reception and obstacle clearance on a route segment</td></tr>
<tr><td><strong>MOCA</strong></td><td>Obstacle clearance of 1000 ft (2000 ft in mountainous areas) within a corridor around the route; radio reception not guaranteed</td></tr>
<tr><td><strong>MORA</strong> (Jeppesen)</td><td>Route MORA: 1000 ft clearance (2000 ft where terrain exceeds 5000 ft) within 10 NM either side; grid MORA: the same clearance per one-degree square</td></tr></tbody></table></div>
<p>General rule (rules of the air): outside published procedures, IFR flight is at least <strong>1000 ft</strong> above the highest obstacle within <strong>8 km</strong> of the estimated position, <strong>2000 ft</strong> over mountainous terrain.</p>
<p>Minimum altitudes are published for ISA: in cold weather they must be corrected (see meteorology, altimetry).</p>
<h2>Charts and routes</h2>
<ul><li>Low and high altitude en-route charts, aerodrome charts, SID, STAR, approach charts.</li>
<li>ICAO designators: regional conventional routes <strong>A, B, G, R</strong> and RNAV <strong>L, M, N, P</strong>; domestic conventional H, J, V, W and RNAV Q, T, Y, Z. In free route airspace, the route is drawn freely between entry and exit points.</li>
<li>Cruising levels according to magnetic track (semicircular rule) outside organised track systems.</li></ul>
${exam(`<ul><li>MSA: 1000 ft, 25 NM.</li><li>MOCA: obstacles only; MEA: obstacles + reception.</li><li>Minimum IFR: 1000 ft / 8 km; 2000 ft in mountains.</li></ul>`)}
${quiz(
  q("Difference between MEA and MOCA?", "The MEA also guarantees navaid reception; the MOCA only guarantees obstacle clearance."),
)}` },
      { id: "suivi", title: "Flight monitoring and in-flight replanning", components: ["fms"], layers: ["carburant"], view: "cockpit",
        keywords: "fuel monitoring OFP checkpoints burn deviation cost index LRC MRC optimum altitude replanning reclearance diversion",
        html: `<h2>Monitoring</h2>
<ul><li>At each checkpoint: actual time, fuel remaining, comparison with the OFP; deviations in burn, time and wind; new estimate of fuel at destination.</li>
<li>Consistency check: fuel on board + fuel used (flow meters) ≈ departure fuel; a discrepancy suggests a possible leak.</li>
<li>If the fuel expected on arrival drops below the minimum (alternate + final reserve), adapt: level, speed, route, or diversion.</li></ul>
<h2>Economic cruise</h2>
<ul><li><strong>Cost index</strong> (CI) = time cost / fuel cost. CI = 0: maximum range speed (<strong>MRC</strong>); high CI: higher speed, more fuel, less time.</li>
<li><strong>LRC</strong> (long-range cruise): about 99 % of the maximum specific range, at a noticeably higher speed.</li>
<li><strong>Optimum altitude</strong>: rises as mass decreases; step climbs of 2000 or 4000 ft depending on available levels. The wind-optimum altitude may be lower if the wind there is more favourable.</li></ul>
<h2>In-flight replanning</h2>
<p>Decision point procedure (see fuel), change of destination or alternate: new calculation of the remaining leg, reserves and weather; ATC and operator informed.</p>
${a350(`<p>The FMS continuously updates time and fuel predictions with measured winds; the cost index is entered by the crew from the OFP.</p>`)}
${quiz(
  q("Halfway through the flight, burn exceeds the OFP by 4 %. What do you check first?", "Consistency of fuel used versus fuel remaining (leak?), then the causes: wind, temperature, level, speed; recompute fuel at destination and compare with the required minimum."),
)}` },
    ] },
  ],
};
