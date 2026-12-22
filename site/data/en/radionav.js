// 062 — Radio navigation
import { exam, a350, f, q, quiz } from "../_h.js";
export default {
  code: "062", id: "radionav", name: "Radio navigation",
  chapters: [
    { id: "bases", title: "Basic principles", topics: [
      { id: "propagation", title: "Radio waves, propagation and antennas", components: ["vhf-ant", "hf", "vor-ant"], layers: ["sondes"], view: "side",
        keywords: "frequency wavelength bands LF MF HF VHF UHF SHF ground wave sky wave ionosphere skip zone modulation A1A A2A A3E J3E pulse antennas Doppler",
        html: `<h2>Frequency and wavelength</h2>
${f("λ = c / f     ;     λ (m) = 300 / f (MHz)     ;     c = 300,000 km/s = 162,000 NM/s")}
<div class="tw"><table><thead><tr><th>Band</th><th>Frequencies</th><th>Wavelength</th><th>Examples</th></tr></thead><tbody>
<tr><td>VLF</td><td>3–30 kHz</td><td>myriametric</td><td>—</td></tr>
<tr><td>LF</td><td>30–300 kHz</td><td>kilometric</td><td>NDB (lower range)</td></tr>
<tr><td>MF</td><td>300–3000 kHz</td><td>hectometric</td><td>NDB, broadcasting</td></tr>
<tr><td>HF</td><td>3–30 MHz</td><td>decametric</td><td>HF communications</td></tr>
<tr><td>VHF</td><td>30–300 MHz</td><td>metric</td><td>VOR, LOC, markers, VHF COM</td></tr>
<tr><td>UHF</td><td>300–3000 MHz</td><td>decimetric</td><td>Glide path, DME, SSR, GNSS</td></tr>
<tr><td>SHF</td><td>3–30 GHz</td><td>centimetric</td><td>Weather radar, radio altimeter, MLS</td></tr></tbody></table></div>
<h2>Propagation modes</h2>
<ul><li><strong>Ground (surface) wave</strong> (LF, MF): follows the Earth's curvature by diffraction; attenuates faster as frequency increases; better range over sea than over land.</li>
<li><strong>Sky wave</strong> (ionospheric, mainly HF): refracted by the E and F layers; the D layer, present by day, absorbs low frequencies. At night the D layer disappears and reflection occurs higher: longer range, but NDB contamination (night effect). Between the end of the ground wave and the first return lies the <strong>skip zone</strong>, wider as frequency increases.</li>
<li><strong>Direct (space) wave</strong> (VHF and above): straight line, "line-of-sight" range limited by the radio horizon, slightly beyond the geometric horizon.</li></ul>
${f("Line-of-sight range (NM) ≈ 1.23 × (√h_transmitter + √h_receiver), h in ft")}
<h2>Modulations</h2>
<div class="tw"><table><tbody>
<tr><td>A1A</td><td>Keyed carrier (Morse): NDB ident heard with the BFO</td></tr>
<tr><td>A2A</td><td>Carrier amplitude-modulated by a keyed tone: audible NDB ident</td></tr>
<tr><td>A3E</td><td>Amplitude modulation, double sideband telephony: VHF COM</td></tr>
<tr><td>J3E</td><td>Single sideband, suppressed carrier: HF</td></tr>
<tr><td>Frequency / phase</td><td>VOR (phase comparison), FM</td></tr>
<tr><td>Pulse</td><td>DME, radar, SSR</td></tr></tbody></table></div>
<p><strong>Phase</strong> is the fraction of a wavelength expressed in degrees; the VOR measures a phase difference between two 30 Hz signals.</p>
<h2>Antennas</h2><ul><li>Dipole: length ≈ λ/2; polarisation depends on orientation.</li><li>Directional loop + sense antenna: ADF.</li><li>Parabolic reflector, slotted planar array (weather radar: fewer side lobes).</li></ul>
<h2>Doppler effect</h2>${f("Δf = V / λ   (V: radial speed)  ;  radar echo: Δf = 2V / λ")}
<p>Used by the Doppler VOR, weather radar (turbulence), GNSS (velocity) and to remove fixed echoes from ground radars.</p>
${exam(`<ul><li>λ(m) = 300/f(MHz).</li><li>Ground wave: LF/MF, better over sea; sky wave: HF, further at night; direct wave: VHF and above.</li><li>Skip zone wider as f increases and at night.</li></ul>`)}
${quiz(
  q("What is the wavelength of a VOR on 114.0 MHz?", "300 / 114 ≈ <strong>2.6 m</strong> (metric wave)."),
  q("Why is NDB range greater over the sea?", "The ground wave is less attenuated over a highly conductive surface such as sea water."),
  q("Aircraft at FL250, VOR station at 900 ft. Theoretical range?", "1.23 × (√25,000 + √900) = 1.23 × (158 + 30) ≈ <strong>231 NM</strong>."),
)}` },
    ] },
    { id: "moyens", title: "Ground radio aids", topics: [
      { id: "ndb-adf", title: "NDB and ADF", components: ["mmr", "compass"], layers: ["sondes"], view: "below",
        keywords: "NDB ADF 190 1750 kHz relative bearing QDM QDR RMI night effect coastal refraction quadrantal error BFO",
        html: `<p>The <strong>NDB</strong> transmits an omnidirectional LF/MF signal (<strong>190–1750 kHz</strong>). The aircraft's <strong>ADF</strong>, with a loop antenna and a sense antenna, shows the <strong>relative bearing</strong> (RB) of the station from the aircraft's fore-and-aft axis.</p>
${f("QDM = MH + RB     ;     QDR = QDM ± 180°     ;     QUJ = TH + RB")}
<p>Example: magnetic heading 085°, RB 122°: QDM = 207°, QDR = 027°. The ADF measures at the aircraft: to convert to true, use the <strong>variation at the aircraft</strong> (unlike the VOR, referenced to the variation at the station).</p>
<p>On an <strong>RMI</strong> (heading-slaved rotating card), the needle head shows the QDM directly and the tail the QDR.</p>
<h2>Range and identification</h2>
<ul><li>Range depends on power: about <strong>3√P</strong> NM over sea and <strong>2√P</strong> NM over land (P in watts). Locators: 10–25 NM.</li>
<li>2- or 3-letter Morse ident; N0N A1A emissions need the <strong>BFO</strong> to hear the ident; N0N A2A is directly audible. No failure warning on board: monitor the ident continuously.</li></ul>
<h2>Errors</h2>
<div class="tw"><table><tbody>
<tr><td><strong>Night effect</strong></td><td>Sky wave contamination (altered polarisation): wandering needle, worst at dusk and dawn.</td></tr>
<tr><td><strong>Coastal refraction</strong></td><td>The wave bends as it crosses the coast; largest error at an acute angle to the coast. Choose a station near the coast or a path perpendicular to it.</td></tr>
<tr><td><strong>Mountain effect</strong></td><td>Reflections off mountain slopes: wrong bearings, fluctuating needle.</td></tr>
<tr><td><strong>Thunderstorms</strong> (static)</td><td>The needle may point at an active cumulonimbus.</td></tr>
<tr><td><strong>Quadrantal error</strong></td><td>Distortion of the field by the metal airframe; compensated at installation.</td></tr>
<tr><td>Station interference</td><td>Mainly at night; protected range published.</td></tr>
<tr><td>Bank error</td><td>In a turn the antenna is tilted: false bearing.</td></tr></tbody></table></div>
<h2>VDF (VHF direction finding)</h2>
<p>The ground station measures the direction from which the aircraft's VHF transmission arrives: the aircraft only needs its radio. The controller gives a QDM, QDR, QTE or QUJ; several stations give a fix. Accuracy classes: <strong>A</strong> ±2°, <strong>B</strong> ±5°, <strong>C</strong> ±10°, <strong>D</strong> worse than C. Line-of-sight range; useful for homing or for a lost pilot.</p>
<p>Accuracy required for an NDB approach: ±5°. Wind is not compensated: inbound, the needle drifts if heading is held; drift must be corrected to hold a QDM.</p>
${a350(`<p>NDB procedures are now generally flown with FMS-computed guidance along the database path, the ADF needle (if fitted) serving as a cross-check.</p>`)}
${exam(`<ul><li>QDM = MH + RB; variation at the aircraft for the ADF, at the station for the VOR.</li><li>Night effect worst at dawn and dusk; coastal refraction at an acute angle.</li></ul>`)}
${quiz(
  q("Magnetic heading 300°, RB 090°. QDM? QDR?", "QDM = 300 + 90 = 390 − 360 = <strong>030°</strong>; QDR = <strong>210°</strong>."),
  q("Why does the ADF have no reliable failure flag?", "The needle stays in some position even with no valid signal; only listening to the ident confirms correct operation."),
)}` },
      { id: "vor-dme", title: "VOR and DME", components: ["vor-ant", "dme-ant", "mmr"], layers: ["sondes"], view: "tail",
        keywords: "VOR radial 108 117.95 MHz 30 Hz reference variable Doppler VOR CDI TO FROM cone of confusion DME slant range 962 1213 MHz jitter",
        html: `<h2>VOR</h2>
<ul><li>Band <strong>108–117.95 MHz</strong>. Within 108–112 MHz, VORs use <strong>even</strong> tenths (ILS uses odd ones).</li>
<li>Principle: phase comparison between a 30 Hz <strong>reference</strong> signal (the same in all directions) and a 30 Hz <strong>variable</strong> signal whose phase depends on direction. The phase difference equals the <strong>radial</strong> (magnetic QDR, referenced to the variation at the station). Conventional VOR: reference FM on a 9960 Hz subcarrier, variable AM; <strong>Doppler VOR</strong>: roles reversed, much less sensitive to site errors.</li>
<li>Ident: 2–3 Morse letters at 1020 Hz; may be accompanied by voice (ATIS on some VORs). Absence of ident indicates maintenance.</li>
<li>Range: line of sight (1.23 formula), limited by power and the published coverage (DOC). Above the station: <strong>cone of confusion</strong> (unstable indications).</li>
<li>Accuracy: about ±5° (station, propagation, airborne errors). Errors: site (obstacles, terrain), propagation ("scalloping": needle oscillations), airborne equipment.</li></ul>
<h2>Indicator (CDI/HSI)</h2>
<ul><li>The indication depends on the aircraft's <strong>position</strong>, not its heading: TO/FROM shows on which side of the line perpendicular to the selected course the aircraft is.</li>
<li>Full scale: <strong>±10°</strong> (5 dots of 2°). Flying opposite to the selected course gives reverse sensing (except on an HSI).</li></ul>
${f("Cross-track distance (NM) ≈ angular deviation (°) × distance (NM) / 60")}
<p>Example: 3 dots (6°) at 40 NM from the station: 4 NM off course.</p>
<h2>DME</h2>
<ul><li>UHF <strong>962–1213 MHz</strong>, frequency-paired with a VOR, ILS or TACAN (the VHF frequency is selected).</li>
<li>The aircraft transmits pulse pairs; the station replies after a fixed 50 µs delay on a frequency 63 MHz away. The aircraft measures the round-trip time: <strong>12.36 µs per NM</strong>. Its random pulse repetition rate (<strong>jitter</strong>) lets it recognise its own replies.</li>
<li><strong>Slant</strong> range: overhead, the DME shows height in NM. The error is negligible when distance is much greater than height.</li>
<li>Station capacity: about 100 aircraft; beyond that it favours the strongest signals.</li>
<li>Ident at 1350 Hz, about once every 30–40 s (once for every four VOR idents).</li>
<li>Typical accuracy: ±0.25 NM + 1.25 % of distance (or better).</li>
<li>A DME-derived groundspeed is only correct when flying directly to or from the station.</li></ul>
${f("Horizontal distance = √(slant range² − height²)   (height in NM: ft / 6076)")}
<p>Example: FL360 (≈ 5.9 NM) and DME 10 NM: horizontal distance ≈ 8.1 NM.</p>
${exam(`<ul><li>Radial = QDR, variation at the station.</li><li>CDI ±10° full scale; indication independent of heading.</li><li>DME: slant range, 12.36 µs/NM, ~100 aircraft, jitter.</li></ul>`)}
${quiz(
  q("Aircraft on the 090 radial, course selected 270: indication?", "TO, needle centred: the aircraft is east of the station on the 270 course towards it."),
  q("Overhead a DME at FL300, what does it read?", "About 4.9 NM (30,000 / 6076): the aircraft's height."),
  q("Why is the Doppler VOR more accurate?", "The variable signal is produced by a Doppler effect on a large ring of antennas: site reflections affect the phase measurement much less."),
)}` },
      { id: "ils", title: "ILS, marker beacons and approach categories", components: ["ils-ant", "mmr", "radalt"], layers: ["sondes"], view: "front",
        keywords: "localizer glide path 3° 90 150 Hz DDM coverage false glide paths markers OM MM IM categories CAT I II III MLS",
        html: `<h2>Localizer (LOC)</h2>
<ul><li>VHF <strong>108.10–111.95 MHz</strong>, <strong>odd</strong> tenths (40 channels). Antenna at the far end of the runway from the landing threshold.</li>
<li>Two lobes modulated at <strong>90 Hz</strong> (on the left as seen by the approaching aircraft) and <strong>150 Hz</strong> (on the right); the receiver measures the <strong>difference in depth of modulation</strong> (DDM), zero on the centreline and proportional to the angular deviation.</li>
<li>Coverage: ±10° to <strong>25 NM</strong>, 10° to 35° to <strong>17 NM</strong>; beyond 35°, no reliable indication (false courses possible).</li>
<li>Full scale ≈ ±2.5° (the beam is adjusted for about ±350 ft at the threshold, depending on runway length). Ident: 2–3 letters at 1020 Hz.</li>
<li>Back beam: not usable unless a procedure is published; reverse sensing on a CDI.</li></ul>
<h2>Glide path (GP)</h2>
<ul><li>UHF <strong>329.15–335 MHz</strong>, paired with the LOC (automatic selection). Antenna beside the runway, about 300 m past the threshold.</li>
<li>90 Hz above, 150 Hz below; nominal path <strong>3°</strong>.</li>
<li>Coverage: ±8° either side of the centreline to <strong>10 NM</strong>, between 0.45θ and 1.75θ above the horizontal.</li>
<li><strong>False glide paths</strong> above the true one (the first around 6° for a 3° path, often with reversed sensing): always intercept the glide path <strong>from below</strong>.</li>
<li>Full scale ≈ ±0.7°.</li></ul>
${f("3° path: height (ft) ≈ 318 × distance (NM) ≈ 300 ft/NM     ;     ROD (ft/min) ≈ 5 × groundspeed (kt)")}
<p>Example: groundspeed 140 kt: about 700 ft/min. At 5 NM from the threshold: about 1500–1600 ft above the threshold.</p>
<h2>Marker beacons (75 MHz)</h2>
<div class="tw"><table><thead><tr><th>Marker</th><th>Typical distance</th><th>Tone</th><th>Light</th></tr></thead><tbody>
<tr><td>Outer (OM)</td><td>4–7 NM</td><td>400 Hz, dashes</td><td>Blue</td></tr>
<tr><td>Middle (MM)</td><td>≈ 0.6 NM (≈ 1050 m)</td><td>1300 Hz, alternate dots and dashes</td><td>Amber</td></tr>
<tr><td>Inner (IM)</td><td>Near the threshold (CAT II)</td><td>3000 Hz, dots</td><td>White</td></tr></tbody></table></div>
<p>They are often replaced by DME fixes.</p>
<h2>Operating categories</h2>
<div class="tw"><table><thead><tr><th>Category</th><th>Decision height</th><th>RVR</th></tr></thead><tbody>
<tr><td>CAT I</td><td>≥ 200 ft</td><td>≥ 550 m (or visibility ≥ 800 m)</td></tr>
<tr><td>CAT II</td><td>100–200 ft</td><td>≥ 300 m</td></tr>
<tr><td>CAT IIIA</td><td>&lt; 100 ft or no DH</td><td>≥ 175–200 m</td></tr>
<tr><td>CAT IIIB</td><td>&lt; 50 ft or no DH</td><td>50–175 m</td></tr>
<tr><td>CAT IIIC</td><td>No DH</td><td>No RVR minimum</td></tr></tbody></table></div>
<p>Since October 2022 European rules keep a <strong>single CAT III</strong> (DH &lt; 100 ft or no DH, RVR &lt; 300 m or no limit). Sub-categories A, B and C are still used in manuals and questions.</p>
<p>Low visibility procedures protect the ILS <strong>critical and sensitive areas</strong> (no vehicle or aircraft that could reflect the signal). The ground equipment is monitored: shutdown or alarm if the beam drifts.</p>
<h2>MLS</h2><p>Microwave system (5031–5091 MHz, 200 channels), scanning in azimuth (±40°) and elevation, allowing curved approaches; little used.</p>
${a350(`<p>Multi-mode receivers (ILS, GLS, GNSS); autoland certified for low visibility operations; height is provided by the radio altimeters.</p>`)}
${exam(`<ul><li>LOC: 90 Hz left, 150 Hz right; ±10° 25 NM, ±35° 17 NM.</li><li>GP: 90 Hz above; ±8° 10 NM; intercept from below (false paths).</li><li>3°: 300 ft/NM, ROD = 5 × GS.</li><li>OM blue 400 Hz, MM amber 1300 Hz, IM white 3000 Hz.</li></ul>`)}
${quiz(
  q("Groundspeed 160 kt on a 3° glide path. Rate of descent?", "≈ 5 × 160 = <strong>800 ft/min</strong>."),
  q("Why intercept the glide path from below?", "The false glide paths lie above the true one: approaching from below, the first path met is the right one."),
  q("Which light comes on passing the middle marker?", "Amber, with a 1300 Hz tone in alternate dots and dashes."),
)}` },
    ] },
    { id: "radar", title: "Radar", topics: [
      { id: "radar", title: "Primary and secondary radar (SSR, Mode S)", components: ["xpdr-ant", "wxr"], layers: ["sondes"], view: "front",
        keywords: "primary radar pulse PRF maximum unambiguous range pulse length beam width MTI SSR 1030 1090 MHz mode A C S 4096 codes 24-bit address SPI ADS-B",
        html: `<h2>Primary radar</h2>
<p>The radar transmits a pulse and receives the echo reflected by the target: it needs <strong>no equipment on board</strong>.</p>
${f("Range = c × t / 2     ;     1 NM ↔ 12.36 µs round trip")}
${f("Maximum unambiguous range = c / (2 × PRF)   ≈ 81,000 / PRF (NM)")}
<ul><li><strong>PRF</strong> (pulse repetition frequency): the lower it is, the greater the unambiguous range (the echo must return before the next pulse).</li>
<li><strong>Pulse length</strong>: a long pulse carries more energy (range) but increases the <strong>minimum</strong> measurable range and degrades range resolution.</li>
<li><strong>Beam width</strong>: the narrower, the better the azimuth resolution; needs an antenna large compared with λ.</li>
<li>Range increases with power (power must be multiplied by 16 to double the range: the echo decreases as 1/d⁴).</li>
<li><strong>MTI</strong> (moving target indicator): removes fixed echoes using the Doppler effect.</li></ul>
<div class="tw"><table><tbody>
<tr><td>En-route surveillance radar</td><td>Long wavelengths (≈ 23 cm), range 200–300 NM</td></tr>
<tr><td>Approach (terminal) radar</td><td>≈ 10 cm, range 50–60 NM</td></tr>
<tr><td>Surface movement radar (ASMR)</td><td>SHF (≈ 3 cm), high resolution on the manoeuvring area</td></tr></tbody></table></div>
<h2>Secondary surveillance radar (SSR)</h2>
<ul><li>Ground interrogation on <strong>1030 MHz</strong>, transponder reply on <strong>1090 MHz</strong>. Advantages: much lower power (one-way path), no clutter, identity and altitude.</li>
<li><strong>Mode A</strong>: 4-digit octal code (0–7): <strong>4096 codes</strong>. Special codes: 7500 (unlawful interference), 7600 (radio failure), 7700 (emergency), 2000 (entering without an assigned code, in Europe), 7000 (VFR, in Europe).</li>
<li><strong>Mode C</strong>: pressure altitude (1013.25 reference) in <strong>100 ft</strong> increments.</li>
<li><strong>Mode S</strong>: a <strong>24-bit ICAO address</strong> unique to each aircraft, selective interrogations (less garbling and fruit), altitude in 25 ft steps, data link. Elementary surveillance (flight ID, altitude) and enhanced surveillance (selected level, heading, speeds, bank…). Also used by TCAS.</li>
<li><strong>IDENT</strong>: an SPI pulse for about 18 s, highlighting the target on the screen.</li>
<li>Shortcomings of conventional SSR: <strong>garbling</strong> (overlapping replies from two close aircraft) and <strong>fruit</strong> (replies to other interrogators).</li>
<li><strong>ADS-B</strong>: the aircraft itself broadcasts its GNSS position, velocity and identification (1090 MHz extended squitter); no interrogation.</li></ul>
${exam(`<ul><li>Range = ct/2; low PRF = long unambiguous range; long pulse = longer minimum range.</li><li>SSR 1030/1090; Mode A 4096 codes; Mode C 100 ft; Mode S 24-bit address, 25 ft.</li><li>7500, 7600, 7700.</li></ul>`)}
${quiz(
  q("PRF of 500 pulses/s: maximum unambiguous range?", "81,000 / 500 ≈ <strong>162 NM</strong>."),
  q("Why does SSR need less power than a primary radar?", "The signal makes only a one-way trip (1/d²) before being retransmitted by the transponder, instead of a reflected round trip (1/d⁴)."),
)}` },
      { id: "radar-bord", title: "Airborne weather radar and radio altimeter", components: ["wxr", "radalt"], layers: ["sondes"], view: "front",
        keywords: "weather radar X band 9.3 GHz pencil beam cosecant WX WX+T MAP tilt gain attenuation radio altimeter 4.3 GHz FMCW",
        html: `<h2>Weather radar</h2>
<ul><li>X band (≈ <strong>9.3–9.4 GHz</strong>, λ ≈ 3 cm): a good compromise between reflection from drops and penetration. Detects <strong>rain and wet hail</strong>, not dry hail, snow, ice crystals, CAT or ash.</li>
<li>Slotted planar antenna stabilised in roll and pitch (inertial data). <strong>Pencil</strong> beam (3–5°) in weather mode; beam widened downwards (<strong>cosecant</strong>) in mapping mode.</li>
<li>Modes: <strong>WX</strong> (weather), <strong>WX+T</strong> (turbulence by Doppler within precipitation, at short range, in magenta), <strong>MAP</strong> (terrain, coastlines, cities).</li>
<li>Settings: <strong>tilt</strong> (antenna angle; too high a tilt overshoots a storm, too low shows ground returns), <strong>gain</strong> (sensitivity; calibrated in normal mode to read the colours), range.</li>
<li>Colours: green, yellow, red, magenta in order of increasing reflectivity.</li></ul>
${f("Height difference (ft) ≈ 100 × range (NM) × angle (°)")}
<p>Example: an echo top that disappears at +2° tilt at 40 NM (allowing for the half beam width): about 8000 ft above the aircraft.</p>
<h2>Limitations</h2>
<ul><li><strong>Attenuation</strong>: heavy rain absorbs energy; the area behind may look empty (<strong>radar shadow</strong>). Beware of an echo-free sector behind an intense cell.</li>
<li>A CB top is dry and weakly reflective: storm height is underestimated.</li>
<li>Dangerous shapes: hooks, fingers, scalloped edges, very tight gradients, rapidly changing echoes.</li>
<li>Avoidance: preferably upwind, at a sufficient distance, never under the anvil (see meteorology).</li></ul>
<h2>Radio altimeter</h2>
<ul><li>Band <strong>4.2–4.4 GHz</strong>, frequency-modulated continuous wave (FMCW): the difference between transmitted and received frequency is proportional to height.</li>
<li>Measures height above the terrain overflown, from 0 to about <strong>2500 ft</strong>; used for height callouts, DH in CAT II/III, autoflare, the ground proximity warning system and TCAS.</li>
<li>Sensitive to irregular terrain on approach (ground before the runway) and to interference from other transmissions close to the band.</li></ul>
${a350(`<p>The A350 radar automatically scans several tilt angles and builds a three-dimensional picture of the cells; it includes predictive low-altitude wind shear detection.</p>`)}
${exam(`<ul><li>Weather radar: X band, liquid water; WX, WX+T, MAP; attenuation and radar shadow.</li><li>Radio altimeter: 4.2–4.4 GHz, up to 2500 ft.</li></ul>`)}
${quiz(
  q("An intense storm shows at 30 NM with nothing behind it. Can you go behind it?", "Not without caution: attenuation may hide other cells. Reduce range, vary the tilt and deviate widely."),
  q("Why does MAP mode use a cosecant beam?", "To illuminate the ground evenly over a wide range of distances and obtain a map-like picture."),
)}` },
    ] },
    { id: "gnss-pbn", title: "Satellite navigation and PBN", topics: [
      { id: "gnss", title: "GNSS: principle, errors and integrity", components: ["gnss-ant", "mmr", "fms"], layers: ["sondes"], view: "top",
        keywords: "GPS GLONASS Galileo BeiDou segments pseudo-range 4 satellites L1 1575.42 MHz C/A code errors ionosphere DOP RAIM FDE mask angle",
        html: `<h2>Segments</h2>
<ul><li><strong>Space</strong>: GPS (United States): 24 nominal satellites (about thirty in service) in <strong>6 orbital planes</strong> inclined at <strong>55°</strong>, altitude ≈ <strong>20,200 km</strong>, period ≈ 12 h.</li>
<li><strong>Control</strong>: master control station, monitor stations and ground antennas; they measure orbits and clocks and upload corrections.</li>
<li><strong>User</strong>: multi-channel receivers.</li></ul>
<h2>Signals</h2>
<ul><li>L1 = <strong>1575.42 MHz</strong>: civil <strong>C/A</strong> code (SPS service); military P(Y) code (PPS) on L1 and L2; L5 (1176.45 MHz) civil safety-of-life signal. Each satellite is recognised by its pseudo-random code (PRN).</li>
<li>Navigation message: ephemeris (precise orbit), almanac (whole constellation), clock corrections, ionospheric model, health status.</li></ul>
<h2>Principle</h2>
<p>The receiver measures each signal's travel time and derives a <strong>pseudo-range</strong> (its quartz clock is not synchronised). Unknowns: x, y, z and the clock bias: <strong>4 satellites</strong> are needed for a 3D position (3 with barometric altitude). Velocity is obtained from the Doppler shift.</p>
<h2>Errors</h2>
<div class="tw"><table><tbody>
<tr><td><strong>Ionospheric delay</strong></td><td>The largest; reduced by the broadcast model and above all by dual-frequency measurement</td></tr>
<tr><td>Tropospheric delay</td><td>Humidity, satellites low on the horizon</td></tr>
<tr><td>Satellite clock and ephemeris</td><td>Corrected by the control segment</td></tr>
<tr><td>Multipath</td><td>Reflections off the airframe or the ground</td></tr>
<tr><td>Receiver noise</td><td>Small</td></tr>
<tr><td><strong>Geometry (DOP)</strong></td><td>Clustered satellites = poor accuracy; vertical accuracy is worse than horizontal</td></tr></tbody></table></div>
<p>Mask angle: satellites less than about 5° above the horizon are not used.</p>
<h2>Integrity, continuity, availability</h2>
<ul><li><strong>Accuracy</strong>: difference between computed and true position (95 %).</li>
<li><strong>Integrity</strong>: the ability to warn in time when the system must not be used.</li>
<li><strong>Continuity</strong>: operation without interruption during the procedure; <strong>availability</strong>: proportion of time the service is usable.</li>
<li><strong>RAIM</strong> (receiver autonomous integrity monitoring): comparison of redundant measurements: <strong>5 satellites</strong> to detect a faulty satellite (FD), <strong>6</strong> to exclude it (FDE); one fewer with barometric aiding. RAIM prediction before flight for approaches.</li>
<li>Other constellations: <strong>GLONASS</strong> (Russia, 3 planes at 64.8°), <strong>Galileo</strong> (Europe, 3 planes at 56°), <strong>BeiDou</strong> (China). Multi-constellation receivers improve availability and geometry.</li>
<li>Vulnerabilities: jamming and spoofing (very weak signals at the surface), solar flares.</li></ul>
${a350(`<p>The MMRs include the GNSS receivers; the FMS position blends GNSS, inertial reference and radio (DME/DME); GNSS jamming makes the system revert to the other sources with reduced accuracy.</p>`)}
${exam(`<ul><li>GPS: 6 planes, 55°, 20,200 km; 4 satellites for 3D.</li><li>Main error: ionosphere.</li><li>RAIM: 5 for detection, 6 for exclusion.</li></ul>`)}
${quiz(
  q("Why are 4 satellites needed rather than 3?", "There are four unknowns: the three coordinates and the receiver clock error."),
  q("How many satellites does RAIM need to exclude a faulty satellite?", "Six (five with barometric aiding)."),
)}` },
      { id: "augmentation", title: "Augmentation: ABAS, SBAS, GBAS", components: ["gnss-ant", "mmr", "vhf-ant"], layers: ["sondes"], view: "front",
        keywords: "ABAS RAIM AAIM SBAS EGNOS WAAS MSAS GAGAN LPV GBAS GLS LAAS VHF data broadcast",
        html: `<div class="tw"><table><thead><tr><th>Type</th><th>Principle</th><th>Use</th></tr></thead><tbody>
<tr><td><strong>ABAS</strong> (aircraft-based)</td><td>RAIM, or <strong>AAIM</strong> combining GNSS with other on-board sensors (inertial, altimeter)</td><td>En route, terminal, LNAV approach</td></tr>
<tr><td><strong>SBAS</strong> (satellite-based)</td><td>Network of reference stations and processing centres; differential corrections and integrity information broadcast on L1 by <strong>geostationary satellites</strong>. Alert within seconds.</td><td><strong>LPV</strong> approaches (vertical guidance, DA down to 200 ft), LP</td></tr>
<tr><td><strong>GBAS</strong> (ground-based)</td><td>Ground station at the aerodrome: corrections and final approach segment data broadcast on <strong>VHF</strong> (108–117.975 MHz)</td><td><strong>GLS</strong> approaches (CAT I, CAT II/III being introduced), several runways per station</td></tr></tbody></table></div>
<p>Regional SBAS: <strong>WAAS</strong> (United States), <strong>EGNOS</strong> (Europe), <strong>MSAS</strong> (Japan), <strong>GAGAN</strong> (India), SDCM (Russia). SBAS coverage is valid only inside the area covered by the ground network.</p>
<p>GBAS: approach coverage of about 20 NM along the centreline and ±35° to 15 NM; one station serves all approaches at the aerodrome, with no beam sensitive to obstacles as with ILS.</p>
${exam(`<ul><li>SBAS = geostationary satellites → LPV; GBAS = ground VHF → GLS.</li><li>EGNOS Europe, WAAS USA, MSAS Japan, GAGAN India.</li></ul>`)}
${quiz(
  q("Which augmentation does an LPV approach require?", "SBAS (EGNOS in Europe)."),
)}` },
      { id: "pbn", title: "Performance-based navigation (PBN)", components: ["fms", "gnss-ant", "dme-ant"], layers: ["sondes"], view: "top",
        keywords: "PBN RNAV RNP navigation specification RNAV 10 RNP 4 RNAV 5 RNAV 1 RNP 1 RNP APCH LNAV LNAV/VNAV LPV RNP AR TSE fly-by fly-over RF path terminators AIRAC",
        html: `<h2>Concept</h2>
<p>PBN defines navigation requirements in terms of <strong>performance</strong> (accuracy, integrity, continuity, functionality) rather than equipment. It rests on three elements: the <strong>navaid infrastructure</strong> (GNSS, DME, VOR), the <strong>navigation specification</strong> and the <strong>navigation application</strong> (route, SID, STAR, approach).</p>
<ul><li><strong>RNAV x</strong>: the aircraft keeps within <strong>x NM</strong> of the track for 95 % of the flight time.</li>
<li><strong>RNP x</strong>: the same, plus <strong>on-board performance monitoring and alerting</strong>.</li></ul>
${f("TSE = √(PDE² + FTE² + NSE²)")}
<p><strong>PDE</strong>: path definition error (database, taken as zero if valid); <strong>FTE</strong>: flight technical error (piloting, autopilot); <strong>NSE</strong>: navigation system error.</p>
<h2>Specifications</h2>
<div class="tw"><table><thead><tr><th>Specification</th><th>Phase</th></tr></thead><tbody>
<tr><td>RNAV 10</td><td>Oceanic, remote areas (two independent long-range systems)</td></tr>
<tr><td>RNP 4, RNP 2</td><td>Oceanic / en route; GNSS required</td></tr>
<tr><td>RNAV 5</td><td>Continental en route (B-RNAV in Europe); manual waypoint entry allowed</td></tr>
<tr><td>RNAV 1 / RNAV 2</td><td>En route, SID, STAR (P-RNAV in Europe); procedures retrieved from the database</td></tr>
<tr><td>RNP 1, A-RNP</td><td>Arrivals, departures, en route; A-RNP adds RF legs, fixed radius transitions, etc.</td></tr>
<tr><td>RNP APCH</td><td>Approach: <strong>LNAV</strong> (MDA), <strong>LNAV/VNAV</strong> (DA, barometric or SBAS vertical), <strong>LPV</strong> (DA, SBAS), LP minima</td></tr>
<tr><td>RNP AR APCH</td><td>Approaches requiring specific authorisation, RNP 0.3 to 0.1, curved RF segments, terrain constraints</td></tr>
<tr><td>RNP 0.3</td><td>Helicopters</td></tr></tbody></table></div>
<h2>Building the path</h2>
<ul><li><strong>Fly-by</strong> waypoints (turn anticipation, the default) and <strong>fly-over</strong> waypoints (turn after passing the point).</li>
<li><strong>RF</strong> legs (constant radius around a centre), fixed radius transitions (FRT) en route; parallel lateral offsets possible.</li>
<li><strong>Path terminators</strong> (ARINC 424 coding): IF (initial fix), TF (track between two fixes), DF (direct to a fix), CF (course to a fix), RF (arc), CA/FA/VA (course, from a fix, or heading to an altitude), HM/HA/HF (holds)…</li></ul>
<h2>Operations</h2>
<ul><li>Database valid for the current <strong>AIRAC</strong> cycle (28 days); reasonableness checks; no manual creation or modification of waypoints in a terminal procedure.</li>
<li>Check that the correct accuracy (RNP) and the sensors in use are displayed; lateral deviation shown.</li>
<li>On an RNP APCH, lateral deviation must not exceed about half the RNP value; beyond that, or on a loss-of-performance alert, go around and inform ATC ("UNABLE RNP").</li>
<li>GNSS availability prediction (RAIM or SBAS) before an RNP approach; conventional back-up as required.</li></ul>
${a350(`<p>The A350 FMS computes an estimated position error and compares it with the required RNP; the aircraft flies LNAV, LNAV/VNAV and, under authorisation, RNP AR approaches with RF legs, on autopilot. LPV approaches depend on the SBAS receiver fitted (operator option).</p>`)}
${exam(`<ul><li>RNP = RNAV + on-board monitoring and alerting.</li><li>TSE = √(PDE² + FTE² + NSE²).</li><li>RNAV 5 en route Europe; RNAV 1 SID/STAR; RNP APCH: LNAV, LNAV/VNAV, LPV; RNP AR: specific authorisation.</li></ul>`)}
${quiz(
  q("What is the fundamental difference between RNAV 1 and RNP 1?", "Both require ±1 NM for 95 % of the time; RNP 1 also requires on-board performance monitoring and alerting."),
  q("What minima does an LPV approach publish, and what does it need?", "A DA (approach with vertical guidance); it requires SBAS."),
  q("On an RNP APCH, the aircraft deviates by more than half the RNP on final. What do you do?", "Discontinue the approach (go around) and inform ATC."),
)}` },
    ] },
  ],
};
