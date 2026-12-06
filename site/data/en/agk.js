// 021 — Aircraft general knowledge (AGK)
import { exam, a350 } from "../_h.js";
const q = (question, answer) => `<details class="q"><summary>${question}</summary><p>${answer}</p></details>`;

export default {
  code: "021",
  id: "agk",
  name: "Aircraft general knowledge",
  chapters: [
    {
      id: "structure",
      title: "Structure and airframe",
      topics: [
        {
          id: "fuselage",
          title: "Fuselage and materials",
          parts: ["fuselage", "belly-fairing", "cabin-windows"],
          view: "side",
          keywords: "semi-monocoque frames stringers composite carbon CFRP pressurisation",
          html: `<p>The fuselage is a <strong>semi-monocoque</strong> structure: the skin carries load (shear and pressure), stiffened by <strong>frames</strong> (circumferential; they keep the shape and take concentrated loads) and <strong>stringers</strong> (longitudinal; they stabilise the skin against buckling and take bending).</p>
<h2>Loads</h2><ul><li><strong>Pressurisation</strong>: the differential pressure puts the skin in tension (hoop stress σ = Δp·R/t, twice the longitudinal stress). Each flight is one fatigue cycle.</li><li><strong>Bending</strong>: the fuselage is a beam resting on the wing; in flight the top is in tension and the bottom in compression.</li><li><strong>Torsion</strong>: rudder deflection, lateral gusts.</li></ul>
<h2>Design philosophies</h2><ul><li><strong>Safe-life</strong>: the part is replaced before a calculated life (e.g. landing gear legs).</li><li><strong>Fail-safe</strong>: multiple load paths, so the failure of one element does not compromise the structure.</li><li><strong>Damage tolerance</strong>: cracks are accepted and detected by inspections before they reach a critical size (the case for modern primary structures).</li></ul>
${a350(`<p>About <strong>53 % of the structural weight</strong> in composite materials (carbon fibre / epoxy, CFRP): fuselage panels, wing box, tail. Advantages: weight, fatigue resistance, no corrosion, which allows higher cabin humidity. Drawbacks: detecting impact damage (barely visible), specific repairs, lightning protection by a metal mesh embedded in the skin.</p>`)}
${exam(`<ul><li>Frames = shape + concentrated loads; stringers = skin stability.</li><li>Hoop stress = 2 × longitudinal stress in a pressurised cylinder.</li><li>Safe-life / fail-safe / damage tolerance.</li></ul>`)}
${q("Why are the cabin windows rounded?", "A sharp corner concentrates stress (high stress concentration factor), which starts fatigue cracks under pressurisation cycles.")}`,
        },
        {
          id: "voilure",
          title: "Wing: box, spars, tanks",
          parts: ["wing-*"],
          view: "wing",
          layers: ["carburant"],
          keywords: "spar rib wing box wet wing bending relief",
          html: `<p>The wing is built around a <strong>box</strong>: front spar, rear spar, stiffened upper and lower panels, closed by <strong>ribs</strong> that give the aerofoil shape and distribute the loads. The leading and trailing edges carry the control surfaces and high-lift devices.</p>
<h2>Loads</h2><ul><li>In flight, lift bends the wing upwards: upper surface in <strong>compression</strong>, lower surface in <strong>tension</strong>.</li><li>Fuel and engines on the wing oppose this bending: this is <strong>wing bending relief</strong>. Hence a <strong>maximum zero fuel mass (MZFW)</strong>: beyond it, the load in the fuselage would bend the wing root too much.</li><li>The engine ahead of the wing also acts as an anti-flutter mass.</li></ul>
<p>The box is sealed and serves as an <strong>integral tank</strong> (wet wing).</p>
${a350(`<p>Composite wing, 64.75 m span, curved tips (integrated sharklet / winglet) to reduce induced drag. The wing camber adapts in cruise by slightly deflecting flaps and ailerons (variable camber).</p>`)}
${exam(`<ul><li>Upper surface in compression, lower surface in tension in flight.</li><li>MZFW: limit set by bending at the wing root.</li><li>Centre tank fuel used first to keep the wing bending relief.</li></ul>`)}`,
        },
        {
          id: "empennages",
          title: "Tail surfaces",
          parts: ["ths-*", "elevator-*", "fin", "rudder"],
          view: "tail",
          keywords: "trimmable horizontal stabiliser fin stabiliser",
          html: `<p>The <strong>horizontal tail</strong> provides balance and stability in pitch; it usually produces a <strong>downforce</strong> because the centre of gravity is ahead of the aerodynamic centre. On airliners it is <strong>trimmable</strong> (THS, trimmable horizontal stabiliser): trim is achieved by changing its incidence, so the elevators stay close to neutral, which keeps them effective and reduces drag.</p>
<p>The <strong>fin</strong> provides directional stability (weathervane) and carries the rudder. Its size is set by the engine failure at take-off: it must counter the yawing moment of asymmetric thrust at the minimum control speed (VMCG, VMCA).</p>
${a350(`<p>Trimmable horizontal stabiliser driven by a screw jack, two elevators, one rudder. Composite tail surfaces.</p>`)}
${exam(`<p>The further aft the centre of gravity, the lower the tail downforce: less drag, but less stability.</p>`)}`,
        },
        {
          id: "portes",
          title: "Doors, exits and windows",
          parts: ["doors", "cargo-doors", "cabin-windows"],
          components: ["slide"],
          layers: ["oxygene"],
          view: "side",
          keywords: "type A door slide armed disarmed plug door evacuation 90 seconds",
          html: `<p>Passenger doors are <strong>plug doors</strong>: larger than their opening, they are pressed onto their frame by cabin pressure. To open, they lift and then swing outwards. They therefore cannot be opened with a significant differential pressure.</p>
<h2>Slides</h2><p>In <strong>armed</strong> mode, the slide girt bar is attached to the floor: opening the door deploys and inflates the slide automatically (gas bottle and air aspiration). In <strong>disarmed</strong> mode (at the gate), the door opens normally. Cargo doors, which are not plug doors, open outwards and are locked by monitored latches.</p>
<h2>Certification</h2><p>Demonstration of a <strong>full evacuation in 90 seconds</strong>, with half of the exits available, at night.</p>
${a350(`<p>Four pairs of type A passenger doors, forward and aft cargo doors, bulk hold. Large cabin windows (composite structure).</p>`)}
${exam(`<ul><li>Plug door: cabin pressure holds it shut.</li><li>Armed = slide deploys on opening.</li><li>90 s, 50 % of the exits.</li></ul>`)}`,
        },
        {
          id: "charges",
          title: "Loads, load factors and fatigue",
          parts: ["wing-*", "fuselage"],
          view: "overview",
          keywords: "limit ultimate load factor 2.5 1.5 flutter fatigue",
          html: `<p>The <strong>load factor</strong> n = lift / weight. Transport aeroplanes (CS-25) are certified for a <strong>limit</strong> load factor of <strong>+2.5 g</strong> flaps up (+2.0 g flaps down) and <strong>−1 g</strong> (0 g flaps down).</p>
<ul><li><strong>Limit load</strong>: the maximum expected in service, without permanent deformation.</li><li><strong>Ultimate load</strong> = limit × <strong>1.5</strong> (safety factor): the structure must carry it for at least 3 s without failure.</li></ul>
<h2>Flutter</h2><p>Aeroelastic coupling between bending, torsion and control surface deflection, which diverges above a critical speed. Prevented by stiffness, mass balancing of the control surfaces, engine position, and by limiting the speed (VMO/MMO).</p>
<h2>Fatigue</h2><p>Degradation under repeated loads well below the failure load (pressurisation cycles, gusts, landings). The number of cycles, more than hours, governs the life of pressurised structures.</p>
${exam(`<p>+2.5 / −1 g (clean), +2 / 0 g (flaps down); ultimate = 1.5 × limit.</p>`)}`,
        },
      ],
    },
    {
      id: "commandes",
      title: "Flight controls",
      topics: [
        {
          id: "fbw",
          title: "Fly-by-wire controls and control laws",
          parts: ["cockpit"],
          components: ["prim", "sidestick", "acc-sensor"],
          layers: ["commandes"],
          view: "cockpit",
          keywords: "normal alternate direct law protections sidestick PRIM SEC",
          html: `<p>With fly-by-wire, the sidestick does not move the control surfaces: it sends an <strong>electrical command</strong> to computers, which drive the servo actuators according to control laws and sensors (speeds, angle of attack, attitudes, accelerations).</p>
<h2>Control laws (Airbus philosophy)</h2><div class="tw"><table><thead><tr><th>Law</th><th>Pitch</th><th>Roll</th><th>Protections</th></tr></thead><tbody>
<tr><td><strong>Normal</strong></td><td>Command = load factor (n), automatic trim</td><td>Command = roll rate</td><td>Pitch attitude, bank, load factor, high angle of attack (alpha prot / alpha max), overspeed</td></tr>
<tr><td><strong>Alternate</strong></td><td>Load factor, automatic trim</td><td>Direct</td><td>Reduced or lost (stall warning active)</td></tr>
<tr><td><strong>Direct</strong></td><td>Deflection proportional to the stick</td><td>Direct</td><td>None; manual trim</td></tr></tbody></table></div>
<p>Advantages: weight, flight envelope protections, artificial stability, gust load alleviation. Requirements: redundancy (computers of different technologies: PRIM and SEC), multiple power supplies, segregated wiring.</p>
${a350(`<p>Primary and secondary computers (PRIM / SEC); electronically coupled sidesticks (inputs added, priority pushbutton). Airbus family laws and protections.</p>`)}
${exam(`<ul><li>Normal law: n in pitch, roll rate in roll.</li><li>Direct: deflection ∝ stick, no protection.</li><li>Hardware and software dissimilarity against common-mode failures.</li></ul>`)}`,
        },
        {
          id: "roulis",
          title: "Roll: ailerons and spoilers",
          parts: ["aileron-*", "spoiler-3-*", "spoiler-4-*", "spoiler-5-*", "spoiler-6-*", "spoiler-7-*"],
          components: ["servo-ail", "servo-spoiler"],
          view: "wingRear",
          loop: "roll",
          controls: ["aileron"],
          keywords: "adverse yaw inboard outboard aileron spoiler roll control",
          html: `<p>To bank right, the right aileron goes <strong>up</strong> (less lift) and the left aileron goes <strong>down</strong> (more lift). The <strong>spoilers</strong> on the down-going wing extend as well: they spoil lift and add drag on the correct side.</p>
<h2>Adverse yaw</h2><p>The up-going wing, whose aileron is down, produces more lift and therefore more induced drag: the nose swings towards the outside of the turn. Remedies: differential ailerons, Frise ailerons, spoilers (drag on the down-going wing), rudder coordination (automatic with fly-by-wire).</p>
<h2>Inboard and outboard ailerons</h2><p>At high speed, an outboard aileron can <strong>twist</strong> the wing enough to reverse its effect (aileron reversal). The outboard aileron is reduced or locked out at high speed and the inboard one, placed where the wing is stiffer, is used with the spoilers.</p>
${a350(`<p>Per wing: 2 ailerons and 7 spoilers; roll uses the ailerons and spoilers 3 to 7. The inboard ailerons droop with the flaps to extend the high-lift effect.</p>`)}
${exam(`<ul><li>Aileron down = up-going wing = more induced drag = adverse yaw.</li><li>Roll spoilers on the down-going wing only.</li></ul>`)}`,
        },
        {
          id: "tangage",
          title: "Pitch: elevators and trimmable stabiliser (THS)",
          parts: ["elevator-*", "ths-*"],
          components: ["servo-elev", "ths-jack"],
          view: "tail",
          loop: "pitch",
          controls: ["elevator", "ths"],
          keywords: "trim screw jack no-back elevator",
          html: `<p>The elevator changes the lift of the horizontal tail: deflected upwards, it increases the downforce and the nose rises.</p>
<p>The <strong>THS</strong> trims: it takes the steady balancing load so that the elevator stays close to neutral. It is driven by a <strong>screw jack</strong> (ball screw) with an irreversible brake ("no-back") that prevents aerodynamic loads from moving it.</p>
<h2>Take-off setting</h2><p>The THS is set according to the <strong>CG</strong>: forward CG → more nose-up trim needed. A wrong setting can make the rotation difficult or too brisk.</p>
<h2>Trim runaway</h2><p>On aircraft with conventional controls, a trim runaway calls for immediate actions (cut the power). With Airbus fly-by-wire, trim is automatic in normal and alternate law; in direct law it becomes manual again.</p>
${exam(`<ul><li>THS = pitch trim, set for take-off according to the CG.</li><li>Ball screw + no-back.</li></ul>`)}`,
        },
        {
          id: "lacet",
          title: "Yaw: rudder",
          parts: ["rudder", "fin"],
          components: ["servo-rud"],
          view: "tail",
          loop: "yaw",
          controls: ["rudder"],
          keywords: "rudder yaw damper Dutch roll travel limiter",
          html: `<p>The rudder creates a yawing moment. Uses: crosswind take-off and landing, engine failure, turn coordination.</p>
<h2>Travel limitation</h2><p>A large deflection at high speed would overload the fin: the maximum travel <strong>decreases with speed</strong> (limiter). Rapid rudder reversals can exceed the design loads, even below VA: they must be avoided.</p>
<h2>Yaw damper</h2><p>Swept-wing aircraft are prone to <strong>Dutch roll</strong>, a coupled yaw-roll oscillation. The yaw damper deflects the rudder automatically to damp it, and coordinates turns.</p>
${exam(`<ul><li>Dutch roll: lateral stability (effective dihedral) strong relative to directional stability.</li><li>Rudder travel reduced as speed increases.</li></ul>`)}`,
        },
        {
          id: "hypersustentateurs",
          title: "Slats, droop nose and flaps",
          parts: ["slat-*", "droop-nose-*", "flap-*", "flap-track-*"],
          components: ["pcu-flap", "pcu-slat", "wtb", "flap-act"],
          layers: ["commandes"],
          view: "wingRear",
          anim: { slats: 1, flaps: 1 },
          controls: ["flaps"],
          keywords: "flaps slats configuration CONF 1 2 3 FULL dropped hinge ADHF Krueger slot",
          html: `<p>High-lift devices increase <strong>CL max</strong> to reduce take-off and landing speeds.</p>
<h2>Trailing edge: flaps</h2><ul><li>Plain flap, then slotted, then Fowler: the Fowler flap moves aft (more area) and down (more camber), opening a slot that re-energises the boundary layer.</li><li>Effect: CL max ↑, but stalling angle ↓ and drag ↑; nose-down pitching moment.</li></ul>
<h2>Leading edge: slats</h2><p>Slats move forward and down, opening a slot: the flow stays attached up to a higher angle of attack. CL max ↑ and <strong>stalling angle ↑</strong>. The <strong>droop nose</strong> is a hinged leading edge without a slot, used near the fuselage.</p>
<h2>Drive and protections</h2><p>A central power control unit (PCU) drives the slats and flaps of both wings through <strong>torque shafts</strong>, which guarantees symmetry. Wingtip brakes (WTB) lock the transmission in case of asymmetry, overspeed or uncommanded movement. Limit speeds (VFE) protect the structure.</p>
${a350(`<p>Per wing: 1 inboard droop nose, 6 slats, 2 <strong>dropped-hinge</strong> flaps (ADHF, advanced dropped hinge flap): the flap rotates about a hinge below the lower surface, a simple mechanism with smaller fairings; the spoilers droop to adjust the slot. Configurations 0, 1, 1+F, 2, 3, FULL.</p>`)}
${exam(`<ul><li>Flaps: CL max ↑, stalling α ↓. Slats: CL max ↑, stalling α ↑.</li><li>Asymmetry → WTB.</li></ul>`)}`,
        },
        {
          id: "aerofreins",
          title: "Speed brakes and ground spoilers",
          parts: ["spoiler-*"],
          components: ["servo-spoiler"],
          view: "wing",
          anim: { spoilers: 1 },
          controls: ["spoilers"],
          keywords: "speedbrake ground spoilers arming landing",
          html: `<p>In flight, spoilers used as <strong>speed brakes</strong> increase drag to descend or decelerate, with a slight loss of lift (stall speed ↑).</p>
<p>On the ground, the <strong>ground spoilers</strong> extend fully: they dump lift, transfer the weight to the wheels and make the brakes effective. Armed before landing, they extend automatically at touchdown (shock absorbers compressed, wheels spinning) or when the reversers are selected; they also extend in a rejected take-off.</p>
${exam(`<p>Without ground spoilers the landing distance increases sharply: the weight stays on the wing and braking is poor.</p>`)}`,
        },
      ],
    },
    {
      id: "hydraulique",
      title: "Hydraulics",
      topics: [
        {
          id: "architecture",
          title: "2H + 2E architecture",
          layers: ["hydraulique"],
          components: ["edp", "emp", "hyd-res", "eha", "priority", "fire-sov"],
          view: "overview",
          keywords: "green yellow 5000 psi EDP electric pump EHA EBHA",
          html: `<p>A hydraulic system transmits power through an almost incompressible fluid: a small pressure on a large area gives a large force (F = p·S), with no long mechanical linkage.</p>
<h2>A350 architecture</h2><ul><li>Two independent systems, <strong>green</strong> (engine 1) and <strong>yellow</strong> (engine 2), at <strong>5000 psi</strong> (≈ 345 bar), versus 3000 psi on the previous generation: for the same force, smaller and lighter actuators and pipes.</li><li>Each system: two engine-driven pumps (EDP), one electric pump, a pressurised reservoir, filters, accumulators.</li><li>Two electrical control networks (<strong>2E</strong>): electro-hydrostatic actuators (EHA, EBHA) replace the third hydraulic system. A total hydraulic failure still leaves aircraft control.</li></ul>
<a class="figure-link" href="pages/hydraulique.en.html" >Interactive figure of a basic hydraulic circuit<small>Reservoir, pump, filter, valves, accumulator, selector valve, actuator: start the pump and move the actuator (new page; come back with the back button).</small></a>
${exam(`<ul><li>Phosphate-ester fluids (Skydrol): fire resistant, corrosive to skin and paint.</li><li>Pressurised reservoirs prevent pump cavitation.</li><li>Priority valve: protects the supply to the flight controls.</li></ul>`)}`,
        },
        {
          id: "composants",
          title: "Pumps, valves, filters and accumulators",
          layers: ["hydraulique"],
          components: ["edp", "hp-filter", "hyd-relief", "hyd-acc", "hyd-sensors", "hyd-hx", "ground-hyd"],
          view: "gear",
          keywords: "axial piston pump swash plate relief valve nitrogen accumulator filter clogging",
          html: `<h2>Pumps</h2><p><strong>Variable-displacement axial piston</strong> pump: a tilted swash plate sets the piston stroke. The compensator reduces the tilt when pressure reaches the nominal value: flow matched to demand, constant pressure. The EDP can be <strong>disconnected</strong> from the engine in flight (reconnected on the ground).</p>
<h2>Valves</h2><ul><li><strong>Check valve</strong>: flow in one direction only.</li><li><strong>Relief valve</strong>: returns fluid to the return line above a threshold.</li><li><strong>Priority valve</strong>: cuts off secondary users when pressure drops.</li><li><strong>Fire shut-off valve</strong>: isolates the pump supply of an engine on fire.</li><li><strong>Selector valves / servo valves</strong>: direct the fluid to one chamber of the actuator.</li></ul>
<h2>Filters</h2><p>High pressure, case drain and return; clogging indicator (ΔP) and bypass valve that keeps the flow even when the filter is clogged.</p>
<h2>Accumulators</h2><p>Precharged nitrogen separated from the fluid (piston or diaphragm): absorbs pressure peaks, supplies extra flow and a reserve (parking brake). Precharge checked with the system depressurised.</p>
${exam(`<ul><li>Accumulator precharge read with the hydraulic system at 0.</li><li>Case drain: its temperature / contamination reveals pump wear.</li></ul>`)}`,
        },
      ],
    },
    {
      id: "train",
      title: "Landing gear",
      topics: [
        {
          id: "architecture",
          title: "Architecture, extension and retraction",
          parts: ["main-gear-*", "nose-gear"],
          components: ["mlg-shock", "mlg-ret", "uplock", "downlock", "gear-door", "nlg-shock"],
          layers: ["train"],
          view: "gear",
          loop: "gear",
          controls: ["gear"],
          keywords: "oleo-pneumatic gravity extension free fall downlock three greens",
          html: `<p>Tricycle gear: two main gears with <strong>4-wheel bogies</strong> and a 2-wheel steerable nose gear.</p>
<h2>Oleo-pneumatic shock absorber</h2><p>Nitrogen acts as the spring; oil forced through orifices dissipates the energy. Shock absorber compression gives the <strong>air/ground</strong> signal to many systems (spoilers, reversers, pressurisation…).</p>
<h2>Operation</h2><p>Sequence: doors open, unlock, retraction actuators, lock, doors close. Indication: gear down and locked (green), in transit (red). In an emergency, <strong>gravity extension</strong> (free fall): the doors and uplocks are released, the gears fall under their own weight and the airflow, and the side braces lock by springs.</p>
${exam(`<ul><li>Gravity extension = no hydraulics; the gear cannot be retracted afterwards.</li><li>Protection against retraction on the ground by the air/ground signal.</li></ul>`)}`,
        },
        {
          id: "freinage",
          title: "Braking, anti-skid and autobrake",
          parts: ["main-gear-*"],
          components: ["brakes", "antiskid", "brake-valve", "tpis"],
          layers: ["train"],
          view: "gear",
          keywords: "antiskid autobrake carbon temperature parking brake RTO",
          html: `<p>Multi-disc <strong>carbon</strong> brakes on every main-gear wheel: light, and able to withstand very high temperatures (rejected take-off energy).</p>
<h2>Anti-skid</h2><p>The computer compares each wheel's speed with the aircraft reference speed; if a wheel decelerates too fast (beginning to lock), the brake pressure on that wheel is released. Goal: stay at the <strong>optimum slip</strong> (~10–15 %) where the friction coefficient is highest, and avoid tyre bursts.</p>
<h2>Autobrake</h2><p>Landing: preselected deceleration or a stopping point on the runway (brake to vacate). <strong>RTO</strong>: automatic maximum braking if the take-off is rejected above a given speed.</p>
<h2>Temperatures</h2><p>Hot brakes limit the next turnaround: they can melt the wheel fuse plugs (controlled deflation); cooling is needed before take-off.</p>
${exam(`<ul><li>Aquaplaning: V ≈ 9·√P (P in psi, V in kt) for dynamic aquaplaning, tyre rotating.</li><li>Tyres inflated with nitrogen (inert, no moisture).</li></ul>`)}`,
        },
        {
          id: "orientation",
          title: "Nosewheel steering",
          parts: ["nose-gear"],
          components: ["nws"],
          view: "gear",
          keywords: "nosewheel steering tiller rudder pedals shimmy",
          html: `<p>Controlled by the steering tiller (large travel at low speed) and the rudder pedals (small travel, used for take-off and landing). Electrically controlled hydraulic actuator; the travel decreases with speed.</p>
<p>A <strong>shimmy damper</strong> prevents wheel oscillations. A disconnect device allows towing by a tug without loading the system.</p>`,
        },
      ],
    },
    {
      id: "carburant",
      title: "Fuel",
      topics: [
        {
          id: "reservoirs",
          title: "Tanks and venting",
          parts: ["wing-*"],
          layers: ["carburant"],
          components: ["fqi-probe", "vent-naca", "drain", "fuel-temp"],
          view: "top",
          keywords: "centre tank wing tank vent surge capacity 141000 capacitance gauging",
          html: `<p>Integral tanks in the wing box and the centre box, vent surge tanks at the wingtips.</p>
<h2>Gauging</h2><p><strong>Capacitance</strong> probes: the capacitance depends on the immersed height; the computer converts it into <strong>mass</strong> using the measured density. Mass is what matters for performance (energy, CG).</p>
<h2>Temperature</h2><p>Jet A-1: freezing point ≤ <strong>−47 °C</strong>. On a long, very cold cruise the fuel temperature is monitored (descend or accelerate to warm it by ram rise).</p>
${a350(`<p>Capacity ≈ <strong>141,000 L</strong> (≈ 110 t). No trim tank in the tail.</p>`)}
${exam(`<ul><li>Mass = volume × density (e.g. 0.8 kg/L).</li><li>Order of use: centre first (wing bending relief).</li></ul>`)}`,
        },
        {
          id: "alimentation",
          title: "Engine feed and crossfeed",
          layers: ["carburant"],
          components: ["boost-pump", "lp-valve", "xfeed-valve", "hp-pump", "fmu", "fcoc", "apu-fuel"],
          view: "engine",
          keywords: "boost pump LP valve crossfeed suction feed gravity feed imbalance leak",
          html: `<p>Feed chain: <strong>boost pumps</strong> (submerged, electric) → <strong>LP valve</strong> (fire shut-off at the spar) → engine LP pump then <strong>HP pump</strong> → fuel/oil heat exchanger → <strong>fuel metering unit (FMU)</strong> → fuel nozzles.</p>
<ul><li>The boost pumps prevent cavitation and vapour formation at altitude. Without them, <strong>suction feed</strong> remains possible but is limited in altitude.</li><li><strong>Crossfeed</strong> allows an engine to be fed from the other side (imbalance, pump failure).</li><li><strong>Leak</strong>: a discrepancy between fuel used + fuel remaining and fuel at departure must raise the suspicion of a leak; do not use crossfeed before it has been located.</li></ul>
${exam(`<p>The LP valve closes with the FIRE pushbutton; the HP valve (in the FMU) with the engine master switch.</p>`)}`,
        },
        {
          id: "ravitaillement",
          title: "Refuelling",
          layers: ["carburant"],
          components: ["refuel-coupling", "refuel-valve"],
          view: "wing",
          keywords: "pressure refuelling gravity preselection bonding",
          html: `<p><strong>Pressure</strong> refuelling through a single coupling: preselected quantity, automatic distribution, refuel valves closing at the required quantity or at high level. Precautions: bonding (static electricity), no weather radar on the ground, procedures with passengers on board (disarmed exits kept clear, fire services as per regulations).</p>`,
        },
      ],
    },
    {
      id: "electricite",
      title: "Electrical",
      topics: [
        {
          id: "generation",
          title: "Generation: VFG, APU, ground power",
          layers: ["electrique"],
          components: ["vfg", "gcu", "apu-gen", "ext-pwr"],
          view: "engine",
          keywords: "variable frequency generator 230 V IDG CSD excitation voltage",
          html: `<p>Generators produce three-phase alternating current. The frequency f = (number of pole pairs × speed) / 60 depends on engine speed.</p>
<ul><li>Conventional generation: <strong>IDG</strong> (constant speed drive + generator) → 115 V / fixed <strong>400 Hz</strong>.</li><li>Modern generation: directly driven <strong>VFG</strong> → variable frequency (≈ 360–800 Hz), simpler and more reliable; equipment is designed to accept it.</li></ul>
<p>The <strong>GCU</strong> regulates the voltage (through the excitation) and protects against overvoltage, undervoltage, frequency faults and differential faults. Two AC sources are not paralleled unless synchronised; with variable frequency, each generator supplies its own busbar (no paralleling).</p>
${a350(`<p>Four <strong>230 V AC</strong> VFGs (two per engine), APU generator, 115 V AC 400 Hz ground power receptacles, ram air turbine (RAT). 230 V halves the current for the same power: lighter cables.</p>`)}
${exam(`<ul><li>P = U·I·cos φ; apparent power in kVA.</li><li>IDG/VFG disconnection: permanent in flight.</li></ul>`)}`,
        },
        {
          id: "distribution",
          title: "Conversion, distribution and protection",
          layers: ["electrique"],
          components: ["atru", "sspc", "static-inv", "bat"],
          view: "front",
          keywords: "TRU ATRU static inverter busbars circuit breakers SSPC 28 V DC",
          html: `<ul><li><strong>TRU</strong>: transformer-rectifier, AC → 28 V DC (avionics, controls).</li><li><strong>ATRU</strong>: auto-transformer-rectifier, 230 V AC → ±270 V DC (electric actuators, high-power motors).</li><li><strong>Static inverter</strong>: battery DC → emergency AC.</li></ul>
<p><strong>Busbars</strong> are ranked: main, essential (supplied in emergency), battery and "hot" battery bus (always powered). <strong>Load shedding</strong> cuts non-essential users (galleys) when a source is lost.</p>
<p>Protection: fuses, thermal and magnetic circuit breakers, solid-state power controllers (SSPC). A circuit breaker that trips in flight is reset only once, unless a procedure says otherwise, and never for a fuel circuit.</p>
${exam(`<p>Batteries: Ni-Cd (thermal runaway), lead-acid, lithium-ion (enhanced monitoring). Capacity in Ah.</p>`)}`,
        },
        {
          id: "secours",
          title: "Emergency: RAT and batteries",
          layers: ["electrique"],
          components: ["rat-gen", "bat", "static-inv"],
          view: "below",
          keywords: "ram air turbine emergency essential battery",
          html: `<p>If all main sources are lost, the batteries supply the essential busbars during the transition, then the ram air turbine (RAT) deploys automatically and drives a generator. The crew then has the flight controls, basic instruments, one radio and essential navigation.</p>
<p>The RAT needs airspeed; at low speed (end of the approach), supply can revert to the batteries.</p>
${a350(`<p>Electrical emergency power (2H+2E architecture): the RAT drives a generator; control is maintained by electric actuators. RAT position simplified on the model.</p>`)}`,
        },
      ],
    },
    {
      id: "pneumatique",
      title: "Pneumatics, air conditioning, pressurisation",
      topics: [
        {
          id: "prelevement",
          title: "Engine bleed air",
          layers: ["pneumatique"],
          components: ["ip-check", "hp-valve", "prsov", "opv", "precooler", "fav", "xbleed", "leak-loop", "bmc", "hp-ground"],
          view: "engine",
          keywords: "bleed air IP HP precooler crossbleed leak",
          html: `<p>Air is bled from the compressor: <strong>intermediate stage</strong> in normal operation, <strong>HP stage</strong> at low engine speed (HP valve open, IP check valve closed by the back-pressure). It is then pressure-regulated (<strong>PRSOV</strong>), protected against overpressure (<strong>OPV</strong>) and cooled in the <strong>precooler</strong> by fan air (FAV valve).</p>
<p>Users: air conditioning and pressurisation, wing and nacelle anti-ice, engine start, pressurisation of the hydraulic and water reservoirs.</p>
<p>Overheat detection loops monitor the ducts: a hot-air leak (≈ 200 °C) in the wing or pylon is dangerous; isolation is automatic.</p>
${exam(`<ul><li>Bleeding air increases fuel burn and EGT, and reduces the available thrust.</li><li>Crossbleed closed in normal operation.</li></ul>`)}`,
        },
        {
          id: "conditionnement",
          title: "Air conditioning packs",
          layers: ["pneumatique"],
          components: ["pack-fcv", "pack-hx", "pack-acm", "pack-wx", "ram-door", "mixer", "recirc-fan", "hot-prv", "trim-valve", "lp-ground", "avionics-vent"],
          view: "below",
          keywords: "air cycle machine bootstrap expansion turbine water separator trim air recirculation",
          html: `<p>"Bootstrap" air cycle: bleed air → <strong>primary heat exchanger</strong> → ACM <strong>compressor</strong> (it heats up) → <strong>main heat exchanger</strong> → water separation → <strong>turbine</strong> (expansion: large temperature drop; it drives the compressor and the fan) → mixer.</p>
<p>The mixer also receives <strong>recirculated</strong>, filtered (HEPA) cabin air. Each zone's temperature is fine-tuned by the <strong>trim air</strong> valves: the packs supply air for the coldest zone, and hot air is added for the others.</p>
${exam(`<ul><li>The ACM turbine produces the cooling by expansion.</li><li>Pack valve closed during engine start and on FIRE.</li></ul>`)}`,
        },
        {
          id: "pressurisation",
          title: "Pressurisation",
          layers: ["pneumatique"],
          components: ["cpc", "outflow", "safety-valve"],
          view: "side",
          keywords: "cabin altitude differential outflow valve safety valve cabin rate",
          html: `<p>Air enters at a roughly constant flow; cabin pressure is set by the opening of the <strong>outflow valves</strong>: closing = pressure ↑ = cabin altitude ↓.</p>
<ul><li>Maximum regulatory <strong>cabin altitude</strong> in normal operation: <strong>8000 ft</strong>.</li><li>Maximum differential pressure limited by the structure; positive and negative safety valves.</li><li>Comfortable cabin rate: about +500 ft/min in the climb, −300 ft/min in the descent.</li><li>Excessive cabin altitude warning around 9550–10,000 ft; passenger masks around 14,000 ft.</li></ul>
${a350(`<p>Cabin altitude about 6000 ft in cruise: the composite structure tolerates a higher differential, which improves comfort (less mild hypoxia, less fatigue).</p>`)}
${exam(`<p>Explosive decompression: under 0.5 s, faster than the lungs can decompress. Immediate actions: masks, emergency descent.</p>`)}`,
        },
      ],
    },
    {
      id: "givrage",
      title: "Ice and rain protection",
      topics: [
        {
          id: "antigivrage",
          title: "Wing and nacelle anti-ice",
          layers: ["antigivrage"],
          components: ["wai-valve", "eai-valve", "piccolo", "ice-det"],
          view: "wing",
          keywords: "anti-ice de-ice hot air piccolo boots ice detection",
          html: `<ul><li><strong>Anti-ice</strong>: prevents ice from forming (continuous operation, hot air or electric).</li><li><strong>De-ice</strong>: periodically removes ice that has formed (pneumatic boots on propeller aircraft).</li></ul>
<p>On jets: hot air bled from the engines is sent into the <strong>outboard slats</strong> through perforated tubes (piccolo tubes) and into the nacelle <strong>air intake lip</strong>. The nacelle anti-ice valves stay open if their electrical control is lost.</p>
<p>The <strong>ice detector</strong> (vibrating probe) signals accretion. Icing conditions: TAT ≤ +10 °C on the ground and at take-off (SAT in flight) with visible moisture.</p>
${exam(`<ul><li>Engine anti-ice before entering icing conditions; wing anti-ice as soon as ice accretes (or per procedure).</li><li>Using anti-ice increases fuel burn and EGT.</li></ul>`)}`,
        },
        {
          id: "sondes-pare-brise",
          title: "Heated windshields and probes",
          layers: ["antigivrage"],
          components: ["wshld", "probe-heat", "pitot", "aoa", "tat", "static", "drain-mast"],
          view: "front",
          keywords: "window heat probe heat pitot heating rain repellent",
          html: `<p>Electrically heated windshields (conductive film): anti-ice, demisting and <strong>bird-strike resistance</strong> (warm glass is more flexible). Against rain: hydrophobic coating and wipers.</p>
<p>Pitot, angle-of-attack, TAT probes and static ports are heated automatically: an iced pitot probe falsifies the airspeed (blocked with the drain open → speed ↓; drain also blocked → the airspeed behaves like an altimeter).</p>`,
        },
      ],
    },
    {
      id: "moteurs",
      title: "Engines",
      topics: [
        {
          id: "turbofan",
          title: "Three-shaft turbofan (Trent XWB-84)",
          parts: ["engine-*", "fan-*", "pylon-*"],
          components: ["core", "speed", "egt", "vib", "agb"],
          layers: ["moteur"],
          view: "engine",
          anim: { fan: 1 },
          controls: ["fan"],
          keywords: "bypass ratio N1 N2 N3 thrust fan compressor turbine combustion",
          html: `<p>The turbofan accelerates a large mass of air a little (fan) rather than a small mass a lot: <strong>better propulsive efficiency</strong>, less noise. Thrust F = ṁ·(Vexit − Vinlet).</p>
<h2>Three shafts</h2><p>Three concentric shafts: <strong>LP</strong> (fan + LP turbine, speed N1), <strong>IP</strong> (compressor + IP turbine, N2), <strong>HP</strong> (compressor + HP turbine, N3). Each spool turns at its optimum speed, which reduces the number of stages.</p>
<h2>Brayton cycle</h2><p>Compression (adiabatic) → combustion at nearly constant pressure → expansion in the turbines → exhaust. Monitored parameters: shaft speeds, turbine gas temperature (<strong>TGT/EGT</strong>), fuel flow, oil, vibration.</p>
${a350(`<p>Rolls-Royce Trent XWB-84: 84,000 lbf of thrust, fan ≈ 3 m in diameter (22 blades), bypass ratio ≈ 9.3.</p>`)}
${exam(`<ul><li>Thrust ↓ when temperature or altitude ↑ (density ↓).</li><li>Flat-rated engine: constant thrust up to a limiting temperature.</li></ul>`)}`,
        },
        {
          id: "fadec",
          title: "FADEC control and engine fuel",
          components: ["fadec", "fmu", "hp-pump", "fcoc", "vsv", "bleed-handling"],
          layers: ["moteur"],
          view: "engine",
          keywords: "FADEC EEC two channels surge VSV bleed valves protections",
          html: `<p>The <strong>FADEC</strong> (Full Authority Digital Engine Control) fully controls the engine: fuel flow, variable stator vane (VSV) angle, bleed valves, start, ignition, reversers, protections (overspeed, temperature).</p>
<ul><li><strong>Two-channel</strong> computer (active / standby), supplied by a dedicated alternator.</li><li>Prevention of <strong>surge</strong> (compressor blade stall, flow reversal): VSVs and bleed valves during transients.</li><li>Fuel/oil heat exchanger: warms the fuel (ice crystals) and cools the oil.</li></ul>`,
        },
        {
          id: "demarrage",
          title: "Start and ignition",
          components: ["ats", "sav", "igniters", "xbleed", "apu-bleed"],
          layers: ["moteur", "pneumatique"],
          view: "engine",
          keywords: "air turbine starter hot start hung start continuous ignition",
          html: `<p>Automatic sequence: start valve open → the air turbine starter (air from the APU, the other engine or a ground cart) turns the HP shaft → ignition then fuel at the right speed → acceleration → starter cut-out at the scheduled speed → stabilised idle.</p>
<h2>Abnormal starts</h2><ul><li><strong>Hot start</strong>: excessive EGT.</li><li><strong>Hung start</strong>: speed stabilises below idle.</li><li><strong>No light-off</strong>: dry motoring to clear the fuel.</li></ul>
<p>Continuous ignition in heavy rain, turbulence, icing, and for take-off and landing on contaminated runways, according to procedures.</p>`,
        },
        {
          id: "inverseurs",
          title: "Thrust reversers",
          parts: ["reverser-*", "engine-*"],
          components: ["rev-act"],
          layers: ["moteur"],
          view: "engine",
          anim: { reverser: 1, fan: 1 },
          controls: ["reverser"],
          keywords: "reverse translating cowl cascades locks",
          html: `<p>On a high-bypass turbofan the reverser acts on the <strong>bypass flow</strong>: the cowl moves aft, blocker doors close the cold duct and the air is turned forward through <strong>cascades</strong>.</p>
<p>Most effective at high speed; reduced towards the end of the landing roll (around 70 kt) to avoid re-ingesting gas and debris. Several independent locks prevent deployment in flight; deployment is possible only on the ground (air/ground signal, thrust levers at idle).</p>
${exam(`<p>Reversers are not credited in the certified landing distances on a dry runway.</p>`)}`,
        },
        {
          id: "huile",
          title: "Lubrication",
          components: ["oil-tank", "oil-sensors"],
          layers: ["moteur"],
          view: "engine",
          keywords: "oil pressure temperature consumption chip detector",
          html: `<p>Closed loop: tank → pressure pump → filter → bearings and accessory gearbox → scavenge pumps → de-aerator → cooling (fuel/oil heat exchanger) → tank.</p>
<p>Monitoring: pressure, temperature, quantity, filter clogging, <strong>magnetic chip detectors</strong>. The level is checked shortly after shutdown (the oil then drains back into the sumps).</p>`,
        },
      ],
    },
    {
      id: "apu",
      title: "APU",
      topics: [
        {
          id: "apu",
          title: "Auxiliary power unit",
          parts: ["apu"],
          components: ["apu-core", "apu-ecb", "apu-bleed", "apu-inlet", "apu-starter", "apu-gen", "apu-fuel"],
          layers: ["pneumatique", "electrique"],
          view: "tail",
          keywords: "APU start automatic shutdown envelope air electrical",
          html: `<p>A small <strong>constant-speed</strong> gas turbine in the tail cone. On the ground it supplies electrical power and air (air conditioning, engine start) without ground equipment, and in flight it serves as a backup source.</p>
<ul><li>Electric start (batteries or network), air intake flap opened first.</li><li>Automatic shutdowns: overspeed, fire (on the ground), temperature, loss of oil pressure…</li><li>Envelope: limited start and operating altitudes; bleed air limited at altitude.</li></ul>`,
        },
      ],
    },
    {
      id: "incendie",
      title: "Fire protection",
      topics: [
        {
          id: "detection",
          title: "Fire and smoke detection",
          components: ["fire-loop-eng", "fire-loop-apu", "smoke-cargo", "smoke-lav", "smoke-avio"],
          layers: ["incendie"],
          view: "below",
          keywords: "detection loop resistance capacitance eutectic optical smoke",
          html: `<p>Engine and APU fire detection by dual <strong>continuous loops</strong> (A and B): an element whose resistance or capacitance changes with temperature, or a pneumatic loop (expanding gas). AND logic (both loops) to avoid false alarms, OR if one loop has failed.</p>
<p>Smoke: <strong>optical</strong> (light scattering) or ionisation detectors in the holds, lavatories and avionics bay.</p>
<h2>Fire classes</h2><div class="tw"><table><tbody><tr><td>A</td><td>Solids (paper, fabric)</td><td>Water, halon</td></tr><tr><td>B</td><td>Flammable liquids</td><td>Halon, CO₂, powder — never water</td></tr><tr><td>C</td><td>Gases</td><td>Shut off the supply</td></tr><tr><td>D</td><td>Metals</td><td>Special powder</td></tr><tr><td>Electrical</td><td>Live equipment</td><td>Halon, CO₂; cut the power</td></tr></tbody></table></div>`,
        },
        {
          id: "extinction",
          title: "Extinguishing",
          components: ["fire-bottle-eng", "fire-bottle-apu", "cargo-bottle"],
          layers: ["incendie"],
          view: "engine",
          keywords: "fire bottle squib FIRE pushbutton discharge cargo halon",
          html: `<p>Engine fire: the <strong>FIRE</strong> pushbutton isolates the engine (LP fuel valve, hydraulics, bleed, generators) and arms the extinguishers; the discharge (<strong>DISCH</strong>) fires a pyrotechnic squib that ruptures the bottle head. Two bottles per engine, the second if the fire persists.</p>
<p>Holds: an initial high-rate discharge then a reduced flow to keep the concentration up for the diversion time (decisive for long-haul and EDTO flights).</p>`,
        },
      ],
    },
    {
      id: "secours",
      title: "Oxygen and emergency equipment",
      topics: [
        {
          id: "oxygene",
          title: "Crew and passenger oxygen",
          components: ["crew-o2", "crew-mask", "pax-mask"],
          layers: ["oxygene"],
          view: "side",
          keywords: "quick-donning mask diluter demand 100 % overpressure automatic deployment 14000 ft",
          html: `<ul><li><strong>Crew</strong>: high-pressure gaseous oxygen; quick-donning masks (under 5 s); <strong>diluter-demand</strong> regulator (N = mixed, 100 %, EMERGENCY = overpressure against smoke).</li><li><strong>Passengers</strong>: masks drop automatically when the cabin altitude exceeds ~14,000 ft; the mask must be pulled to start the flow. Enough duration for the emergency descent.</li><li>Therapeutic oxygen and portable bottles for the cabin crew.</li></ul>
${exam(`<p>Never grease an oxygen fitting: risk of spontaneous ignition (oil + oxygen under pressure).</p>`)}`,
        },
        {
          id: "evacuation",
          title: "Evacuation and emergency lighting",
          parts: ["doors"],
          components: ["slide", "emer-light", "elt"],
          layers: ["oxygene", "feux"],
          view: "side",
          keywords: "slide raft ELT emergency lighting floor path marking",
          html: `<p>Slides (some usable as rafts), self-powered emergency lighting and floor path marking, emergency locator transmitter (ELT 406 MHz), life jackets, portable extinguishers, crash axes, smoke hoods (PBE), first-aid kits.</p>`,
        },
      ],
    },
    {
      id: "feux",
      title: "External lights",
      topics: [
        {
          id: "feux",
          title: "Navigation, anti-collision and landing lights",
          layers: ["feux"],
          view: "top",
          keywords: "navigation red green white strobe beacon landing lights logo",
          html: `<div class="tw"><table><thead><tr><th>Light</th><th>Colour / position</th><th>Use</th></tr></thead><tbody>
<tr><td>Navigation</td><td>Red left, green right (110°), white rear (140°)</td><td>On whenever powered</td></tr>
<tr><td>Anti-collision (beacon)</td><td>Flashing red, top/bottom</td><td>Before engine start, until engines are shut down</td></tr>
<tr><td>Strobes</td><td>White, wingtips and tail</td><td>On the runway and in flight</td></tr>
<tr><td>Landing</td><td>White, forward-facing</td><td>Take-off, and below FL100</td></tr>
<tr><td>Taxi / take-off, runway turn-off</td><td>Nose gear, sides</td><td>Taxiing, exits</td></tr>
<tr><td>Logo, wing inspection</td><td>Tail, fuselage</td><td>Identification, ice checks</td></tr></tbody></table></div>`,
        },
      ],
    },
  ],
};
