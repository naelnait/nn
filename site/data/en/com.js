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
${quiz(
  q("While taxiing, the ATIS changes from \"Kilo\" to \"Lima\". What do you do?", "Listen to the new information (runway change, QNH…) and take it into account; confirm it to the controller if asked."),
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
${quiz(
  q("A CPDLC message \"CLIMB TO FL370\" arrives. When do you climb?", "After replying WILCO (unless an immediate voice instruction says otherwise)."),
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
    ] },
  ],
};
