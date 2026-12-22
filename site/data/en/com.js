// 090 — Communications
import { exam, a350, f, q, quiz } from "../_h.js";
export default {
  code: "090", id: "com", name: "Communications",
  chapters: [
    { id: "procedures", title: "General procedures", topics: [
      { id: "alphabet", title: "Alphabet, numbers, time and call signs", components: ["vhf-ant"], layers: ["sondes"], view: "cockpit",
        keywords: "ICAO phonetic alphabet numbers tree fife niner abbreviated call sign HEAVY SUPER time frequency 8.33",
        html: `<p>Radiotelephony uses the <strong>ICAO phonetic alphabet</strong> (Alfa, Bravo, Charlie… Zulu) and a standard pronunciation of numbers: <strong>"tree"</strong> (3), <strong>"fife"</strong> (5), <strong>"niner"</strong> (9).</p>
<h2>Numbers</h2><ul>
<li>Digit by digit in general: heading 050 "heading zero five zero"; transponder 4721 "squawk four seven two one".</li>
<li>Altitudes and heights: whole thousands and hundreds spoken in groups: 2500 ft "two thousand five hundred"; 11,000 "one one thousand".</li>
<li>Flight levels: digit by digit, "flight level one two zero" (FL100, 200… may be said "one hundred").</li>
<li>Frequencies: all digits up to the last significant one, with "decimal": 118.7 "one one eight decimal seven". With <strong>8.33 kHz</strong> spacing all six digits are spoken ("one three two decimal zero zero five"): this is the channel number, which differs from the actual frequency.</li>
<li>Time: UTC, minutes only when there is no ambiguity ("four five"), otherwise four digits.</li>
<li>Settings: "QNH one zero zero eight"; wind "two seven zero degrees, one five knots".</li></ul>
<h2>Call signs</h2>
<div class="tw"><table><thead><tr><th>Type</th><th>Example</th><th>Abbreviated form</th></tr></thead><tbody>
<tr><td>Registration</td><td>F-GKXY</td><td>F-XY (first character + last two)</td></tr>
<tr><td>Operator designator + registration</td><td>AIRFRANS GKXY</td><td>AIRFRANS XY</td></tr>
<tr><td>Operator designator + flight number</td><td>AIRFRANS 345</td><td>No abbreviation</td></tr></tbody></table></div>
<p>Abbreviation is permitted only <strong>after</strong> the ground station has used it. On first contact, an aircraft in the heavy wake turbulence category adds <strong>"HEAVY"</strong> (A380: <strong>"SUPER"</strong>). Never change call sign in flight unless instructed by ATC (similar call signs).</p>
${exam(`<ul><li>3 = tree, 5 = fife, 9 = niner; "decimal" for frequencies.</li><li>Abbreviate only once the ground station has done so.</li><li>HEAVY on first contact (approach, tower, departure according to local rules).</li></ul>`)}
${quiz(
  q("How do you say flight level 090 and altitude 9000 ft?", "\"Flight level zero niner zero\"; \"niner thousand feet\"."),
  q("You are F-GKXY. On first contact, may you call yourself \"F-XY\"?", "No: the full call sign is used until the ground station itself has used the abbreviated form."),
)}` },
      { id: "expressions", title: "Standard words, readback and readability", components: ["vhf-ant"], layers: ["sondes"], view: "cockpit",
        keywords: "ROGER WILCO AFFIRM NEGATIVE STANDBY UNABLE readback readability scale Q codes QDM QDR QTE QUJ",
        html: `<h2>Standard words and phrases</h2>
<div class="tw"><table><tbody>
<tr><td><strong>ROGER</strong></td><td>I have received all of your last transmission. <strong>Never</strong> used to answer a question or a message that requires a readback.</td></tr>
<tr><td><strong>WILCO</strong></td><td>Understood, will comply.</td></tr>
<tr><td><strong>AFFIRM / NEGATIVE</strong></td><td>Yes / no (or "permission not granted", "that is not correct").</td></tr>
<tr><td><strong>STANDBY</strong></td><td>Wait, I will call you. It is neither an approval nor a refusal.</td></tr>
<tr><td><strong>UNABLE</strong></td><td>I cannot comply (followed by the reason).</td></tr>
<tr><td><strong>CONFIRM</strong> / <strong>SAY AGAIN</strong> / <strong>I SAY AGAIN</strong></td><td>Request for confirmation / repeat / I repeat.</td></tr>
<tr><td><strong>CORRECTION</strong> / <strong>DISREGARD</strong></td><td>An error was made, the correct version is… / ignore.</td></tr>
<tr><td><strong>MONITOR</strong> / <strong>CONTACT</strong></td><td>Listen out on the frequency / establish communications.</td></tr>
<tr><td><strong>BREAK</strong> / <strong>BREAK BREAK</strong></td><td>Separation between parts of a message / between messages to different aircraft.</td></tr></tbody></table></div>
<h2>Mandatory readback</h2><p>The pilot reads back (ending with the call sign):</p>
<ul><li>ATC <strong>route clearances</strong>;</li><li>clearances and instructions to <strong>enter, land on, take off from, hold short of, cross, taxi and backtrack on</strong> any runway;</li><li>the runway in use, <strong>altimeter settings</strong>, <strong>SSR codes</strong>, newly assigned <strong>frequencies</strong>, <strong>level</strong>, <strong>heading</strong> and <strong>speed</strong> instructions, the transition level.</li></ul>
<p>The controller listens to the readback and corrects any error. A <strong>conditional clearance</strong> ("behind the A320 on short final, line up and wait behind") identifies the traffic and is read back with its condition.</p>
<p>The word <strong>"TAKE-OFF"</strong> is used only for the take-off clearance or its cancellation; otherwise say "departure".</p>
<h2>Readability scale</h2><p>1 unreadable; 2 readable now and then; 3 readable but with difficulty; 4 readable; 5 perfectly readable.</p>
<h2>Q codes</h2><div class="tw"><table><tbody>
<tr><td>QNH / QFE</td><td>Setting to read altitude / height above the aerodrome</td></tr>
<tr><td>QNE</td><td>Altitude read on the ground with 1013.25 hPa set</td></tr>
<tr><td>QDM / QDR</td><td>Magnetic heading (zero wind) to the station / magnetic bearing from the station</td></tr>
<tr><td>QUJ / QTE</td><td>True track to the station / true bearing from the station</td></tr></tbody></table></div>
${quiz(
  q("ATC asks \"Confirm you are level FL320\". Can you answer \"Roger\"?", "No: ROGER is not an answer to a question. Answer: \"Affirm, level FL320\" (or Negative…)."),
  q("Must \"Contact Paris Control 128.105\" be read back?", "Yes, every new frequency is read back."),
  q("QDR 090: where is the aircraft relative to the station?", "East of the station (magnetic bearing 090 from it); its QDM is 270."),
)}` },
      { id: "phases", title: "Phraseology by phase of flight", parts: ["cockpit"], components: ["vhf-ant"], layers: ["sondes"], view: "cockpit",
        keywords: "departure clearance start-up taxi line up take-off position report approach landing go-around",
        html: `<ol><li><strong>Before start-up</strong>: listen to the ATIS, request the clearance (destination, route or SID, initial level, transponder code, slot if any), then start-up ("request start-up").</li>
<li><strong>Push-back and taxi</strong>: "request push-back", "taxi to holding point runway 27 via A, B, hold short of runway 32" — full readback of instructions concerning runways.</li>
<li><strong>Line-up and take-off</strong>: "line up and wait", "cleared for take-off"; a take-off clearance includes the runway and often the wind.</li>
<li><strong>Departure and en route</strong>: first contact with the call sign, level passing and cleared level ("passing FL85 climbing FL150"); position reports outside radar coverage: call sign, position, time, level, next position and estimate, following position.</li>
<li><strong>Arrival and approach</strong>: STAR or vectors, "descend to altitude 4000 ft QNH 1008", "cleared ILS approach runway 27, report established".</li>
<li><strong>Landing</strong>: "cleared to land runway 27, wind …"; a go-around is announced by the pilot: "going around".</li></ol>
<p>First contact with a new station follows the order: station called, call sign, then the message. Keep transmissions short; listen before transmitting so as not to "step on" another transmission.</p>
${exam(`<ul><li>On first contact in climb/descent: present level and cleared level.</li><li>"Line up and wait" is not a take-off clearance.</li><li>"Going around": pilot's call; ATC then gives instructions.</li></ul>`)}
${quiz(
  q("Content of a (procedural) position report?", "Call sign, position, time, level, next position and estimate, following position."),
)}` },
      { id: "atis", title: "ATIS, VOLMET and flight information", components: ["vhf-ant", "hf"], layers: ["sondes"], view: "cockpit",
        keywords: "ATIS identification letter VOLMET SIGMET flight information FIS",
        html: `<ul><li><strong>ATIS</strong>: continuous automatic broadcast of aerodrome information, identified by a <strong>letter</strong> that changes with each update. Content: aerodrome, letter, observation time, runway(s) and approach type, runway condition, transition level, wind, visibility/RVR, present weather, cloud, temperature and dew point, QNH, useful information (works, birds). The pilot confirms receipt on first contact ("information Kilo").</li>
<li><strong>VOLMET</strong>: continuous broadcast (VHF or HF) of METAR, TAF and SIGMET for a list of aerodromes, for crews in flight.</li>
<li><strong>Flight information service (FIS)</strong> and alerting: provided to all flights; it issues no clearances.</li></ul>
<h2>Decoding an ATIS</h2><div class="formula">Lyon information KILO, 0930 UTC. ILS approach runway 35 left, runway wet. Transition level 60. Wind 320 degrees 12 knots, gusting 24. Visibility 4 kilometres, light rain. Broken 1,200 feet. Temperature 9, dew point 8. QNH 1003. Advise on initial contact you have information KILO.</div><ul><li><strong>Wind</strong>: in the ATIS and from the tower it is given relative to <strong>magnetic</strong> north; in METAR and TAF, to <strong>true</strong> north. Runways are magnetic: compare like with like.</li><li>Here: 30° off runway 35, so 12 kt × sin 30° = 6 kt of crosswind, <strong>12 kt in gusts</strong>.</li><li><strong>Temperature and dew point</strong> 1 °C apart: risk of fog or a lowering ceiling; plan for the alternate.</li><li>QNH 1003, below 1013: the transition level is higher than with a high QNH, to keep a sufficient transition layer.</li></ul><div class="tw"><table><thead><tr><th>Broadcast</th><th>Content</th><th>Use</th></tr></thead><tbody><tr><td>ATIS / D-ATIS</td><td>One aerodrome, current conditions (D-ATIS: by data link)</td><td>Before departure and before the approach</td></tr><tr><td>VOLMET</td><td>METAR and TAF for several aerodromes</td><td>En route, monitoring alternates</td></tr><tr><td>FIS</td><td>Dialogue with an officer: known traffic, SIGMET, aerodrome status</td><td>On request, mainly for VFR</td></tr></tbody></table></div>
${quiz(
  q("While taxiing, the ATIS changes from \"Kilo\" to \"Lima\". What do you do?", "Listen to the new information (runway change, QNH…) and take it into account; confirm it to the controller if asked."),
  q("In Montreal, the METAR gives 320/12 and the ATIS 330/12 at the same time. Contradiction?", "No: the METAR uses true north, the ATIS magnetic north; the difference is the variation, westerly in that region (magnetic = true + west variation), rounded to the nearest ten."),
)}` },
      { id: "vfr", title: "VFR phraseology, aerodrome circuit and special VFR", parts: ["cockpit"], components: ["vhf-ant", "xpdr-ant"], layers: ["sondes"], view: "overview",
        keywords: "VFR circuit downwind base final number two touch and go go-around low approach orbit entry point special VFR 1500 m 140 kt 7000",
        html: `<p>A VFR flight in controlled airspace follows the same logic as IFR: a complete first contact, readback of safety items, then reports at the requested points.</p>
<h2>First contact of a VFR flight</h2><p>Usual order: station called, call sign, aircraft type, departure and destination, position, altitude, intentions, ATIS information received. Example: "Lyon Approach, F-GKXY, DR400, from Valence to Lyon Bron, overhead VOR VLC, 3000 ft QNH, information Delta, request transit through the CTR."</p>
<h2>Aerodrome circuit</h2>
<div class="tw"><table><thead><tr><th>Position</th><th>Typical report</th></tr></thead><tbody>
<tr><td>Downwind</td><td>"F-XY, downwind runway 27, full stop" (or "touch and go")</td></tr>
<tr><td>Base leg</td><td>"F-XY, base" (if requested)</td></tr>
<tr><td>Final</td><td>"F-XY, final"; "long final" beyond about 4 NM</td></tr></tbody></table></div>
<ul><li>Sequencing: "number two, follow the Cessna on short final"; the pilot must report the traffic in sight.</li>
<li>Holding or spacing instructions: "orbit right", "extend downwind", "make short approach".</li>
<li>Landing types: <strong>full stop</strong>, <strong>touch and go</strong>, <strong>low approach</strong> / <strong>low pass</strong> (low pass without touching down), <strong>stop and go</strong>.</li>
<li>Wake turbulence warning: "caution wake turbulence"; it is not an instruction but must be taken into account.</li></ul>
<h2>Entry points and transit</h2><p>CTRs publish <strong>VFR reporting points</strong> (letters or geographic names). ATC asks "report N", "report leaving the CTR". A transit clearance often sets a maximum altitude: "not above 2000 ft".</p>
<h2>Special VFR (SERA.5010)</h2><p>A clearance allowing a VFR flight in a CTR when the zone's VMC are not met. Main conditions, to be checked in the current rules:</p>
<ul><li>clear of cloud and with the surface in sight;</li><li>flight visibility of at least <strong>1,500 m</strong> (800 m for helicopters);</li><li>indicated airspeed of <strong>140 kt</strong> or less;</li><li>for take-off, landing or entering the circuit: ground visibility of at least 1,500 m and a <strong>ceiling of at least 600 ft</strong>;</li><li>issued by ATC only, at the pilot's request, and by day unless the authority permits otherwise.</li></ul>
<p>Transponder: in Europe the conventional VFR code is <strong>7000</strong> unless instructed otherwise; mode C on.</p>
${exam(`<ul><li>Special VFR: 1,500 m, clear of cloud, surface in sight, 140 kt max, ATC clearance.</li><li>"Number two" means following the designated aircraft: report the traffic in sight.</li><li>VFR code in Europe: 7000.</li></ul>`)}
${quiz(
  q("The tower says \"number two, follow the A320 on final, caution wake turbulence\". What do you reply?", "\"Number two, traffic in sight, F-XY\" (or \"looking out\" if the traffic is not in sight); then adapt the path to stay above and behind its flight path."),
  q("Difference between touch and go and low approach?", "Touch and go: the wheels touch the runway then the aircraft takes off again without stopping. Low approach: a low pass over the runway without touching it."),
  q("Can you request special VFR with a visibility of 1,000 m?", "Not in an aeroplane: at least 1,500 m flight visibility is required (800 m for a helicopter)."),
)}` },
      { id: "radar", title: "Radar phraseology, transponder and TCAS", components: ["xpdr-ant", "vhf-ant", "fms"], layers: ["sondes"], view: "cockpit",
        keywords: "radar contact identified squawk ident mode C check altimeter vectors resume own navigation expedite when ready stop climb TCAS RA clear of conflict speed",
        html: `<h2>Identification and transponder</h2>
<div class="tw"><table><tbody>
<tr><td><strong>SQUAWK (code)</strong></td><td>Set this code.</td></tr>
<tr><td><strong>SQUAWK IDENT</strong></td><td>Press IDENT (special identification pulse).</td></tr>
<tr><td><strong>RESET SQUAWK</strong></td><td>Reselect the assigned code.</td></tr>
<tr><td><strong>SQUAWK STANDBY</strong></td><td>Set the transponder to standby.</td></tr>
<tr><td><strong>RADAR CONTACT / IDENTIFIED</strong></td><td>The aircraft is identified; the surveillance service starts. It is not a clearance.</td></tr>
<tr><td><strong>CHECK ALTIMETER SETTING AND CONFIRM LEVEL</strong></td><td>The transmitted altitude (mode C/S) differs from the reported one beyond the tolerance (often ±300 ft).</td></tr>
<tr><td><strong>RADAR SERVICE TERMINATED</strong></td><td>End of the surveillance service (often followed by a frequency change).</td></tr></tbody></table></div>
<p>Special codes: <strong>7500</strong> unlawful interference, <strong>7600</strong> communication failure, <strong>7700</strong> distress or urgency. The pilot sets 7500 only if they judge it necessary; if ATC asks for confirmation, leaving the code unchanged confirms the situation.</p>
<h2>Vectoring</h2><ul><li>"Turn left heading 270": the direction of turn is imposed; "fly heading 270" leaves the choice of the shorter way.</li>
<li>"Continue present heading", "report heading", "turn left 30 degrees" (no absolute heading, for example after a compass failure).</li>
<li>The controller gives the purpose of the vectoring ("vectoring for ILS approach runway 27", "due traffic").</li>
<li>"Resume own navigation, direct X": end of vectoring, the pilot resumes their own navigation.</li></ul>
<h2>Levels and speeds</h2><ul><li>"Climb FL240", "descend to altitude 4000 ft QNH 1008"; the setting always comes with an altitude below the transition level.</li>
<li>"When ready": level change at the pilot's discretion; the pilot reports starting it ("leaving FL350").</li>
<li>"Expedite climb": maximum practicable rate; "climb at 2000 ft per minute or greater"; "stop climb at FL200" (read back).</li>
<li>Speed: "reduce speed to 210 kt", "maintain 250 kt or greater", "no ATC speed restrictions" (back to normal speeds, 250 kt limit below FL100 unless stated otherwise).</li></ul>
<h2>TCAS RA</h2><ol><li>The pilot follows the RA and reports it as soon as possible: "<strong>TCAS RA</strong>"; ATC stops giving instructions to that aircraft.</li>
<li>If ATC gives a contrary instruction: "<strong>Unable, TCAS RA</strong>".</li>
<li>End of the conflict: "<strong>Clear of conflict, returning to</strong> (clearance)" then "clear of conflict, (clearance) resumed".</li></ol>
${exam(`<ul><li>Radar contact ≠ clearance.</li><li>"Turn left heading" imposes the direction; "fly heading" does not.</li><li>TCAS RA: follow the RA, report it; ATC is no longer responsible for separation of that aircraft until "clear of conflict".</li></ul>`)}
${quiz(
  q("ATC says \"radar contact\". Can you climb to the level filed in the flight plan?", "No: radar contact is not a clearance. A level instruction is needed."),
  q("\"Climb FL280, when ready\". What do you do?", "You choose when to start the climb and you report it (\"leaving FL240 for FL280\")."),
  q("During a \"descend\" RA, ATC asks you to climb. Your reply?", "Follow the RA and reply \"Unable, TCAS RA\"."),
)}` },
    ] },
    { id: "radio", title: "Means of communication", topics: [
      { id: "vhf", title: "VHF, HF, SELCAL and SATCOM", components: ["vhf-ant", "hf", "satcom"], layers: ["sondes"], view: "side",
        keywords: "VHF 118-137 MHz 8.33 kHz spacing line of sight HF ionosphere ground wave skip zone SELCAL SATCOM Iridium",
        html: `<h2>VHF (118–136.975 MHz)</h2><p><strong>Line-of-sight</strong> propagation: range depends on the heights of the aircraft and the station. Channel spacing: 25 kHz, and <strong>8.33 kHz</strong> in Europe to multiply the frequencies available. Distress frequency 121.5 MHz; 123.45 MHz air-to-air (depending on region).</p>
${f("VHF range (NM) ≈ 1.23 × (√h_aircraft + √h_station), h in ft")}
<p>Example: aircraft at FL360, station at sea level: 1.23 × √36,000 ≈ 233 NM.</p>
<h2>HF (2.8–22 MHz)</h2><ul><li>Long range by <strong>sky wave</strong> reflected by the ionosphere; a <strong>skip zone</strong> separates the limit of the ground wave from the first return.</li>
<li>Frequency choice: <strong>low frequencies at night, high by day</strong> (ionisation decreases at night, so the maximum usable frequency drops).</li>
<li>Variable quality (static, solar flares); used over oceans and remote areas.</li>
<li><strong>SELCAL</strong>: selective calling by a four-tone code (e.g. AB-CD); the crew need not keep a continuous listening watch, a chime sounds when the ground calls. A SELCAL check is made on entering an HF area.</li></ul>
<h2>SATCOM and data links</h2><p>Voice and data via geostationary satellites (Inmarsat, no coverage beyond ≈ 75–80° latitude) or low-orbit satellites (Iridium, polar coverage). Carries ACARS, CPDLC and ADS-C over the oceans.</p>
${a350(`<p>Multiple VHF radios (voice and data), HF, SATCOM; managed through the radio management panels (RMP) and the communication system.</p>`)}
${quiz(
  q("At night on HF, do you go up or down in frequency?", "Down: the maximum usable frequency decreases at night."),
  q("Why might you not hear a nearer HF station while a more distant one is received?", "It may be in the skip zone, between the ground-wave range and the first sky-wave return."),
)}` },
      { id: "cpdlc", title: "CPDLC and ADS-C", components: ["satcom", "vhf-ant", "fms"], layers: ["sondes"], view: "cockpit",
        keywords: "CPDLC logon current data authority WILCO UNABLE STANDBY ADS-C periodic event contract Link 2000",
        html: `<p><strong>CPDLC</strong> (Controller-Pilot Data Link Communications) replaces part of the voice exchanges with standard messages displayed on the flight deck.</p>
<ul><li><strong>Logon</strong> with the ICAO code of the centre; the centre holding the active connection is the <strong>current data authority</strong>, and the next one receives an automatic transfer.</li>
<li>Standard responses: <strong>WILCO</strong>, <strong>UNABLE</strong>, <strong>STANDBY</strong>, <strong>ROGER</strong>, AFFIRM/NEGATIVE depending on the message. A CPDLC clearance is executed only after WILCO.</li>
<li><strong>Voice</strong> keeps priority for emergencies and immediate instructions; when voice and data conflict, voice prevails.</li>
<li>In Europe CPDLC is used in upper airspace (Link 2000+) for frequency transfers, level clearances and directs.</li></ul>
<p><strong>ADS-C</strong>: the aircraft sends its position and intentions under <strong>contracts</strong> set by the ground: periodic, event (level change, lateral deviation), on demand. Used over the oceans to reduce separation.</p>
<h2>Typical exchange</h2><div class="tw"><table><thead><tr><th>Direction</th><th>Message</th><th>Comment</th></tr></thead><tbody><tr><td>Aircraft → ground</td><td>REQUEST CLIMB TO FL370</td><td>Request composed on the display, read by both pilots</td></tr><tr><td>Ground → aircraft</td><td>CLIMB TO FL370. REPORT LEVEL FL370</td><td>Two elements, a single reply</td></tr><tr><td>Aircraft → ground</td><td>WILCO</td><td>Commits the crew: comply after sending</td></tr><tr><td>Aircraft → ground</td><td>LEVEL FL370</td><td>The report requested</td></tr></tbody></table></div><ul><li><strong>WILCO</strong>: I will comply. <strong>ROGER</strong>: I have received, for information messages only. <strong>UNABLE</strong>: refuses the <em>whole</em> message; half of it cannot be accepted.</li><li>Read the whole message and cross-check it with both pilots before replying. A conditional clearance ("AT 1430 CLIMB TO…") is the most common source of error: the condition is read first.</li><li><strong>Logon</strong>: 10 to 25 min before entering the region that offers it; the callsign must match the flight plan exactly.</li><li>Oceanic: reduced separation minima require <strong>RCP 240</strong> (communication) and <strong>RSP 180</strong> (surveillance). Data link failure: report by voice immediately.</li></ul>
${quiz(
  q("A CPDLC message \"CLIMB TO FL370\" arrives. When do you climb?", "After replying WILCO (unless an immediate voice instruction says otherwise)."),
  q("Message received: \"DESCEND TO FL330. PROCEED DIRECT TO SOMAX\". The direct is fine, the descent is not. What do you answer?", "UNABLE, which refuses the whole message, then a separate request for the direct."),
)}` },
    ] },
    { id: "urgence", title: "Distress, urgency and failures", topics: [
      { id: "detresse", title: "Distress and urgency messages", components: ["xpdr-ant", "elt"], layers: ["sondes"], view: "overview",
        keywords: "MAYDAY PAN PAN 121.5 7700 radio silence MAYDAY RELAY DISTRESS TRAFFIC ENDED",
        html: `<ul><li><strong>Distress</strong>: "MAYDAY" (preferably three times): grave and imminent danger, immediate assistance required.</li>
<li><strong>Urgency</strong>: "PAN PAN" (three times): a condition concerning the safety of the aircraft or of a person on board, not requiring immediate assistance.</li></ul>
<h2>Content of a distress message</h2><ol><li>Station addressed (time permitting);</li><li>MAYDAY ×3;</li><li>call sign;</li><li>nature of the emergency;</li><li>intentions of the commander;</li><li>position, level, heading;</li><li>any other useful information (persons on board, endurance, pilot qualification).</li></ol>
<ul><li>Transmit first on the <strong>frequency in use</strong>; 121.5 MHz if there is no contact. Transponder <strong>7700</strong> (unless instructed otherwise).</li>
<li>The station in control may impose silence: "STOP TRANSMITTING – MAYDAY"; end: "DISTRESS TRAFFIC ENDED".</li>
<li>A station hearing an unacknowledged distress call relays it: "MAYDAY RELAY".</li>
<li>Fuel: "MINIMUM FUEL" (not an emergency: any further delay would eat into final reserve fuel), then "MAYDAY FUEL" if the planned landing will be below final reserve.</li></ul>
${exam(`<p>Distress = MAYDAY, grave and imminent danger; urgency = PAN PAN. Always stay on the frequency in use if you are heard there.</p>`)}
${quiz(
  q("A passenger is seriously ill; the aircraft is not in danger. Which message?", "Urgency: \"PAN PAN\" ×3, with call sign, nature and intentions (diversion)."),
)}` },
      { id: "panne-radio", title: "Communication failure and light signals", components: ["xpdr-ant", "vhf-ant"], layers: ["sondes", "feux"], view: "front",
        keywords: "radio failure 7600 VMC IMC 7 minutes 20 minutes expected approach time 30 minutes light signals green red white",
        html: `<p>Before concluding that the radio has failed: check settings (volume, frequency, selector, headset), try another radio, the previous frequency, 121.5 MHz, another aircraft as a relay. Transponder <strong>7600</strong>.</p>
<h2>In VMC</h2><p>Continue in VMC, land at the nearest suitable aerodrome and report the arrival to ATC.</p>
<h2>In IMC (rules of the air, SERA)</h2><ol>
<li>Maintain the last assigned speed and level (or the minimum flight altitude if higher) for <strong>7 minutes</strong> in a radar environment (from the time the level is reached or 7600 is set, whichever is later), or <strong>20 minutes</strong> after the last missed compulsory reporting point in a procedural environment;</li>
<li>then adjust level and speed according to the <strong>filed flight plan</strong>; if being vectored, rejoin the route no later than the next significant point;</li>
<li>proceed to the destination aid or fix and hold there;</li>
<li>start the descent at the <strong>expected approach time</strong> (EAT) last received and acknowledged, or otherwise at the estimated time of arrival;</li>
<li>fly a normal instrument approach and land, if possible, within <strong>30 minutes</strong> of the ETA or EAT (whichever is later).</li></ol>
<h2>Light signals from the tower</h2><div class="tw"><table><thead><tr><th>Signal</th><th>Aircraft in flight</th><th>Aircraft on the ground</th></tr></thead><tbody>
<tr><td>Steady green</td><td>Cleared to land</td><td>Cleared for take-off</td></tr>
<tr><td>Steady red</td><td>Give way and continue circling</td><td>Stop</td></tr>
<tr><td>Flashing green</td><td>Return for landing</td><td>Cleared to taxi</td></tr>
<tr><td>Flashing red</td><td>Aerodrome unsafe, do not land</td><td>Taxi clear of the landing area</td></tr>
<tr><td>Flashing white</td><td>Land here and proceed to the apron</td><td>Return to the starting point</td></tr>
<tr><td>Red pyrotechnic</td><td>Do not land for the time being, notwithstanding any previous instructions</td><td>—</td></tr></tbody></table></div>
<p>Acknowledgement: by day in flight, rock the wings; at night, flash the landing lights (or navigation lights) twice; on the ground, move the ailerons or rudder, or flash the lights.</p>
${exam(`<ul><li>7600; VMC → land at the nearest suitable aerodrome; IMC → 7 min (radar) / 20 min (procedural), then flight plan, descend at the EAT, land within 30 min.</li><li>Steady red in flight: continue circling; flashing red: do not land here.</li></ul>`)}
${quiz(
  q("In flight, the tower shows you a flashing green light. Meaning?", "Return for landing (the landing clearance will be a steady green)."),
  q("Radio failure in IMC under radar vectors, assigned level reached. How long do you hold it?", "7 minutes (after setting 7600 or reaching the level, whichever is later), then follow the flight plan."),
)}` },
      { id: "interception", title: "Interception of civil aircraft and unlawful interference", components: ["xpdr-ant", "vhf-ant"], layers: ["sondes", "feux"], view: "overview",
        keywords: "interception 121.5 243 7700 7500 rock wings signals FOLLOW DESCEND YOU LAND PROCEED CANNOT AM LOST HIJACK SERA.11015",
        html: `<p>A civil aircraft may be intercepted by a military aircraft (unauthorised entry, no radio contact, identification). The signals and phrases are standardised (ICAO Annex 2, SERA.11015) and every pilot must know them.</p>
<h2>Actions of the intercepted aircraft</h2><ol><li>Immediately follow the interceptor's instructions (visual or radio).</li><li>Notify the ATS unit if possible.</li><li>Try to contact the interceptor on <strong>121.5 MHz</strong> (and 243 MHz if equipped), giving identity and nature of the flight.</li><li>Set <strong>7700</strong> on the transponder unless instructed otherwise by ATS.</li></ol>
<p>If a radio instruction from another source conflicts with the interceptor's, the intercepted aircraft follows the interceptor and requests clarification.</p>
<h2>Interceptor signals</h2><div class="tw"><table><thead><tr><th>Signal</th><th>Meaning</th><th>Intercepted aircraft response</th></tr></thead><tbody>
<tr><td>Rocking wings ahead and normally to the left of the intercepted aircraft (at night, lights flashing at irregular intervals), then slow level turn</td><td>You have been intercepted, follow me</td><td>Rock wings (at night, navigation lights flashing at irregular intervals) and follow</td></tr>
<tr><td>Abrupt climbing breakaway of 90° or more, without crossing the intercepted aircraft's path</td><td>You may proceed</td><td>Rock wings</td></tr>
<tr><td>Gear down (if possible), landing lights on, overflying the runway</td><td>Land at this aerodrome</td><td>Lower the gear, landing lights on, follow and land if the runway is considered safe</td></tr></tbody></table></div>
<h2>Intercepted aircraft signals</h2><ul><li>Raising the gear while passing over the runway between 1,000 and 2,000 ft, then circling the runway: <strong>the designated aerodrome is inadequate</strong>.</li><li>Switching all lights on and off at regular intervals: <strong>cannot comply</strong>.</li><li>Irregular flashing of all available lights: <strong>in distress</strong>.</li></ul>
<h2>Radio phrases</h2><div class="tw"><table><thead><tr><th>Interceptor</th><th>Meaning</th><th>Intercepted</th><th>Meaning</th></tr></thead><tbody>
<tr><td>CALL SIGN</td><td>What is your call sign?</td><td>CALL SIGN (call sign)</td><td>My call sign is…</td></tr>
<tr><td>FOLLOW</td><td>Follow me</td><td>WILCO</td><td>Understood, will comply</td></tr>
<tr><td>DESCEND</td><td>Descend for landing</td><td>CAN NOT</td><td>Unable to comply</td></tr>
<tr><td>YOU LAND</td><td>Land at this aerodrome</td><td>REPEAT</td><td>Repeat your instruction</td></tr>
<tr><td>PROCEED</td><td>You may proceed</td><td>AM LOST</td><td>Position unknown</td></tr>
<tr><td></td><td></td><td>MAYDAY / HIJACK</td><td>I am in distress / I have been hijacked</td></tr>
<tr><td></td><td></td><td>LAND (place) / DESCEND</td><td>I request to land at… / I require descent</td></tr></tbody></table></div>
<h2>Unlawful interference</h2><p>Transponder <strong>7500</strong> if the situation allows; the pilot tries to inform ATC (position, level, nature of the event) and to continue to the nearest suitable aerodrome or the one the situation dictates. ATC may ask "confirm squawk 7500"; not replying or keeping the code confirms the situation.</p>
${exam(`<ul><li>Intercepted: follow, 121.5 MHz, 7700, notify ATS.</li><li>Gear raised over the runway + circling: aerodrome inadequate.</li><li>Lights on/off at regular intervals: cannot comply; irregular flashing: distress.</li></ul>`)}
${quiz(
  q("A fighter positions ahead of you on the left and rocks its wings. What do you do?", "Rock your wings to acknowledge and follow the interceptor; call on 121.5 MHz; set 7700 unless instructed otherwise; notify ATS."),
  q("What does an abrupt climbing breakaway by the interceptor, without crossing your path, mean?", "You may proceed with your flight."),
  q("How do you tell the interceptor that the designated aerodrome is inadequate?", "Raise the gear while passing over the runway between 1,000 and 2,000 ft, then keep circling the runway."),
)}` },
    ] },
  ],
};
