// 022 — Instrumentation
import { exam, a350, f, q, quiz } from "../_h.js";
export default {
  code: "022", id: "instruments", name: "Instrumentation",
  chapters: [
    { id: "capteurs", title: "Sensors and engine instruments", topics: [
      { id: "pression-temperature", title: "Pressure and temperature measurement", components: ["tat", "egt", "oil-sensors"], layers: ["sondes"], view: "engine",
        keywords: "aneroid capsule bellows diaphragm Bourdon tube transmitter resistance thermometer thermocouple chromel alumel cold junction bimetallic SAT TAT RAT recovery factor kinetic heating",
        html: `<h2>Pressure-sensing elements</h2>
<div class="tw"><table><thead><tr><th>Element</th><th>Range</th><th>Typical use</th></tr></thead><tbody>
<tr><td><strong>Aneroid capsule</strong> (evacuated, sealed)</td><td>Low pressures, absolute measurement</td><td>Altimeter, manifold pressure, low fuel pressure</td></tr>
<tr><td><strong>Open capsule / bellows</strong></td><td>Medium pressures, differential measurement</td><td>Airspeed indicator, vertical speed indicator, manifold pressure (piston engine)</td></tr>
<tr><td><strong>Diaphragm</strong></td><td>Low pressures</td><td>Instruments with a small pressure difference</td></tr>
<tr><td><strong>Bourdon tube</strong> (curved tube that straightens under pressure)</td><td>High pressures</td><td>Oil and hydraulic pressure; also temperature (vapour-pressure thermometer)</td></tr></tbody></table></div>
<p>High pressures (hydraulics, about 3,000 to 5,000 psi) are measured by a remote <strong>transmitter</strong>: the pressurised fluid does not enter the flight deck. Conversions: 1 bar = 100,000 Pa ≈ 14.5 psi.</p>
<h2>Temperatures</h2>
<ul><li><strong>Resistance thermometer</strong>: the resistance of a metal wire increases with temperature; measured with a Wheatstone bridge. Needs electrical power. Moderate temperatures (oil, fuel, outside air).</li>
<li><strong>Thermocouple</strong>: two dissimilar metals (often chromel/alumel) joined; the temperature difference between the hot and cold junctions creates a voltage (thermoelectric effect). <strong>No power supply</strong> needed. High temperatures (up to about 1,000 °C and more): <strong>EGT</strong> (exhaust gas temperature), measured by several probes in parallel giving an average. The cold junction must be compensated.</li>
<li><strong>Bimetallic strip</strong>: two metals with different expansion; simple, limited to moderate temperatures (outside-air thermometer on light aircraft).</li></ul>
<h2>Air temperature: SAT and TAT</h2>
<ul><li><strong>SAT</strong> (static): the temperature of the undisturbed air; it cannot be measured directly at high speed.</li>
<li><strong>TAT</strong> (total): air brought to rest by the probe, heated by adiabatic compression (kinetic heating). The probe measures the <strong>RAT</strong> (ram air temperature), slightly lower because the heating is not fully recovered: the recovery factor <em>kr</em> (close to 1 on modern probes) applies to the temperature rise, not to the temperature itself.</li></ul>
${f(`TAT = SAT × (1 + 0.2 · M²)      RAT = SAT × (1 + 0.2 · kr · M²)      (in kelvin)`)}
<p>With kr = 1, RAT = TAT: this is the usual assumption in exercises.</p>
<p>Example: SAT = −56.5 °C (216.65 K), M 0.85, kr = 1 → TAT = 216.65 × 1.1445 ≈ 248 K, i.e. −25 °C. On the ground at rest, TAT = SAT. The TAT probe is heated (the heating is designed not to bias the reading), and some probes are aspirated on the ground.</p>
${exam(`<ul><li>Bourdon: high pressures; aneroid capsule: absolute pressure (altimeter).</li><li>Thermocouple: no power, EGT; resistance: power, Wheatstone bridge.</li><li>TAT > SAT in flight; factor 1 + 0.2 M² in kelvin (0.2 kr M² for the measured temperature).</li></ul>`)}
${quiz(
  q("Why is EGT measured with thermocouples rather than a resistance thermometer?", "A thermocouple withstands very high temperatures and generates its own voltage, with no power supply."),
  q("At M 0.80 and SAT = 223 K, kr = 1: what is the TAT?", "223 × (1 + 0.2 × 0.64) = 223 × 1.128 ≈ 251.5 K (≈ −21.5 °C)."),
  q("Which sensing element is used in a hydraulic pressure gauge?", "A Bourdon tube (high pressure), usually through a remote transmitter."),
)}` },
      { id: "moteur", title: "Engine and fuel instruments", components: ["speed", "egt", "vib", "fadec", "fqi-probe"], layers: ["moteur", "carburant"], view: "engine",
        keywords: "N1 N2 tachometer magnetic drag cup three-phase generator phonic wheel EPR torquemeter power synchroscope vibration accelerometer capacitance gauging float mass volume density mass flowmeter colour codes green yellow red arc",
        html: `<h2>Rotational speed</h2>
<ul><li>Turbofan spool speeds (N1 low pressure, N2 high pressure) are shown as a <strong>% of a reference speed</strong> (100 % is not a limit: it can be exceeded).</li>
<li><strong>Mechanical tachometer</strong> ("magnetic drag cup"): a rotating magnet drags, by eddy currents, a cup restrained by a spring.</li>
<li><strong>Electrical tachometer</strong>: a three-phase generator driven by the engine feeds a <strong>synchronous motor</strong> in the indicator; the frequency is proportional to speed, so the reading does not depend on voltage.</li>
<li><strong>Electronic sensor</strong> ("phonic wheel"): a toothed wheel passes a variable-reluctance pick-up; the pulses are counted. The sensor needs no power and gives a frequency proportional to speed; it is the FADEC sensor.</li></ul>
<h2>Thrust and power</h2>
<ul><li><strong>N1</strong>: thrust parameter of high-bypass engines (the fan produces most of the thrust).</li>
<li><strong>EPR</strong> (engine pressure ratio) = total pressure at turbine exit / total pressure at compressor inlet, measured by probes. A blocked inlet probe makes the EPR over-read: actual thrust is lower than expected.</li>
<li><strong>Torquemeter</strong> (turboprops, turboshafts): power = torque × angular velocity. Hydraulic measurement (the axial thrust of helical gears in the reduction gearbox is balanced by an oil pressure proportional to torque) or electronic (phase shift between two toothed wheels at the ends of a torsion shaft).</li>
<li><strong>Synchroscope</strong> (multi-engine propeller aircraft): compares the speed of an engine with that of a master engine and shows the difference, to reduce vibration and noise.</li>
<li><strong>Vibration</strong>: accelerometers (often piezoelectric) on the casings; the signal is filtered around the N1 and N2 frequencies to remove background noise. Shown in dimensionless units (0 to 10).</li></ul>
<h2>Fuel</h2>
<ul><li>The useful quantity is a <strong>mass</strong> (energy depends on mass, not on volume, which varies with temperature).</li>
<li><strong>Float gauge</strong>: measures a volume; simple, sensitive to attitude and accelerations.</li>
<li><strong>Capacitance gauge</strong>: probes form capacitors; the dielectric constant of fuel (≈ 2.1) is about twice that of air (1.0) and varies with its density. Total capacitance gives the <strong>mass</strong>, with a densitometer or compensation. A failure (short circuit) drops the reading to zero.</li>
<li><strong>Mass flowmeter</strong>: measures the mass of fuel per unit time; fuel used is obtained by <strong>integration</strong> over time.</li></ul>
<h2>Colour codes</h2>
<p>Green: normal operation. Yellow / amber: caution or exceptional range. Red: limit (red line) or exceedance. On electronic displays, the indication changes colour when exceeded, and an exceedance may be stored.</p>
${a350(`<p>Trent XWB engines controlled by FADEC; main displayed thrust parameter: <strong>THR %</strong>, thrust as a percentage of the maximum available in the day's conditions, with N1 and TGT. The engine controller (EEC) controls on N1; in degraded mode N1 becomes the reference again. Fuel quantity computed by the fuel management system from probes and densitometers in each tank.</p>`)}
${exam(`<ul><li>Electrical tachometer: frequency → independent of voltage.</li><li>EPR = P turbine exit / P compressor inlet.</li><li>Capacitance gauging → mass; float → volume.</li><li>Fuel used = integrated flow.</li></ul>`)}
${quiz(
  q("Why can capacitance gauging give a mass without measuring density separately?", "The dielectric constant of fuel varies in the same direction as its density, so the measured capacitance reflects mass (a compensation refines the result)."),
  q("The EPR inlet pressure probe is blocked by ice. Consequence?", "The inlet pressure read is too low: EPR over-reads and actual thrust is lower than indicated."),
  q("What does a three-phase generator tachometer measure?", "The frequency of the current produced, proportional to rotational speed."),
)}` },
    ] },
    { id: "anemobaro", title: "Air data instruments", topics: [
      { id: "pitot-statique", title: "Pitot-static system and air data computer", components: ["pitot", "static", "adm", "adiru", "aoa", "tat", "probe-heat"], layers: ["sondes"], view: "front",
        keywords: "pitot static ADC ADR ADIRU blockage drain alternate static source position error total dynamic pressure inputs outputs",
        html: `<ul><li>The <strong>Pitot</strong> probe senses <strong>total pressure</strong> (static + dynamic). The <strong>static ports</strong>, on both sides of the fuselage (to compensate for sideslip), sense static pressure.</li>
<li>Dynamic pressure = total − static: it gives airspeed; static alone gives altitude.</li>
<li>Probes and ports are <strong>heated</strong>; a drain removes water from the Pitot probe.</li>
<li><strong>Position error</strong>: the flow around the fuselage disturbs the measured pressure, mostly static. It depends on speed, configuration and angle of attack; the computer corrects it.</li></ul>
<h2>Air data computer (ADC)</h2>
<div class="tw"><table><thead><tr><th>Inputs</th><th>Outputs</th></tr></thead><tbody>
<tr><td>Total pressure, static pressure, TAT, angle of attack (to correct position error), altimeter setting</td><td>Pressure altitude and barometric altitude, CAS, Mach, TAS, vertical speed, SAT, TAT; pressure altitude to the transponder, data to EFIS, FMS, autopilot, pressurisation</td></tr></tbody></table></div>
<p>The transponder always sends <strong>pressure altitude</strong> (1013.25 hPa reference), whatever the setting displayed.</p>
<h2>Typical failures</h2>
<div class="tw"><table><thead><tr><th>Blockage</th><th>Airspeed indicator</th><th>Altimeter</th><th>VSI</th></tr></thead><tbody>
<tr><td>Pitot, drain open</td><td>Tends to 0</td><td>Normal</td><td>Normal</td></tr>
<tr><td>Pitot and drain blocked</td><td>Behaves like an altimeter: over-reads in a climb, under-reads in a descent</td><td>Normal</td><td>Normal</td></tr>
<tr><td>Static port</td><td>Under-reads in a climb, over-reads in a descent</td><td>Frozen</td><td>Zero</td></tr>
<tr><td>Alternate static source (in the cabin, lower pressure)</td><td>Over-reads</td><td>Over-reads</td><td>Briefly shows a climb when selected</td></tr></tbody></table></div>
${a350(`<p>Three ADIRUs (ADR + IR) and multifunction probes; ADMs digitise pressures close to the probes. The computers compare sources and reject an aberrant value. "Unreliable speed" procedure: reference pitch and thrust, then identification of the valid source.</p>`)}
${exam(`<ul><li>Static blocked: altimeter frozen, VSI zero, ASI wrong (under-reads in a climb).</li><li>Pitot + drain blocked: ASI = altimeter.</li><li>Alternate static in the cabin: everything over-reads.</li><li>Transponder: pressure altitude.</li></ul>`)}
${quiz(
  q("In a climb, the Pitot probe and its drain freeze. What does the airspeed indicator do?", "It over-reads: the trapped total pressure stays constant while static pressure falls, so the difference increases."),
  q("Why are static ports placed on both sides of the fuselage?", "To average the pressures and compensate for the error caused by sideslip."),
)}` },
      { id: "vitesses", title: "Airspeed indicator: IAS, CAS, EAS, TAS", components: ["pitot", "static", "tat"], layers: ["sondes"], view: "front",
        keywords: "airspeed indicator indicated calibrated equivalent true compressibility Saint-Venant position error white green yellow arc red line VNE VNO VFE VSO VS1 barber pole VMO blue line VYSE",
        html: `<p>The airspeed indicator measures dynamic pressure (total − static) and shows it as a speed, calibrated for the standard atmosphere at sea level and including compressibility (Saint-Venant formula).</p>
<div class="tw"><table><tbody>
<tr><td><strong>IAS</strong></td><td>Speed read on the instrument</td></tr>
<tr><td><strong>CAS</strong></td><td>IAS corrected for instrument and <strong>position</strong> errors</td></tr>
<tr><td><strong>EAS</strong></td><td>CAS corrected for <strong>compressibility</strong>; the correction is <strong>always subtracted</strong> (EAS ≤ CAS) and grows with speed and altitude; negligible below about 200 kt and 10,000 ft</td></tr>
<tr><td><strong>TAS</strong></td><td>EAS corrected for density: TAS = EAS / √(ρ/ρ0)</td></tr></tbody></table></div>
<p>Rule of thumb: TAS exceeds CAS by about 2 % per 1,000 ft. At sea level in ISA, with no errors, IAS = CAS = EAS = TAS.</p>
<h2>Colour codes (light aircraft)</h2>
<ul><li><strong>White arc</strong>: flap operating range, from VSO (stall in landing configuration) to VFE.</li>
<li><strong>Green arc</strong>: normal range, from VS1 (clean stall) to VNO.</li>
<li><strong>Yellow arc</strong>: from VNO to VNE, in smooth air only.</li>
<li><strong>Red line</strong>: VNE. On a light twin: <strong>red line</strong> VMCA and <strong>blue line</strong> VYSE (best single-engine rate of climb).</li></ul>
<p>On transport aircraft, a striped needle ("<strong>barber pole</strong>") shows VMO/MMO, which varies with altitude.</p>
${exam(`<ul><li>I → C (instrument, position) → E (compressibility, always negative) → T (density).</li><li>White arc VSO–VFE; green VS1–VNO; yellow VNO–VNE.</li><li>Blue line: VYSE.</li></ul>`)}
${quiz(
  q("Is the compressibility correction added or subtracted to go from CAS to EAS?", "Subtracted: EAS is always less than or equal to CAS."),
  q("What does the bottom of the white arc correspond to?", "VSO, the stall speed in landing configuration at maximum mass."),
  q("CAS 250 kt at FL100: approximate TAS?", "About 290 to 300 kt (rule of thumb of +2 % per 1,000 ft)."),
)}` },
      { id: "altimetre", title: "Altimeter and altimetry", components: ["static", "adiru"], layers: ["sondes"], view: "side",
        keywords: "sensitive altimeter capsules servo altimeter induction pick-off QNH QFE QNE 1013 pressure altitude density altitude temperature error hysteresis lag barometric error",
        html: `<h2>Principle</h2>
<ul><li>The altimeter measures <strong>static pressure</strong> and converts it into altitude using the standard atmosphere (ISA). It shows true altitude only in standard conditions.</li>
<li><strong>Sensitive altimeter</strong>: two or three aneroid capsules in series, mechanical linkage, setting scale.</li>
<li><strong>Servo altimeter</strong>: capsule movement is detected by an <strong>induction pick-off</strong> (no contact) and a servo motor drives the display; less friction, hence less lag and better accuracy, especially at altitude.</li></ul>
<h2>Settings</h2>
<ul><li><strong>QNH</strong>: altitude above mean sea level. <strong>QFE</strong>: height above the aerodrome. <strong>1013.25 hPa</strong>: pressure altitude, flight levels.</li>
<li>Rule of thumb: 1 hPa ≈ 27 to 30 ft near sea level.</li>
<li><strong>Density altitude</strong>: the altitude in the standard atmosphere where density equals the actual density; ≈ pressure altitude + 120 ft per °C of deviation from ISA.</li></ul>
<h2>Errors</h2>
<ul><li><strong>Instrument</strong> (manufacturing) and <strong>position</strong> (static port).</li>
<li><strong>Lag / hysteresis</strong>: the capsules respond late; the altimeter under-reads in a climb and over-reads in a descent during rapid changes.</li>
<li><strong>Barometric</strong>: flying towards lower pressure with an unchanged setting, the altimeter <strong>over-reads</strong> (the aircraft is lower than indicated): "high to low, look out below".</li>
<li><strong>Temperature</strong>: in air colder than ISA, the aircraft is lower than the indicated altitude (≈ 4 % of the height per 10 °C of deviation). Minimum altitudes (DA/DH, MDA, approach altitudes) are corrected in very cold weather.</li></ul>
${exam(`<ul><li>Servo altimeter: induction pick-off, more accurate.</li><li>High to low (pressure or temperature): the aircraft is lower than indicated.</li><li>Cold correction ≈ 4 % per 10 °C; density altitude ≈ +120 ft/°C.</li></ul>`)}
${quiz(
  q("QNH 1013 at departure, 1003 at arrival, setting not changed. Error at arrival?", "The altimeter over-reads by about 270 to 300 ft: the aircraft is lower than indicated."),
  q("Minimum altitude 3,000 ft above an aerodrome, temperature ISA −30 °C. Approximate correction?", "≈ 4 % × 3 × 3,000 ft ≈ 360 ft to add."),
  q("Pressure altitude 5,000 ft, temperature ISA + 20 °C. Density altitude?", "≈ 5,000 + 20 × 120 = 7,400 ft."),
)}` },
      { id: "vario-mach", title: "VSI, Machmeter and angle of attack", components: ["static", "pitot", "aoa", "adiru"], layers: ["sondes"], view: "front",
        keywords: "vertical speed indicator VSI metering unit lag IVSI accelerometer Machmeter altimeter capsule speed of sound 38.94 crossover MMO climb constant CAS constant Mach tropopause angle of attack vane conical probe",
        html: `<h2>Vertical speed indicator (VSI)</h2>
<ul><li>A capsule receives static pressure directly; the case receives it through a <strong>metering unit</strong> (calibrated leak). In a climb or descent, the pressure difference measures vertical speed.</li>
<li>Drawback: a <strong>lag</strong> of a few seconds. The instantaneous VSI (<strong>IVSI</strong>) adds a small accelerometer (dashpots) that anticipates the reading; it is sensitive in turns.</li>
<li>Static blocked: reads zero.</li></ul>
<h2>Machmeter</h2>
${f(`M = TAS / a   ·   a = 38.94 · √T(K) kt   (661 kt at ISA sea level)`)}
<ul><li>It combines an airspeed capsule (dynamic pressure) and an altimeter capsule (static pressure): M is a function of (Pt − Ps)/Ps. It is therefore <strong>independent of temperature</strong>.</li>
<li>Errors: instrument and position (including static). Static blocked: under-reads in a climb, over-reads in a descent.</li>
<li>Climb at <strong>constant CAS</strong>: TAS and Mach increase. Climb at <strong>constant Mach</strong>: CAS decreases; TAS decreases up to the tropopause (falling temperature), then stays constant.</li>
<li><strong>Crossover altitude</strong>: the altitude where the climb CAS and climb Mach give the same TAS; above it the limit is MMO, below it VMO. Maximum TAS is reached at the altitude where VMO and MMO coincide.</li></ul>
<h2>Angle of attack (AoA)</h2>
<ul><li>Angle between the reference chord and the airflow. Measured by a <strong>vane</strong> (most common) or a slotted <strong>conical probe</strong> that rotates until the pressures balance ("null seeking"). The sensors are heated.</li>
<li>Uses: stall warning, fly-by-wire protections, position error correction.</li></ul>
${exam(`<ul><li>VSI: metering unit, lag; IVSI: accelerometer.</li><li>Machmeter independent of temperature.</li><li>Climb at constant Mach: CAS ↓; climb at constant CAS: Mach ↑.</li></ul>`)}
${quiz(
  q("Why does the Machmeter not need temperature?", "Mach number is a function of the ratio (Pt − Ps)/Ps only; the two capsules are enough."),
  q("An aircraft descends at constant Mach. How does CAS change?", "It increases: watch VMO below the crossover altitude."),
  q("SAT −56.5 °C, M 0.80: what is the TAS?", "a = 38.94 × √216.65 ≈ 573 kt; TAS ≈ 0.80 × 573 ≈ 459 kt."),
)}` },
    ] },
    { id: "magnetisme", title: "Magnetism and compasses", topics: [
      { id: "compas", title: "Earth's magnetic field and the direct reading compass", components: ["compass"], view: "cockpit",
        keywords: "earth magnetic field dip horizontal component variation deviation hard iron soft iron compass swing deviation card acceleration error ANDS turning error UNOS aperiodic",
        html: `<h2>Earth's field</h2>
<ul><li>The field lines leave near the geographic south pole and enter near the north pole; the north magnetic pole (currently in the Arctic, drifting towards Siberia) does not coincide with the geographic pole.</li>
<li><strong>Dip</strong> (inclination): angle between the field and the horizontal; 0° at the magnetic equator, 90° at the magnetic poles.</li>
<li>The <strong>horizontal component H</strong>, which aligns the compass (directive force), is greatest at the equator and zero at the poles: the compass becomes unusable at high magnetic latitudes.</li>
<li><strong>Variation</strong> (declination): angle between true north and magnetic north; lines of equal variation are isogonals (zero variation: agonic line).</li></ul>
<h2>Deviation</h2>
<ul><li>Error caused by the aircraft's own magnetism: <strong>hard iron</strong> (permanent magnetism, varies with heading) and <strong>soft iron</strong> (magnetism induced by the Earth's field, varies with heading and latitude).</li>
<li><strong>Compass swing</strong>: on a dedicated area, the aircraft is placed on several headings to measure and compensate deviation; the <strong>residual deviation</strong> is recorded on a deviation card. Required after installation or replacement, after an electrical modification or a lightning strike, after long storage or a large change of latitude, and per the maintenance programme.</li>
<li>Maximum deviation allowed for a direct reading compass: about 10°.</li></ul>
<h2>Direct reading compass</h2>
<ul><li>Pendulous magnet assembly floating in liquid; <strong>aperiodic</strong> (dead-beat, no oscillation), magnets close to the pivot to limit inertia. Needs no power.</li>
<li><strong>Acceleration errors</strong> (northern hemisphere), greatest on east and west headings, zero on north and south: acceleration shows an apparent turn towards north, deceleration towards south (mnemonic ANDS: Accelerate North, Decelerate South).</li>
<li><strong>Turning errors</strong>, greatest on north and south headings and increasing with latitude and bank: when turning towards north, roll out <strong>before</strong> the indicated heading (the compass lags); towards south, <strong>after</strong> it (the compass leads). Mnemonic UNOS: Undershoot North, Overshoot South. Reversed in the southern hemisphere. Liquid swirl makes the error worse.</li></ul>
${exam(`<ul><li>Dip 0° at the equator, 90° at the poles; H greatest at the equator.</li><li>ANDS (E/W headings); UNOS (N/S headings); southern hemisphere reversed.</li><li>Hard iron: permanent; soft iron: induced, latitude-dependent.</li></ul>`)}
${quiz(
  q("Northern hemisphere, heading 090, the aircraft accelerates. What does the compass show?", "An apparent turn towards north."),
  q("Northern hemisphere, left turn from 090 to 360. When should you roll out?", "Before the compass reads 360 (the compass lags when turning towards north)."),
  q("Why is the magnetic compass unreliable near the magnetic poles?", "The horizontal component of the field, which aligns it, becomes very weak."),
)}` },
      { id: "vanne-flux", title: "Flux valve and remote reading compass", components: ["compass", "adiru"], layers: ["sondes"], view: "top",
        keywords: "flux valve flux gate detector 3 coils excitation 400 Hz 800 Hz remote reading compass slaving directional gyro error detector amplifier torque motor precession annunciator free slaved",
        html: `<ul><li>The <strong>flux valve</strong> electrically detects the direction of the horizontal component of the Earth's field. Three spokes at 120° each carry a pick-off coil; a primary coil fed with alternating current periodically saturates the core. The Earth's field changes the saturation and produces a signal at twice the frequency in the pick-off coils.</li>
<li>It is mounted away from disturbances (wing tip or fin), pendulously (free in pitch and roll, fixed in azimuth); it gives errors in turns and accelerations, hence the value of coupling it to a gyro.</li></ul>
<h2>Remote reading (slaved) compass</h2>
<ul><li>The flux valve signal is compared, in an <strong>error detector</strong> (synchro), with the directional gyro position; the difference is amplified and drives a <strong>torque motor</strong> that precesses the gyro towards magnetic heading, slowly (a few degrees per minute).</li>
<li>Chain to remember: flux valve → error detector → amplifier → torque motor → gyro → display.</li>
<li>Advantages: combines gyro stability (no acceleration or turning errors) and the long-term magnetic reference (no drift). The heading can feed several instruments and the autopilot.</li>
<li><strong>Annunciator</strong>: shows that slaving is working (slight oscillation is normal).</li>
<li><strong>SLAVED / FREE</strong> switch: in FREE (high latitudes, flux valve unusable), the gyro works as a free directional gyro, reset manually.</li></ul>
${exam(`<ul><li>Flux valve: detects the direction of H; pendulous; 3 coils.</li><li>Slaving chain: error detector, amplifier, torque motor, gyro precession.</li><li>FREE: directional gyro mode at high latitudes.</li></ul>`)}
${quiz(
  q("Which element turns the gyro towards magnetic heading in a slaved compass?", "The torque motor, which applies a precessing torque driven by the amplified error signal."),
  q("Why is slaving slow?", "To filter out the transient errors of the flux valve in turns and accelerations."),
)}` },
    ] },
    { id: "gyro", title: "Gyroscopes and inertial references", topics: [
      { id: "gyroscopes", title: "Gyroscopes: turn indicator, attitude indicator, directional gyro", components: ["adiru"], view: "cockpit",
        keywords: "rigidity precession degrees of freedom turn indicator turn coordinator rate one 3°/s bank TAS/10+7 balance ball attitude indicator erection pendulous vanes directional gyro apparent drift 15 sin latitude transport wander",
        html: `<h2>Properties</h2>
<ul><li><strong>Rigidity</strong>: the rotor keeps its axis fixed in space; rigidity increases with rotor speed and with mass at the rim (moment of inertia).</li>
<li><strong>Precession</strong>: a force applied to the axis acts 90° further on in the direction of rotation; the precession rate is proportional to the torque and inversely proportional to rigidity.</li>
<li><strong>Drift</strong>: movement of the axis in the horizontal plane; <strong>topple</strong>: in the vertical plane.</li></ul>
<h2>Turn indicator and balance ball</h2>
<ul><li><strong>Rate gyro</strong> with one degree of freedom, spin axis parallel to the pitch axis; precession caused by yaw, restrained by a spring, measures the <strong>rate of turn</strong>. The <strong>turn coordinator</strong> has a tilted axis (≈ 30°) and also responds to roll.</li>
<li>Rate one (standard): <strong>3°/s</strong>, 360° in 2 min. Approximate bank: <strong>TAS/10 + 7</strong> (degrees, TAS in kt).</li>
<li>Rotor running slow: the instrument under-reads the rate of turn.</li>
<li><strong>Ball</strong>: skidding turn (ball to the outside: too much rudder into the turn) or slipping turn (ball to the inside: too little); correct with rudder on the ball's side.</li></ul>
<h2>Attitude indicator</h2>
<ul><li>Gyro with a <strong>vertical</strong> spin axis, two degrees of freedom; it gives pitch and bank. Erection: pendulous vanes (air-driven instruments) or levelling switches and torque motors (electric).</li>
<li>Air-driven attitude indicator errors: acceleration shows a climb and a slight turn; in a turn, pitch and bank errors that cancel out after 360°.</li></ul>
<h2>Directional gyro</h2>
<ul><li><strong>Horizontal</strong> spin axis, two degrees of freedom; it has no north reference: it must be reset to the compass (about every 15 min).</li>
<li><strong>Apparent drift</strong> caused by the Earth's rotation: <strong>15° × sin(latitude) per hour</strong> (15°/h at the poles, zero at the equator), partly compensated by a latitude nut.</li>
<li>Other causes: <strong>transport wander</strong> (movement over the Earth, convergence of meridians), mechanical drift (friction, imbalance), gimbal errors in bank.</li></ul>
${exam(`<ul><li>Precession 90° in the direction of rotation.</li><li>Rate one = 3°/s; bank ≈ TAS/10 + 7.</li><li>Apparent drift = 15 sin(lat) °/h.</li><li>Attitude indicator: vertical axis; directional gyro: horizontal axis.</li></ul>`)}
${quiz(
  q("Bank for a rate one turn at 160 kt TAS?", "≈ 160/10 + 7 = 23°."),
  q("Apparent drift of an uncompensated directional gyro at 30° latitude?", "15 × sin 30° = 7.5° per hour."),
  q("The turn indicator rotor runs too slowly. Effect?", "Rigidity decreases, the precession for a given rate is smaller: the instrument under-reads the rate of turn."),
)}` },
      { id: "irs", title: "Inertial systems (INS, IRS) and AHRS", components: ["adiru", "fms", "gnss-ant"], layers: ["sondes"], view: "front",
        keywords: "stabilised platform strapdown ring laser gyro Sagnac lock-in dither accelerometer integration Schuler 84 minutes alignment gyrocompassing latitude longitude OFF ALIGN NAV ATT drift 1 to 2 NM/h AHRS MEMS ADIRU",
        html: `<h2>Principle</h2>
<ul><li><strong>Accelerometers</strong> measure accelerations; two successive integrations give speed, then distance travelled. <strong>Gyroscopes</strong> give the orientation of the measuring axes.</li>
<li><strong>Stabilised-platform INS</strong> (older technology): three gyros and accelerometers on a platform kept level and aligned (north) by gimbals and torque motors; Schuler tuning (84.4 min period) keeps the platform level despite movement over the Earth.</li>
<li><strong>Strapdown IRS</strong> (current technology): three ring laser gyros and three accelerometers fixed to the structure; the computer reconstructs the local axes mathematically. Fewer moving parts, more reliable, faster alignment.</li></ul>
<h2>Ring laser gyro</h2>
<p>Two laser beams travel round a triangular cavity in opposite directions. In rotation, one travels a longer path: the <strong>frequency difference</strong> measures the rate of rotation (Sagnac effect). At very low rates the beams lock together (<strong>lock-in</strong>); a mechanical vibration ("dither") prevents it. A ring laser gyro measures rotation about a single axis; it has no rotor, starts immediately and lasts longer.</p>
<h2>Alignment and modes</h2>
<ul><li>Selector <strong>OFF – ALIGN – NAV – ATT</strong>. Alignment is done with the aircraft <strong>stationary</strong>: the IRS finds the vertical (gravity) and true north from the Earth's rotation (gyrocompassing).</li>
<li>Duration: about 10 min at mid latitudes; longer at high latitudes (smaller horizontal component of the Earth's rotation); impossible near the poles.</li>
<li><strong>Latitude</strong> is computed by the IRS and compared with the one entered by the pilot; a large error is rejected. <strong>Longitude</strong> cannot be checked: a longitude error stays constant for the whole flight, a latitude error disturbs the computation.</li>
<li><strong>ATT</strong> mode (after loss of alignment in flight): attitude only, heading must be entered manually; no more navigation.</li></ul>
<h2>Errors and outputs</h2>
<ul><li>Position drift of about <strong>1 to 2 NM/h</strong>; bounded errors linked to Schuler tuning and growing errors. Position is updated by the FMS (GNSS, DME); the IRS itself is not updated in flight.</li>
<li>Outputs: attitude, true and magnetic heading (variation table), ground speed, track, wind (with TAS from the ADC), position, accelerations and angular rates, cross-track distance (XTK) and track angle error (TKE).</li></ul>
<h2>AHRS</h2>
<p>Attitude and heading reference system using <strong>MEMS</strong> sensors (micro-gyros and accelerometers on a chip) and magnetometers; less accurate than an IRS for navigation, widely used on light aircraft and as a standby.</p>
${a350(`<p>Three ADIRUs (ADR function + IR function with ring laser gyros), hybridised with GNSS in the position computation; integrated standby instrument with its own attitude reference.</p>`)}
${exam(`<ul><li>Ring laser gyro: Sagnac effect, lock-in avoided by dither.</li><li>Alignment: aircraft stationary, longer at high latitudes.</li><li>Latitude checked, longitude not.</li><li>Drift ≈ 1 to 2 NM/h; Schuler 84.4 min.</li></ul>`)}
${quiz(
  q("Why does alignment take longer at 70° latitude than at 30°?", "North is found from the horizontal component of the Earth's rotation, which decreases with latitude (proportional to the cosine)."),
  q("The pilot enters a longitude 1° in error. Consequence?", "The IRS cannot detect it: all computed positions will be offset by 1° of longitude."),
  q("What is lock-in in a ring laser gyro?", "At very low rotation rates, the two beams couple and the frequency difference disappears; dither prevents it."),
)}` },
    ] },
    { id: "automatismes", title: "Automatic flight control", topics: [
      { id: "pilote-auto", title: "Autopilot and flight director", components: ["fms", "prim", "sidestick", "adiru"], layers: ["commandes"], view: "cockpit",
        keywords: "AFCS inner loop stabilisation outer loop guidance servomechanism synchronisation CWS TCS lateral vertical modes HDG LOC NAV ALT V/S FPA glide slope armed capture tracking disconnect flight director FMA",
        html: `<h2>Architecture</h2>
<ul><li>The autopilot (AP) is a <strong>closed-loop servomechanism</strong>: it compares the desired value with the measured value and drives the control surfaces according to the difference (control law).</li>
<li><strong>Inner loop</strong> (stabilisation): holds attitude about the centre of gravity (pitch, roll, possibly yaw).</li>
<li><strong>Outer loop</strong> (guidance): controls the path of the centre of gravity in space (heading, track, altitude, vertical speed, ILS, FMS).</li>
<li>Components: computers, sensors (ADC, attitude references, radio navigation, radio altimeter), servo actuators, selection panel (FCU/MCP), flight mode annunciator (FMA).</li>
<li><strong>Synchronisation</strong>: on engagement, the AP takes over the present state to avoid any jolt.</li></ul>
<h2>Modes</h2>
<div class="tw"><table><thead><tr><th>Lateral</th><th>Vertical</th></tr></thead><tbody>
<tr><td>Bank hold / wings level, HDG or TRK, VOR, LOC, NAV/LNAV (FMS route)</td><td>Pitch hold, ALT, V/S (vertical speed), FPA (flight path angle), IAS/Mach on elevator (climb/descent), G/S, VNAV</td></tr></tbody></table></div>
<ul><li>Phases of a guidance mode: <strong>armed</strong> (waiting), <strong>capture</strong> (joining path), <strong>tracking</strong> (holding).</li>
<li>V/S and FPA: V/S holds a vertical speed (ft/min), FPA a path angle relative to the ground; for the same angle, only the vertical speed changes with ground speed.</li>
<li><strong>CWS</strong> (control wheel steering): the pilot manoeuvres with the controls and the AP holds the new attitude on release. <strong>TCS</strong>: temporary disengagement while the pilot acts.</li>
<li>LOC interception: heading until capture, then automatic transition to tracking the radio deviation.</li>
<li>Disconnection: disconnect button on the control column or sidestick (instinctive disconnect), force on the controls, trim input or failure; an aural and visual warning confirms the disconnection.</li></ul>
<h2>Flight director</h2>
<p>The flight director computes the same orders as the AP and shows them on the PFD (command bars or flight path symbol); the pilot follows them manually, or the AP executes them. Active (green) and armed (blue, depending on manufacturer) modes are shown on the <strong>FMA</strong>: always read and call out their changes.</p>
${exam(`<ul><li>Inner loop = stabilisation; outer loop = path guidance.</li><li>Armed → capture → tracking.</li><li>Synchronisation: no jolt on engagement.</li><li>FMA: the reference for what the automation is doing.</li></ul>`)}
${quiz(
  q("Which AP loop holds a heading?", "The outer loop (guidance), which sends bank commands to the inner loop."),
  q("What is synchronisation for?", "Aligning the AP commands with the aircraft's current state before engagement, to avoid an abrupt movement."),
)}` },
      { id: "autoland", title: "Automatic landing and autothrust", components: ["radalt", "mmr", "fadec", "fms"], layers: ["sondes", "moteur"], view: "below",
        keywords: "autoland fail passive fail operational hybrid CAT II CAT III alert height DH radio altimeter flare retard autothrottle SPEED MACH THR N1 EPR IDLE alpha floor",
        html: `<h2>Redundancy levels</h2>
<div class="tw"><table><thead><tr><th>Type</th><th>After one failure</th><th>Use</th></tr></thead><tbody>
<tr><td><strong>Fail passive</strong> (usually 2 APs)</td><td>No significant deviation of path or attitude, but the automatic landing cannot continue: the pilot completes it or goes around</td><td>CAT II, CAT IIIA with decision height</td></tr>
<tr><td><strong>Fail operational</strong> (3 APs or 2 APs with cross-monitoring)</td><td>The automatic landing continues</td><td>CAT IIIB, alert height, sometimes no decision height</td></tr>
<tr><td><strong>Hybrid</strong></td><td>A fail-passive main system + an independent system (for example HUD guidance) to complete the landing manually</td><td>Equivalent to fail operational</td></tr></tbody></table></div>
<ul><li>Automatic landing uses the <strong>radio altimeter</strong> (flare, thrust retard, callouts) and ILS or GLS guidance; with a single AP the go-around is manual; with two APs engaged it can be automatic.</li>
<li>Pilot monitoring remains essential: in case of doubt below alert height, continue if fail operational, otherwise go around.</li></ul>
<h2>Autothrottle (autothrust)</h2>
<ul><li>Two families of modes: <strong>SPEED / MACH</strong> (thrust holds a speed) and <strong>THRUST</strong> (thrust fixed: climb, idle, take-off), speed then being held by the elevator.</li>
<li>Controlled parameter: N1 or EPR depending on the engines; limits computed by the FADEC or the FMS (performance database).</li>
<li>On take-off: thrust held (N1/EPR); in a V/S climb, the autothrottle is in SPEED mode.</li>
<li>Protections: in normal law, the automation can apply full thrust at high angle of attack (alpha floor on Airbus).</li>
<li>The autothrottle plays no part in engine start (handled by the FADEC).</li></ul>
${exam(`<ul><li>Fail passive: no deviation, but no continuation; fail operational: continues after one failure.</li><li>Radio altimeter essential for autoland.</li><li>Autothrottle: speed mode or thrust mode.</li></ul>`)}
${quiz(
  q("After a failure below alert height, a fail-operational system…", "…continues the automatic landing."),
  q("In a V/S climb, what does the autothrottle control?", "Speed (SPEED mode), since the elevator holds the vertical speed."),
)}` },
      { id: "compensateurs", title: "Automatic trim, yaw damper, envelope protection", components: ["ths-jack", "servo-rud", "prim", "adiru"], parts: ["ths-*", "rudder"], layers: ["commandes"], view: "tail",
        keywords: "automatic pitch trim Mach trim Mach tuck yaw damper Dutch roll yaw rate gyro washout filter high-pass flight envelope protection overspeed angle of attack stick pusher bank",
        html: `<ul><li><strong>Automatic pitch trim</strong>: when the AP is engaged, it moves the trimmable horizontal stabiliser to cancel the load on the elevator; on disconnection the aircraft stays in trim (no snatch).</li>
<li><strong>Mach trim</strong>: beyond a certain Mach, the centre of pressure moves aft and the aircraft tends to pitch down ("Mach tuck"); the Mach trim automatically applies a nose-up moment proportional to Mach.</li>
<li><strong>Yaw damper</strong>: a yaw rate gyro detects oscillations; the computer drives the rudder (without moving the pedals) to damp <strong>Dutch roll</strong>. A high-pass ("washout") filter lets the oscillations through but ignores the steady yaw rate of a turn. It is not meant to coordinate turns.</li>
<li><strong>Flight envelope protection</strong>: overspeed (automatic pitch-up), angle-of-attack protection (on a conventional aircraft: stick shaker then <strong>stick pusher</strong>; on fly-by-wire: a law that limits angle of attack), bank and pitch protection. Whether the pilot can override depends on the manufacturer's philosophy.</li></ul>
${a350(`<p>Fly-by-wire: normal law provides automatic trim, Dutch roll damping and protections (angle of attack, speed, pitch, bank, load factor). In degraded laws, some protections are lost.</p>`)}
${exam(`<ul><li>Mach trim: against Mach tuck (nose-up moment).</li><li>Yaw damper: Dutch roll, high-pass filter, pedals do not move.</li><li>Auto trim: avoids a snatch on AP disconnection.</li></ul>`)}
${quiz(
  q("Why does the yaw damper not oppose a steady turn?", "Its high-pass filter removes the steady yaw rate; only oscillations are damped."),
  q("Which phenomenon does the Mach trim correct?", "The nose-down tendency at high Mach (aft movement of the centre of pressure)."),
)}` },
    ] },
    { id: "systemes", title: "Displays, flight management and warnings", topics: [
      { id: "efis", title: "Displays: PFD, ND, ECAM/EICAS, HUD, EFB", parts: ["cockpit"], view: "cockpit",
        keywords: "EFIS PFD ND modes ARC ROSE PLAN ECAM EICAS LCD CRT HUD SVS EVS EFVS EFB type A type B installed portable DH MDA",
        html: `<ul><li><strong>LCD</strong> screens: low power, little heat, but less deep blacks and a limited viewing angle; old CRTs produced a lot of heat.</li>
<li><strong>PFD</strong>: attitude, speed (trend, characteristic speeds, protection bands), altitude, vertical speed, heading, FMA, ILS deviations. Minima: <strong>DH</strong> referenced to the radio altimeter, <strong>MDA/DA</strong> to barometric altitude.</li>
<li><strong>ND</strong> modes: ARC or ROSE NAV (FMS route, aircraft at its real position), ROSE VOR/ILS (radio deviations), <strong>PLAN</strong> (north-up map centred on a chosen point, to check the flight plan). Overlays: weather radar, terrain, traffic.</li>
<li><strong>ECAM</strong> (Airbus) / <strong>EICAS</strong> (Boeing): engine parameters, warnings and procedures, system synoptics.</li>
<li><strong>HUD</strong>: symbology over the outside view (can be decluttered). <strong>SVS</strong>: synthetic terrain image from a database. <strong>EVS</strong>: image from a camera (often infrared); an approved EFVS can give operational credit on approach.</li>
<li><strong>EFB</strong> (electronic flight bag): portable or installed hardware; <strong>type A</strong> software (no safety effect: documents) and <strong>type B</strong> (minor effect if it fails: charts, mass and balance, performance).</li></ul>
${a350(`<p>Six large identical, interchangeable displays (PFD, ND, EWD, SD, MFD), head-up display depending on configuration, electronic checklists, EFB integrated in the side displays.</p>`)}
${exam(`<ul><li>DH: radio altimeter; MDA: baro.</li><li>PLAN mode: flight plan check, north up.</li><li>EFB type A: no safety effect; type B: minor effect.</li></ul>`)}
${quiz(
  q("Which ND mode lets you step through the flight plan north up?", "PLAN mode."),
  q("Difference between SVS and EVS?", "SVS: synthetic image from a database; EVS: real image from a sensor (infrared)."),
)}` },
      { id: "fms", title: "FMS: flight management", components: ["fms", "adiru", "gnss-ant", "mmr"], layers: ["sondes"], view: "cockpit",
        keywords: "FMS FMGS MCDU navigation database performance database AIRAC 28 days Kalman filter position IRS GNSS DME/DME RAIM VNAV LNAV XTK PBD waypoint performance factor cost index dual FMS master slave",
        html: `<h2>Functions</h2>
<ul><li>Navigation: position computation, flight plan, lateral (LNAV) and vertical (VNAV) guidance, automatic radio tuning.</li>
<li>Performance: optimum speeds (cost index CI = cost of time / cost of fuel; CI 0 = maximum range), optimum and maximum levels, fuel and time predictions, top of descent.</li>
<li>Databases: <strong>navigation</strong> (aerodromes, beacons, routes, procedures; updated on the 28-day AIRAC cycle, the active database must be current) and <strong>performance</strong> (drag and fuel-flow models). The <strong>performance factor</strong> adjusts fuel-flow predictions to the aircraft's ageing.</li></ul>
<h2>Position computation</h2>
<ul><li>IRS position blended with <strong>GNSS</strong>, then DME/DME, VOR/DME, LOC, by a <strong>Kalman filter</strong> that weights the sources by their accuracy.</li>
<li>DME/DME is the preferred radio update; loss of GNSS (or of its integrity, RAIM) degrades accuracy and may prevent some RNP procedures.</li>
<li>VNAV uses barometric altitude from the ADC.</li></ul>
<h2>Interface</h2>
<ul><li><strong>MCDU</strong>: entries in the scratchpad, flight plan pages (LEGS/F-PLN: track, distances, times, altitudes and constraints, fuel), IDENT, POS. Waypoints defined by bearing/distance (<strong>PBD</strong>) or by two bearings (PB/PB).</li>
<li>Messages: alert, entry error, advisory (for example "check position").</li>
<li><strong>Dual FMS</strong> in synchronised operation; if one fails, the other continues alone.</li>
<li>The FMS does not know the MEL: the pilot must adjust the data (for example extra fuel burn).</li></ul>
${a350(`<p>FMS (in the integrated modular avionics) with managed modes (FMS path) and selected modes (FCU values), operated through the MFDs with keyboard and trackball.</p>`)}
${exam(`<ul><li>Kalman filter; GNSS first, then DME/DME.</li><li>Navigation database: AIRAC, 28 days.</li><li>CI 0 = MRC.</li><li>Performance factor: corrects fuel flow.</li></ul>`)}
${quiz(
  q("Why does the FMS use a Kalman filter?", "To combine positions from sensors of different accuracy (IRS, GNSS, DME) into an optimal estimate."),
  q("The navigation database has expired. What should be done?", "It must not be used without checks and outside the operator's rules; normally the current database is loaded."),
)}` },
      { id: "communications", title: "Communications and data link", components: ["vhf-ant", "hf", "satcom", "xpdr-ant"], layers: ["sondes"], view: "top",
        keywords: "ACARS VHF HF SATCOM CPDLC DCL oceanic clearance D-ATIS FANS 1/A ADS-C contract periodic event demand ADS-B extended squitter Inmarsat Iridium poles",
        html: `<ul><li><strong>Voice</strong>: VHF (line of sight), HF (long range, quality dependent on the ionosphere), <strong>SATCOM</strong> (no horizon limit or ionospheric effect; geostationary satellites do not cover the poles, unlike low-orbit constellations).</li>
<li><strong>ACARS</strong>: airline data link, via VHF, HF or SATCOM; technical messages (failures, engine data), operational (times, fuel), and ATS services: departure clearance (DCL), <strong>oceanic clearance</strong>, <strong>D-ATIS</strong>.</li>
<li><strong>CPDLC</strong>: exchange of standard pilot-controller messages instead of voice (clearances, requests, acknowledgements); reduces frequency congestion and misunderstandings.</li>
<li><strong>FANS</strong> (Future Air Navigation System): ICAO concept of satellite-based CNS/ATM; <strong>FANS 1/A</strong> combines CPDLC and ADS-C over ACARS, used in oceanic airspace.</li>
<li><strong>ADS-C</strong> (contract): the aircraft automatically sends its position and intentions under a contract: <strong>periodic</strong>, <strong>event</strong> (route or level deviation, waypoint passage) or <strong>demand</strong>.</li>
<li><strong>ADS-B</strong> (broadcast): GNSS position, altitude, speed and identification broadcast continuously (Mode S extended squitter, 1090 MHz) to the ground and other aircraft.</li></ul>
${exam(`<ul><li>ADS-C: periodic, event, demand contracts; ADS-B: broadcast.</li><li>FANS 1/A: CPDLC + ADS-C over ACARS.</li><li>Geostationary SATCOM: no polar coverage.</li></ul>`)}
${quiz(
  q("What is the difference between ADS-C and ADS-B?", "ADS-C: reports sent to one unit under a contract; ADS-B: continuous broadcast to all receivers."),
  q("Which means of communication remains on a transpolar route outside VHF and geostationary satellite coverage?", "HF (or a low-orbit SATCOM)."),
)}` },
      { id: "alertes", title: "Warnings, stall warning, radio altimeter", components: ["aoa", "radalt", "aess"], layers: ["sondes"], view: "below",
        keywords: "red amber green warning caution priorities stall warning 5 kt 5 % stick shaker pusher overspeed warning take-off configuration altitude alert radio altimeter 4.2 4.4 GHz 2500 ft",
        html: `<h2>Warning philosophy</h2>
<ul><li><strong>Red</strong> (warning): immediate action. <strong>Amber</strong> (caution): immediate awareness, deferred action possible. <strong>Green / white / blue</strong>: information, normal operation.</li>
<li>Usual priorities of aural warnings: stall, windshear, GPWS, then TCAS.</li></ul>
<h2>Specific warnings</h2>
<ul><li><strong>Stall warning</strong>: from angle of attack (or a speed corrected for slat/flap configuration). It must start with a margin of at least <strong>5 kt or 5 % CAS</strong> (whichever is greater) before the stall; aural and often a stick shaker. On light aircraft: a simple vane on the leading edge. On fly-by-wire aircraft it is complemented by angle-of-attack protection.</li>
<li><strong>Overspeed</strong>: beyond VMO/MMO, aural (and red) warning.</li>
<li><strong>Take-off configuration</strong> (aural): triggered when the thrust levers are advanced if slats/flaps, speedbrakes, pitch trim or parking brake are not in take-off position.</li>
<li><strong>Altitude alert</strong>: when approaching the selected altitude, then on deviation after reaching it.</li></ul>
<h2>Radio altimeter</h2>
<ul><li>Transmits on <strong>4.2–4.4 GHz</strong> (SHF band), frequency-modulated wave; the frequency difference between transmission and return gives the height. One transmit and one receive antenna per system.</li>
<li>Useful range up to about <strong>2,500 ft</strong>; very accurate at low height.</li>
<li>Used by GPWS, TCAS (low-height inhibitions), automatic landing (flare, thrust retard), height callouts, DH. A failure therefore affects these systems.</li></ul>
${exam(`<ul><li>Stall warning: margin ≥ 5 kt or 5 % CAS.</li><li>Radio altimeter: 4.2–4.4 GHz, ≈ 2,500 ft, FMCW.</li><li>Red = immediate action.</li></ul>`)}
${quiz(
  q("Stall speed 120 kt: at what speed at the latest must the warning start?", "126 kt: 5 % of 120 = 6 kt, more than 5 kt."),
  q("Which systems are affected by a radio altimeter failure?", "GPWS/TAWS, TCAS (inhibitions), automatic landing and autothrottle (retard at flare), height callouts."),
)}` },
      { id: "taws", title: "TAWS / EGPWS", components: ["radalt", "aess", "gnss-ant"], layers: ["sondes"], view: "below",
        keywords: "GPWS EGPWS TAWS modes 1 to 7 sink rate pull up terrain don't sink too low gear flaps glideslope bank angle windshear terrain database look-ahead alert 40 to 60 s 20 to 30 s ND display",
        html: `<p>The <strong>GPWS</strong> uses the radio altimeter, ADC, ILS and configuration (gear, flaps). The <strong>EGPWS</strong> (a form of TAWS) adds a <strong>terrain database</strong> and position (GNSS/FMS) to look ahead of the aircraft.</p>
<div class="tw"><table><thead><tr><th>Mode</th><th>Situation</th><th>Typical callout</th></tr></thead><tbody>
<tr><td>1</td><td>Excessive descent rate</td><td>SINK RATE, PULL UP</td></tr>
<tr><td>2</td><td>Excessive terrain closure rate</td><td>TERRAIN TERRAIN, PULL UP</td></tr>
<tr><td>3</td><td>Altitude loss after take-off or go-around</td><td>DON'T SINK</td></tr>
<tr><td>4</td><td>Unsafe terrain clearance when not in landing configuration</td><td>TOO LOW GEAR / FLAPS / TERRAIN</td></tr>
<tr><td>5</td><td>Below glide slope</td><td>GLIDESLOPE</td></tr>
<tr><td>6</td><td>Height callouts, excessive bank</td><td>MINIMUMS, BANK ANGLE</td></tr>
<tr><td>7</td><td>Reactive windshear</td><td>WINDSHEAR</td></tr></tbody></table></div>
<ul><li>Look-ahead functions (EGPWS): <strong>caution</strong> about 40 to 60 s before impact ("TERRAIN AHEAD"), <strong>warning</strong> about 20 to 30 s before ("TERRAIN AHEAD, PULL UP"); terrain shown on the ND; terrain clearance floor near runways.</li>
<li>An inaccurate position makes the display and look-ahead alerts unreliable (not the basic modes, which rely on the radio altimeter).</li>
<li>The GPWS is not a predictive windshear detector (that is the weather radar's job); mode 7 reacts to windshear encountered.</li>
<li>Response to "PULL UP": immediate action, full thrust, maximum pitch compatible with stall warning, without waiting for visual confirmation.</li></ul>
${exam(`<ul><li>Mode 1 descent rate, 2 terrain closure, 3 loss after take-off, 4 configuration, 5 glide slope, 6 callouts/bank, 7 windshear.</li><li>Look-ahead alert: database + position.</li></ul>`)}
${quiz(
  q("After take-off, the aircraft loses altitude. Which mode and callout?", "Mode 3: \"DON'T SINK\"."),
  q("Why does the look-ahead alert need an accurate position?", "It compares the predicted path with the database terrain around the computed position."),
)}` },
      { id: "tcas", title: "Transponder and TCAS II", components: ["xpdr-ant", "aess"], layers: ["sondes"], view: "top",
        keywords: "secondary radar 1030 MHz 1090 MHz mode A 4096 codes mode C pressure altitude mode S 24-bit address TCAS II directional antenna TA RA vertical coordination reversal proximate traffic other traffic symbols",
        html: `<h2>Transponder</h2>
<ul><li><strong>Secondary radar</strong> principle: ground interrogation on <strong>1030 MHz</strong>, aircraft reply on <strong>1090 MHz</strong>.</li>
<li><strong>Mode A</strong>: 4-digit identity code (4,096 codes). <strong>Mode C</strong>: pressure altitude, in 100 ft steps. <strong>Mode S</strong>: selective interrogation by unique address (24 bits), altitude in 25 ft steps, data link (identification, flight parameters, ADS-B by extended squitter).</li></ul>
<h2>TCAS II</h2>
<ul><li>Interrogates nearby transponders independently of the ground; <strong>directional</strong> antennas above and below the fuselage (bearing), range from the reply time, altitude from the Mode C/S reply.</li>
<li><strong>TA</strong> (traffic advisory, about 20 to 48 s before closest approach): awareness, no manoeuvre. <strong>RA</strong> (resolution advisory, about 15 to 35 s before): <strong>vertical</strong> manoeuvre only ("CLIMB", "DESCEND", "ADJUST VERTICAL SPEED", "MONITOR VERTICAL SPEED").</li>
<li>The threshold is based on <strong>time</strong> to closest approach (tau) rather than distance.</li>
<li>Target with Mode A only: TA only. Target <strong>without a transponder</strong>: invisible. Two TCAS II aircraft coordinate their RAs through Mode S. An RA can be strengthened or <strong>reversed</strong> ("CLIMB, CLIMB NOW" after "DESCEND").</li>
<li>At low height, RAs are progressively inhibited (TA only below about 1,000 ft).</li>
<li>Conduct: follow the RA promptly and accurately, even against an ATC clearance or other ATC advice; inform ATC; return to the clearance after "CLEAR OF CONFLICT". In TA ONLY, no RA.</li></ul>
<h2>Symbols</h2>
<p>Hollow white diamond: other traffic. Filled white diamond: proximate traffic (within 6 NM and ±1,200 ft). Filled amber circle: TA. Filled red square: RA. Figures: relative altitude in hundreds of feet, arrow for a significant vertical speed.</p>
${a350(`<p>TCAS integrated in the AESS surveillance system (with TAWS, weather radar and transponder); AP/FD TCAS mode: the autopilot or flight director can fly the RA.</p>`)}
${exam(`<ul><li>1030 interrogation / 1090 reply.</li><li>RA vertical only; Mode A target: TA only; no transponder: invisible.</li><li>RA takes priority over ATC.</li><li>Symbols: hollow/filled diamond, amber circle, red square.</li></ul>`)}
${quiz(
  q("An intruder has a Mode A transponder without altitude reporting. Which advisories are possible?", "TAs only: without altitude, no RA can be computed."),
  q("ATC orders a descent while TCAS orders \"CLIMB\". What do you do?", "Follow the RA (climb) and inform ATC."),
  q("What does a filled red square on the ND represent?", "An intruder generating an RA."),
)}` },
      { id: "enregistreurs", title: "Recorders, maintenance and computers", components: ["cvr", "fdr", "elt"], layers: ["sondes"], view: "tail",
        keywords: "FDR 25 h CVR 2 h 25 h underwater locator beacon 90 days ELT 406 MHz ACMS QAR flight data monitoring data bus ARINC 429 AFDX memory ROM RAM EEPROM software criticality levels DAL A catastrophic",
        html: `<h2>Recorders</h2>
<ul><li>Located at the rear, the best-preserved area; orange cases resistant to impact, fire and immersion, with an underwater locator beacon (ULB, endurance extended to 90 days on recent aircraft).</li>
<li><strong>FDR</strong>: flight parameters, at least the <strong>last 25 hours</strong>; solid-state memory (older ones used magnetic tape). Starts before the aircraft moves under its own power.</li>
<li><strong>CVR</strong>: conversations, radio, flight deck area microphone. Historically 30 min, then 2 h; <strong>25 h</strong> for recent heavy aircraft (European rule in force since 2021). The 30-min value still quoted in some course material is outdated.</li>
<li><strong>ELT</strong>: distress beacon on <strong>406 MHz</strong> (satellites), often with a homing signal on 121.5 MHz.</li>
<li>Maintenance: monitoring systems (ACMS) and quick access recorders (QAR) for the operator's flight data monitoring and trend analysis; failure reports are sent by ACARS.</li></ul>
<h2>Digital computers</h2>
<ul><li>The processor exchanges with memory over three buses: <strong>address</strong>, <strong>data</strong>, <strong>control</strong>. Memories: ROM (fixed programs), RAM (working, volatile), EPROM/EEPROM (reprogrammable, non-volatile).</li>
<li>Between equipment: serial buses, for example <strong>ARINC 429</strong> (unidirectional, one transmitter, several receivers) or redundant Ethernet-type networks (<strong>AFDX</strong>).</li>
<li>Software criticality levels: <strong>A</strong> (catastrophic failure), B (hazardous), C (major), D (minor), E (no effect).</li></ul>
${a350(`<p>Integrated modular avionics (IMA) linked by an AFDX network; combined recorders and centralised maintenance with failures sent to the ground.</p>`)}
${exam(`<ul><li>FDR 25 h; CVR 2 h, 25 h on recent heavy aircraft.</li><li>ELT 406 MHz.</li><li>Address, data and control buses; ARINC 429 unidirectional.</li><li>DAL A = catastrophic.</li></ul>`)}
${quiz(
  q("Why are recorders placed at the rear?", "It is statistically the part of the aircraft least destroyed in an accident."),
  q("Which criticality level applies to software whose failure could be catastrophic?", "Level A."),
)}` },
    ] },
  ],
};
