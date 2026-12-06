// 081 — Principles of flight (aeroplane)
import { exam, a350, f } from "../_h.js";

export default {
  code: "081",
  id: "pof",
  name: "Principles of flight",
  chapters: [
    {
      id: "portance",
      title: "Airflow and lift",
      topics: [
        {
          id: "bernoulli",
          title: "Dynamic pressure and Bernoulli's theorem",
          parts: ["wing-*"],
          components: ["pitot", "static"],
          view: "wing",
          keywords: "static dynamic total pressure continuity density",
          html: `<p>For a steady, subsonic, frictionless and incompressible flow, energy is conserved along a streamline:</p>
${f("p + ½·ρ·V² = constant = total pressure")}
<p><strong>½ρV²</strong> is the <strong>dynamic pressure</strong> q. Where the flow accelerates (a narrowing, the upper surface), static pressure falls. The <strong>continuity equation</strong> (ρ·S·V = constant) links cross-section and velocity.</p>
<p>Direct application: the pitot probe measures total pressure, the static port static pressure; their difference is q, from which indicated airspeed is derived.</p>
${exam(`<ul><li>Dynamic pressure = ½ρV²; doubling V quadruples q.</li><li>Density: ρ = P/(R·T); ρ0 = 1.225 kg/m³ at ISA sea level.</li></ul>`)}`,
        },
        {
          id: "portance",
          title: "The lift equation",
          parts: ["wing-*"],
          overlays: ["forces"],
          view: "overview",
          keywords: "CL coefficient wing area angle of attack equilibrium straight flight",
          html: `${f("L = ½·ρ·V²·S·CL")}
<p>Lift depends on density (altitude, temperature), on the square of the speed, on the wing area and on the <strong>lift coefficient</strong> CL, a function of the <strong>angle of attack</strong>, the aerofoil shape and the configuration (slats, flaps).</p>
<p>In steady level flight: <strong>L = W</strong> and <strong>T = D</strong>. At constant mass, if the speed decreases, CL and therefore the angle of attack must increase; the minimum speed corresponds to CL max (stall).</p>
<p>Lift comes from the pressure difference between the lower and upper surfaces; the wing deflects air downwards (<strong>downwash</strong>), which by momentum is equivalent to an upward force.</p>
${a350(`<p>Wing area ≈ 443 m². At maximum take-off mass (283 t), the wing loading exceeds 600 kg/m².</p>`)}
${exam(`<ul><li>For the same lift at constant EAS/IAS, the angle of attack does not depend on altitude.</li><li>Mass ×2 → speed at constant angle of attack ×√2.</li></ul>`)}`,
        },
        {
          id: "profil",
          title: "Aerofoil, angle of attack and pressure distribution",
          parts: ["wing-*", "slat-*", "flap-*"],
          view: "wingRear",
          keywords: "chord camber thickness angle of attack pitch attitude centre of pressure aerodynamic centre leading edge",
          html: `<ul><li><strong>Chord</strong>: line from leading edge to trailing edge. <strong>Camber</strong>: offset of the mean line from the chord. <strong>Thickness/chord ratio</strong>: maximum thickness / chord.</li><li><strong>Angle of attack</strong> (α): angle between the chord and the relative airflow; ≠ <strong>pitch attitude</strong> (angle with the horizon); attitude = angle of attack + flight path angle.</li><li><strong>Centre of pressure</strong>: point where the resultant acts; it moves forward as the angle of attack increases (cambered aerofoil).</li><li><strong>Aerodynamic centre</strong> (≈ 25 % chord in subsonic flow): point where the pitching moment does not vary with the angle of attack.</li></ul>
<p>On the upper surface, suction is greatest near the leading edge; it provides about two thirds of the lift.</p>
${a350(`<p>Supercritical aerofoils: a flattened upper surface that delays and weakens the shock wave in cruise at Mach 0.85; aft camber ("aft loading").</p>`)}`,
        },
        {
          id: "couche-limite",
          title: "Boundary layer",
          parts: ["wing-*"],
          view: "wing",
          keywords: "laminar turbulent transition separation Reynolds pressure gradient",
          html: `<p>A thin layer in which the velocity rises from 0 (in contact with the surface) to the speed of the outer flow.</p>
<ul><li><strong>Laminar</strong>: low friction, but little energy near the surface, separates easily.</li><li><strong>Turbulent</strong>: higher friction, but more energy, better resists an <strong>adverse pressure gradient</strong> (pressure rising towards the trailing edge).</li><li><strong>Separation</strong> of the boundary layer at high angle of attack causes the stall.</li></ul>
<p>Means of control: slots (slats, slotted flaps) and vortex generators that bring energy back to the surface.</p>
${f("Re = ρ·V·L / μ")}`,
        },
      ],
    },
    {
      id: "trainee",
      title: "Drag",
      topics: [
        {
          id: "parasite",
          title: "Profile (parasite) drag",
          parts: ["fuselage", "engine-*", "main-gear-*", "nose-gear"],
          overlays: ["forces"],
          view: "front",
          anim: { gear: 1 },
          controls: ["gear"],
          keywords: "skin friction form interference ∝ V²",
          html: `<p>The sum of <strong>skin friction</strong> drag (boundary layer), <strong>form</strong> drag (wake, pressure) and <strong>interference</strong> drag (wing/fuselage junctions, pylons). It grows as <strong>V²</strong>.</p>
${f("D = ½·ρ·V²·S·CD")}
<p>Gear down, flaps out, speed brakes: parasite drag rises sharply. Fairings (wing-to-body fairing, flap track fairings) reduce interference drag.</p>`,
        },
        {
          id: "induite",
          title: "Induced drag and wingtip vortices",
          parts: ["wing-*"],
          overlays: ["vortex"],
          view: "wake",
          keywords: "wingtip vortex aspect ratio winglet downwash wake turbulence ground effect",
          html: `<p>Air flows round the wingtip from the lower surface (overpressure) to the upper surface (suction): <strong>wingtip vortices</strong> form, with a downward deflection (<strong>downwash</strong>) that tilts the local lift backwards. The rearward component is induced drag.</p>
${f("CDi = CL² / (π·A·e)")}
<ul><li>It is greatest at <strong>low speed</strong> (high CL) and varies as 1/V².</li><li>It decreases with the <strong>aspect ratio</strong> A = b²/S and thanks to <strong>winglets</strong>.</li><li>Mass ↑ → CL ↑ → induced drag ↑.</li><li><strong>Ground effect</strong> (within one wingspan of the ground): weaker vortices, induced drag ↓, the aircraft "floats".</li></ul>
${exam(`<p>Strongest wake turbulence: <strong>heavy, slow, clean</strong> aircraft (high CL, no flaps). The A350 is classed "Heavy" (category B in RECAT-EU).</p>`)}`,
        },
        {
          id: "polaire",
          title: "Drag polar, lift/drag ratio and characteristic speeds",
          parts: ["wing-*"],
          overlays: ["forces"],
          view: "side",
          keywords: "maximum L/D Vmd Vmp drag polar endurance range speed",
          html: `<p>Total drag = parasite (∝ V²) + induced (∝ 1/V²). It is lowest when the two are equal: <strong>Vmd</strong> (minimum drag speed), which gives the <strong>maximum lift/drag ratio</strong> L/D max.</p>
<ul><li><strong>Lift/drag ratio</strong> = L/D = CL/CD; in a glide, distance = height × L/D.</li><li>Below Vmd: the back of the drag curve, speed instability (a loss of speed increases drag).</li><li><strong>Vmp</strong> (minimum power) &lt; Vmd: maximum endurance of a propeller aircraft. For a jet, maximum endurance is near Vmd and maximum range near 1.32 Vmd.</li></ul>
${exam(`<p>The maximum L/D does not depend on mass (only the speed at which it is obtained changes, ∝ √mass). In a glide with a headwind: ground distance ↓.</p>`)}`,
        },
      ],
    },
    {
      id: "decrochage",
      title: "Stall and high-lift devices",
      topics: [
        {
          id: "decrochage",
          title: "Stall",
          parts: ["wing-*"],
          components: ["aoa"],
          view: "wing",
          keywords: "critical angle of attack CLmax Vs load factor CG stick shaker buffet sweep wingtip",
          html: `<p>The stall occurs at the <strong>critical angle of attack</strong>, whatever the speed: the boundary layer separates, CL drops and drag increases.</p>
${f("Vs = √( 2·W / (ρ·S·CLmax) )  ;  Vs in a turn = Vs · √n")}
<ul><li><strong>Mass ↑</strong> → Vs ↑ (√W). <strong>Load factor</strong> ↑ → Vs ↑ (√n): at 60° of bank, n = 2, Vs × 1.41.</li><li><strong>Forward CG</strong> → tail downforce ↑ → required lift ↑ → Vs ↑.</li><li>Slats and flaps → CLmax ↑ → Vs ↓. Ice on the leading edge → CLmax ↓ and critical angle of attack ↓.</li><li><strong>Swept</strong> wing: tends to stall at the tips first → loss of aileron effectiveness and pitch-up (the centre of pressure moves forward). Remedies: washout (twist), slats, wing fences, vortex generators.</li></ul>
<h2>Warnings</h2><p>Aerodynamic buffet, stall warning, stick shaker; on Airbus aircraft in normal law, the angle-of-attack protections prevent reaching the stalling angle.</p>
${exam(`<p>Recovery: <strong>reduce the angle of attack</strong> (nose down) first, then wings level, then thrust as required. Never try to hold altitude at the expense of angle of attack.</p>`)}`,
        },
        {
          id: "hypersustentation",
          title: "Effects of slats and flaps",
          parts: ["slat-*", "droop-nose-*", "flap-*"],
          view: "wingRear",
          anim: { slats: 1, flaps: 1 },
          controls: ["flaps"],
          keywords: "CLmax stalling angle nose-down moment CL alpha curve",
          html: `<div class="tw"><table><thead><tr><th></th><th>Flaps (trailing edge)</th><th>Slats (leading edge)</th></tr></thead><tbody>
<tr><td>CL max</td><td>↑</td><td>↑</td></tr><tr><td>Stalling angle of attack</td><td>↓</td><td>↑</td></tr><tr><td>CL at a given angle of attack</td><td>↑ (curve shifted up)</td><td>≈ unchanged (curve extended)</td></tr><tr><td>Drag</td><td>↑ (high at large deflections)</td><td>↑</td></tr><tr><td>Pitching moment</td><td>Nose-down</td><td>Small</td></tr></tbody></table></div>
<p>For take-off: moderate deflection (good CL max, limited drag for the climb). For landing: maximum deflection (lowest speed, drag useful for the descent path). Extending flaps at constant speed gives a lower pitch attitude (better view).</p>
${a350(`<p>Configurations 1, 1+F, 2, 3, FULL. The droop nose and slats move down, the drop-hinge flaps move aft and down; the inboard ailerons droop with them.</p>`)}`,
        },
      ],
    },
    {
      id: "stabilite",
      title: "Stability and control",
      topics: [
        {
          id: "longitudinale",
          title: "Longitudinal stability and CG",
          parts: ["ths-*", "elevator-*"],
          overlays: ["forces"],
          view: "side",
          keywords: "aerodynamic centre centre of gravity static margin neutral point tail downforce forward aft CG",
          html: `<p>An aircraft is stable in pitch if, after a disturbance, it returns towards its trimmed angle of attack. Condition: the <strong>centre of gravity ahead of the neutral point</strong> (aerodynamic centre of the whole aircraft). The distance between the two is the <strong>static margin</strong>.</p>
<div class="tw"><table><thead><tr><th>CG</th><th>Forward</th><th>Aft</th></tr></thead><tbody>
<tr><td>Stability</td><td>↑</td><td>↓ (zero at the neutral point)</td></tr><tr><td>Elevator force / deflection</td><td>↑ (rotation and flare harder)</td><td>↓ (risk of over-controlling)</td></tr><tr><td>Tail downforce</td><td>↑</td><td>↓</td></tr><tr><td>Vs and fuel burn</td><td>↑</td><td>↓</td></tr></tbody></table></div>
<p>Forward limit: elevator authority (flare, rotation). Aft limit: minimum stability and control effectiveness.</p>
${exam(`<p>An aft CG improves performance (less trim drag) but reduces stability.</p>`)}`,
        },
        {
          id: "laterale",
          title: "Lateral and directional stability",
          parts: ["fin", "rudder", "wing-*"],
          view: "front",
          keywords: "dihedral sweep low high wing fin Dutch roll spiral",
          html: `<ul><li><strong>Directional stability</strong> (yaw): the fin acts like the tail of a weathervane.</li><li><strong>Lateral stability</strong> (roll): in a sideslip, the into-wind wing gains lift and rolls the aircraft back. Factors: <strong>dihedral</strong>, <strong>sweep</strong>, high wing (keel effect). Opposite factor: low wing.</li></ul>
<h2>Couplings</h2><ul><li><strong>Dutch roll</strong>: lateral stability too strong relative to directional stability; yaw-roll oscillation (yaw damper).</li><li><strong>Spiral instability</strong>: directional stability too strong relative to lateral stability; the aircraft slowly enters a spiral dive.</li></ul>`,
        },
        {
          id: "commandes",
          title: "Control surfaces, trim and balance",
          parts: ["aileron-*", "elevator-*", "rudder", "ths-*"],
          view: "overview",
          loop: "primaries",
          keywords: "aerodynamic balance mass balance tab trim hinge moment",
          html: `<p>A deflected control surface changes the local camber of the surface. The control force depends on the <strong>hinge moment</strong>.</p>
<ul><li><strong>Aerodynamic balance</strong>: part of the surface ahead of the hinge (inset hinge, horn balance), servo tabs.</li><li><strong>Mass balance</strong>: the surface's centre of gravity brought onto the hinge line to prevent flutter.</li><li><strong>Trim</strong>: a trim tab (light aircraft) or a trimmable horizontal stabiliser (airliners).</li></ul>
<p>With irreversible powered controls (and all the more with fly-by-wire), no aerodynamic force is fed back to the stick: the feel is artificial (springs, or control laws).</p>`,
        },
      ],
    },
    {
      id: "grande-vitesse",
      title: "High-speed flight",
      topics: [
        {
          id: "mach",
          title: "Mach, shock wave and critical Mach",
          parts: ["wing-*"],
          view: "top",
          keywords: "Mach number speed of sound Mcrit shock wave buffet MMO",
          html: `${f("M = TAS / a   ;   a = 38.94·√T (kt, T in K)")}
<p>The speed of sound depends only on <strong>temperature</strong>; it decreases with altitude up to the tropopause.</p>
<ul><li><strong>Critical Mach</strong>: the flight Mach number at which the flow locally reaches Mach 1 on the upper surface.</li><li>Beyond it a <strong>shock wave</strong> forms: behind it pressure rises abruptly, the boundary layer may separate (high-speed <strong>buffet</strong>) and drag rises sharply (wave drag).</li><li>The centre of pressure moves aft: a nose-down tendency (<strong>Mach tuck</strong>), compensated automatically (Mach trim).</li></ul>
${exam(`<p>At constant Mach in a climb, TAS decreases (temperature ↓) up to the tropopause, then stays constant.</p>`)}`,
        },
        {
          id: "fleche",
          title: "Swept wing and supercritical aerofoil",
          parts: ["wing-*"],
          view: "top",
          keywords: "sweep critical Mach tip stall supercritical",
          html: `<p>Only the velocity component <strong>normal to the leading edge</strong> (V·cos Λ) sets the transonic behaviour: sweep <strong>raises the critical Mach</strong>.</p>
<p>Drawbacks: lower CL max, shallower CL(α) slope, spanwise flow towards the tip that thickens the boundary layer and promotes <strong>tip stall</strong>, Dutch roll.</p>
<p>The <strong>supercritical aerofoil</strong> (flat upper surface, aft camber) delays the onset and reduces the strength of the shock: less sweep or more thickness can be kept (lighter structure, more fuel).</p>
${a350(`<p>Typical cruise Mach 0.85; MMO 0.89.</p>`)}`,
        },
        {
          id: "coffin",
          title: "Flight envelope and coffin corner",
          parts: ["wing-*"],
          view: "overview",
          keywords: "low-speed buffet high-speed buffet aerodynamic ceiling VMO MMO 1.3 g margin",
          html: `<p>With altitude, the stall speed (in TAS) and low-speed buffet increase, while the high-speed buffet Mach is reached sooner: the two limits meet at the <strong>aerodynamic ceiling</strong> (coffin corner).</p>
<p>A buffet margin corresponding to a load factor of <strong>1.3 g</strong> (about 40° of bank) is kept when choosing the maximum cruise level.</p>
<p>Speed limits: <strong>VMO</strong> (dynamic pressure, structure) at low altitude, <strong>MMO</strong> (compressibility effects) at high altitude; the changeover occurs at the VMO/MMO crossover altitude.</p>`,
        },
      ],
    },
    {
      id: "mecanique",
      title: "Flight mechanics",
      topics: [
        {
          id: "virage",
          title: "Turns and load factor",
          parts: ["aileron-*", "spoiler-*"],
          overlays: ["forces"],
          view: "front",
          loop: "roll",
          keywords: "bank angle load factor radius rate of turn standard rate",
          html: `${f("n = 1 / cos φ    ;    R = V² / (g·tan φ)    ;    ω = g·tan φ / V")}
<ul><li>30° → n = 1.15; 45° → 1.41; 60° → 2.</li><li>Radius ∝ V²: at constant bank, doubling the speed quadruples the radius.</li><li>Standard rate (rate one): 3°/s, i.e. 360° in 2 min; bank ≈ TAS/10 + 7 (kt, °).</li></ul>
<p>In a turn, the tilted lift must balance the weight (vertical component) and provide the centripetal force (horizontal component): the angle of attack, and therefore drag, must increase, and the stall speed grows as √n.</p>`,
        },
        {
          id: "montee-descente",
          title: "Climb, descent and glide",
          parts: ["engine-*"],
          overlays: ["forces"],
          view: "side",
          keywords: "gradient excess thrust rate of climb Vx Vy glide lift/drag",
          html: `${f("sin γ = (T − D) / W      rate of climb = V·(T − D) / W")}
<ul><li>Maximum <strong>gradient</strong>: maximum excess thrust (Vx). Maximum <strong>rate</strong>: maximum excess power (Vy &gt; Vx).</li><li>Mass ↑, altitude ↑, temperature ↑: gradient and rate ↓.</li><li>Engine failure on a twin: thrust is halved but drag increases (asymmetry, rudder deflection); excess thrust drops by far more than 50 %.</li><li>Glide: gradient = 1/(L/D); best distance at the maximum L/D speed (higher if the aircraft is heavier, but the same distance in still air).</li></ul>`,
        },
        {
          id: "panne-moteur",
          title: "Engine failure and minimum control speeds",
          parts: ["engine-*", "rudder", "fin"],
          view: "top",
          controls: ["rudder"],
          keywords: "VMCG VMCA asymmetry sideslip 5 degrees bank critical engine",
          html: `<p>A failed engine creates a <strong>yawing moment</strong> (asymmetric thrust + drag of the stopped engine), countered by the rudder. Rudder effectiveness depends on speed:</p>
<ul><li><strong>VMCG</strong>: minimum control speed on the ground, using rudder only (no nosewheel steering), lateral deviation ≤ 30 ft.</li><li><strong>VMCA</strong>: in flight, with at most <strong>5°</strong> of bank towards the live engine.</li></ul>
<p>Factors that raise VMC: high thrust (low temperature and altitude), aft CG (shorter fin moment arm), low mass (for VMCA, less help from the bank).</p>
${exam(`<p>V1 ≥ VMCG; VR ≥ 1.05 VMCA; V2 ≥ 1.1 VMCA.</p>`)}`,
        },
      ],
    },
  ],
};
