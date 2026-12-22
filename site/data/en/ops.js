// 070 — Operational procedures
import { exam, a350, f, q, quiz } from "../_h.js";
export default {
  code: "070", id: "ops", name: "Operational procedures",
  chapters: [
    { id: "exigences", title: "General requirements", topics: [
      { id: "cadre", title: "Regulatory framework, operator and operations manual", parts: ["cockpit"], components: ["fdr", "cvr"], view: "overview",
        keywords: "Annex 6 Air OPS ORO CAT SPA AOC accountable manager SMS compliance monitoring operations manual parts A B C D MEL MMEL record keeping wet lease dry lease",
        html: `<h2>Texts</h2>
<ul><li><strong>ICAO Annex 6</strong> (operation of aircraft): Part I for international commercial air transport by aeroplane.</li>
<li>EU <strong>Air OPS</strong> regulation: parts ARO (authorities), <strong>ORO</strong> (organisation requirements), <strong>CAT</strong> (commercial air transport), <strong>SPA</strong> (specific approvals: low visibility, ETOPS, PBN, dangerous goods, RVSM…), NCC/NCO/SPO.</li></ul>
<h2>The operator</h2>
<ul><li>Holds an <strong>air operator certificate</strong> (AOC); responsible for the operation, even when tasks are contracted out.</li>
<li><strong>Accountable manager</strong>: has the financial means and commits the organisation; supported by nominated persons (flight operations, crew training, ground operations, continuing airworthiness).</li>
<li><strong>Management system</strong>: safety management (<strong>SMS</strong>: hazard identification, risk assessment, mitigation, monitoring), <strong>compliance monitoring</strong>, occurrence reporting, just culture. A flight data monitoring programme is mandatory above 27,000 kg maximum take-off mass.</li>
<li>Leasing: <strong>wet lease</strong> (with crew): the lessor remains the operator; <strong>dry lease</strong>: the lessee becomes the operator.</li></ul>
<h2>Operations manual</h2>
<div class="tw"><table><tbody>
<tr><td>Part A</td><td>General: organisation, fuel policy, procedures, flight time limitations, dangerous goods, security, use of the MEL, ACAS…</td></tr>
<tr><td>Part B</td><td>Aeroplane type: limitations, normal, abnormal and emergency procedures, performance, mass and balance, MEL, icing, contaminated runways</td></tr>
<tr><td>Part C</td><td>Routes, aerodromes and areas of operation (minima, documentation)</td></tr>
<tr><td>Part D</td><td>Training</td></tr></tbody></table></div>
<p>Only the necessary parts are carried on board. The operator's <strong>MEL</strong>, approved by the authority, can only be <strong>more restrictive</strong> than the manufacturer's MMEL; it applies before taxi (after that, abnormal procedures apply).</p>
<h2>Records to keep (examples)</h2>
<div class="tw"><table><tbody>
<tr><td>Operational flight plan, mass and balance documentation, NOTOC, dangerous goods documents</td><td>3 months</td></tr>
<tr><td>Aircraft technical log</td><td>36 months</td></tr>
<tr><td>Training and checking records</td><td>3 years (depending on the item)</td></tr></tbody></table></div>
<h2>Recorders</h2>
<ul><li><strong>CVR</strong>: recent aeroplanes over 27,000 kg: 25 h of recording (2 h on older aeroplanes).</li>
<li><strong>FDR</strong>: mandatory above 5700 kg, at least 25 h of recording; data preserved for 60 days after an accident or reportable incident.</li>
<li>Recordings must not be erased after an accident: the commander deactivates the recorders once the flight is completed.</li></ul>
${exam(`<ul><li>MEL at least as restrictive as the MMEL; before taxi.</li><li>Wet lease: lessor responsible; dry lease: lessee.</li><li>OFP 3 months; tech log 36 months.</li></ul>`)}
${quiz(
  q("An operator dry-leases an aircraft. Who is the operator?", "The lessee: it provides the crew and operates the aircraft under its own AOC."),
  q("Can the MEL allow departure with an item the MMEL requires?", "No: the MEL can only be more restrictive than the MMEL."),
)}` },
      { id: "equipage", title: "Crew, training and flight time limitations", parts: ["cockpit"], components: ["crew-mask"], view: "cockpit",
        keywords: "crew composition conversion differences familiarisation OPC line check recent experience commander cabin crew 1 per 50 FTL 60 h 7 days 110 h 14 days 190 h 28 days 900 h rest WOCL",
        html: `<h2>Composition and qualification</h2>
<ul><li>IFR or night commercial flights in turbojets (and turboprops with more than 9 seats): <strong>two pilots</strong>.</li>
<li><strong>Conversion training</strong> (new type or new operator), <strong>differences training</strong> (variant requiring additional knowledge and training), <strong>familiarisation</strong> (additional knowledge only).</li>
<li><strong>Operator proficiency check</strong> (OPC) in the simulator: valid 6 months; <strong>line check</strong>: 12 months; emergency and safety equipment training: every 12 months. A check passed in the last 3 months of validity extends validity from the expiry date.</li>
<li><strong>Recent experience</strong>: at least 3 take-offs and 3 landings as pilot flying in the preceding 90 days (aircraft or simulator of the type).</li>
<li><strong>Commander</strong>: command course (engine failure on take-off, one-engine-inoperative approach and go-around, etc.) and minimum experience set by the operator; route and aerodrome competence (category B or C aerodromes).</li>
<li><strong>Cabin crew</strong>: at least 18 years old; one member per <strong>50 passenger seats</strong> (or fraction of 50) installed, based on the maximum approved configuration; a senior cabin crew member when more than one.</li></ul>
<h2>Flight time limitations (FTL, Europe)</h2>
<div class="tw"><table><tbody>
<tr><td>Total duty time</td><td><strong>60 h</strong> in 7 consecutive days, <strong>110 h</strong> in 14 days, <strong>190 h</strong> in 28 days</td></tr>
<tr><td>Flight (block) time</td><td><strong>100 h</strong> in 28 days, <strong>900 h</strong> per calendar year, <strong>1000 h</strong> in 12 consecutive months</td></tr>
<tr><td>Daily flight duty period (FDP)</td><td>Basic maximum <strong>13 h</strong> (start in a favourable window, 1–2 sectors), reduced by 30 min per sector from the 3rd and when it encroaches on the <strong>WOCL</strong> (02:00–05:59 reference time); extension of at most 1 h, twice in 7 days; augmented crew: up to 16–17 h depending on in-flight rest facilities</td></tr>
<tr><td>Minimum rest</td><td>At home base: at least as long as the preceding duty, and at least <strong>12 h</strong>; away: at least as long as the preceding duty, and at least <strong>10 h</strong> (including an 8 h sleep opportunity)</td></tr>
<tr><td>Recurrent rest</td><td>36 h including 2 local nights, at least every 168 h</td></tr></tbody></table></div>
${a350(`<p>On ultra-long flights the crew is augmented (3 or 4 pilots) with crew rest compartments, allowing extended FDPs.</p>`)}
${exam(`<ul><li>60 h / 7 d; 110 h / 14 d; 190 h / 28 d; 100 h flight / 28 d; 900 h per year.</li><li>Basic FDP 13 h; WOCL 02:00–05:59.</li><li>Rest: 12 h at base, 10 h away.</li><li>Cabin crew: 1 per 50 seats.</li></ul>`)}
${quiz(
  q("An A350 configured with 325 seats carries 180 passengers. Minimum regulatory cabin crew?", "7: the calculation is based on installed seats (325 / 50 = 6.5, rounded up to 7), not on the number of passengers."),
  q("A pilot has made 2 landings in the last 90 days. May they be pilot flying?", "No: 3 take-offs and 3 landings are required; they must be completed in the simulator or under supervision according to the operator's rules."),
)}` },
      { id: "equipements", title: "Instruments, equipment and oxygen", components: ["crew-mask", "pax-mask", "elt", "emer-light", "slide"], layers: ["oxygene", "feux"], view: "side",
        keywords: "oxygen 10,000 ft 13,000 ft 15,000 ft quick-donning mask 25,000 ft ELT 121.5 406 MHz extinguishers megaphones crash axes emergency lighting life jackets rafts",
        html: `<h2>Oxygen, pressurised aeroplane</h2>
<div class="tw"><table><thead><tr><th>For</th><th>Requirement (cabin altitude)</th></tr></thead><tbody>
<tr><td>Flight crew</td><td>All the time above <strong>13,000 ft</strong>, and beyond 30 min between 10,000 and 13,000 ft; at least 2 h of supply for an aeroplane certified above 25,000 ft</td></tr>
<tr><td>Cabin crew</td><td>Above 13,000 ft, and beyond 30 min between 10,000 and 13,000 ft</td></tr>
<tr><td>Passengers</td><td><strong>100 %</strong> above 15,000 ft (at least 10 min); 30 % between 14,000 and 15,000 ft; 10 % beyond 30 min between 10,000 and 14,000 ft</td></tr></tbody></table></div>
<ul><li>Above <strong>FL250</strong>: <strong>quick-donning</strong> masks (on within 5 s, one hand) for the flight crew; passenger masks deploy automatically (cabin altitude around 14,000 ft).</li>
<li>First-aid oxygen: for some passengers after a depressurisation, above 8000 ft cabin.</li>
<li>Normal cabin altitude is limited to <strong>8000 ft</strong>; cabin altitude warning around <strong>10,000 ft</strong>.</li>
<li>Protective breathing equipment (PBE): at least 15 min, for each crew member on duty.</li></ul>
<h2>Other equipment (examples)</h2>
<ul><li>Hand <strong>fire extinguishers</strong>: at least one in the flight deck, one per galley, number in the cabin increasing with seats (1 up to 30, 2 up to 60, 3 up to 200, etc.).</li>
<li><strong>Megaphones</strong>: 1 for 61 to 99 seats, 2 above 99. <strong>Crash axe or crowbar</strong> in the flight deck (and in the cabin above 200 seats).</li>
<li>Self-contained <strong>emergency lighting</strong> for at least 10 min; floor path marking.</li>
<li><strong>ELT</strong>: transmits on <strong>406 MHz</strong> (COSPAS-SARSAT satellites, coded identifier) and 121.5 MHz (homing). At least two ELTs, one of them automatic, on large recent aeroplanes.</li>
<li>Over water: life jackets for each occupant beyond 50 NM from shore; life rafts beyond 120 min at cruising speed or 400 NM (whichever is less), depending on the aeroplane type.</li>
<li>First-aid kits and an emergency medical kit (above 30 seats if any point on the route is more than 60 min from an adequate aerodrome).</li></ul>
${a350(`<p>Crew oxygen from cylinders, passenger oxygen from chemical generators or cylinders depending on configuration; quick-donning masks in the flight deck.</p>`)}
${exam(`<ul><li>Passengers 100 % above 15,000 ft; crew above 13,000 ft, and after 30 min above 10,000 ft.</li><li>Quick-donning masks above FL250.</li><li>ELT 406 + 121.5 MHz.</li></ul>`)}
${quiz(
  q("Why does chemical passenger oxygen last only about fifteen minutes?", "It is sized to cover the emergency descent to an altitude where oxygen is no longer needed; terrain may require a larger supply."),
)}` },
    ] },
    { id: "minima", title: "Minima and planning", topics: [
      { id: "minimums", title: "Aerodrome operating minima", components: ["ils-ant", "radalt", "mmr"], layers: ["sondes", "feux"], view: "front",
        keywords: "approach categories VAT A B C D E landing minima DH MDH RVR CDFA circling approach ban 1000 ft low visibility take-off",
        html: `<h2>Aircraft categories</h2>
<p>Based on the threshold speed <strong>VAT</strong> (1.3 Vs0 or 1.23 Vs1g at maximum landing mass):</p>
<div class="tw"><table><tbody>
<tr><td>A</td><td>&lt; 91 kt</td></tr><tr><td>B</td><td>91–120 kt</td></tr><tr><td>C</td><td>121–140 kt</td></tr><tr><td>D</td><td>141–165 kt</td></tr><tr><td>E</td><td>166–210 kt</td></tr></tbody></table></div>
<h2>Landing minima</h2>
<p>The operator establishes minima for each aerodrome, never lower than the State's. They depend on the facility, the aircraft equipment, the lighting and crew qualification. Lowest decision heights (examples):</p>
<div class="tw"><table><tbody>
<tr><td>ILS / GLS / LPV (CAT I)</td><td>200 ft</td></tr>
<tr><td>LNAV/VNAV, LOC, VOR/DME</td><td>250 ft</td></tr>
<tr><td>VOR, NDB/DME</td><td>300 ft</td></tr>
<tr><td>NDB, VDF</td><td>350 ft</td></tr></tbody></table></div>
<p>Non-precision approaches are flown as a <strong>continuous descent final approach (CDFA)</strong>: an MDA used as a DA (with a possible add-on); there is no level flight at the MDA. Minimum RVR depends on height and approach lighting.</p>
<h2>Circling</h2>
<div class="tw"><table><thead><tr><th>Category</th><th>Lowest MDH</th><th>Minimum visibility</th></tr></thead><tbody>
<tr><td>A</td><td>400 ft</td><td>1500 m</td></tr><tr><td>B</td><td>500 ft</td><td>1600 m</td></tr><tr><td>C</td><td>600 ft</td><td>2400 m</td></tr><tr><td>D</td><td>700 ft</td><td>3600 m</td></tr></tbody></table></div>
<h2>Commencement and continuation of approach</h2>
<p>An approach may be commenced whatever the reported RVR; but if the RVR or visibility is below minima, it must not be continued <strong>below 1000 ft</strong> above the aerodrome or into the final approach segment (approach ban). Once below that point, a deterioration does not require discontinuing: the decision is made at DA/MDA on visual references.</p>
<h2>Take-off</h2>
<ul><li>Minima: visibility or RVR allowing obstacles to be seen and avoided and, if the take-off is rejected, the aircraft to be stopped; if the departure aerodrome is below landing minima, a <strong>take-off alternate</strong> is required.</li>
<li><strong>Low visibility take-off</strong> (RVR &lt; 400 m): specific approval, LVP in force; down to about <strong>125 m</strong> with high-intensity centreline lights and multiple RVR reports, or even <strong>75 m</strong> with an approved lateral guidance system.</li></ul>
${exam(`<ul><li>VAT: A &lt; 91, B 91–120, C 121–140, D 141–165.</li><li>Circling C: 600 ft / 2400 m; D: 700 ft / 3600 m.</li><li>Approach ban: not below 1000 ft if RVR &lt; minima.</li></ul>`)}
${quiz(
  q("At 1500 ft on an ILS approach, an RVR below minima is reported. What do you do?", "Do not descend below 1000 ft above the aerodrome: go around or hold, unless the RVR improves."),
  q("At 600 ft the RVR drops below minima. Must the approach be discontinued?", "No: you are already below 1000 ft; continue to the DA and land only if the required visual references are acquired."),
)}` },
      { id: "lvo", title: "Low visibility operations", components: ["ils-ant", "radalt", "mmr"], layers: ["sondes", "feux"], view: "front",
        keywords: "LVTO 550 m 400 m LVP CAT II CAT III RVR DH alert height fail passive fail operational critical sensitive areas",
        html: `<ul><li>Approval of the operator (SPA.LVO), the aircraft (certification) and the crew (specific training and checking).</li>
<li><strong>LVP</strong> in force at the aerodrome: protection of the ILS critical and sensitive areas, control of ground movements, lighting and standby power.</li>
<li><strong>CAT II</strong>: DH 100–200 ft, RVR ≥ 300 m; <strong>CAT IIIA</strong>: DH &lt; 100 ft, RVR ≥ 175–200 m; <strong>CAT IIIB</strong>: DH &lt; 50 ft or no DH, RVR ≥ 75 m (50 m depending on approval).</li>
<li>Current rule (since October 2022): <strong>CAT III is a single category</strong> (DH &lt; 100 ft or no DH, RVR &lt; 300 m or no limit); IIIA, IIIB and IIIC are former labels, still found in manuals and questions.</li>
<li><strong>Low visibility take-off (LVTO)</strong>: RVR &lt; <strong>550 m</strong>. The SPA.LVO approval is required only below <strong>400 m</strong>.</li>
<li><strong>Fail-passive</strong> system: a failure disengages without a path deviation; the crew continues visually or goes around (CAT IIIA with DH).</li>
<li><strong>Fail-operational</strong> system: after a failure, the automatic landing continues (CAT IIIB, possibly with no DH). The <strong>alert height</strong> (100 to 200 ft depending on the aircraft): above it, a failure of a redundant system requires a go-around; below it, the approach continues unless there is an autoland warning.</li>
<li>Visual references required at DH: a segment of approach, threshold or touchdown zone lighting, depending on the category.</li></ul>
${a350(`<p>The A350 is certified for CAT IIIB fail-operational autoland; the landing capability display shows the category available according to system status.</p>`)}
${quiz(
  q("In CAT IIIB with no DH, a computer fails at 60 ft. What happens?", "Below the alert height the approach continues: the fail-operational system completes the automatic landing with the remaining redundancy."),
)}` },
      { id: "planification", title: "Alternate aerodromes and planning minima", components: ["fms"], view: "top",
        keywords: "take-off alternate 1 h 2 h destination alternate two alternates planning minima +200 ft +800 m +400 ft +1500 m +1000 m type A type B isolated aerodrome CAT.OP.MPA.182",
        html: `<h2>Take-off alternate</h2>
<p>Required if conditions at departure do not allow a return to land there. Distance: <strong>1 h</strong> of flight at one-engine-inoperative cruise speed (still air) for a twin; <strong>2 h</strong> all engines operating for an aeroplane with 3 or more engines; for an ETOPS twin, the approved diversion time, capped at 2 h. Forecast weather: at least the landing minima, from 1 h before to 1 h after the estimated time.</p>
<h2>Destination alternate</h2>
<ul><li>At least <strong>one</strong> destination alternate under IFR, except in specific cases (short flight, two separate runways and good weather, isolated aerodrome).</li>
<li><strong>Two</strong> alternates if, at the estimated time ±1 h, destination weather is below planning minima or no weather information is available.</li>
<li><strong>Isolated aerodrome</strong> (no alternate): additional fuel (2 h of flight at normal cruise consumption above the destination, final reserve included, for turbojets) and a point of no return.</li></ul>
<h2>Planning minima (destination alternate)</h2>
<p><strong>Current rule</strong>, basic fuel scheme (AMC6 CAT.OP.MPA.182, applicable since 30 October 2022). It applies to the destination alternate, the fuel en-route alternate (ERA) and the isolated aerodrome:</p>
<div class="tw"><table><thead><tr><th>Approach available</th><th>Ceiling</th><th>RVR / visibility</th></tr></thead><tbody>
<tr><td>Type B (DH &lt; 250 ft: ILS CAT I, LPV 200…)</td><td>DA/H + <strong>200 ft</strong></td><td>+ <strong>800 m</strong></td></tr>
<tr><td>Type A (DH or MDH ≥ 250 ft: VOR, LNAV…)</td><td>DA/H or MDA/H + <strong>400 ft</strong></td><td>+ <strong>1500 m</strong></td></tr></tbody></table></div>
<p>Approved variations reduce these margins. <strong>Former rule</strong>, still used in many questions:</p>
<div class="tw"><table><thead><tr><th>Approach available</th><th>Weather required</th></tr></thead><tbody>
<tr><td>CAT II/III</td><td>CAT I minima</td></tr>
<tr><td>CAT I</td><td>Non-precision minima</td></tr>
<tr><td>Non-precision approach</td><td>Minima + <strong>200 ft</strong> ceiling and + <strong>1000 m</strong> visibility</td></tr>
<tr><td>Circling</td><td>Circling minima</td></tr></tbody></table></div>
<p>The MDH is referenced to the runway threshold if it lies more than 2 m (7 ft) below aerodrome elevation.</p>
${exam(`<ul><li>Take-off alternate: twin 1 h OEI; three/four engines 2 h AEO.</li><li>Two alternates if destination below planning minima ±1 h.</li><li>Planning minima: type B +200 ft/+800 m, type A +400 ft/+1500 m. Former rule: non-precision +200 ft/+1000 m. Read the question to see which one is meant.</li></ul>`)}
${quiz(
  q("Twin departing in fog (RVR 150 m), no means of returning. What is needed?", "A take-off alternate within one hour of flight with one engine inoperative, with weather at least at landing minima from −1 h to +1 h of the estimated time."),
  q("The only alternate has a VOR approach (MDH 400 ft, 1500 m). Planning weather minima?", "Current rule (type A: +400 ft, +1500 m): ceiling 800 ft and visibility 3000 m. Former rule (+200 ft, +1000 m): 600 ft and 2500 m."),
)}` },
    ] },
    { id: "longs-courriers", title: "Long-range flights", topics: [
      { id: "etops", title: "ETOPS (extended range twin operations)", parts: ["engine-*"], components: ["fms", "satcom"], view: "overview",
        keywords: "ETOPS EDTO 60 min 120 180 diversion time en-route alternate minima critical fuel one engine inoperative approval",
        html: `<ul><li>Applies to <strong>two-engine</strong> turbine aeroplanes flying beyond a threshold from an adequate aerodrome, measured in one-engine-inoperative flight time in still air: <strong>60 min</strong> for aeroplanes with 20 or more seats or a maximum mass ≥ 45,360 kg; 120 min (180 min for turbojets depending on approval) for the others.</li>
<li>Beyond that: <strong>ETOPS</strong> approval (maximum approved diversion time: 120, 180 min or more), based on aircraft reliability (engines, ETOPS significant systems), maintenance and procedures.</li>
<li>Planning: every point on the route must remain within the approved time of an adequate <strong>ETOPS en-route alternate</strong>; the weather at these alternates must meet increased minima throughout the possible window of use:</li></ul>
<div class="tw"><table><tbody>
<tr><td>Precision approach</td><td>DA/DH + 200 ft, RVR/visibility + 800 m</td></tr>
<tr><td>Non-precision or circling approach</td><td>MDA/MDH + 400 ft, RVR/visibility + 1500 m</td></tr></tbody></table></div>
<ul><li><strong>ETOPS critical fuel</strong>: the most penalising scenario at the critical point (depressurisation alone or with an engine failure, descent to 10,000 ft, icing, margin), compared with planned fuel.</li>
<li>The maximum diversion time is also limited by the most restrictive systems (cargo fire suppression, for example).</li>
<li>ETOPS alternates must have rescue and fire-fighting services and weather information; their status is checked in flight.</li></ul>
${a350(`<p>The A350 was designed for ETOPS from entry into service, with approved diversion times beyond 180 min; cargo fire protection and oxygen are sized accordingly.</p>`)}
${exam(`<ul><li>Threshold 60 min (≥ 20 seats or ≥ 45,360 kg); OEI time in still air.</li><li>ETOPS alternates: +200 ft/+800 m (precision), +400 ft/+1500 m (non-precision).</li></ul>`)}
${quiz(
  q("Why is the ETOPS threshold expressed as one-engine-inoperative time rather than distance?", "Time reflects exposure to the risk of a second failure; the corresponding distance depends on the approved OEI cruise speed."),
)}` },
      { id: "nat", title: "North Atlantic, RVSM and polar flights", components: ["hf", "satcom", "fms", "compass"], layers: ["sondes"], view: "top",
        keywords: "NAT HLA MNPS FL285 FL420 OTS tracks oceanic clearance OCR RCL 40 min SLOP SAND contingency weather deviation 300 ft RVSM 1000 ft PBCS CPDLC ADS-C 123.45 polar true north",
        html: `<h2>NAT HLA airspace</h2>
<ul><li>North Atlantic, between <strong>FL285 and FL420</strong>: specific approval (formerly MNPS); two long-range navigation systems, RNP 10 or RNP 4 depending on the routes. Below FL285, no HLA requirement.</li>
<li><strong>Organised track system (OTS)</strong> published twice a day according to the winds: westbound by day (≈ 1130–1900 UTC at 30°W), eastbound by night (≈ 0100–0800 UTC at 30°W).</li>
<li><strong>Oceanic clearance</strong> requested at least 40 min before entry (preferably by data link); route, level and Mach number to be held (constant Mach for longitudinal spacing). An estimate error of more than 3 min is reported.</li>
<li><strong>Since December 2024</strong> most centres no longer issue an oceanic clearance ("Oceanic Clearance Removal"): the crew still sends an <strong>RCL</strong> message before entry (for example 90 to 60 min before for Gander), then follows the route and level cleared by ATC. <strong>Shanwick</strong> still issues a clearance after the RCL (sent 90 to 30 min before) according to the 2026 edition of NAT Doc 007; check the edition in force and NOTAMs. In the exam, the 40 min rule remains the reference.</li>
<li>Communications: HF (with a SELCAL check before entry), CPDLC and ADS-C; some tracks require performance-based communication and surveillance (PBCS). Air-to-air frequency 123.45 MHz, guard 121.5 MHz.</li>
<li><strong>SLOP</strong> (strategic lateral offset procedure): on the centreline, or 1 or 2 NM <strong>right</strong>, never left, to reduce the collision risk created by highly accurate navigation.</li>
<li>Transponder: code 2000 after entering oceanic airspace, unless instructed otherwise.</li></ul>
<h2>Contingency procedures (without clearance)</h2>
<ul><li>Leave the track by turning at least 30° to establish a 5 NM offset, broadcast (121.5 / 123.45 MHz, lights), then establish a <strong>500 ft</strong> vertical offset once clear (1000 ft above FL410), or descend below FL290.</li>
<li><strong>Weather deviation</strong> of more than 5 NM without clearance: climb or descend <strong>300 ft</strong> depending on the track direction and the side of the deviation:</li></ul>
<div class="tw"><table><thead><tr><th>Track</th><th>Deviating north</th><th>Deviating south</th></tr></thead><tbody>
<tr><td>Eastbound (000–179° mag.)</td><td>Descend 300 ft</td><td>Climb 300 ft</td></tr>
<tr><td>Westbound (180–359° mag.)</td><td>Descend 300 ft</td><td>Climb 300 ft</td></tr></tbody></table></div>
<p>So the direction depends only on the side, not on the way you are flying. Mnemonic <strong>SAND</strong>: <em>South Ascend, North Descend</em>. The level change is made from 5 NM off track; return to the original level when back within 5 NM of the track.</p>
<h2>RVSM</h2>
<p>Vertical separation of <strong>1000 ft</strong> between FL290 and FL410. Requirements: two independent altitude measuring systems, an automatic altitude control system, an altitude alerting system (about ±200 ft), an altitude-reporting transponder. Maximum difference between the primary altimeters checked before entry. Any failure is reported to ATC ("UNABLE RVSM").</p>
<h2>Polar flights</h2>
<ul><li>Near the magnetic pole the compass is unusable: navigation in <strong>true</strong> or grid; in northern Canada, VORs and routes are referenced to true north.</li>
<li>Points of attention: fuel temperature (freezing risk), cosmic radiation and solar flares, degraded HF communications, few and cold alternates, polar clothing.</li></ul>
${exam(`<ul><li>NAT HLA: FL285–FL420; clearance ≥ 40 min before entry.</li><li>SLOP: centreline, 1 or 2 NM right.</li><li>Weather deviation &gt; 5 NM: 300 ft, north = descend, south = climb (SAND).</li><li>RVSM FL290–410: 2 altimeters, autopilot, alerting, transponder.</li></ul>`)}
${quiz(
  q("Westbound track, deviating 15 NM south of a storm without clearance. Level?", "Climb 300 ft: south of track you climb, whichever way you are flying (SAND)."),
  q("Why does SLOP allow only right offsets?", "So that two aircraft in opposite directions on the same track move apart, and aircraft in the same direction spread over three positions."),
)}` },
    ] },
    { id: "urgences", title: "Abnormal and emergency situations", topics: [
      { id: "evacuation", title: "Emergency landing, ditching and evacuation", parts: ["doors"], components: ["slide", "emer-light"], layers: ["oxygene", "feux"], view: "side",
        keywords: "evacuation armed slide 90 seconds exit ditching emergency landing brace position fuel jettison 15 min",
        html: `<h2>Evacuation</h2>
<p>Commander's decision; complete stop, parking brake, engines shut down (FIRE pushbuttons if necessary), evacuation announcement. Cabin crew assess each exit (fire, water, obstruction) before opening; slides armed. Passengers leave their baggage.</p>
<p>Aircraft certification: complete evacuation in <strong>90 s</strong> using half the exits, at night, with the maximum seating configuration.</p>
<h2>Planned emergency landing</h2>
<ul><li>Briefing of the cabin crew (nature, time available, signal), passengers, brace position.</li>
<li>Reduce mass if possible (burn-off, jettison); safe minimum configuration and approach speed.</li>
<li>Off-runway: gear down on hard ground or in a forest (it absorbs energy), aiming for the tops of the lowest trees.</li></ul>
<h2>Ditching</h2>
<ul><li><strong>Gear up</strong>, maximum flaps, minimum speed, nose-up attitude, wings level; parallel to the main swell, into wind if the sea allows.</li>
<li>Outflow valves closed (ditching pushbutton) to delay water entry; life jackets inflated only on leaving the aircraft.</li></ul>
<h2>Fuel jettison</h2><p>An aeroplane whose maximum take-off mass significantly exceeds its maximum landing mass must, where needed to meet the approach and landing climb gradients, be able to jettison the required quantity in <strong>15 min</strong>. Jettison preferably above 6000 ft AGL, in a straight line, away from populated areas, with ATC agreement.</p>
${quiz(
  q("Why inflate the life jacket only on leaving the aircraft?", "Inflated inside, it would hinder movement and could trap the occupant if the cabin floods."),
)}` },
      { id: "depressurisation", title: "Depressurisation and emergency descent", components: ["crew-mask", "pax-mask", "outflow", "safety-valve"], layers: ["oxygene", "pneumatique"], view: "side",
        anim: { speedbrake: 1 }, controls: ["spoilers"],
        keywords: "emergency descent speed brakes MMO VMO 10,000 ft masks 7700 explosive slow decompression TUC",
        html: `<h2>Types</h2>
<ul><li><strong>Slow</strong>: leak or control failure; detected by the cabin altitude warning (around 10,000 ft) or insidious symptoms of hypoxia.</li>
<li><strong>Rapid or explosive</strong>: structural failure; noise, fog (condensation), cooling, flying objects, ear and sinus pain. <strong>Time of useful consciousness</strong> is a few seconds at FL400 and shorter still after a rapid decompression.</li></ul>
<h2>Actions</h2>
<ol><li><strong>Oxygen masks</strong> (100 %, emergency mode if smoke) and communication established.</li>
<li>Emergency descent: turn off the route or track if necessary, thrust idle, <strong>speed brakes</strong>, high speed (up to MMO/VMO if the structure is intact, reduced if damaged or in turbulence).</li>
<li>Down to <strong>10,000 ft</strong> or the minimum safe altitude if higher; transponder 7700, MAYDAY.</li>
<li>Check the condition of passengers and cabin crew (cabin crew sit down and use the nearest mask).</li></ol>
${exam(`<p>Order: masks, communication, descent. Terrain sometimes requires staying higher: passenger oxygen and the escape route are then planned.</p>`)}
${quiz(
  q("Why is speed reduced if structural damage is suspected?", "To limit aerodynamic loads on a damaged structure."),
)}` },
      { id: "feu-moteur", title: "Fire, smoke and overheated brakes", parts: ["engine-*", "main-gear-*"], components: ["fire-loop-eng", "fire-bottle-eng", "lp-valve", "fire-sov", "cargo-bottle", "brakes"], layers: ["incendie"], view: "engine",
        keywords: "engine fire FIRE pushbutton agent discharge 30 seconds fire classes halon CO2 water cabin smoke lithium batteries overheated brakes cargo",
        html: `<h2>Engine fire in flight</h2>
<p>After the critical phase (aircraft under control, above a safe height): affected engine thrust lever idle, engine master OFF, <strong>FIRE</strong> pushbutton (isolates fuel, hydraulics, bleed, generation), discharge agent 1 (after a delay according to the procedure), agent 2 if the fire persists after 30 s. Land as soon as possible. On the ground: stop, engines off, agents, evacuation as required.</p>
<h2>Fire classes and agents</h2>
<div class="tw"><table><thead><tr><th>Class</th><th>Fuel</th><th>Agents</th></tr></thead><tbody>
<tr><td>A</td><td>Solids (paper, fabric, wood)</td><td>Water, halon</td></tr>
<tr><td>B</td><td>Liquids (fuel, oil)</td><td>Halon, CO₂, powder, foam; no water jet</td></tr>
<tr><td>C</td><td>Gases</td><td>Halon, CO₂, powder</td></tr>
<tr><td>D</td><td>Metals (magnesium, titanium, lithium metal)</td><td>Special powder, sand</td></tr>
<tr><td>Electrical</td><td>Live equipment</td><td>Halon, CO₂; cut the power; never water</td></tr></tbody></table></div>
<ul><li><strong>Halon</strong> (BCF) chemically inhibits combustion; it does not cool. It is ineffective on reactive metals.</li>
<li><strong>CO₂</strong> smothers; avoid in an occupied confined space (asphyxia).</li>
<li><strong>Lithium batteries</strong> (portable devices): halon for the flames, then plenty of water or non-flammable liquid to cool and stop thermal runaway; do not move the burning device.</li></ul>
<h2>Smoke</h2>
<ul><li>In the flight deck: <strong>masks and goggles</strong> immediately (100 %, emergency mode), communication; identify the source, electrical isolation per procedure (circuit breakers or buses); descend and land as soon as possible.</li>
<li>In the cabin: fire-fighting by the cabin crew (extinguisher, PBE), flight deck informed; shut off ventilation to the affected area per procedure.</li>
<li>Cargo fire: smoke detection, halon suppression with an initial discharge then a sustained metered flow (a limiting time for ETOPS).</li></ul>
<h2>Overheated brakes</h2>
<ul><li>Maximum temperature is reached 20 to 30 min after braking.</li>
<li>Stop in a clear area, parking brake released with chocks if possible, natural ventilation or fans.</li>
<li>Approach the wheels <strong>from the front or rear</strong>, never in line with the axle (risk of wheel burst); fusible plugs deflate the tyres before they burst.</li>
<li>In case of fire: dry powder or water spray in fog form, never a cold water jet (thermal shock).</li>
<li>Carbon brakes: tolerate heat well; a few long applications are better than many short ones. Steel brakes: prefer frequent light applications.</li></ul>
${a350(`<p>One FIRE pushbutton per engine and APU, two agents per engine; halon cargo fire suppression; individual brake temperature display.</p>`)}
${exam(`<ul><li>Halon: A, B, C, electrical; CO₂: B, C, electrical; water: A only.</li><li>Smoke: masks and goggles first.</li><li>Brakes: approach from the front or rear.</li></ul>`)}
${quiz(
  q("A laptop catches fire in the cabin. Sequence?", "Halon to put out the flames, then cool with plenty of water or a non-alcoholic drink, watch for re-ignition; do not touch or move the device."),
  q("Why never approach an overheated brake from the side?", "A bursting wheel or tyre throws debris sideways, in line with the axle."),
)}` },
      { id: "cisaillement-sillage", title: "Wind shear and wake turbulence", overlays: ["vortex"], view: "wake",
        keywords: "wind shear microburst recovery maximum thrust wake categories L M H J separation 2 min 3 min radar distances",
        html: `<h2>Wind shear</h2>
<ul><li>On take-off or approach, the signs: rapid change in airspeed (±15 kt), vertical speed (±500 ft/min), pitch (±5°), one dot of glide slope deviation, unusual thrust change.</li>
<li>Prevention: delay departure or approach if wind shear is reported, maximum take-off thrust, longest runway, increased rotation speed if performance allows.</li>
<li>Recovery: <strong>maximum thrust</strong>, recovery pitch attitude (or flight director commands) up to the angle-of-attack limit, <strong>configuration unchanged</strong> (no flap or gear change), speed brakes retracted; hold until clear of the shear.</li></ul>
<h2>Wake turbulence</h2>
<ul><li>Vortices start when the aircraft produces lift (from rotation); they are strongest behind an aircraft that is <strong>heavy, slow and clean</strong>.</li>
<li>They sink (≈ 300–500 ft/min) to about 900 ft below the generating aircraft and move apart near the ground (≈ 5 kt); a light crosswind can hold a vortex over the runway.</li>
<li>Avoid: stay above the path of the preceding aircraft, touch down beyond its touchdown point, lift off before its rotation point.</li></ul>
<h2>ICAO categories and separations</h2>
<p>L: ≤ 7000 kg; M: 7000–136,000 kg; H: ≥ 136,000 kg; J: A380.</p>
<div class="tw"><table><thead><tr><th>Leader / follower</th><th>Radar distance on approach</th></tr></thead><tbody>
<tr><td>J / H</td><td>5 NM</td></tr><tr><td>J / M</td><td>7 NM</td></tr><tr><td>J / L</td><td>8 NM</td></tr>
<tr><td>H / H</td><td>4 NM</td></tr><tr><td>H / M</td><td>5 NM</td></tr><tr><td>H / L</td><td>6 NM</td></tr><tr><td>M / L</td><td>5 NM</td></tr></tbody></table></div>
<p>J / H was 6 NM before the 2020 amendment to Doc 4444.</p>
<div class="tw"><table><thead><tr><th>Time separation (non-radar)</th><th>Arrival</th><th>Departure, same point</th><th>Intersection departure</th></tr></thead><tbody>
<tr><td>M behind H</td><td>2 min</td><td>2 min</td><td>3 min</td></tr>
<tr><td>L behind H</td><td>3 min</td><td>2 min</td><td>3 min</td></tr>
<tr><td>L behind M</td><td>3 min</td><td>2 min</td><td>3 min</td></tr></tbody></table></div>
<p>Behind a J, generally add one minute for M and L. In Europe, RECAT-EU refines these categories.</p>
${a350(`<p>The A350 is category H (heavy); it adds "HEAVY" on first contact.</p>`)}
${exam(`<ul><li>Strongest wake: heavy, slow, clean.</li><li>H/M 5 NM, H/L 6 NM, M/L 5 NM; departure 2 min (3 min intersection).</li><li>Wind shear: max thrust, pitch, configuration unchanged.</li></ul>`)}
${quiz(
  q("Why is the wake of an aircraft on final with flaps out often less dangerous than when clean at the same weight?", "Flaps redistribute the lift and diffuse the vortices; the worst case remains heavy, slow and clean."),
)}` },
    ] },
    { id: "hiver", title: "Cold weather operations and contaminated runways", topics: [
      { id: "degivrage", title: "Ground de-icing and anti-icing", parts: ["wing-*", "ths-*", "fin"], layers: ["antigivrage"], view: "top",
        keywords: "fluid type I II III IV holdover time clean aircraft concept one step two step inspection",
        html: `<p><strong>Clean aircraft concept</strong>: take-off is prohibited with frost, snow or ice on critical surfaces (wings, tail surfaces, control surfaces); the commander ensures their condition. A thin layer of frost on the upper wing can greatly reduce maximum lift.</p>
<h2>Fluids</h2>
<div class="tw"><table><tbody>
<tr><td><strong>Type I</strong></td><td>Low viscosity, applied hot; de-ices, short holdover time</td></tr>
<tr><td><strong>Type II</strong></td><td>Thickened (pseudo-plastic); longer protection; shears off during take-off above about 100 kt</td></tr>
<tr><td><strong>Type III</strong></td><td>Thickened, for aircraft with lower rotation speeds</td></tr>
<tr><td><strong>Type IV</strong></td><td>Thickened, longest protection</td></tr></tbody></table></div>
<ul><li><strong>De-icing</strong>: removing deposits (hot fluid); <strong>anti-icing</strong>: preventing their formation (thickened fluids applied cold).</li>
<li><strong>One step</strong>: hot fluid that de-ices and protects at the same time. <strong>Two steps</strong>: de-icing then anti-icing within 3 min (before the first fluid freezes).</li>
<li><strong>Holdover time</strong>: counted from the <strong>start of the final application</strong>; depends on the fluid, its concentration, the temperature and the type and intensity of precipitation. Beyond it, or in case of doubt: external inspection and re-treatment.</li>
<li>Treat both sides symmetrically; do not spray fluid into intakes, probes or static ports.</li>
<li>During treatment: packs off or per procedure, APU per manufacturer, to avoid glycol fumes in the cabin.</li></ul>
${a350(`<p>The A350's composite wing follows the same rules: the clean aircraft concept applies, with inspection points defined by the manufacturer.</p>`)}
${quiz(
  q("Two-step treatment: the second fluid is applied at 10:12 after de-icing started at 10:05. When does holdover time start?", "10:12, the start of the final application."),
)}` },
      { id: "pistes", title: "Contaminated runways and aquaplaning", parts: ["main-gear-*", "nose-gear"], components: ["brakes", "antiskid", "tpis"], layers: ["train"], view: "gear",
        keywords: "contaminated runway wet 3 mm slush RWYCC GRF RCAM SNOWTAM aquaplaning hydroplaning dynamic viscous reverted rubber 9√P",
        html: `<h2>Runway conditions</h2>
<ul><li><strong>Wet</strong>: visible moisture or water up to <strong>3 mm</strong>.</li>
<li><strong>Contaminated</strong>: more than 25 % of the surface (in each third) covered by standing water or slush deeper than 3 mm, snow, ice or frost.</li>
<li>Effects: reduced braking, longer accelerate-stop and landing distances, increased rolling resistance on take-off (slush), spray into engines and gear, lower crosswind limit.</li></ul>
<h2>Global reporting format (GRF)</h2>
<p>Since November 2021, the condition is described by a <strong>runway condition code (RWYCC)</strong> per third, determined with the RCAM matrix and passed in the new SNOWTAM (maximum validity 8 h) and the ATIS:</p>
<div class="tw"><table><thead><tr><th>RWYCC</th><th>Braking</th><th>Examples</th></tr></thead><tbody>
<tr><td>6</td><td>—</td><td>Dry</td></tr>
<tr><td>5</td><td>Good</td><td>Wet, frost</td></tr>
<tr><td>4</td><td>Good to medium</td><td>Cold compacted snow</td></tr>
<tr><td>3</td><td>Medium</td><td>Dry or wet snow &gt; 3 mm, compacted snow</td></tr>
<tr><td>2</td><td>Medium to poor</td><td>Standing water or slush &gt; 3 mm</td></tr>
<tr><td>1</td><td>Poor</td><td>Ice</td></tr>
<tr><td>0</td><td>Less than poor</td><td>Wet ice, water on compacted snow: no operations</td></tr></tbody></table></div>
<p>The former system of measured friction coefficients (≥ 0.40 good… ≤ 0.25 poor) is no longer used for performance.</p>
<h2>Aquaplaning</h2>
<ul><li><strong>Dynamic</strong>: a wedge of water lifts the tyre; onset speed:</li></ul>
${f("V_aquaplaning (kt) ≈ 9 × √P (rotating tyre)  ;  ≈ 7.7 × √P (non-rotating tyre)  ;  P in psi")}
<p>Example: 200 psi tyres: about 127 kt rotating, 109 kt for a tyre not yet spinning at touchdown. Once started, aquaplaning can persist down to a lower speed.</p>
<ul><li><strong>Viscous</strong>: a thin film of water on a smooth or dirty surface (rubber deposits), at lower speed.</li>
<li><strong>Reverted rubber</strong>: a locked wheel; the heat turns water into steam and melts the rubber; prevented by anti-skid.</li>
<li>Prevention: firm touchdown, prompt use of ground spoilers, reversers and autobrake; runway grooving.</li></ul>
${exam(`<ul><li>Wet ≤ 3 mm; contaminated &gt; 25 % of the surface.</li><li>RWYCC 6 to 0 per third (GRF).</li><li>Aquaplaning: 9√P rotating, 7.7√P non-rotating.</li></ul>`)}
${quiz(
  q("Tyre pressure 225 psi. Aquaplaning speed of a tyre touching down without rotating?", "7.7 × √225 = 7.7 × 15 ≈ <strong>116 kt</strong>."),
  q("RWYCC 5/5/2: how do you interpret it?", "The first two thirds have good braking (wet, for example), the last third medium to poor (standing water or slush over 3 mm): performance is computed with the most penalising condition according to the operator's rules."),
)}` },
    ] },
    { id: "speciales", title: "Special procedures and hazards", topics: [
      { id: "bruit-oiseaux", title: "Noise abatement and bird strike hazard", parts: ["engine-*", "flap-*"], view: "side",
        keywords: "NADP 1 NADP 2 800 ft 3000 ft V2+10 thrust reduction noise abatement procedures bird hazard bird strike",
        html: `<h2>Noise abatement departure procedures (NADP)</h2>
<div class="tw"><table><thead><tr><th>NADP 1 (close-in)</th><th>NADP 2 (distant)</th></tr></thead><tbody>
<tr><td>Thrust reduction at no less than <strong>800 ft</strong> above the aerodrome, climb at V2 + 10 to 20 kt up to <strong>3000 ft</strong>, then accelerate and retract slats and flaps</td><td>At no less than 800 ft, accelerate and retract flaps while keeping a positive climb, reduce thrust, climb to 3000 ft</td></tr>
<tr><td>Protects areas close to the aerodrome</td><td>Protects areas further away</td></tr></tbody></table></div>
<ul><li>The operator defines at most two procedures per aircraft type; safety always comes first: the commander may depart from the procedure.</li>
<li>No turn required at the same time as a thrust reduction; using reversers on landing is not prohibited by a noise abatement procedure.</li>
<li>A noise-preferential runway is not imposed if: runway contaminated, crosswind &gt; 15 kt, tailwind &gt; 5 kt, wind shear reported, low ceiling or visibility, thunderstorms.</li></ul>
<h2>Bird hazard</h2>
<ul><li>Most bird strikes occur below about 1500 ft, on take-off and landing; migration months, dawn and dusk are the most exposed.</li>
<li>The aerodrome reduces them (long grass, scaring, broadcast distress calls, removal of nearby landfills); information is in the AIP, NOTAM and ATIS.</li>
<li>After a strike: written report; inform ATC as soon as workload allows; inspect the aircraft.</li></ul>
${quiz(
  q("What is the main difference between NADP 1 and NADP 2?", "NADP 1 keeps the flaps and climbs at low speed to 3000 ft after the thrust reduction (less noise near the field); NADP 2 retracts the flaps earlier (less noise further away)."),
)}` },
      { id: "surete-mp", title: "Security and dangerous goods", components: ["xpdr-ant", "cargo-bottle"], view: "below",
        keywords: "security Annex 17 unlawful interference 7500 reinforced door search dangerous goods Annex 18 Doc 9284 technical instructions classes 1 to 9 UN number NOTOC dry ice",
        html: `<h2>Security (Annex 17)</h2>
<ul><li>The operator sets up a security programme: screening of passengers and baggage, security restricted areas, passenger-baggage reconciliation (baggage does not travel without its passenger), aircraft search procedure (checklist of areas to inspect), procedure for a suspect device (least-risk bomb location on board).</li>
<li>Reinforced flight deck door locked in flight; controlled access procedure.</li>
<li><strong>Unlawful interference</strong>: transponder <strong>7500</strong>; the operator reports to the local authority and to the authority of the State of the operator; the State where the aircraft lands informs ICAO.</li>
<li>Security training for all crew members before their first unsupervised flight.</li></ul>
<h2>Dangerous goods (Annex 18)</h2>
<ul><li>Governed by the ICAO <strong>Technical Instructions</strong> (Doc 9284); carriage subject to operator approval.</li>
<li><strong>Classes</strong>: 1 explosives, 2 gases, 3 flammable liquids, 4 flammable solids, 5 oxidising substances and peroxides, 6 toxic and infectious substances, 7 radioactive, 8 corrosive, 9 miscellaneous (lithium batteries, dry ice…).</li>
<li>Each substance is identified by a <strong>4-digit UN number</strong>; standardised packaging, marking and hazard labels.</li>
<li>The commander receives the <strong>NOTOC</strong> (notification to captain): nature, quantity, location.</li>
<li>Acceptance with a checklist; documents kept for 3 months; any accident or incident is reported within <strong>72 h</strong>.</li>
<li>Passengers may carry certain items in limited quantities (small amounts of dry ice for perishables, spare batteries in the cabin only).</li>
<li>Radioactive material: segregated loading to protect people (label categories, transport index).</li></ul>
${exam(`<ul><li>7500: unlawful interference.</li><li>Doc 9284, classes 1 to 9, 4-digit UN number, NOTOC, report within 72 h.</li></ul>`)}
${quiz(
  q("Why must spare lithium batteries stay in the cabin?", "In a thermal runaway, the crew can act in the cabin, whereas in the hold the fire would be detected late and be hard to extinguish."),
)}` },
    ] },
  ],
};
