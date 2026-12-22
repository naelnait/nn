// 081 — Principles of flight (aeroplane)
import { exam, a350, f, q, quiz, flow } from "../_h.js";
export default {
  code: "081", id: "pof", name: "Principles of Flight",
  chapters: [
    { id: "portance", title: "Airflow and lift", topics: [
      { id: "bernoulli", title: "Dynamic pressure and Bernoulli's theorem", parts: ["wing-*"], components: ["pitot", "static"], view: "wing",
        keywords: "static dynamic total pressure continuity density incompressible Venturi tube streamline",
        html: `<p>For a steady, frictionless, incompressible subsonic flow (in practice below about Mach 0.3–0.4), energy is conserved along a streamline:</p>
${f("p + ½·ρ·V² = constant = total pressure")}
<ul><li><strong>½ρV²</strong> is the <strong>dynamic pressure</strong> q. Where the flow accelerates (constriction, upper surface), static pressure falls; where it slows (stagnation point at the leading edge), it rises to total pressure.</li>
<li>The <strong>continuity equation</strong> ρ·S·V = constant links cross-section and speed: in a Venturi tube, speed is highest and pressure lowest at the throat.</li>
<li>Density: ρ = P / (R·T). It decreases with altitude and with temperature. ρ0 = 1.225 kg/m³ at ISA sea level.</li></ul>
<p>Application: the Pitot probe measures total pressure, the static port static pressure; their difference is q, which gives indicated airspeed. All aerodynamic forces are proportional to q.</p>
${exam(`<ul><li>q = ½ρV²; doubling V quadruples q.</li><li>Acceleration → static pressure ↓; stagnation point → total pressure.</li><li>ρ0 = 1.225 kg/m³.</li></ul>`)}
${quiz(
  q("Speed doubles. How does dynamic pressure change?", "It is multiplied by 4."),
  q("In a Venturi, what happens to speed and static pressure at the throat?", "Speed is highest, static pressure lowest."),
)}` },
      { id: "portance", title: "The lift equation", parts: ["wing-*"], overlays: ["forces"], view: "overview",
        keywords: "CL lift coefficient wing area angle of attack equilibrium straight and level wing loading CL alpha curve downwash speed at constant angle of attack",
        html: `${f("L = ½·ρ·V²·S·CL   ·   level flight: L = W, T = D")}
<ul><li>Lift depends on density, the square of true airspeed (or EAS: ½ρ0·EAS²), wing area and the <strong>lift coefficient</strong> CL, a function of <strong>angle of attack</strong>, aerofoil shape and configuration.</li>
<li><strong>CL(α) curve</strong>: almost linear, then bends over to CL max at the critical angle of attack. A positively cambered aerofoil already lifts at zero angle of attack (negative zero-lift angle); a symmetrical aerofoil gives no lift at zero angle of attack.</li>
<li>At constant mass, if speed decreases, CL and therefore angle of attack must increase; the minimum speed corresponds to CL max (stall).</li>
<li>At constant EAS (≈ IAS), angle of attack does not depend on altitude.</li>
<li>Lift comes from the pressure difference between lower and upper surfaces; the wing deflects air downwards (<strong>downwash</strong>), which is equivalent to an upward force.</li></ul>
${f("V2 / V1 = √(W2 / W1)   at constant angle of attack   ·   wing loading = W / S")}
${a350(`<p>Wing area ≈ 443 m², span ≈ 64.75 m. At maximum take-off mass (283 t), wing loading exceeds 600 kg/m².</p>`)}
${exam(`<ul><li>At constant angle of attack, V ∝ √mass: mass +21 % → V +10 %.</li><li>At constant IAS, angle of attack does not change with altitude.</li></ul>`)}
${quiz(
  q("An aircraft flies at 250 kt at 60 t. At the same angle of attack and 48 t, what speed?", "250 × √(48/60) = 250 × 0.894 ≈ 224 kt."),
  q("Does a symmetrical aerofoil produce lift at zero angle of attack?", "No; a positive angle of attack is needed."),
)}` },
      { id: "profil", title: "Aerofoil, wing and pressure distribution", parts: ["wing-*", "slat-*", "flap-*"], view: "wingRear",
        keywords: "chord camber thickness angle of attack pitch attitude angle of incidence centre of pressure aerodynamic centre leading edge aspect ratio taper mean aerodynamic chord washout pitching moment",
        html: `<h2>Aerofoil</h2>
<ul><li><strong>Chord</strong>: line from leading edge to trailing edge. <strong>Camber</strong>: maximum distance of the mean line from the chord. <strong>Thickness ratio</strong>: maximum thickness / chord.</li>
<li><strong>Angle of attack</strong> (α): angle between chord and relative airflow; different from <strong>pitch attitude</strong> (angle of the longitudinal axis to the horizon): attitude = angle of attack + flight path angle (ignoring rigging). The <strong>angle of incidence</strong> is the fixed angle between wing chord and longitudinal axis.</li>
<li><strong>Centre of pressure</strong> (CP): point where the resultant acts; on a cambered aerofoil it <strong>moves forward</strong> as angle of attack increases (up to the stall).</li>
<li><strong>Aerodynamic centre</strong> (≈ 25 % chord in subsonic flow): point where the pitching moment does not vary with angle of attack. For a positively cambered aerofoil this moment is <strong>nose-down</strong>; it is zero for a symmetrical aerofoil (CP fixed at the aerodynamic centre).</li>
<li>On the upper surface, suction is greatest near the leading edge; the upper surface provides about two thirds of the lift. The stagnation point moves back under the lower surface as angle of attack increases.</li></ul>
<h2>Wing</h2>
<ul><li><strong>Aspect ratio</strong> A = b² / S (span² / area); <strong>taper ratio</strong> = tip chord / root chord; <strong>mean aerodynamic chord</strong> (MAC): chord of the equivalent rectangular wing, reference for CG position (% MAC).</li>
<li><strong>Washout</strong>: lower angle of incidence at the tip so that the root stalls first and the ailerons stay effective.</li>
<li>Three-dimensional flow: from lower to upper surface around the tips, hence spanwise flow (towards the tip below the wing, towards the root above) and tip vortices.</li></ul>
${a350(`<p>Supercritical aerofoils: flattened upper surface that delays and weakens the shock wave in cruise at Mach 0.85; rear camber ("aft loading"). Aspect ratio ≈ 9.5, curved wing tips.</p>`)}
${exam(`<ul><li>Cambered aerofoil: CP moves forward as α ↑; aerodynamic centre fixed at ≈ 25 %.</li><li>Attitude = angle of attack + path angle.</li><li>A = b²/S.</li></ul>`)}
${quiz(
  q("Climb at a 4° path angle, angle of attack 6°. Pitch attitude (zero incidence)?", "10°."),
  q("Span 60 m, area 400 m². Aspect ratio?", "3,600 / 400 = 9."),
)}` },
      { id: "couche-limite", title: "Boundary layer", parts: ["wing-*"], view: "wing",
        keywords: "laminar turbulent transition separation Reynolds adverse pressure gradient skin friction vortex generators slot",
        html: `<p>A thin layer in which speed goes from 0 (at the surface) to the speed of the outer flow.</p>
<div class="tw"><table><thead><tr><th></th><th>Laminar</th><th>Turbulent</th></tr></thead><tbody>
<tr><td>Thickness</td><td>Thin</td><td>Thicker</td></tr>
<tr><td>Skin friction</td><td>Low</td><td>Higher</td></tr>
<tr><td>Kinetic energy near the surface</td><td>Low: separates easily</td><td>High: resists the adverse pressure gradient</td></tr></tbody></table></div>
<ul><li>The boundary layer starts laminar at the leading edge, then passes the <strong>transition point</strong> to turbulent; transition moves forward as speed, roughness or Reynolds number increase.</li>
<li>Behind the point of maximum suction, pressure rises towards the trailing edge (<strong>adverse gradient</strong>); if the boundary layer lacks energy, flow reverses near the surface: this is <strong>separation</strong>, which causes the stall at high angle of attack.</li>
<li>Means of control: slots (slats, slotted flaps), <strong>vortex generators</strong> that bring energetic air down to the surface, clean surfaces (contamination and ice cause earlier separation).</li></ul>
${f("Re = ρ·V·L / μ")}
${exam(`<ul><li>Turbulent: more friction, but better resistance to separation.</li><li>Separation: adverse pressure gradient + lack of energy.</li></ul>`)}
${quiz(
  q("Why do vortex generators delay separation?", "They mix fast outer air into the boundary layer and restore its kinetic energy."),
)}` },
    ] },
    { id: "trainee", title: "Drag", topics: [
      { id: "parasite", title: "Parasite drag: overview", parts: ["fuselage", "engine-*", "main-gear-*", "nose-gear"], overlays: ["forces"], view: "front", anim: { gear: 1 }, controls: ["gear"],
        keywords: "skin friction form pressure interference ∝ V² fairing fillet gear speedbrakes contamination",
        html: `${f("D = ½·ρ·V²·S·CD")}
<ul><li><a href="#/pof/trainee/frottement"><strong>Skin friction</strong></a>: caused by the boundary layer; grows with the wetted area and roughness (dirt, ice, damaged paint).</li>
<li><a href="#/pof/trainee/forme"><strong>Form</strong></a> (pressure): caused by the wake and flow separation; reduced by streamlined shapes.</li>
<li><a href="#/pof/trainee/interference"><strong>Interference</strong></a>: at junctions (wing/fuselage, pylons, tail surfaces); reduced by fairings (karman) and fillets.</li>
<li>Parasite drag grows with <strong>V²</strong> (at EAS); it dominates at high speed.</li>
<li>Gear down, flaps, speed brakes: large increase. Flap-track and gear fairings reduce drag.</li></ul>
<p>The other kinds of drag have their own topics: <a href="#/pof/trainee/induite">induced drag</a> (due to lift) and <a href="#/pof/trainee/onde">wave drag</a> (compressibility, above the critical Mach number). Each topic shows the airflow in 3D on the aircraft and in an animation.</p>
${exam(`<p>Parasite drag ∝ V²; induced drag ∝ 1/V². At twice the speed: parasite ×4, induced ÷4.</p>`)}
<h2>Worked example</h2><p>At the best lift/drag speed, parasite and induced drag are <strong>equal</strong>: 50 + 50. Accelerate by 20 %:</p><ul><li>parasite: 50 × 1.2² = <strong>72</strong>;</li><li>induced: 50 / 1.2² = <strong>34.7</strong>;</li><li>total: 106.7, only <strong>+7 %</strong> drag for +20 % speed. This is why aircraft cruise faster than the best lift/drag speed.</li></ul><h2>Where does an airliner's drag come from?</h2><div class="tw"><table><thead><tr><th>Origin</th><th>Share in cruise (order of magnitude)</th><th>Lever</th></tr></thead><tbody><tr><td>Friction</td><td>≈ half</td><td>Less wetted area, smooth surface, laminar flow</td></tr><tr><td>Induced</td><td>≈ more than a third</td><td>Aspect ratio, wing tips</td></tr><tr><td>Form, interference, wave, other</td><td>The rest</td><td>Fairings, sweep, supercritical aerofoils</td></tr></tbody></table></div><p>Effect of shape: for the same frontal area, a flat plate facing the wind has a CD of about 1.1 to 1.3, a cylinder ≈ 1, a well-streamlined body less than 0.1. The wake matters far more than the frontal area.</p>
${quiz(
  q("What are the three components of parasite drag?", "Skin friction, form (pressure) and interference."),
  q("At Vmd drag is 100. What is it at 1.5 Vmd?", "Parasite 50 × 2.25 = 112.5; induced 50 / 2.25 = 22.2; total ≈ 135."),
)}` },
      { id: "frottement", title: "Skin-friction drag", parts: ["fuselage", "wing-*"], overlays: ["flow-friction"], view: "skin",
        keywords: "skin friction boundary layer laminar turbulent transition viscosity no-slip Reynolds number wetted area roughness laminar aerofoil ice insects shear",
        html: `<p>Air is viscous: at the wall its speed is zero (<strong>no-slip condition</strong>), then it rises to the speed of the outer flow across a thin <strong>boundary layer</strong>. The shearing of the air in that layer exerts a rearward tangential force on the wall: skin-friction drag.</p>
${f("τ = μ · (du/dy) at the wall   ·   Re = ρ·V·L / μ")}
<h2>Laminar and turbulent boundary layer</h2>
<ul><li><strong>Laminar</strong>: parallel streamlines, thin layer, low velocity gradient at the wall, hence <strong>low friction</strong>; but little energy near the wall: it <strong>separates easily</strong> in an adverse pressure gradient.</li>
<li><strong>Turbulent</strong>: mixing, thicker layer, 'fuller' velocity profile; steeper gradient at the wall, hence <strong>several times more friction</strong> (about 3 to 6 times at the same Reynolds number), but it <strong>resists separation better</strong>.</li>
<li><strong>Transition</strong> comes earlier with a higher Reynolds number, a rough surface, an adverse pressure gradient (rising pressure) or a disturbed flow (vibration, noise, sweep).</li></ul>
<h2>Factors</h2>
<ul><li><strong>Wetted area</strong>: every surface washed by the air counts; an airliner has several times its wing area.</li>
<li><strong>Surface condition</strong>: ice, dirt, insects, protruding rivets and damaged paint bring transition forward and thicken the boundary layer.</li>
<li><strong>Speed</strong>: like all parasite drag it grows with V²; the coefficient C<sub>f</sub> decreases only slowly as Re rises.</li>
<li>In cruise, skin friction is about half of an airliner's total drag.</li></ul>
<p>A <strong>laminar aerofoil</strong> moves the maximum thickness aft to keep a favourable pressure gradient longer and delay transition; it is very sensitive to leading-edge contamination.</p>
${flow("friction")}
${exam(`<ul><li>Laminar boundary layer: low friction, separates easily. Turbulent: high friction, resists separation.</li><li>Roughness, high Re, adverse gradient: earlier transition.</li><li>Skin friction ∝ wetted area and V².</li></ul>`)}
${quiz(
  q("Why does a turbulent boundary layer produce more friction than a laminar one?", "Its velocity profile is 'fuller': the velocity gradient at the wall, and so the shear, is higher."),
  q("What advantage does the turbulent boundary layer have nonetheless?", "With more energy near the wall, it withstands an adverse pressure gradient better and separates later."),
  q("What is the effect of ice on skin-friction drag?", "Roughness brings transition forward and thickens the boundary layer: friction increases (and maximum lift decreases)."),
)}` },
      { id: "forme", title: "Form (pressure) drag", parts: ["main-gear-*", "nose-gear"], overlays: ["flow-form"], view: "gear", anim: { gear: 1 }, controls: ["gear"],
        keywords: "form drag pressure drag separation wake frontal area streamlined bluff body separation point adverse gradient Karman vortex street gear down fairing base drag",
        html: `<p>Around a body, pressure is high where the air is slowed down (stagnation point at the front) and low where it accelerates. If the flow stayed attached to the rear, pressure would recover there and almost balance the front. But where pressure rises (<strong>adverse gradient</strong>) the boundary layer loses its energy and <strong>separates</strong>: a turbulent <strong>wake</strong> forms behind the body, where pressure stays low. The difference between the front pressure and the wake pressure pushes the body rearwards: this is form drag.</p>
${f("D_form ∝ ½·ρ·V²·S_frontal·CD_form")}
<h2>Effect of shape</h2>
<div class="tw"><table><thead><tr><th>Body (same frontal area, 2D)</th><th>Approximate CD</th></tr></thead><tbody>
<tr><td>Flat plate facing the flow</td><td>2.0</td></tr>
<tr><td>Cylinder</td><td>1.2</td></tr>
<tr><td>Streamlined body</td><td>≈ 0.1</td></tr></tbody></table></div>
<ul><li>The later the separation, the narrower the wake and the lower the form drag. A body tapered at the rear lets pressure recover gradually.</li>
<li>A body that is too slender gains little form drag but adds wetted area (friction): there is an optimum fineness ratio.</li>
<li>A turbulent boundary layer separates later: on a bluff body, triggering transition can reduce form drag (vortex generators, golf ball).</li>
<li>A separated wake is unstable: it sheds vortices alternately (<strong>Kármán vortex street</strong>), a source of vibration and noise (antennas, masts, cables).</li></ul>
<h2>On the aircraft</h2>
<ul><li>Gear down, doors open, fully extended flaps and speed brakes are poorly streamlined bodies: they greatly increase form drag. The gear is also used to slow the aircraft in descent or on approach.</li>
<li>Flap-track and gear fairings, the tail cone and the APU exhaust are shaped to delay separation.</li></ul>
${flow("form")}
${exam(`<ul><li>Form drag: front/rear pressure difference due to separation and the wake.</li><li>For the same frontal area: flat plate ≫ cylinder ≫ streamlined body.</li><li>Adverse pressure gradient → separation.</li></ul>`)}
${quiz(
  q("Why does pressure not recover behind a cylinder in real flow?", "The boundary layer separates in the adverse gradient; the separated wake keeps a low pressure."),
  q("Which item adds the most form drag on approach?", "The extended landing gear (with its doors), then fully extended flaps and speed brakes."),
)}` },
      { id: "interference", title: "Interference drag", parts: ["belly-fairing", "fuselage", "wing-*"], overlays: ["flow-interference"], view: "root",
        keywords: "interference junction wing root karman fairing fillet horseshoe vortex corner separation pylon nacelle tail area rule",
        html: `<p>The drag of a complete aircraft is greater than the sum of the drags of its parts measured separately. The excess is <strong>interference drag</strong>: at junctions, the flows round two bodies disturb each other.</p>
<ul><li>Both surfaces accelerate the air in the corner they form; further aft, pressure has to rise more steeply: the <strong>adverse gradient</strong> is reinforced.</li>
<li>The <strong>boundary layers</strong> of the two surfaces merge and thicken in the corner: towards the trailing edge they <strong>separate</strong> (corner separation).</li>
<li>The fuselage boundary layer, slowed down ahead of the leading edge, rolls up into a <strong>horseshoe vortex</strong> that wraps round the root and trails along the upper and lower surfaces.</li></ul>
<h2>Where and how to reduce it</h2>
<ul><li><strong>Wing-fuselage</strong> junctions (the main one), <strong>pylon-wing-nacelle</strong>, <strong>tail-fuselage</strong>, struts and antennas.</li>
<li><strong>Fairings</strong> (karman) and <strong>fillets</strong>: a gradual blend from one surface to the other avoids sharp corners and corner separation.</li>
<li>Placement: engines on pylons ahead of and below the wing, horizontal tail out of the wake, junction angles close to 90°.</li>
<li>At transonic speed, the distribution of cross-sections along the aircraft (<strong>area rule</strong>) also limits compressibility interference.</li></ul>
${flow("interference")}
${exam(`<ul><li>D(aircraft) &gt; Σ D(parts): the difference is interference drag.</li><li>It arises at junctions; it is reduced by fairings and fillets (karman).</li></ul>`)}
${quiz(
  q("What is the fairing that blends the wing into the fuselage called, and what does it reduce?", "The karman; it reduces interference drag by removing the sharp corner and the corner separation."),
  q("Why does the flow separate in the wing-fuselage corner near the trailing edge?", "The boundary layers of the two surfaces merge and thicken there, and the adverse pressure gradient is reinforced."),
)}` },
      { id: "induite", title: "Induced drag, vortices and ground effect", parts: ["wing-*"], overlays: ["vortex"], view: "wake",
        keywords: "wing tip vortex aspect ratio winglet downwash induced angle of attack elliptical distribution Oswald factor wake turbulence ground effect",
        html: `<p>Air flows round the wing tip from the lower surface (high pressure) to the upper surface (low pressure): <strong>tip vortices</strong> form and a <strong>downwash</strong> reduces the effective angle of attack (induced angle) and tilts the local lift backwards. The rearward component is induced drag.</p>
${f("CDi = CL² / (π·A·e)   ·   Di ∝ W² / (ρ·V²·b²)")}
<ul><li>Greatest at <strong>low speed</strong> (high CL), as 1/V²; it increases with mass (W²) and load factor.</li>
<li>It decreases with <strong>aspect ratio</strong> and an <strong>elliptical lift distribution</strong> (e = 1); winglets and tip tanks reduce the vortices.</li>
<li>For the same lift, a high-aspect-ratio wing has less induced drag (gliders).</li></ul>
${flow("induced")}
<h2>Wake turbulence</h2>
<p>Vortices are strongest behind a <strong>heavy, slow, clean</strong> aircraft (high CL, flaps up). They descend (around 300 to 500 ft/min) and drift with the wind; near the ground they spread sideways and may stay on the runway in a light crosswind.</p>
<h2>Ground effect</h2>
<ul><li>Within about one wingspan of the ground, the ground restricts the vortices and downwash: effective angle of attack ↑, induced drag ↓, CL ↑ for the same attitude; the aircraft "floats" on landing.</li>
<li>Leaving ground effect on take-off, induced drag rises suddenly: with too low a speed, the aircraft may sink.</li></ul>
${exam(`<ul><li>CDi = CL²/(πAe).</li><li>Strongest wake: heavy, slow, clean. A350: "Heavy", category B under RECAT-EU.</li><li>Ground effect: induced drag ↓.</li></ul>`)}
${quiz(
  q("Mass increases by 10 % at constant speed. Effect on induced drag?", "It increases by about 21 % (∝ W²)."),
  q("Why does the aircraft \"float\" when entering ground effect?", "Induced drag decreases and lift increases for the same attitude."),
)}` },
      { id: "onde", title: "Wave drag (compressibility)", parts: ["wing-*"], overlays: ["flow-wave"], view: "wing",
        keywords: "wave drag compressibility shock wave supersonic pocket critical Mach MDD drag divergence sweep supercritical aerofoil thickness ratio area rule buffet shock-induced separation",
        html: `<p>Above the <a href="#/pof/grande-vitesse/mach">critical Mach number</a>, the air locally reaches Mach 1 on the upper surface: a <strong>supersonic pocket</strong> forms and ends in an almost normal <strong>shock wave</strong>. Across the shock the air slows abruptly and loses total pressure: this energy, dissipated as heat, is <strong>wave drag</strong>. The shock also thickens the boundary layer and can make it separate, adding separation drag and buffet.</p>
${f("ΔCD_wave ≈ 20·(M − Mcrit)⁴   (empirical approximation)")}
<ul><li>Zero below the critical Mach number, wave drag grows very fast above it: the <strong>drag-divergence Mach number</strong> (MDD) marks the start of the steep rise (usual criterion: dCD/dM = 0.1, or + 20 drag counts).</li>
<li>The shock moves aft and strengthens as Mach increases; beyond a local Mach number of about 1.3 the boundary layer separates at the foot of the shock.</li>
<li>It increases with <strong>angle of attack</strong> (mass, altitude, load factor), <strong>thickness ratio</strong> and <strong>camber</strong>, which lower the critical Mach number.</li></ul>
<h2>How to delay it</h2>
<ul><li><strong>Sweep</strong>: only the velocity component normal to the leading edge counts, M<sub>n</sub> ≈ M·cos Λ; the wing's critical Mach number rises.</li>
<li><strong>Supercritical aerofoil</strong>: flattened upper surface, the supersonic pocket is long but weak, the shock is weaker and further aft; lift is recovered by aft camber.</li>
<li><strong>Low thickness ratio</strong> and the <strong>area rule</strong> (smooth distribution of cross-sections along the aircraft).</li></ul>
${a350(`<p>Cruise around M 0.85, about 32° of sweep, supercritical sections and a moderate thickness ratio: the aircraft flies just below MDD, where wave drag stays small.</p>`)}
${flow("wave")}
${exam(`<ul><li>Wave drag: above Mcrit, due to the shock (total-pressure loss) and the separation it causes.</li><li>MDD: start of the steep rise in CD.</li><li>Sweep, supercritical sections, low thickness: higher Mcrit and MDD.</li></ul>`)}
${quiz(
  q("Wing swept 30°, M = 0.85. Mach number normal to the leading edge?", "0.85 × cos 30° ≈ 0.74."),
  q("Why does drag increase when the shock makes the boundary layer separate?", "On top of the wave drag of the shock itself, the separated wake adds pressure drag; it is also the origin of high-speed buffet."),
)}` },
      { id: "polaire", title: "Drag polar, lift/drag ratio and characteristic speeds", parts: ["wing-*"], overlays: ["forces"], view: "side",
        keywords: "maximum lift/drag VMD VMP polar L/D tangent speed stability back of the drag curve endurance range 1.32 VMD",
        html: `<p>Total drag = parasite (∝ V²) + induced (∝ 1/V²). It is minimum when the two are equal: <strong>VMD</strong> (minimum drag speed), which gives the <strong>maximum lift/drag ratio</strong> (L/D max).</p>
<ul><li><strong>Polar</strong>: CL against CD; the tangent from the origin touches the curve at the maximum L/D point.</li>
<li><strong>Lift/drag ratio</strong> = L/D = CL/CD; in a glide without wind, distance = height × L/D. It does not depend on mass (only the speed at which it is obtained changes, ∝ √mass).</li>
<li><strong>VMP</strong> (minimum power) ≈ 0.76 VMD.</li>
<li>Above VMD: <strong>speed stability</strong> (a loss of speed reduces drag, the aircraft tends to recover). Below: <strong>back of the drag curve</strong>, speed instability (a loss of speed increases drag); speed must be flown with thrust.</li></ul>
<div class="tw"><table><thead><tr><th></th><th>Jet</th><th>Propeller</th></tr></thead><tbody>
<tr><td>Maximum endurance</td><td>VMD</td><td>VMP</td></tr>
<tr><td>Maximum range</td><td>≈ 1.32 VMD</td><td>VMD</td></tr></tbody></table></div>
<p>Extending flaps or gear increases parasite drag: VMD decreases and maximum L/D falls.</p>
${exam(`<ul><li>VMD: induced drag = parasite, max L/D.</li><li>Max L/D independent of mass.</li><li>Below VMD: speed instability.</li></ul>`)}
${quiz(
  q("L/D 18, height 30,000 ft, no wind. Glide distance?", "30,000 × 18 = 540,000 ft ≈ 89 NM."),
  q("Why must speed be watched closely on a slow final approach?", "Below VMD, a loss of speed increases drag and tends to grow (back of the drag curve)."),
)}` },
    ] },
    { id: "decrochage", title: "Stall and high-lift devices", topics: [
      { id: "decrochage", title: "Stall", parts: ["wing-*"], components: ["aoa"], view: "wing",
        keywords: "critical angle of attack CLmax Vs VS1g VSR load factor CG stick shaker buffet swept wing tip stall washout fences vortex generators ice Mach",
        html: `<p>The stall occurs at the <strong>critical angle of attack</strong>, whatever the speed, attitude or mass: the boundary layer separates, CL falls, drag increases.</p>
${f("Vs = √( 2·W / (ρ·S·CLmax) )   ·   Vs in a turn = Vs · √n   ·   Vs2 = Vs1 · √(W2/W1)")}
<ul><li><strong>Mass ↑</strong> → Vs ↑ (√W). <strong>Load factor</strong> ↑ → Vs ↑ (√n): at 60° bank, n = 2, Vs × 1.41.</li>
<li><strong>Forward CG</strong> → more tail download → more wing lift needed → Vs ↑.</li>
<li>Slats and flaps → CLmax ↑ → Vs ↓. <strong>Ice</strong> or contamination → CLmax ↓ and critical angle ↓: the stall may occur before the warning.</li>
<li>Altitude: Vs in IAS is constant at low altitude; higher up, compressibility reduces CLmax and Vs (IAS) increases. Vs in TAS increases with altitude.</li>
<li>Reference speeds: <strong>VS1g</strong> (1 g stall speed, basis of CS-25 regulatory speeds, written VSR); VSR0 in landing configuration, VSR1 in a given configuration.</li></ul>
<h2>Behaviour by wing type</h2>
<ul><li>Rectangular wing: stalls at the root first (good behaviour, ailerons effective).</li>
<li>Tapered or <strong>swept</strong> wing: tends to stall at the <strong>tip</strong> first (spanwise flow thickens the boundary layer) → loss of aileron effectiveness, wing drop and <strong>pitch-up</strong> (lift at the tip, which is aft, disappears: the CP moves forward). Remedies: washout, outboard slats, fences, vortex generators, stall strips at the root.</li></ul>
<h2>Warnings</h2>
<p>Aerodynamic buffet, stall warning (regulatory margin), stick shaker; stick pusher on aircraft with unacceptable stall characteristics; on fly-by-wire, angle-of-attack protection.</p>
${exam(`<p>Recovery: <strong>reduce the angle of attack</strong> (nose down) first, even at the cost of altitude, then wings level, then thrust as needed, avoiding the pitch-up from under-wing engines.</p>`)}
${quiz(
  q("Vs = 120 kt at 1 g. Vs in a 45° banked turn?", "n = 1.41; Vs = 120 × √1.41 ≈ 143 kt."),
  q("Mass goes from 200 t to 160 t. Initial Vs 130 kt. New Vs?", "130 × √(160/200) ≈ 116 kt."),
  q("Why does a swept wing pitch up at the stall?", "The tips, aft of the CG, stall first: the remaining lift is further forward, the CP moves forward."),
)}` },
      { id: "hypersustentation", title: "Slats, flaps and speedbrakes", parts: ["slat-*", "droop-nose-*", "flap-*"], view: "wingRear", anim: { slats: 1, flaps: 1 }, controls: ["flaps"],
        keywords: "CLmax stalling angle nose-down moment CL alpha curve plain flap slotted Fowler Krueger slat asymmetry spoilers speedbrakes lift dumpers",
        html: `<div class="tw"><table><thead><tr><th></th><th>Flaps (trailing edge)</th><th>Slats (leading edge)</th></tr></thead><tbody>
<tr><td>CL max</td><td>↑</td><td>↑</td></tr>
<tr><td>Stalling angle</td><td>↓</td><td>↑</td></tr>
<tr><td>CL at a given angle of attack</td><td>↑ (curve shifted up)</td><td>≈ unchanged (curve extended)</td></tr>
<tr><td>Drag</td><td>↑ (large at big deflections)</td><td>↑</td></tr>
<tr><td>Pitching moment</td><td>Nose-down (CP moves aft)</td><td>Small</td></tr></tbody></table></div>
<h2>Types</h2>
<ul><li>Flaps: plain (camber), split, <strong>slotted</strong> (the slot energises the boundary layer), <strong>Fowler</strong> (moves aft and down: increases area and camber, the most effective).</li>
<li>Leading edge: <strong>slotted slats</strong>, <strong>Krueger flaps</strong> (panel hinging down from under the leading edge, often inboard), droop nose.</li>
<li>Flap or slat asymmetry: large rolling moment; the systems detect it and freeze the surfaces.</li></ul>
<h2>Use</h2>
<ul><li>Take-off: moderate setting (good CL max, limited drag for the climb). Landing: full setting (minimum speed, drag useful for the approach path).</li>
<li>Extending flaps at constant speed: lower attitude (better view); a pitch change must be trimmed.</li>
<li><strong>Spoilers</strong>: in flight, speedbrakes (more drag and descent rate, less lift) and roll assistance; on the ground, lift dumpers that put weight on the wheels for braking.</li></ul>
${a350(`<p>Configurations 1, 1+F, 2, 3, FULL. The droop nose and slats move down, the drooped-hinge flaps move aft and down; the ailerons droop with them. Seven spoilers per wing.</p>`)}
${exam(`<ul><li>Flaps: αcrit ↓; slats: αcrit ↑; both: CLmax ↑.</li><li>Fowler: area + camber.</li></ul>`)}
${quiz(
  q("Why does extending slats increase the stalling angle?", "The slot re-energises the upper-surface boundary layer, which separates later."),
  q("What does extending flaps in level flight at constant speed do to pitch attitude?", "Attitude decreases (higher CL at a lower angle of attack)."),
)}` },
      { id: "decrochage-special", title: "Deep stall, spin, icing and loss of control", parts: ["ths-*", "elevator-*", "wing-*"], components: ["aoa"], view: "side",
        keywords: "deep stall T-tail stick pusher spin autorotation recovery icing critical angle UPRT pitch 25° 10° bank 45° nose-high nose-low recovery",
        html: `<h2>Deep stall</h2>
<ul><li>On an aircraft with a T-tail and rear engines, at very high angle of attack the separated wake of the wing and nacelles blankets the tail: the elevator loses effectiveness and the aircraft stays locked in the stall, in a stabilised high-angle descent.</li>
<li>Made worse by an <strong>aft CG</strong> and a swept wing (pitch-up at the stall).</li>
<li>Prevention: a <strong>stick pusher</strong> that pitches the nose down before the critical angle.</li></ul>
<h2>Spin</h2>
<ul><li>Asymmetric stall with <strong>autorotation</strong>: the down-going wing has a higher angle of attack, stalls more deeply, loses more lift and has more drag.</li>
<li>Phases: incipient (first turn), developed spin, recovery. Typical recovery: power to idle, ailerons neutral, <strong>full rudder opposite</strong> to the rotation, then stick forward to reduce angle of attack; once rotation stops, smooth pull-out.</li></ul>
<h2>Icing</h2>
<p>Even a thin deposit on the leading edge changes shape and roughness: CLmax and critical angle decrease, drag and mass increase. The stall can occur at an angle of attack below the warning threshold. Tailplane icing can cause a tail stall when flaps are extended (sudden nose-down).</p>
<h2>Upsets</h2>
<ul><li>Usual definition: pitch more than 25° nose up or 10° nose down, bank more than 45°, or inappropriate speed.</li>
<li><strong>Nose high, low speed</strong>: reduce angle of attack (push, reduce thrust from under-wing engines if needed, some bank may help lower the nose), then recover.</li>
<li><strong>Nose low, high bank</strong>: first <strong>roll wings level</strong> (while unloading), reduce thrust, speedbrakes if needed, then pull out within load factor limits.</li>
<li>Always recognise and confirm the situation, disconnect the automation if needed, and use rudder with care (risk of structural overload of the fin).</li></ul>
${exam(`<ul><li>Deep stall: T-tail, aft CG; stick pusher.</li><li>Spin: opposite rudder, then stick forward.</li><li>Nose-low upset: wings level before pulling.</li></ul>`)}
${quiz(
  q("Why is a T-tail aircraft exposed to deep stall?", "At high angle of attack, the wake of the stalled wing and nacelles passes over the tail, which loses effectiveness."),
  q("Aircraft 20° nose down with 90° bank. First action?", "Roll wings level (while unloading), reduce thrust, then pull out."),
)}` },
    ] },
    { id: "stabilite", title: "Stability and control", topics: [
      { id: "longitudinale", title: "Longitudinal stability and CG", parts: ["ths-*", "elevator-*"], overlays: ["forces"], view: "side", flight: "pitch",
        keywords: "aerodynamic centre centre of gravity static margin neutral point manoeuvre point stick force per g tail download forward aft CG short period phugoid dynamic stability",
        html: `<h2>Static stability</h2>
<p>An aircraft is stable in pitch if, after a disturbance, it tends to return to its trimmed angle of attack. Condition: the <strong>centre of gravity ahead of the neutral point</strong> (aerodynamic centre of the whole aircraft). The distance between them is the <strong>static margin</strong>.</p>
<ul><li>Contributions: the <strong>wing</strong> is destabilising if the CG is aft of its aerodynamic centre; the <strong>horizontal tail</strong> is stabilising (its effectiveness is reduced by wing downwash); fuselage and nacelles are generally destabilising.</li>
<li><strong>Manoeuvre point</strong>: aft of the neutral point; <strong>stick force per g</strong> decreases as the CG moves aft and reaches zero at the manoeuvre point. Certification requires a minimum stick force per g (overstress risk).</li></ul>
<div class="tw"><table><thead><tr><th>CG</th><th>Forward</th><th>Aft</th></tr></thead><tbody>
<tr><td>Stability</td><td>↑</td><td>↓ (zero at the neutral point)</td></tr>
<tr><td>Elevator force / deflection</td><td>↑ (rotation and flare harder)</td><td>↓ (risk of over-controlling)</td></tr>
<tr><td>Tail download, trim drag</td><td>↑</td><td>↓</td></tr>
<tr><td>Vs and fuel burn</td><td>↑</td><td>↓</td></tr></tbody></table></div>
<p>Forward limit: elevator authority (rotation, flare). Aft limit: minimum stability, stick force per g, control during go-around.</p>
<h2>Dynamic stability</h2>
<ul><li><strong>Short period</strong>: fast, a few seconds, heavily damped; do not fly "against" it (pilot-induced oscillations).</li>
<li><strong>Phugoid</strong>: long (one to several minutes), exchange of speed and height at almost constant angle of attack, lightly damped; easily corrected by the pilot or automation.</li></ul>
${exam(`<ul><li>CG ahead of the neutral point = stable.</li><li>Aft CG: less drag, less stability, stick force per g ↓.</li><li>Phugoid: long, speed/height exchange.</li></ul>`)}
${quiz(
  q("The CG moves aft towards the neutral point. Effect on stick force per g?", "It decreases; the aircraft becomes more sensitive and easier to overstress."),
  q("Which dynamic mode exchanges speed and height?", "The phugoid."),
)}` },
      { id: "laterale", title: "Lateral and directional stability", parts: ["fin", "rudder", "wing-*"], view: "overview", flight: "dutch",
        keywords: "dihedral dihedral effect sweepback low wing high wing fin dorsal ventral sideslip Dutch roll spiral adverse yaw roll-yaw coupling yaw damper",
        html: `<ul><li><strong>Directional stability</strong> (yaw): in a sideslip, the fin meets the airflow at an angle and brings the nose back into the relative wind (weathercock effect). Increased by a large fin, a long moment arm, a <strong>dorsal fin</strong> (effective at large sideslip) or ventral fin, and by sweepback.</li>
<li><strong>Lateral stability</strong> (dihedral effect): in a sideslip, the wing on the side of the slip gains angle of attack and lift and rolls the aircraft back. Factors: <strong>dihedral</strong>, <strong>sweepback</strong> (the advancing wing sees more speed normal to its leading edge), high wing and high fin. Opposite factors: low wing, anhedral, flaps extended.</li>
<li>Too much lateral stability reduces roll manoeuvrability: high-wing and swept-wing aircraft often have anhedral.</li></ul>
<h2>Coupling and modes</h2>
<ul><li><strong>Dutch roll</strong>: strong lateral stability with weak directional stability; combined yaw-roll oscillation, worse at altitude (less aerodynamic damping); handled by the <strong>yaw damper</strong>.</li>
<li><strong>Spiral instability</strong>: strong directional stability with weak lateral stability; the aircraft slowly enters a spiral dive; easily corrected by the pilot.</li>
<li>Roll-yaw coupling: roll creates yaw and yaw creates roll (the advancing wing lifts more).</li>
<li><strong>Adverse yaw</strong>: the down-going aileron (rising wing) increases induced drag, so the nose swings away from the turn. Remedies: differential ailerons, Frise ailerons, spoilers (raised on the down-going wing), rudder coordination.</li></ul>
${exam(`<ul><li>Dihedral, sweepback, high wing: lateral stability ↑.</li><li>Dutch roll: strong lateral / weak directional; spiral: the reverse.</li><li>Adverse yaw: down aileron = induced drag.</li></ul>`)}
${quiz(
  q("Why does sweepback increase the dihedral effect?", "In a sideslip, the advancing wing has a larger speed component normal to its leading edge and lifts more."),
  q("Which combination favours Dutch roll?", "Strong lateral stability and weak directional stability."),
)}` },
      { id: "commandes", title: "Control surfaces, tabs, trim and balancing", parts: ["aileron-*", "elevator-*", "rudder", "ths-*"], view: "overview", flight: "controls",
        keywords: "hinge moment aerodynamic balance horn inset hinge seal trim tab servo tab spring tab balance tab anti-balance tab mass balance trimmable horizontal stabiliser stabilator irreversible controls artificial feel",
        html: `<p>A deflected control surface changes the local camber. The stick force depends on the <strong>hinge moment</strong>, which grows with dynamic pressure, surface area and deflection.</p>
<h2>Reducing forces</h2>
<ul><li><strong>Aerodynamic balance</strong>: horn balance, inset hinge (part of the surface ahead of the hinge), internal balance with a seal. Too much makes the surface overbalanced.</li>
<li><strong>Balance tab</strong>: mechanically geared, it moves opposite to the surface and reduces the force. <strong>Anti-balance tab</strong>: moves the same way and increases the force (on stabilators, to give feel).</li>
<li><strong>Servo tab</strong>: the pilot moves only the tab, which drives the surface aerodynamically. <strong>Spring tab</strong>: servo action that only works above a certain force, increasing with speed.</li></ul>
<h2>Trimming</h2>
<ul><li><strong>Trim tab</strong>: deflected opposite to the surface to cancel the force in steady flight; it does not change control effectiveness.</li>
<li><strong>Trimmable horizontal stabiliser</strong> (THS): on airliners, trims large pitching-moment changes (CG, speed, flaps) with less drag while keeping full elevator authority. A jammed or runaway THS is more serious than a jammed tab.</li>
<li>Stabilator (all-moving tail): very effective, used with an anti-balance tab.</li></ul>
<h2>Mass balance and powered controls</h2>
<ul><li><strong>Mass balance</strong>: weight ahead of the hinge to bring the surface's centre of gravity onto the hinge line and prevent <strong>flutter</strong>.</li>
<li>Irreversible powered controls (and fly-by-wire): no aerodynamic force reaches the controls; artificial feel (springs, control laws).</li>
<li>High-speed roll control: inboard ailerons and spoilers; outboard ailerons locked out to prevent aileron reversal.</li></ul>
${exam(`<ul><li>Trim tab: opposite direction, cancels the force.</li><li>Balance tab: opposite, reduces force; anti-balance: same direction, increases it.</li><li>Mass balance: against flutter.</li></ul>`)}
${quiz(
  q("Which way does a trim tab move to hold the elevator up?", "Down (opposite to the surface)."),
  q("Why a THS rather than a tab on an airliner?", "It trims large moment changes with less drag and leaves full authority to the elevator."),
)}` },
    ] },
    { id: "grande-vitesse", title: "High-speed flight", topics: [
      { id: "mach", title: "Mach number, shock waves and critical Mach", parts: ["wing-*"], view: "top",
        keywords: "Mach number speed of sound Mcrit drag divergence Mach normal oblique shock subsonic transonic supersonic buffet wave drag Mach tuck shock-induced separation",
        html: `${f("M = TAS / a   ;   a = 38.94·√T (kt, T in K)")}
<p>The speed of sound depends only on <strong>temperature</strong>; it decreases with altitude up to the tropopause, then stays constant.</p>
<div class="tw"><table><tbody>
<tr><td>Subsonic</td><td>M &lt; 1 everywhere (below critical Mach)</td></tr>
<tr><td>Transonic</td><td>Subsonic and supersonic regions coexist (≈ Mcrit to 1.3)</td></tr>
<tr><td>Supersonic</td><td>≈ 1.3 to 5</td></tr>
<tr><td>Hypersonic</td><td>Above 5</td></tr></tbody></table></div>
<ul><li><strong>Critical Mach</strong> (Mcrit): the flight Mach at which the flow first reaches Mach 1 locally, on the upper surface. It decreases as angle of attack (hence mass or load factor), thickness or camber increase.</li>
<li>Beyond it, a <strong>normal shock wave</strong> forms and moves aft as Mach increases. Across it: speed ↓ (subsonic behind), pressure, temperature and density ↑, <strong>loss of total pressure</strong> (energy turned into heat).</li>
<li>Behind the shock, the boundary layer may separate: <strong>high-speed buffet</strong>, loss of lift, reduced control effectiveness.</li>
<li><strong>Drag divergence Mach</strong> (MDD), just above Mcrit: wave drag makes drag rise quickly.</li>
<li>The centre of pressure moves aft towards mid-chord and downwash on the tail decreases: nose-down tendency (<strong>Mach tuck</strong>), corrected by the Mach trim.</li></ul>
<p>Wave drag and the ways to delay it are detailed in the <a href="#/pof/trainee/onde">Wave drag</a> topic, with the animated airflow.</p>
${exam(`<ul><li>a depends only on T.</li><li>Normal shock: subsonic behind, P, T, ρ ↑, total pressure ↓.</li><li>Mcrit ↓ as angle of attack ↑.</li><li>Mach tuck: CP moves aft.</li></ul>`)}
${quiz(
  q("At FL350 in ISA (−54.3 °C), what is the speed of sound?", "38.94 × √218.85 ≈ 576 kt."),
  q("What happens to total pressure across a shock wave?", "It decreases (energy lost as heat)."),
)}` },
      { id: "fleche", title: "Swept wing and supercritical aerofoil", parts: ["wing-*"], view: "top",
        keywords: "sweepback normal component cos Λ critical Mach tip stall supercritical vortex generators area rule thin aerofoil",
        html: `<p>Only the speed component <strong>normal to the leading edge</strong> (V·cos Λ) determines transonic behaviour: sweepback <strong>raises the critical Mach</strong>. With 30° of sweep, flight at M 0.85 behaves, for the wing, like M 0.74.</p>
<h2>Drawbacks of sweep</h2>
<ul><li>Reduced CL max and lift-curve slope (more angle of attack needed, hence a higher landing attitude and powerful high-lift devices).</li>
<li>Spanwise flow towards the tip that thickens the boundary layer and favours <strong>tip stall</strong> and pitch-up.</li>
<li>Strong dihedral effect: Dutch roll.</li>
<li>Secondary advantage: less sensitive to gusts (lower lift-curve slope).</li></ul>
<h2>Other means</h2>
<ul><li><strong>Supercritical aerofoil</strong> (flat upper surface, rear camber): delays and weakens the shock; allows less sweep or more thickness (lighter structure, more fuel).</li>
<li>Thin aerofoils, <strong>vortex generators</strong> (delay separation behind the shock), <strong>area rule</strong> (smooth distribution of fuselage and wing cross-section).</li></ul>
${a350(`<p>Sweep ≈ 32°; typical cruise Mach 0.85; MMO 0.89.</p>`)}
${exam(`<ul><li>Effective M = M × cos Λ.</li><li>Sweep: Mcrit ↑, CLmax ↓, tip stall, pitch-up.</li></ul>`)}
${quiz(
  q("Sweep 35°, flight Mach 0.82. Effective Mach normal to the leading edge?", "0.82 × cos 35° ≈ 0.67."),
)}` },
      { id: "coffin", title: "Flight envelope, buffet and coffin corner", parts: ["wing-*"], view: "overview",
        keywords: "low-speed buffet high-speed buffet aerodynamic ceiling VMO MMO 1.3 g margin buffet onset boundary mass altitude crossover",
        html: `<ul><li>With altitude, stall speed (in TAS and Mach) and low-speed buffet increase, while the high-speed buffet Mach is reached sooner: the two limits meet at the <strong>aerodynamic ceiling</strong> (coffin corner).</li>
<li>On the <strong>buffet onset boundary</strong> chart, for a given mass, CG and load factor, you read the buffet-free Mach range. Mass ↑, load factor ↑, altitude ↑: narrower range. A forward CG slightly reduces the margin (more lift required).</li>
<li>Regulatory margin: the maximum cruise altitude is chosen to keep a <strong>1.3 g</strong> margin to buffet (≈ 40° of bank).</li>
<li>Speed limits: <strong>VMO</strong> (dynamic pressure, structure, flutter) at low altitude, <strong>MMO</strong> (compressibility) at high altitude; the change happens at the VMO/MMO crossover altitude. In a climb the limit is first VMO then MMO; in a descent the reverse.</li>
<li>Turbulence at high altitude: fly the recommended penetration speed, avoid large attitude changes, accept altitude variations.</li></ul>
${exam(`<ul><li>Buffet margin 1.3 g.</li><li>VMO low, MMO high.</li><li>Altitude ↑, mass ↑: narrower buffet-free range.</li></ul>`)}
${quiz(
  q("Why may descending somewhat be necessary in strong turbulence at altitude?", "To widen the buffet-free range (margin between low- and high-speed buffet)."),
)}` },
    ] },
    { id: "limitations", title: "Limitations and loads", topics: [
      { id: "enveloppe", title: "Manoeuvring envelope, gusts and VA", parts: ["wing-*"], view: "overview",
        keywords: "V-n diagram limit load factor 2.5 −1 flaps 2 ultimate 1.5 CS-23 normal utility aerobatic VA manoeuvring speed VB VC VD gust gust load factor turbulence penetration speed VRA wing loading",
        html: `<h2>Manoeuvring envelope (V-n)</h2>
<ul><li><strong>Limit</strong> load factors (CS-25, clean): <strong>+2.5</strong> and <strong>−1</strong>; flaps extended: +2 and 0. <strong>Ultimate</strong> load factors = limit × <strong>1.5</strong> (the structure must not fail; beyond the limit, permanent deformation is possible).</li>
<li>CS-23: normal +3.8 / −1.52; utility +4.4 / −1.76; aerobatic +6 / −3.</li>
<li>The left side of the diagram is bounded by the stall (n = (V/Vs)²), the right side by VD (design dive speed). VC: design cruising speed.</li></ul>
${f("VA = Vs · √n_limit   ·   VA2 = VA1 · √(W2/W1)")}
<ul><li><strong>VA</strong> (manoeuvring speed): below it, a sudden full deflection of one control stalls the wing before the limit load factor is reached. Above it, the structure may be overloaded. VA <strong>decreases as mass decreases</strong>.</li>
<li>VA does not protect against alternating or combined control inputs.</li></ul>
<h2>Gusts</h2>
${f("Δn = ρ0 · VEAS · a · U / (2 · W/S)")}
<ul><li>The increase in load factor from a vertical gust grows with speed (EAS), lift-curve slope <em>a</em> and gust velocity <em>U</em>; it decreases with <strong>wing loading</strong>: a light aircraft is shaken more.</li>
<li>A swept or low-aspect-ratio wing (lower lift-curve slope) is less sensitive.</li>
<li><strong>VB</strong>: design speed for maximum gust intensity. <strong>VRA</strong> (rough-air speed): recommended turbulence penetration speed, a compromise between stall margin and structural margin.</li></ul>
${exam(`<ul><li>CS-25: +2.5 / −1; flaps +2 / 0; ultimate = ×1.5.</li><li>VA = Vs√n, decreases with mass.</li><li>Gust: Δn ↑ with EAS, ↓ with W/S.</li></ul>`)}
${quiz(
  q("Vs = 100 kt, limit load factor 2.5. VA?", "100 × √2.5 ≈ 158 kt."),
  q("VA = 150 kt at 70 t. VA at 56 t?", "150 × √(56/70) ≈ 134 kt."),
  q("Two aircraft at the same speed fly through the same gust; which has the larger Δn?", "The one with the lower wing loading."),
)}` },
      { id: "flottement", title: "Flutter, aileron reversal and speed limits", parts: ["aileron-*", "wing-*"], view: "top",
        keywords: "flutter aeroelasticity bending torsion stiffness mass balance aileron reversal high speed wing twist inboard ailerons VMO MMO VNE VFE VLE VLO",
        html: `<ul><li><strong>Flutter</strong>: a self-sustaining aeroelastic oscillation coupling bending and torsion of a wing or control surface; it can destroy the structure within seconds. It appears above a critical speed (in EAS). Prevention: <strong>stiffness</strong>, <strong>mass balancing</strong> of control surfaces, no play in the controls; the margin is demonstrated beyond VD.</li>
<li><strong>Aileron reversal</strong>: at high speed (EAS), deflecting an outboard aileron twists the wing and reduces its angle of attack; the effect can cancel or reverse the commanded roll. Remedies: inboard ailerons and spoilers at high speed, stiffer wings.</li>
<li>At low speed, the down-going aileron may stall the tip (reversal by tip stall).</li></ul>
<h2>Speed limits</h2>
<div class="tw"><table><tbody>
<tr><td>VMO / MMO</td><td>Maximum operating speed / Mach (transport aircraft)</td></tr>
<tr><td>VNE</td><td>Never-exceed speed (light aircraft, ≈ 0.9 VD)</td></tr>
<tr><td>VFE</td><td>Maximum flaps-extended speed (for each setting)</td></tr>
<tr><td>VLO / VLE</td><td>Maximum gear operating / gear extended speed</td></tr>
<tr><td>VA, VRA</td><td>Manoeuvring, turbulence</td></tr></tbody></table></div>
${exam(`<ul><li>Flutter: bending + torsion; stiffness and mass balance.</li><li>Aileron reversal: high speed, wing twist; inboard ailerons.</li></ul>`)}
${quiz(
  q("Why are outboard ailerons locked out at high speed on some aircraft?", "To prevent aileron reversal caused by wing twist."),
)}` },
    ] },
    { id: "helices", title: "Propellers", topics: [
      { id: "helice", title: "Propeller: blade angle, pitch, efficiency", parts: ["engine-*"], view: "engine",
        keywords: "blade angle helix angle blade angle of attack geometric pitch effective pitch slip fixed pitch constant speed fine pitch coarse pitch feathered windmilling reverse twist 0.75 R efficiency solidity number of blades",
        html: `<ul><li><strong>Blade angle</strong>: angle between blade chord and plane of rotation. The relative airflow results from rotational speed and forward speed (<strong>helix angle</strong>); blade angle of attack = blade angle − helix angle.</li>
<li>At a fixed blade angle, angle of attack <strong>decreases as speed increases</strong> and increases as RPM increases.</li>
<li><strong>Geometric pitch</strong>: theoretical advance in one revolution; <strong>effective pitch</strong>: actual advance; the difference is <strong>slip</strong>.</li>
<li>The blade is <strong>twisted</strong> (larger angle at the root, smaller at the tip) because rotational speed increases with radius; the reference blade angle is given at 0.75 R.</li>
<li><strong>Efficiency</strong> = useful power (T × TAS) / shaft power; it is zero at rest and falls at very high speed (compressibility at the blade tips).</li></ul>
<h2>Types</h2>
<ul><li><strong>Fixed pitch</strong>: optimised for one speed; a cruise (coarse) propeller is inefficient on take-off (blades at high angle of attack, close to stalling), a climb (fine) propeller overspeeds at high speed.</li>
<li><strong>Constant speed</strong>: a governor adjusts blade angle to hold the selected RPM: <strong>fine pitch</strong> (high RPM) for take-off, <strong>coarse pitch</strong> for cruise. As speed increases, blade angle increases.</li>
<li><strong>Feathered</strong> (≈ 90°): blade aligned with the airflow, minimum drag, propeller stopped after an engine failure. <strong>Windmilling</strong>: the propeller driven by the airflow creates large drag (fine blade angle, negative angle of attack).</li>
<li><strong>Reverse</strong>: negative blade angle for braking on the ground. <strong>Runaway</strong>: overspeed after a governor failure.</li>
<li>Power absorption: more blades, wider chord (<strong>solidity</strong>), larger diameter (limited by tip speed and ground clearance).</li></ul>
${a350(`<p>The A350 has no propellers: the ideas of pitch and efficiency apply to its fan, whose blades have a fixed angle.</p>`)}
${exam(`<ul><li>Blade angle of attack = blade angle − helix angle; decreases with speed.</li><li>Constant speed: fine pitch for take-off, coarse for cruise.</li><li>Windmilling = high drag; feathered = minimum drag.</li></ul>`)}
${quiz(
  q("Fixed-pitch propeller: how does blade angle of attack change during the take-off run?", "It decreases as speed increases (the helix angle grows)."),
  q("Why feather the propeller of a failed engine?", "To remove the high windmilling drag and reduce the asymmetry."),
)}` },
      { id: "effets-helice", title: "Secondary propeller effects and the critical engine", parts: ["engine-*", "rudder"], view: "top",
        keywords: "torque reaction slipstream asymmetric blade effect P-factor gyroscopic precession critical engine counter-rotating propellers direction of rotation",
        html: `<p>For a propeller turning clockwise seen from behind:</p>
<div class="tw"><table><thead><tr><th>Effect</th><th>Cause</th><th>Result</th></tr></thead><tbody>
<tr><td><strong>Torque</strong></td><td>Reaction to engine torque</td><td>Roll to the left (more load on the left wheel on take-off)</td></tr>
<tr><td><strong>Slipstream</strong></td><td>The slipstream spirals round the fuselage and strikes one side of the fin</td><td>Yaw to the left</td></tr>
<tr><td><strong>P-factor</strong> (asymmetric blade effect)</td><td>At high angle of attack, the down-going blade (on the right) has more angle of attack and thrust</td><td>Yaw to the left</td></tr>
<tr><td><strong>Gyroscopic</strong></td><td>Precession of the propeller during a pitch change</td><td>Pitching up: yaw to the right; pitching down: yaw to the left</td></tr></tbody></table></div>
<ul><li><strong>Critical engine</strong>: the one whose failure most affects control. On a twin whose two propellers both turn clockwise (seen from behind), it is the <strong>left engine</strong>: the right engine's thrust line is offset outboard (down-going blade on the right), so its moment arm is larger.</li>
<li>Propellers turning in opposite directions (contra-rotating on one shaft, or opposite on two engines): effects cancel, no critical engine.</li></ul>
${exam(`<ul><li>P-factor, slipstream: yaw left (clockwise propeller).</li><li>Gyroscopic when pitching up: yaw right.</li><li>Critical engine: left if both propellers turn clockwise.</li></ul>`)}
${quiz(
  q("Why is the left engine critical on a twin with clockwise propellers?", "With both propellers clockwise, each engine's thrust is offset to the right (down-going blade). The right engine therefore has the larger moment arm: if the left one fails, the yawing moment to counter is greatest."),
)}` },
    ] },
    { id: "mecanique", title: "Flight mechanics", topics: [
      { id: "virage", title: "Turns and load factor", parts: ["aileron-*", "spoiler-*"], overlays: ["forces"], view: "front", flight: "turn",
        keywords: "bank load factor radius rate of turn rate one centripetal force coordinated turn skid slip",
        html: `${f("n = 1 / cos φ    ;    R = V² / (g·tan φ)    ;    ω = g·tan φ / V")}
<ul><li>30° → n = 1.15; 45° → 1.41; 60° → 2.</li>
<li>Radius ∝ V²: at constant bank, doubling speed quadruples the radius. Rate of turn ∝ 1/V.</li>
<li>Rate one: 3°/s, i.e. 360° in 2 min; bank ≈ TAS/10 + 7 (kt, °). Radius in NM for rate one ≈ TAS / (60 × π) ≈ TAS/188.</li>
<li>In a turn, the tilted lift balances weight (L·cos φ = W) and provides the centripetal force (L·sin φ): angle of attack, and hence drag, must increase; Vs grows with √n.</li>
<li><strong>Coordinated</strong> turn: ball centred. Skid: ball to the outside; slip: ball to the inside.</li>
<li>Radius and rate depend only on true airspeed and bank, not on mass.</li></ul>
${exam(`<ul><li>n = 1/cos φ; Vs√n.</li><li>R = V²/(g tan φ).</li><li>Rate one: 3°/s, bank ≈ TAS/10 + 7.</li></ul>`)}
<h2>Values to know</h2><div class="tw"><table><thead><tr><th>Bank</th><th>n</th><th>Vs × √n</th><th>Induced drag × n²</th></tr></thead><tbody><tr><td>15°</td><td>1.04</td><td>+2 %</td><td>+7 %</td></tr><tr><td>30°</td><td>1.15</td><td>+7 %</td><td>+33 %</td></tr><tr><td>45°</td><td>1.41</td><td>+19 %</td><td>× 2</td></tr><tr><td>60°</td><td>2</td><td>+41 %</td><td>× 4</td></tr></tbody></table></div><ul><li>Why airliners do not turn at rate one: at 480 kt TAS it would take ≈ 480/10 + 7 = <strong>55°</strong> of bank (n = 1.74). Automation is limited to 25–30°, hence a lower rate and a much larger radius.</li><li>Radius at 25°: ≈ 1.2 NM at 200 kt, but ≈ 7 NM at 480 kt. Hence the FMS fly-by turns that anticipate.</li><li>At altitude the margin between Vs and high-speed buffet is narrow: the higher n in a turn can trigger <strong>buffet</strong>. Bank is limited near the ceiling.</li></ul><p><strong>Steady</strong> level turn: more lift → more angle of attack → more drag → thrust must be added to hold the speed.</p>
${quiz(
  q("60° banked turn: load factor and increase in Vs?", "n = 2; Vs × 1.41 (+41 %)."),
  q("Radius of a 25° banked turn at 200 kt (103 m/s)?", "R = 103² / (9.81 × 0.466) ≈ 2,320 m ≈ 1.25 NM."),
  q("Vs = 120 kt in straight flight. Vs in a level turn at 45° of bank?", "120 × √1.41 = 120 × 1.19 ≈ 143 kt."),
)}` },
      { id: "montee-descente", title: "Climb, descent and glide", parts: ["engine-*"], overlays: ["forces"], view: "side",
        keywords: "climb gradient excess thrust rate of climb Vx Vy glide L/D minimum sink speed wind mass",
        html: `${f("sin γ = (T − D) / W      rate of climb = V·(T − D) / W")}
<ul><li>In a steady climb: L = W·cos γ (lift slightly less than weight), T = D + W·sin γ.</li>
<li>Maximum <strong>gradient</strong>: maximum excess thrust (<strong>Vx</strong>). Maximum <strong>rate</strong>: maximum excess power (<strong>Vy</strong> &gt; Vx). At the absolute ceiling, Vx = Vy.</li>
<li>Mass ↑, altitude ↑, temperature ↑: gradient and rate ↓. Flaps extended: gradient ↓.</li>
<li>Wind: no effect on rate of climb or air gradient; the ground gradient is better into wind.</li>
<li>Engine failure on a twin: thrust is halved but drag increases (asymmetry, rudder deflection); excess thrust falls by much more than 50 %.</li></ul>
<h2>Glide</h2>
<ul><li>Glide gradient = D/L = 1/(L/D); best distance at the maximum L/D speed (VMD).</li>
<li>Mass ↑: same distance in still air, at a higher speed (and shorter duration). Headwind: fly slightly faster than VMD; tailwind: slightly slower.</li>
<li>Maximum duration (minimum sink rate): at VMP, slower.</li></ul>
${exam(`<ul><li>Vx: max excess thrust; Vy: max excess power.</li><li>Glide: distance independent of mass (no wind).</li></ul>`)}
${quiz(
  q("T = 120 kN, D = 80 kN, W = 2,000 kN. Climb gradient?", "(120 − 80)/2,000 = 2 %."),
  q("Does a heavier aircraft glide further?", "No: in still air the distance is the same; it glides faster."),
)}` },
      { id: "panne-moteur", title: "Engine failure and minimum control speeds", parts: ["engine-*", "rudder", "fin"], view: "top", flight: "engine",
        keywords: "VMCG VMCA VMCL asymmetry sideslip 5 degrees bank critical engine aft CG maximum thrust fin stall",
        html: `<p>A failed engine creates a <strong>yawing moment</strong> (asymmetric thrust + drag of the dead engine), countered by the rudder. Rudder effectiveness depends on speed.</p>
<ul><li><strong>VMCG</strong>: minimum control speed on the ground, using rudder alone (no nosewheel steering), lateral deviation ≤ 30 ft.</li>
<li><strong>VMCA</strong>: in the air, with at most <strong>5°</strong> of bank towards the live engine; must not exceed 1.13 VSR.</li>
<li><strong>VMCL</strong>: in approach or landing configuration, with go-around thrust.</li></ul>
<h2>Balance and handling</h2>
<ul><li>Wings level, the balance of side forces requires a sideslip (towards the dead engine). A few degrees of bank towards the live engine reduce sideslip and drag, and lower VMCA.</li>
<li>Excessive bank or large sideslip can cause a <strong>fin stall</strong>.</li>
<li>Factors that <strong>increase</strong> VMC: high thrust (low altitude, low temperature), <strong>aft CG</strong> (shorter fin moment arm), low mass (for VMCA), wings level or bank towards the dead engine. VMCG also increases with thrust; a derate lowers it.</li></ul>
${exam(`<ul><li>VMCA: at most 5° bank towards the live engine.</li><li>V1 ≥ VMCG; VR ≥ 1.05 VMCA; V2 ≥ 1.1 VMCA.</li><li>Aft CG and high thrust: VMC ↑.</li></ul>`)}
${quiz(
  q("Why is VMCA higher on a cold day at sea level?", "The remaining engine's thrust is higher, so the yawing moment to counter is larger."),
  q("Why bank slightly towards the live engine?", "To reduce sideslip and drag and lower the minimum control speed."),
)}` },
    ] },
  ],
};
