// 022 — Instrumentation
import { exam, a350, f } from "../_h.js";

export default {
  code: "022",
  id: "instruments",
  name: "Instrumentation",
  chapters: [
    {
      id: "anemobaro",
      title: "Air data instruments",
      topics: [
        {
          id: "pitot-statique",
          title: "Pitot-static system and ADIRU",
          components: ["pitot", "static", "adm", "adiru", "aoa", "tat", "probe-heat"],
          layers: ["sondes"],
          view: "front",
          keywords: "pitot static ADR ADC ADIRU blockage drain",
          html: `<p>The <strong>pitot</strong> probe measures total pressure, the <strong>static ports</strong> static pressure. The ADM modules digitise these pressures; the <strong>ADR</strong> part of each ADIRU computes airspeed, Mach, altitude, vertical speed and temperature.</p>
<h2>Typical failures</h2><div class="tw"><table><thead><tr><th>Blockage</th><th>Airspeed indicator</th><th>Altimeter</th><th>VSI</th></tr></thead><tbody>
<tr><td>Pitot (drain open)</td><td>Tends to 0</td><td>Normal</td><td>Normal</td></tr>
<tr><td>Pitot + drain blocked</td><td>Acts as an altimeter (over-reads in a climb)</td><td>Normal</td><td>Normal</td></tr>
<tr><td>Static</td><td>Under-reads in a climb, over-reads in a descent</td><td>Frozen</td><td>Zero</td></tr></tbody></table></div>
${a350(`<p>Three ADIRUs, multiple probes compared by the computers; an erroneous source is rejected and the crew has "unreliable airspeed" procedures (reference pitch and thrust).</p>`)}`,
        },
        {
          id: "vitesses",
          title: "IAS, CAS, EAS, TAS and Mach",
          components: ["pitot", "static", "tat"],
          layers: ["sondes"],
          view: "front",
          keywords: "indicated calibrated equivalent true airspeed compressibility position error",
          html: `<ul><li><strong>IAS</strong>: read on the airspeed indicator.</li><li><strong>CAS</strong> = IAS corrected for instrument and <strong>position</strong> errors (location of the ports).</li><li><strong>EAS</strong> = CAS corrected for <strong>compressibility</strong> (EAS ≤ CAS, a notable difference at high speed and high altitude).</li><li><strong>TAS</strong> = EAS × √(ρ0/ρ): true speed relative to the air; about +2 % per 1000 ft above the IAS.</li></ul>
${f("TAS = M × a    ;    a = 38.94·√T(K) kt")}
${exam(`<p>Climbing at constant CAS, TAS and Mach increase; at constant Mach, CAS decreases. Order of correction: I-C-E-T.</p>`)}`,
        },
        {
          id: "altimetre",
          title: "Altimetry",
          components: ["static", "adiru"],
          layers: ["sondes"],
          view: "side",
          keywords: "QNH QFE QNE 1013 pressure altitude temperature error capsule",
          html: `<p>The altimeter converts static pressure into altitude according to the standard atmosphere (ISA). Settings:</p>
<ul><li><strong>QNH</strong>: altitude above mean sea level.</li><li><strong>QFE</strong>: height above the aerodrome.</li><li><strong>1013.25 hPa</strong> (standard): flight levels.</li></ul>
<h2>Errors</h2><ul><li>Flying towards a low pressure with an unchanged setting: the altimeter <strong>over-reads</strong> ("high to low, look out below").</li><li><strong>Air colder than ISA</strong>: the aircraft is lower than the indicated altitude (≈ 4 % per 10 °C deviation); minimum altitudes are corrected in very cold weather.</li><li>Order of magnitude: 1 hPa ≈ 27–30 ft near sea level.</li></ul>`,
        },
      ],
    },
    {
      id: "gyro",
      title: "Gyroscopes and inertial references",
      topics: [
        {
          id: "irs",
          title: "Inertial reference systems (IRS)",
          components: ["adiru", "fms"],
          layers: ["sondes"],
          view: "front",
          keywords: "ring laser gyro accelerometer alignment drift Schuler platform strapdown",
          html: `<p>A strapdown unit contains <strong>ring laser gyros</strong> (Sagnac effect: two counter-rotating beams whose frequency difference measures the rotation) and <strong>accelerometers</strong>. By integration: attitudes, true heading, ground speed, position.</p>
<ul><li><strong>Alignment</strong> on the ground, aircraft stationary: the unit senses the vertical (gravity) and true north (Earth rotation); latitude is determined, longitude must be entered (or supplied by GNSS).</li><li>The position <strong>drifts</strong> over time (of the order of 1 to 2 NM/h): it is updated by GNSS and radio aids in the FMS.</li></ul>`,
        },
        {
          id: "compas",
          title: "Compass and heading",
          components: ["compass", "adiru"],
          layers: ["sondes"],
          view: "cockpit",
          keywords: "magnetic compass deviation variation turning error acceleration",
          html: `<ul><li><strong>Variation</strong> (declination): true north ↔ magnetic north. <strong>Deviation</strong>: error caused by the aircraft's magnetic masses (deviation card).</li><li>Magnetic compass errors (northern hemisphere): accelerating on an east or west heading, it shows a turn towards north; in a turn, it lags when turning from north and leads towards south.</li><li>Inertial units give true heading; magnetic heading is computed from a variation table (true heading is used in polar regions).</li></ul>`,
        },
      ],
    },
    {
      id: "systemes",
      title: "Display and management systems",
      topics: [
        {
          id: "efis",
          title: "Displays: PFD, ND, ECAM",
          parts: ["cockpit"],
          view: "cockpit",
          keywords: "PFD ND ECAM EWD SD head-up display",
          html: `<ul><li><strong>PFD</strong>: attitude indicator, airspeed (with trend, characteristic speeds and protection bands), altitude, vertical speed, heading, autopilot modes (FMA).</li><li><strong>ND</strong>: navigation map, route, weather radar, TCAS traffic, terrain.</li><li><strong>ECAM</strong> (Electronic Centralised Aircraft Monitoring): engine parameters, warnings and procedures, system synoptics.</li></ul>
${a350(`<p>Six large identical, interchangeable displays, head-up display (depending on configuration), electronic checklists.</p>`)}`,
        },
        {
          id: "fms",
          title: "FMS, autopilot and autothrust",
          components: ["fms", "prim", "mmr"],
          layers: ["sondes", "commandes"],
          view: "cockpit",
          keywords: "FMS autopilot flight director autothrust managed selected modes",
          html: `<ul><li><strong>FMS</strong>: navigation database, flight plan, position computation (IR/GNSS/DME), vertical profile, fuel predictions, optimum speeds (cost index).</li><li><strong>Flight director</strong>: guidance bars; <strong>autopilot</strong>: flies the guidance through the flight controls; <strong>autothrust</strong>: thrust or speed.</li><li><strong>Managed</strong> modes (FMS guidance) or <strong>selected</strong> modes (values chosen on the FCU). Always read and call out FMA changes.</li></ul>`,
        },
        {
          id: "alertes",
          title: "TAWS, TCAS, radio altimeter",
          components: ["aess", "xpdr-ant", "radalt", "wxr"],
          layers: ["sondes"],
          view: "below",
          keywords: "GPWS EGPWS TCAS TA RA radio altimeter mode S",
          html: `<ul><li><strong>Radio altimeter</strong>: true height up to ≈ 2500 ft (callouts, automatic landing, GPWS).</li><li><strong>(E)GPWS / TAWS</strong>: basic modes (sink rate, closure to terrain, altitude loss after take-off, configuration, descent below the glide slope) + terrain database for look-ahead alerts.</li><li><strong>TCAS II</strong>: interrogates nearby transponders. <strong>TA</strong> (traffic advisory), then <strong>RA</strong> (vertical resolution advisory): follow the RA even against an ATC clearance, then inform ATC.</li></ul>`,
        },
        {
          id: "enregistreurs",
          title: "Flight recorders",
          components: ["cvr", "fdr", "elt"],
          layers: ["sondes"],
          view: "tail",
          keywords: "CVR FDR black boxes ULB beacon",
          html: `<p>Located at the rear, the area best preserved in an accident: <strong>FDR</strong> (parameters, at least 25 h) and <strong>CVR</strong> (flight deck sounds, 25 h on recent aircraft). Crash-, fire- and immersion-resistant cases, underwater locator beacon. The ELT transmits on 406 MHz.</p>`,
        },
      ],
    },
  ],
};
