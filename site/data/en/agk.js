// 021 — Aircraft general knowledge (AGK)
import piston from "./piston.js";
import { exam, a350 } from "../_h.js";
const q = (question, answer) => `<details class="q"><summary>${question}</summary><p>${answer}</p></details>`;

export default {
  code: "021",
  id: "agk",
  name: "Aircraft general knowledge",
  chapters: [
    {
      id: "eclatees",
      title: "Exploded views",
      topics: [
        {
          id: "avion",
          title: "Exploded view of the whole aircraft",
          explode: "aircraft",
          keywords: "exploded view section fuselage wing engine empennage gear assembly",
          html: "<p>The aircraft is taken apart into its <strong>major assemblies</strong>, as they are built separately and joined on the final assembly line:</p><ul><li><strong>Fuselage</strong> in five sections: nose and flight deck, forward fuselage, centre fuselage (it carries the centre wing box and the main gear), aft fuselage, tail cone supporting the empennage. The joining frames show at the cuts.</li><li><strong>Wings</strong>: the structural box, with the slats (and the inboard droop nose) moved forward, flaps and ailerons aft, spoilers up.</li><li><strong>Engines</strong> moved away from the wing, then taken apart along their axis: lip and intake, fan, cowls, reverser, core, nozzle; the pylon stays above.</li><li><strong>Empennage</strong>: trimmable horizontal stabiliser and elevators, fin and rudder, APU in the tail cone.</li><li><strong>Landing gear</strong> and <strong>belly fairing</strong>.</li></ul><p>Section numbering is indicative. The \"Systems\" menu still works: with a single system shown, the \"Explode\" button pulls out its equipment.</p>",
        },
        {
          id: "hydraulique",
          title: "Exploded view: Hydraulics",
          layers: ["hydraulique"],
          explode: "hydraulique",
          keywords: "exploded view hydraulics equipment",
          html: "<p>Two independent systems, <strong>green</strong> and <strong>yellow</strong>, at <strong>5000 psi</strong>, with no fluid exchange between them. Each engine drives one pump of each system: shutting down an engine does not lose a system. Read the board as a chain: <strong>generation</strong> (engine-driven pumps, electric pumps for ground use), <strong>storage and conditioning</strong> (pressurised reservoirs, filters, accumulators, fuel-cooled heat exchangers), <strong>protection</strong> (relief valves, priority valves, fire shut-off valves), then the <strong>users</strong>.</p><p>The third source is not a hydraulic system: the <strong>electro-hydrostatic actuators (EHA/EBHA)</strong> are powered electrically and carry their own pump and fluid (2H + 2E architecture).</p><p class=\"muted small\">In the 3D view: the aircraft turns to X-ray, the system network stays in place and each item of equipment is pulled out onto a board above the aircraft, ordered from nose to tail. A line links it to where it is installed (coloured dot). Click an item to open its page; the \"Reassemble\" button, below the view, puts everything back. Each item is a cut-away: housing sliced in two, internal parts and fluid animated in real time, and the network pipes are open to show the fluid flowing through them.</p>",
        },
        {
          id: "carburant",
          title: "Exploded view: Fuel",
          layers: ["carburant"],
          explode: "carburant",
          keywords: "exploded view fuel equipment",
          html: "<p>Three tanks in the wing box (two wing tanks, one centre tank). The board follows the fuel path: <strong>refuel</strong> (pressure refuel coupling, refuel valves), <strong>storage and gauging</strong> (quantity and temperature probes, water drains, NACA vent with flame arrestor), then <strong>feed</strong> (booster pumps, crossfeed valve, low-pressure fire shut-off valves to each engine, APU line).</p><p>Key point: the LP valve is the boundary between the aircraft system and the engine; it closes with the FIRE pushbutton or the ENG MASTER switch.</p><p class=\"muted small\">In the 3D view: the aircraft turns to X-ray, the system network stays in place and each item of equipment is pulled out onto a board above the aircraft, ordered from nose to tail. A line links it to where it is installed (coloured dot). Click an item to open its page; the \"Reassemble\" button, below the view, puts everything back. Each item is a cut-away: housing sliced in two, internal parts and fluid animated in real time, and the network pipes are open to show the fluid flowing through them.</p>",
        },
        {
          id: "electrique",
          title: "Exploded view: Electrical",
          layers: ["electrique"],
          explode: "electrique",
          keywords: "exploded view electrical equipment",
          html: "<p><strong>Variable-frequency AC</strong> network (230 V, 360-800 Hz): four <strong>VFGs</strong> (two per engine), each controlled by its <strong>GCU</strong>, plus the APU generator and the ground power receptacles. The board then shows <strong>conversion</strong> (230/115 V ATUs, transformer rectifier units (TRU) for 28 V DC, static inverter), <strong>storage</strong> (batteries) and <strong>distribution</strong> (primary and secondary centres).</p><p>Emergency: the <strong>RAT</strong> deploys automatically on total loss of generators and powers the essential buses.</p><p class=\"muted small\">In the 3D view: the aircraft turns to X-ray, the system network stays in place and each item of equipment is pulled out onto a board above the aircraft, ordered from nose to tail. A line links it to where it is installed (coloured dot). Click an item to open its page; the \"Reassemble\" button, below the view, puts everything back. Each item is a cut-away: housing sliced in two, internal parts and fluid animated in real time, and the network pipes are open to show the fluid flowing through them.</p>",
        },
        {
          id: "pneumatique",
          title: "Exploded view: Pneumatics, air conditioning and APU",
          layers: ["pneumatique"],
          explode: "pneumatique",
          keywords: "exploded view pneumatics, air conditioning and apu equipment",
          html: "<p>The board brings together three groups that follow each other physically: <strong>engine bleed</strong> (intermediate-stage check valve, HP valve, PRSOV, OPV, precooler and fan air valve, crossbleed, leak detection), <strong>air conditioning</strong> (pack flow control valve, heat exchangers, air cycle machine, water extractor, mixer, recirculation and HEPA filters, zone trim air) and <strong>pressurisation</strong> (controllers, outflow valves, safety valves).</p><p>The APU, a source of air and electrical power on the ground, is shown with its bleed valve and air intake door.</p><p class=\"muted small\">In the 3D view: the aircraft turns to X-ray, the system network stays in place and each item of equipment is pulled out onto a board above the aircraft, ordered from nose to tail. A line links it to where it is installed (coloured dot). Click an item to open its page; the \"Reassemble\" button, below the view, puts everything back. Each item is a cut-away: housing sliced in two, internal parts and fluid animated in real time, and the network pipes are open to show the fluid flowing through them.</p>",
        },
        {
          id: "antigivrage",
          title: "Exploded view: Ice protection",
          layers: ["antigivrage"],
          explode: "antigivrage",
          keywords: "exploded view ice protection equipment",
          html: "<p>Two techniques: <strong>hot bleed air</strong> for the wing slats (wing anti-ice valves, piccolo tubes) and the engine intakes (nacelle anti-ice valves), and <strong>electrical heating</strong> for the windshield, the probes and the drain masts. Ice detectors alert the crew.</p><p>Key point: <strong>anti-icing</strong> prevents ice from forming (continuous protection), <strong>de-icing</strong> removes it once formed.</p><p class=\"muted small\">In the 3D view: the aircraft turns to X-ray, the system network stays in place and each item of equipment is pulled out onto a board above the aircraft, ordered from nose to tail. A line links it to where it is installed (coloured dot). Click an item to open its page; the \"Reassemble\" button, below the view, puts everything back. Each item is a cut-away: housing sliced in two, internal parts and fluid animated in real time, and the network pipes are open to show the fluid flowing through them.</p>",
        },
        {
          id: "incendie",
          title: "Exploded view: Fire protection",
          layers: ["incendie"],
          explode: "incendie",
          keywords: "exploded view fire protection equipment",
          html: "<p>Each zone pairs <strong>detection</strong> with <strong>extinguishing</strong>: engines (dual detection loops, two bottles per engine), APU (detection, bottle, automatic shutdown on the ground), cargo holds (smoke detectors, fast-discharge then metered bottles), lavatories and avionics.</p><p>Key point: two detection loops per engine zone, AND logic to avoid false alarms, OR logic when one loop has failed.</p><p class=\"muted small\">In the 3D view: the aircraft turns to X-ray, the system network stays in place and each item of equipment is pulled out onto a board above the aircraft, ordered from nose to tail. A line links it to where it is installed (coloured dot). Click an item to open its page; the \"Reassemble\" button, below the view, puts everything back. Each item is a cut-away: housing sliced in two, internal parts and fluid animated in real time, and the network pipes are open to show the fluid flowing through them.</p>",
        },
        {
          id: "commandes",
          title: "Exploded view: Flight controls",
          layers: ["commandes"],
          explode: "commandes",
          keywords: "exploded view flight controls equipment",
          html: "<p><strong>Fly-by-wire</strong>: inputs from the <strong>sidesticks and pedals</strong> go to the <strong>PRIM and SEC</strong> computers, which drive the <strong>servo-controls</strong> of each surface (ailerons, spoilers, elevators, rudder) and the <strong>THS screw jack</strong>. Slats and flaps are moved by <strong>power control units (PCU)</strong> driving transmission shafts, protected by <strong>wing tip brakes (WTB)</strong> against asymmetry.</p><p>Position sensors and accelerometers close the loop of the control laws.</p><p class=\"muted small\">In the 3D view: the aircraft turns to X-ray, the system network stays in place and each item of equipment is pulled out onto a board above the aircraft, ordered from nose to tail. A line links it to where it is installed (coloured dot). Click an item to open its page; the \"Reassemble\" button, below the view, puts everything back. Each item is a cut-away: housing sliced in two, internal parts and fluid animated in real time, and the network pipes are open to show the fluid flowing through them.</p>",
        },
        {
          id: "train",
          title: "Exploded view: Landing gear",
          layers: ["train"],
          explode: "train",
          keywords: "exploded view landing gear equipment",
          html: "<p>From top to bottom of the board: <strong>structure and shock absorption</strong> (oleo-pneumatic shock absorbers of the main and nose gear), <strong>retraction</strong> (retraction actuators, uplocks, door actuators, position sensors), <strong>braking</strong> (carbon brakes, servo-valves, anti-skid tachometers), nose wheel <strong>steering</strong> and tyre pressure <strong>monitoring</strong>.</p><p>Key point: if normal extension is lost, gravity extension releases the uplocks; the gear falls under its own weight and drag.</p><p class=\"muted small\">In the 3D view: the aircraft turns to X-ray, the system network stays in place and each item of equipment is pulled out onto a board above the aircraft, ordered from nose to tail. A line links it to where it is installed (coloured dot). Click an item to open its page; the \"Reassemble\" button, below the view, puts everything back. Each item is a cut-away: housing sliced in two, internal parts and fluid animated in real time, and the network pipes are open to show the fluid flowing through them.</p>",
        },
        {
          id: "moteur",
          title: "Exploded view: Engine",
          layers: ["moteur"],
          explode: "moteur",
          keywords: "exploded view engine equipment",
          html: "<p>The three-spool engine is surrounded by its equipment: <strong>control</strong> (dual-channel EEC/FADEC, FMU, HP pump), <strong>oil</strong> (tank, fuel/oil heat exchanger, sensors and chip detectors), <strong>accessories</strong> (AGB driven by the HP spool), <strong>start and ignition</strong> (pneumatic starter and its valve, igniters), compressor <strong>variable geometry and bleed</strong>, <strong>monitoring</strong> (TGT, N1/N2/N3, vibration) and <strong>thrust reverser</strong>.</p><p class=\"muted small\">In the 3D view: the aircraft turns to X-ray, the system network stays in place and each item of equipment is pulled out onto a board above the aircraft, ordered from nose to tail. A line links it to where it is installed (coloured dot). Click an item to open its page; the \"Reassemble\" button, below the view, puts everything back. Each item is a cut-away: housing sliced in two, internal parts and fluid animated in real time, and the network pipes are open to show the fluid flowing through them.</p>",
        },
        {
          id: "oxygene",
          title: "Exploded view: Oxygen and evacuation",
          layers: ["oxygene"],
          explode: "oxygene",
          keywords: "exploded view oxygen and evacuation equipment",
          html: "<p>The crew has <strong>gaseous oxygen in bottles</strong> and <strong>quick-donning masks</strong> (on in less than 5 s, with one hand). Passengers have <strong>masks</strong> that drop automatically above about 14,000 ft cabin altitude. The <strong>evacuation slides</strong> are built into the passenger doors.</p><p class=\"muted small\">In the 3D view: the aircraft turns to X-ray, the system network stays in place and each item of equipment is pulled out onto a board above the aircraft, ordered from nose to tail. A line links it to where it is installed (coloured dot). Click an item to open its page; the \"Reassemble\" button, below the view, puts everything back. Each item is a cut-away: housing sliced in two, internal parts and fluid animated in real time, and the network pipes are open to show the fluid flowing through them.</p>",
        },
        {
          id: "feux",
          title: "Exploded view: Exterior lights",
          layers: ["feux"],
          explode: "feux",
          keywords: "exploded view exterior lights navigation strobe beacon landing taxi logo scan",
          html: "<p>Exterior lights fall into three families: <strong>signalling</strong> (navigation lights, strobes, anti-collision beacons: be seen and show the direction of travel), <strong>lighting</strong> (landing, taxi and take-off, runway turn-off lights: see the runway and taxiways) and <strong>inspection or identification</strong> (wing and engine scan lights, logo lights). The emergency lighting of the exits completes the board.</p><p>Key points: steady navigation lights, red on the left, green on the right, white aft; red beacons on before pushback or engine start; white strobes for an aircraft on the runway or in flight. The lights on the nose gear go off with the gear retracted.</p><p class=\"muted small\">In the 3D view: the aircraft turns to X-ray, the system network stays in place and each item of equipment is pulled out onto a board above the aircraft, ordered from nose to tail. A line links it to where it is installed (coloured dot). Click an item to open its page; the \"Reassemble\" button, below the view, puts everything back. Each item is a cut-away: housing sliced in two, internal parts and fluid animated in real time, and the network pipes are open to show the fluid flowing through them.</p>",
        },
        {
          id: "sondes",
          title: "Exploded view: Navigation, communications and recorders",
          layers: ["sondes"],
          explode: "sondes",
          keywords: "exploded view navigation, communications and recorders equipment",
          html: "<p>Read the board by family: <strong>air and inertial data</strong> (pitot probes, static ports, angle-of-attack and temperature probes, ADMs, ADIRUs), <strong>radio navigation and surveillance</strong> (ILS/GLS/GNSS, VOR, DME, radio altimeters, transponder/TCAS, weather radar, TAWS), <strong>communications</strong> (VHF, HF, SATCOM, ELT) and the <strong>recorders</strong> (CVR, FDR) at the back.</p><p>Key point: the probes are tripled and spread on both sides of the nose so that comparison can detect a faulty one.</p><p class=\"muted small\">In the 3D view: the aircraft turns to X-ray, the system network stays in place and each item of equipment is pulled out onto a board above the aircraft, ordered from nose to tail. A line links it to where it is installed (coloured dot). Click an item to open its page; the \"Reassemble\" button, below the view, puts everything back. Each item is a cut-away: housing sliced in two, internal parts and fluid animated in real time, and the network pipes are open to show the fluid flowing through them.</p>",
        },
      ],
    },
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
${q("Why are the cabin windows rounded?", "A sharp corner concentrates stress (high stress concentration factor), which starts fatigue cracks under pressurisation cycles.")}
<h2>Materials</h2><ul><li><strong>Aluminium alloys</strong>: 2000 series (Al-Cu, good fatigue strength, fuselage skin and lower wing), 7000 series (Al-Zn, very strong, upper wing and spars); sensitive to corrosion, protected by cladding (alclad) and paint.</li><li><strong>Titanium</strong>: heat and corrosion resistant (pylons, hot areas, fasteners in composite). <strong>Steel</strong>: landing gear, highly loaded fittings.</li><li><strong>Composites</strong>: fibres (carbon, glass, aramid) in a resin; sandwich structures (skins and honeycomb) for fairings and floors.</li></ul>
<h2>Inspection</h2><p>Visual inspection, dye penetrant, eddy current, ultrasound and radiography detect cracks and delamination; composites need ultrasonic checks after an impact.</p>
<h2>Review questions</h2>${q("Why is the hoop stress in a pressurised fuselage twice the longitudinal stress?", "For a thin cylinder, hoop stress = Δp·R/t and longitudinal stress = Δp·R/(2t).")}${q("Which design philosophy applies to a landing gear?", "Safe-life: the part is replaced at a fixed life, as there is no redundant load path.")}`,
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
${exam(`<ul><li>Upper surface in compression, lower surface in tension in flight.</li><li>MZFW: limit set by bending at the wing root.</li><li>Centre tank fuel used first to keep the wing bending relief.</li></ul>`)}
<h2>Components</h2><ul><li><strong>Spars</strong>: carry bending (caps) and shear (web).</li><li><strong>Ribs</strong>: give the shape, transfer local loads (engine, gear, control surfaces) to the box, divide the tanks (with anti-slosh check valves).</li><li><strong>Stiffened skin</strong>: carries torsion (closed box) and part of the bending.</li></ul>
<h2>Review questions</h2>${q("Which part of the wing is in compression in flight?", "The upper surface (the wing bends upwards).")}${q("Why burn the centre tank fuel first?", "To keep the wing fuel, which relieves bending at the root, as long as possible.")}`,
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
${exam(`<p>The further aft the centre of gravity, the lower the tail downforce: less drag, but less stability.</p>`)}
<h2>Layouts</h2><ul><li><strong>Conventional</strong> (low tail): light, tail in the downwash and slipstream.</li><li><strong>T-tail</strong>: tail clear of the wake in cruise, longer moment arm, but heavier fin and risk of <strong>deep stall</strong> (wing wake at high angle of attack).</li><li><strong>Cruciform</strong>, <strong>V-tail</strong> (combines pitch and yaw functions).</li></ul>
<h2>Review questions</h2>${q("Why is the fin of a twin so large?", "It must counter asymmetric thrust at the minimum control speed after an engine failure.")}${q("What particular risk does a T-tail present?", "Deep stall: at high angle of attack, the wing wake blankets the tail.")}`,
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
<h2>Slides</h2><p>In <strong>armed</strong> mode, the slide girt bar is attached to the floor: opening the door deploys and inflates the slide automatically (gas bottle and air aspiration). In <strong>disarmed</strong> mode (at the gate), the door opens normally. Cargo doors are not plug doors: they open outwards, so cabin pressure tends to push them open. They are held by latches and locks whose position is monitored.</p>
<h2>Certification</h2><p>Demonstration of a <strong>full evacuation in 90 seconds</strong>, with half of the exits available, at night.</p>
${a350(`<p>Four pairs of type A passenger doors, forward and aft cargo doors, bulk hold. Large cabin windows (composite structure).</p>`)}
${exam(`<ul><li>Plug door: cabin pressure holds it shut.</li><li>Armed = slide deploys on opening.</li><li>90 s, 50 % of the exits.</li></ul>`)}
<ul><li>Non-plug doors (cargo) are held by hooks and locks; indicators and a monitoring system detect an unlocked door before take-off.</li><li>A <strong>vent door</strong> prevents pressurisation if a door is not properly locked.</li><li>Windows have several panes (outer structural, inner fail-safe) and a small breather hole in the middle pane.</li></ul>
<h2>Review questions</h2>${q("Why can a plug door not be opened in flight?", "The pressure differential presses it against its frame; the force needed is beyond human strength.")}${q("What happens if an armed door is opened?", "The slide deploys and inflates automatically.")}`,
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
${exam(`<p>+2.5 / −1 g (clean), +2 / 0 g (flaps down); ultimate = 1.5 × limit.</p>`)}
<ul><li><strong>Stress</strong> = force / area; <strong>strain</strong> = relative elongation. Below the elastic limit, the part returns to its shape; beyond it, permanent deformation, then failure.</li><li><strong>Buckling</strong> threatens thin parts in compression (upper wing skin, stringers).</li><li><strong>Corrosion</strong> (galvanic between dissimilar metals, filiform, intergranular) reduces strength and starts cracks.</li></ul>
<h2>Review questions</h2>${q("Limit load factor +2.5 g: which ultimate load factor must the structure withstand?", "3.75 g (× 1.5), for at least 3 s without failure.")}${q("For a pressurised structure, which parameter governs fatigue?", "The number of cycles (flights), more than the number of hours.")}`,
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
${exam(`<ul><li>Normal law: n in pitch, roll rate in roll.</li><li>Direct: deflection ∝ stick, no protection.</li><li>Hardware and software dissimilarity against common-mode failures.</li></ul>`)}
<h2>Conventional and powered controls</h2><ul><li><strong>Mechanical</strong> controls (cables, rods, bellcranks); <strong>reversible</strong> powered controls (part of the load fed back to the pilot) or <strong>irreversible</strong> (artificial feel: springs, feel units scheduled with dynamic pressure).</li><li>Fly-by-wire: no linkages, but needs redundancy, dissimilarity and a back-up mode (on some aircraft, mechanical back-up of rudder and THS; on the A350, electrical back-up).</li></ul>
<h2>Review questions</h2>${q("In Airbus normal law, what does the stick command in pitch?", "A load factor (with automatic trim).")}${q("Why use computers of different design?", "So that a single design error (common mode) cannot affect all computers.")}`,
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
${exam(`<ul><li>Aileron down = up-going wing = more induced drag = adverse yaw.</li><li>Roll spoilers on the down-going wing only.</li></ul>`)}
<h2>Review questions</h2>${q("To turn left, which spoilers deploy?", "Those on the left wing (down-going wing).")}${q("Why lock out the outboard aileron at high speed?", "To prevent aileron reversal caused by wing twist.")}${q("How is adverse yaw handled with fly-by-wire?", "The computers coordinate the rudder automatically (and the spoilers reduce the drag difference).")}`,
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
${exam(`<ul><li>THS = pitch trim, set for take-off according to the CG.</li><li>Ball screw + no-back.</li></ul>`)}
<ul><li>On conventional aircraft, trim is by <strong>tab</strong> or THS; a THS running away or jammed at full travel can make pitch control very difficult: hence cut-outs and back-up controls.</li><li>Trim load: the THS carries the balancing load; the elevator is only used for manoeuvres.</li></ul>
<h2>Review questions</h2>${q("Why does the THS have an irreversible brake (no-back)?", "So that aerodynamic loads cannot move it by themselves.")}${q("Forward CG at take-off: what THS setting?", "More nose-up.")}`,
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
<h2>Yaw damper</h2><p>Swept-wing aircraft are prone to <strong>Dutch roll</strong>, a coupled yaw-roll oscillation. The yaw damper deflects the rudder automatically to damp it. <strong>Turn coordination</strong> is a separate function, usually provided by the same computers.</p>
${exam(`<ul><li>Dutch roll: lateral stability (effective dihedral) strong relative to directional stability.</li><li>Rudder travel reduced as speed increases.</li></ul>`)}
<h2>Engine failure</h2><ul><li>The live engine creates a yawing moment = thrust × arm. The rudder has to balance it; its effectiveness grows as V², hence a minimum speed: <strong>VMCG</strong> on the ground, <strong>VMCA</strong> in flight.</li><li>VMC increases with thrust (dense air, low altitude) and with an aft centre of gravity (shorter fin arm).</li><li><strong>Beta target</strong> (Airbus): on take-off with an engine failed, the slip indicator is replaced by a sideslip target. It is zeroed with the pedals: this is the minimum-drag sideslip, not ball centred.</li></ul><h2>Dutch roll or spiral</h2><div class="tw"><table><thead><tr><th></th><th>Dutch roll</th><th>Spiral instability</th></tr></thead><tbody><tr><td>Motion</td><td>Yaw + roll oscillation, a few seconds</td><td>Bank increasing slowly, no oscillation</td></tr><tr><td>Cause</td><td>Strong dihedral effect, weak directional stability</td><td>Strong directional stability, weak dihedral effect</td></tr><tr><td>Made worse by</td><td>Sweep, high altitude, low speed</td><td>Little dihedral or anhedral</td></tr><tr><td>Remedy</td><td>Yaw damper</td><td>Piloting or fly-by-wire</td></tr></tbody></table></div>
<h2>Review questions</h2>${q("Why does rudder travel decrease with speed?", "To limit fin loads, which grow with dynamic pressure.")}${q("What does the yaw damper do?", "It moves the rudder automatically to damp Dutch roll. Turn coordination is another function, even though the same computers provide it.")}${q("Why is VMCA higher at sea level than at altitude?", "The live engine gives more thrust in dense air, so there is a larger yawing moment to balance.")}`,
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
${exam(`<ul><li>Flaps: CL max ↑, stalling α ↓. Slats: CL max ↑, stalling α ↑.</li><li>Asymmetry → WTB.</li></ul>`)}
<h2>Review questions</h2>${q("What does a wing tip brake (WTB) do?", "It locks the slat or flap transmission in case of asymmetry, overspeed or uncommanded movement.")}${q("Why a torque shaft common to both wings?", "To guarantee surface symmetry mechanically.")}`,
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
${exam(`<p>Without ground spoilers the landing distance increases sharply: the weight stays on the wing and braking is poor.</p>`)}
<ul><li>Speedbrakes can be inhibited or retracted automatically in some conditions (high angle of attack, go-around thrust, flaps FULL depending on type).</li><li>Ground spoilers are also used for braking during a rejected take-off.</li></ul>
<h2>One surface, three functions</h2><div class="tw"><table><thead><tr><th>Function</th><th>Surfaces</th><th>Symmetry</th><th>Purpose</th></tr></thead><tbody><tr><td>Roll assistance</td><td>Some spoilers</td><td>One wing only (down-going)</td><td>Roll, with less adverse yaw</td></tr><tr><td>Speedbrakes</td><td>Some of the spoilers</td><td>Symmetrical, partial deflection</td><td>Drag ↑ in flight</td></tr><tr><td>Ground spoilers</td><td>All</td><td>Symmetrical, full deflection</td><td>Destroy lift</td></tr></tbody></table></div><ul><li>Orders add up: with speedbrakes out, a roll order partly retracts the spoilers on the up-going wing. Roll has priority.</li><li><strong>Ground spoiler logic</strong>: armed + thrust levers at idle + main gears on the ground. If only one gear touches, some aircraft first extend them partially, to put the second one down gently.</li><li>They do not stop the aircraft by themselves: their effect is to load the wheels. Braking force is μ × (weight − lift).</li><li><strong>Load alleviation</strong>: in a gust, spoilers and ailerons move up briefly to reduce wing bending.</li></ul>
<h2>Review questions</h2>${q("Effect of extended speedbrakes on stall speed?", "It increases slightly (loss of lift).")}${q("Which signals deploy armed ground spoilers?", "Wheel touchdown (shock absorber compression, wheel spin-up) or reverser selection.")}${q("At touchdown lift is still 40 % of weight and μ = 0.4. What do ground spoilers bring?", "Without them braking force is 0.4 × 60 % = 24 % of weight; with lift removed it rises to 40 % of weight: +67 %.")}`,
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
<h2>A350 architecture</h2><ul><li>Two independent systems, <strong>green</strong> and <strong>yellow</strong>, pressurised at the same time with no fluid exchange, at <strong>5000 psi</strong> (≈ 345 bar), versus 3000 psi on the previous generation: for the same force, smaller and lighter actuators and pipes.</li><li>Each system: <strong>two engine-driven pumps (EDP), one on each engine</strong>, one electric pump for ground use (engines stopped), a self-pressurised ("bootstrap", ≈ 70 psi) reservoir, filters, one accumulator.</li><li>As a result, after an engine shutdown both systems are still supplied by the pumps on the other engine. Losing a system takes a leak, an overheat or two pump failures.</li><li>Two electrical control networks (<strong>2E</strong>): electro-hydrostatic actuators (EHA, EBHA) replace the third hydraulic system. A total hydraulic failure still leaves aircraft control.</li></ul>
<h2>Who uses what (A350-900, simplified)</h2><div class="tw"><table><thead><tr><th></th><th>Green</th><th>Yellow</th></tr></thead><tbody><tr><td>Control surfaces</td><td>Outboard ailerons, spoilers 3, 4 and 6, left elevator, rudder (middle actuator)</td><td>Inboard and outboard ailerons, spoilers 1, 2, 5 and 7, right elevator, rudder (upper actuator)</td></tr><tr><td>High lift</td><td>Flaps (one motor)</td><td>Flaps (the other motor) and slats; the second slat motor is electric</td></tr><tr><td>Landing gear</td><td>Main gears, brakes (one group of wheels)</td><td>Nose gear, nose wheel steering, brakes (the other group)</td></tr><tr><td>Other</td><td>RAT retraction on the ground</td><td>Cargo doors</td></tr></tbody></table></div><p>Each control axis is served by both systems, backed up by EHAs and EBHAs: this cross distribution is what makes the loss of one system acceptable.</p>
<a class="figure-link" href="pages/hydraulique.en.html" >Interactive figure of a basic hydraulic circuit<small>Reservoir, pump, filter, valves, accumulator, selector valve, actuator: start the pump and move the actuator (new page; come back with the back button).</small></a>
${exam(`<ul><li>Phosphate-ester fluids (Skydrol): fire resistant, corrosive to skin and paint.</li><li>Pressurised reservoirs prevent pump cavitation.</li><li>Priority valve: protects the supply to the flight controls.</li></ul>`)}
<h2>Principles</h2><ul><li><strong>Pascal</strong>: pressure is transmitted equally throughout the fluid; F = p × A. A double-acting jack has less force when retracting (rod area deducted).</li><li>Fluids: mineral (red, light aircraft), <strong>phosphate ester</strong> (purple or amber, fire resistant but not fireproof); never mix them, each needs its own seals.</li><li>Conventional back-up sources: PTU (power transfer between systems without exchanging fluid), electric pump, hydraulic RAT, hand pump.</li></ul>
<h2>Review questions</h2>${q("Why go from 3,000 to 5,000 psi?", "For the same force, actuators and pipes are smaller and lighter.")}${q("A350: what happens to the hydraulics after engine 1 is shut down?", "Nothing is lost: each engine drives one green and one yellow pump, so engine 2 pressurises both systems.")}${q("Why is the hydraulic reservoir pressurised?", "To prevent cavitation at the pump inlets, especially at altitude.")}`,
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
${exam(`<ul><li>Accumulator precharge read with the hydraulic system at 0.</li><li>Case drain: its temperature / contamination reveals pump wear.</li></ul>`)}
<h2>Review questions</h2>${q("What happens when an HP filter clogs?", "The clogging indicator pops and the bypass valve lets unfiltered fluid through to keep the flow.")}${q("How is accumulator pre-charge checked?", "With the hydraulic system depressurised, by reading the nitrogen pressure.")}${q("Role of the priority valve?", "To cut secondary users when pressure falls, so as to preserve the flight controls.")}`,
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
${exam(`<ul><li>Gravity extension = no hydraulics; the gear cannot be retracted afterwards.</li><li>Protection against retraction on the ground by the air/ground signal.</li></ul>`)}
<ul><li>Layouts: tricycle (nose gear), tailwheel, tandem; 4- or 6-wheel bogies spread the load (lower load per wheel, pavement compatibility: ACR/PCR classification).</li><li>Safeguards: mechanical downlock, retraction inhibited on the ground, aural warning if the gear is not down on approach (thrust levers idle, flaps in landing configuration, low height).</li></ul>
<h2>Review questions</h2>${q("Where does the air/ground signal come from?", "From shock absorber compression sensors (and sometimes wheel rotation).")}${q("After a gravity extension, can the gear be retracted?", "No.")}`,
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
${exam(`<ul><li>Aquaplaning: V ≈ 9·√P (P in psi, V in kt) for dynamic aquaplaning, tyre rotating.</li><li>Tyres inflated with nitrogen (inert, no moisture).</li></ul>`)}
<ul><li>Brakes powered by a normal hydraulic system, then alternate or accumulator as back-up (anti-skid sometimes lost in back-up: brake gently).</li><li>Wear indicators: a pin protruding from the brake pack.</li><li>Tyres: pressure checked cold; a hot tyre is not deflated to correct it.</li></ul>
<h2>Review questions</h2>${q("Tyres at 200 psi: dynamic hydroplaning speed (rotating wheel)?", "9 × √200 ≈ 127 kt.")}${q("Why inflate tyres with nitrogen?", "Inert and dry gas: no internal combustion, no moisture to freeze, more stable pressure.")}`,
        },
        {
          id: "orientation",
          title: "Nosewheel steering",
          parts: ["nose-gear"],
          components: ["nws"],
          view: "gear",
          keywords: "nosewheel steering tiller rudder pedals shimmy",
          html: `<p>Controlled by the steering tiller (large travel at low speed) and the rudder pedals (small travel, used for take-off and landing). Electrically controlled hydraulic actuator; the travel decreases with speed.</p>
<p>A <strong>shimmy damper</strong> prevents wheel oscillations. A disconnect device allows towing by a tug without loading the system.</p>
<ul><li>For towing, a bypass pin disconnects the steering; towing angles are limited (marks on the gear) to avoid damaging the mechanism.</li><li>Nosewheel travel is limited; tight turns also use differential braking and asymmetric thrust.</li><li>When free-castoring, the nosewheel trails; undamped <strong>shimmy</strong> damages the gear.</li></ul>
<h2>What happens in each phase</h2><div class="tw"><table><thead><tr><th>Phase</th><th>Control</th><th>Typical travel</th></tr></thead><tbody><tr><td>Slow taxi</td><td>Tiller</td><td>≈ 70 to 75°, reduced progressively with speed</td></tr><tr><td>Take-off, landing</td><td>Rudder pedals</td><td>≈ 6°, the rudder takes over as speed builds up</td></tr><tr><td>Shock absorber extended (in flight)</td><td>Inhibited</td><td>Wheel returned to centre by <strong>centring cams</strong> before retraction</td></tr></tbody></table></div><ul><li>The cams are inside the shock absorber: its full extension recentres the wheel. Without centring, the wheel would hit the sides of the bay.</li><li>The wheel axle lies <strong>behind</strong> the steering axis (trail): the wheel aligns itself. Poorly damped trail, worn tyres or play cause shimmy. Remedies: hydraulic damper and twin wheels locked together.</li><li>Too much angle at too high a speed, especially on a wet surface: the wheel <strong>skids</strong> and the aircraft goes straight on. Reduce the angle, do not increase it.</li></ul>
<h2>Review questions</h2>${q("Why is rudder pedal steering travel small?", "For gentle control at high speed during take-off and landing.")}${q("What does the shimmy damper do?", "It damps side-to-side oscillations of the nosewheel.")}${q("Why centre the nosewheel before gear retraction?", "So that it enters its bay without hitting the sides; cams do it mechanically as the shock absorber extends.")}${q("The aircraft goes straight on while you steer with the tiller on a wet surface. What do you do?", "The wheel is skidding: reduce the angle and the speed, then resume the turn.")}`,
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
${exam(`<ul><li>Mass = volume × density (e.g. 0.8 kg/L).</li><li>Order of use: centre first (wing bending relief).</li></ul>`)}
<ul><li><strong>Venting</strong>: surge tanks at the wing tips and NACA inlets keep a slight overpressure and prevent deformation during refuelling and descent.</li><li><strong>Inerting</strong>: a nitrogen generator (oxygen-depleted air) fills the ullage of the tanks to reduce the risk of explosion. The centre tank is the most exposed on many aircraft: often empty of liquid fuel and heated by the nearby packs.</li><li>Water: settles at the low points and is removed through drains; biocides limit microbial growth.</li></ul>
<h2>Review questions</h2>${q("Why are tanks vented?", "To balance pressure during refuelling, fuel burn and altitude changes.")}${q("What does the inerting system do?", "It reduces the oxygen content above the fuel to prevent ignition of the vapours.")}`,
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
${exam(`<p>The LP valve closes with the FIRE pushbutton; the HP valve (in the FMU) with the engine master switch.</p>`)}
<h2>The collector cell</h2><ul><li>The pumps draw from a <strong>collector cell</strong>, a small compartment kept full: supply continues during brief zero or negative g and when the tank is almost empty.</li><li>It is filled by <strong>jet pumps</strong>: a jet of pressurised fuel drags the surrounding fuel along. There are no moving parts, and water at the low points is picked up and burnt in small amounts.</li><li>At least two main pumps per engine, on different electrical sources.</li></ul><h2>Fuel monitoring in cruise</h2><p>At each waypoint: <strong>used + remaining = departure</strong>. Example: departure 80.0 t; used 45.0 t; remaining 33.5 t. Sum = 78.5 t: <strong>1.5 t</strong> is missing → probable leak. If the imbalance grows on one side, the leak is on that side; if one engine's fuel flow is abnormally high, it is downstream of the flowmeter.</p><p>Cold fuel: a margin of 3 °C above the freezing point is generally kept. Remedies: fly faster (kinetic heating), lower, or in a warmer air mass.</p>
<h2>Review questions</h2>${q("What happens if the boost pumps fail?", "The engine is fed by suction; the feed ceiling is limited (risk of cavitation and flame-out at altitude).")}${q("Why not open crossfeed with an unlocated leak?", "Fuel from the other side could be lost through the leak.")}${q("Departure 60.0 t, used 22.0 t, remaining 36.8 t. What do you conclude?", "22.0 + 36.8 = 58.8 t: 1.2 t is missing. Suspect a leak, do not open the crossfeed, look for the side that empties faster.")}`,
        },
        {
          id: "ravitaillement",
          title: "Refuelling",
          layers: ["carburant"],
          components: ["refuel-coupling", "refuel-valve"],
          view: "wing",
          keywords: "pressure refuelling gravity preselection bonding",
          html: `<p><strong>Pressure</strong> refuelling through a single coupling: preselected quantity, automatic distribution, refuel valves closing at the required quantity or at high level. Precautions: bonding (static electricity), no weather radar on the ground, procedures with passengers on board (disarmed exits kept clear, fire services as per regulations).</p>
<ul><li>Checks before refuelling: fuel type, quantity requested by mass converted to volume, density, no water (sump drain), quality certificate.</li><li>Compare the gauged quantity after refuelling with initial quantity + volume delivered × density: a significant difference requires a check.</li><li>No refuelling with a thunderstorm nearby; safety zones around vents; electrical bonding between truck, ground and aircraft before connecting.</li></ul>
<h2>Sequence</h2><ul><li>Coupling under the wing → gallery → one <strong>refuel valve</strong> per tank. Delivery pressure is limited (≈ 50 psi at most).</li><li>The computer fills the <strong>wing tanks</strong> first, then the centre tank if needed: wing fuel relieves bending at the root.</li><li>Shut-off at the preselected quantity; as a backup a <strong>high-level sensor</strong> closes the valve, and an overpressure valve or disc protects the tank if it stays open.</li><li>With passengers on board: qualified staff ready to start an evacuation, communication with the ground crew, exits and slide deployment areas clear. <strong>Prohibited</strong> with AVGAS or wide-cut fuel (Jet B).</li></ul>
<h2>Review questions</h2>${q("20,000 kg are requested at a density of 0.80. Volume to deliver?", "25,000 L.")}${q("Why bond the truck and the aircraft electrically?", "To equalise potentials and avoid a static spark.")}${q("Check after refuelling: 12,000 kg before, 25,000 L delivered at density 0.80, gauges show 31,500 kg. Normal?", "Expected: 12,000 + 25,000 × 0.80 = 32,000 kg. The 500 kg difference (≈ 1.6 %) is compared with the operator's tolerance; beyond it, the levels are checked manually.")}`,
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
${exam(`<ul><li>P = U·I·cos φ; apparent power in kVA.</li><li>IDG/VFG disconnection: permanent in flight.</li></ul>`)}
<ul><li>Direct current (light aircraft): alternator + rectifier or generator, voltage regulator, reverse-current cut-out (disconnects the generator if its voltage is below battery voltage).</li><li>Paralleling constant-frequency generators: same voltage, frequency and phase; real and reactive load sharing.</li></ul>
<h2>Review questions</h2>${q("Why variable-frequency generators?", "They remove the constant-speed drive: simpler, lighter, more reliable.")}${q("Can an IDG be reconnected in flight?", "No, only on the ground.")}`,
        },
        {
          id: "distribution",
          title: "Conversion, distribution and protection",
          layers: ["electrique"],
          components: ["atru", "sspc", "static-inv", "bat"],
          view: "front",
          keywords: "TRU TR ATU ATRU static inverter busbars circuit breakers SSPC 28 V DC",
          html: `<ul><li><strong>TRU</strong>: transformer-rectifier, AC → 28 V DC (avionics, controls).</li><li><strong>ATU</strong>: autotransformer unit, 230 V AC ↔ 115 V AC. It feeds the 115 V equipment and lets a 115 V ground power unit supply the 230 V network.</li><li><strong>Static inverter</strong>: battery DC → emergency AC.</li></ul>
<p><strong>Busbars</strong> are ranked: main, essential (supplied in emergency), battery and "hot" battery bus (always powered). <strong>Load shedding</strong> cuts non-essential users (galleys) when a source is lost.</p>
<p>Protection: fuses, thermal and magnetic circuit breakers, solid-state power controllers (SSPC). A circuit breaker that trips in flight is reset only once, unless a procedure says otherwise, and never for a fuel circuit.</p>
${a350(`<p>Four main ATUs, two main TRUs and two emergency TRUs, one static inverter, four lithium-ion batteries (two main, two emergency). The electric flight control actuators run on 230 V AC. The ±270 V DC produced by <strong>ATRUs</strong> is a Boeing 787 solution, not an A350 one.</p>`)}
${exam(`<p>Batteries: Ni-Cd (thermal runaway), lead-acid, lithium-ion (enhanced monitoring). Capacity in Ah.</p>`)}
<h2>Review questions</h2>${q("What does a TRU supply?", "It converts AC into 28 V DC for avionics and controls.")}${q("How many times may a tripped breaker be reset in flight?", "Once at most, unless the procedure says otherwise, and never for a fuel circuit.")}${q("What is load shedding?", "Automatic disconnection of non-essential loads (galleys) when a source is lost.")}`,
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
${a350(`<p>Electrical emergency power (2H+2E architecture): the RAT drives a generator; control is maintained by electric actuators. RAT position simplified on the model.</p>`)}
<ul><li>Batteries cover at least the transition time, and an essential-bus supply time set by certification.</li><li>RAT deployment is automatic if all AC sources are lost in flight; it can also be deployed manually.</li></ul>
<h2>Timeline of a total loss of generators</h2><ol><li><strong>t = 0</strong>: the main buses are lost. The batteries supply the essential buses without a break; the static inverter provides emergency AC.</li><li><strong>A few seconds later</strong>: the RAT deploys and spools up.</li><li><strong>Then</strong>: the RAT generator takes over the essential buses and the batteries return to reserve.</li><li><strong>On approach</strong>: if the speed becomes too low for the RAT, supply reverts to the batteries. The landing must therefore follow without holding.</li></ol><h2>How long on battery?</h2><p>Endurance (h) ≈ usable capacity (Ah) / current (A). A 50 Ah battery delivering 75 A lasts at most 50 / 75 = 0.67 h, or 40 min; less is assumed, because a cold or worn battery does not deliver its full capacity. Hence <strong>load shedding</strong>: switching off half the loads doubles the endurance.</p>
<h2>Review questions</h2>${q("Why is the RAT no longer enough at the end of the landing roll?", "It needs a minimum airspeed to turn fast enough.")}${q("What do the batteries supply while the RAT deploys?", "The essential buses (and the static inverter for emergency AC).")}${q("40 Ah battery usable to 75 %, load 60 A: endurance?", "40 × 0.75 / 60 = 0.5 h, or 30 min.")}`,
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
${exam(`<ul><li>Bleeding air increases fuel burn and EGT, and reduces the available thrust.</li><li>Crossbleed closed in normal operation.</li></ul>`)}
<h2>Orders of magnitude</h2><p>Air leaves the compressor at 200 to more than 400 °C depending on stage and speed. After regulation and precooling the network carries air at about <strong>3 bar and 200 °C</strong>: hot enough for anti-icing, cool enough not to weaken the structure or ignite fuel.</p><h2>Scenarios</h2><ul><li><strong>One bleed lost</strong>: the other engine supplies both sides through the crossbleed. Depending on the aircraft, one pack is switched off or altitude is limited, especially with wing anti-ice on.</li><li><strong>Both lost</strong>: no more air conditioning or pressurisation → descend; leave icing conditions, since wing anti-ice is lost. The APU can take over below its altitude limit.</li><li><strong>Leak detected</strong>: the zone is isolated; do not reopen the crossbleed, it would feed the leak again.</li><li><strong>Engine fire</strong>: the bleed valve closes with the FIRE button.</li></ul><p>The other philosophy is the "bleedless" aircraft (Boeing 787): cabin air comes from electric compressors and the wing is heated electrically.</p>
<h2>Review questions</h2>${q("Why bleed from the HP stage at low RPM?", "The intermediate-stage pressure is then too low.")}${q("What happens if hot air leaks in the wing?", "The detection loops trigger a warning and the related bleed valve closes automatically.")}${q("Why not open the crossbleed after an air leak on the left side?", "Air from the right engine would feed the leak: the structure and wiring on the left side would be heated again.")}`,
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
${exam(`<ul><li>The ACM turbine produces the cooling by expansion.</li><li>Pack valve closed during engine start and on FIRE.</li></ul>`)}
<ul><li>On the ground, the packs can be supplied by the APU or a ground cart; a ground conditioning unit can also blow directly into the mixer.</li><li><strong>Ram air</strong> cools the heat exchangers; its doors close for take-off and landing to avoid debris ingestion.</li><li>Back-up: if the packs are lost, ram-air ventilation (no pressurisation) at low altitude.</li></ul>
<h2>Review questions</h2>${q("Which pack component produces the cold?", "The ACM turbine, by expanding the air.")}${q("Why recirculate part of the cabin air?", "To reduce engine bleed (fuel burn) while keeping the ventilation flow; the air is filtered.")}`,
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
${exam(`<p>Explosive decompression: under 0.5 s, faster than the lungs can decompress. Immediate actions: masks, emergency descent.</p>`)}
<ul><li><strong>Pressure differential</strong> = cabin pressure − outside pressure; the <strong>safety valve</strong> opens above the maximum, the negative-pressure relief valve prevents outside pressure from exceeding cabin pressure.</li><li>On the ground, the outflow valves are fully open; on landing, residual pressure is released before the doors open.</li><li>Manual mode: the pilot drives the outflow valve directly.</li></ul>
<h2>Review questions</h2>${q("To lower cabin altitude, open or close the outflow valves?", "Close them (cabin pressure rises).")}${q("What is the negative relief valve for?", "To prevent outside pressure from exceeding cabin pressure (rapid descent, unpressurised cabin).")}`,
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
<p>The <strong>ice detector</strong> (vibrating probe) signals accretion. Icing conditions: <strong>OAT (SAT) ≤ +10 °C on the ground and at take-off, TAT ≤ +10 °C in flight</strong>, with visible moisture (cloud, fog with visibility below 1600 m, rain, snow) or a wet or snow-covered runway.</p>
${exam(`<ul><li>Engine anti-ice before entering icing conditions; wing anti-ice as soon as ice accretes (or per procedure).</li><li>Using anti-ice increases fuel burn and EGT.</li></ul>`)}
<ul><li>Ice types: <strong>rime ice</strong> (small droplets, opaque, brittle, on the leading edge), <strong>clear ice</strong> (large supercooled drops, transparent, dense, spreads aft), <strong>mixed ice</strong>; hoar frost on the ground.</li><li>Effects: CLmax and critical angle ↓, drag and mass ↑, disturbed probes and controls, ice ingestion by the engines.</li><li>Electrical anti-icing (heater mats) on some recent aircraft; ground de-icing with type I fluids (de-icing, heated) and type II/IV (anti-icing, limited holdover time).</li></ul>
<h2>Review questions</h2>${q("Difference between anti-icing and de-icing?", "Anti-icing prevents ice forming; de-icing periodically removes ice that has formed.")}${q("Which ice type is most dangerous on the wing?", "Clear ice: dense, transparent, it spreads aft and is hard to detect.")}`,
        },
        {
          id: "sondes-pare-brise",
          title: "Heated windshields and probes",
          layers: ["antigivrage"],
          components: ["wshld", "probe-heat", "pitot", "aoa", "tat", "static", "drain-mast"],
          view: "front",
          keywords: "window heat probe heat pitot heating rain repellent",
          html: `<p>Electrically heated windshields (conductive film): anti-ice, demisting and <strong>bird-strike resistance</strong> (warm glass is more flexible). Against rain: hydrophobic coating and wipers.</p>
<p>Pitot, angle-of-attack, TAT probes and static ports are heated automatically: an iced pitot probe falsifies the airspeed (blocked with the drain open → speed ↓; drain also blocked → the airspeed behaves like an altimeter).</p>
<ul><li>Probe heating is automatic with engines running (and in flight); a warning shows a heating failure.</li><li>Windshields have several layers (glass and polymer); heating is regulated to avoid thermal shock.</li><li>Rain: wipers have a speed limit; rain repellent coatings.</li></ul>
<h2>Reading a probe failure</h2><p>Each instrument only measures pressures: reason on the pressure that stays <em>trapped</em> in the line.</p><div class="tw"><table><thead><tr><th>Blockage</th><th>Climb</th><th>Descent</th><th>Other effects</th></tr></thead><tbody><tr><td>Pitot blocked, drain open</td><td>Speed towards 0</td><td>Speed towards 0</td><td>Total pressure leaks away and becomes equal to static</td></tr><tr><td>Pitot <strong>and</strong> drain blocked</td><td>Speed <strong>over-reads</strong></td><td>Speed <strong>under-reads</strong></td><td>Total pressure frozen; in level flight the speed no longer responds to thrust</td></tr><tr><td>Static port blocked</td><td>Speed <strong>under-reads</strong></td><td>Speed <strong>over-reads</strong></td><td>Altimeter frozen, vertical speed at zero</td></tr></tbody></table></div><h2>Windshield construction</h2><ul><li>Thin, hard outer ply that resists abrasion; transparent <strong>conductive film</strong> just behind it; structural plies that carry the pressurisation; polymer interlayers.</li><li>Temperature sensors embedded in the glass drive a controller: reduced heating on the ground, full in flight, cut-off on overheat.</li><li>A cracked ply does not necessarily compromise strength: each structural ply is designed to hold cabin pressure alone.</li></ul>
<h2>Review questions</h2>${q("Why heat windshields even without icing?", "So that they stay flexible against bird strikes and to prevent fogging.")}${q("Pitot blocked, drain open: what does the ASI do?", "It tends to zero.")}${q("In a climb at normal thrust and pitch, the indicated speed rises for no reason. Likely cause?", "Pitot and drain blocked by ice: total pressure is frozen while static falls. Apply the unreliable airspeed procedure (known pitch and thrust); do not pitch up to \"correct\" it.")}`,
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
${exam(`<ul><li>Thrust ↓ when temperature or altitude ↑ (density ↓).</li><li>Flat-rated engine: constant thrust up to a limiting temperature.</li></ul>`)}
<ul><li><strong>Bypass ratio</strong>: secondary flow / primary flow. Overall <strong>pressure ratio</strong>: compressor exit pressure / inlet pressure (≈ 50 on recent engines).</li><li>Thermal efficiency ↑ with pressure ratio and turbine entry temperature; propulsive efficiency ↑ as jet velocity gets closer to flight speed.</li><li>HP turbine blades are cooled (compressor air) and coated: gas temperature exceeds the metal's melting point.</li><li><strong>Surge</strong>: flow separation on compressor blades, flow reversal, bang, EGT ↑; causes: inlet distortion, too rapid acceleration, damage.</li></ul>
<h2>Review questions</h2>${q("Why does a large fan improve propulsive efficiency?", "It accelerates a lot of air a little: jet velocity is closer to flight speed, less energy is wasted in the jet.")}${q("What is a flat-rated engine?", "An engine whose maximum thrust is constant up to a limiting outside temperature, then decreases.")}`,
        },
        {
          id: "fadec",
          title: "FADEC control and engine fuel",
          components: ["fadec", "fmu", "hp-pump", "fcoc", "vsv", "bleed-handling"],
          layers: ["moteur"],
          view: "engine",
          keywords: "FADEC EEC two channels surge VSV bleed valves protections",
          html: `<p>The <strong>FADEC</strong> (Full Authority Digital Engine Control) fully controls the engine: fuel flow, variable stator vane (VSV) angle, bleed valves, start, ignition, reversers, protections (overspeed, temperature).</p>
<ul><li><strong>Two-channel</strong> computer (active / standby), supplied by a dedicated alternator.</li><li>Prevention of <strong>surge</strong> (compressor blade stall, flow reversal): VSVs and bleed valves during transients.</li><li>Fuel/oil heat exchanger: warms the fuel (ice crystals) and cools the oil.</li></ul>
<ul><li>The FADEC computes thrust from thrust lever position and air data (altitude, temperature, Mach): repeatable thrust whatever the atmosphere, limits (EGT, speeds) protected automatically.</li><li>Automatic start with abort on anomaly (on the ground).</li><li>Failure of both channels: the engine usually holds the last thrust or goes to a defined back-up mode.</li><li>On aircraft with non-moving thrust levers (Airbus), the detents (CL, FLX/MCT, TOGA) set the thrust mode.</li></ul>
<h2>Review questions</h2>${q("How does the FADEC prevent surge?", "By scheduling the variable stator vanes and bleed valves during transients.")}${q("Where does the FADEC get electrical power?", "From a dedicated engine-driven alternator (and the aircraft during start).")}`,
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
<p>Continuous ignition in heavy rain, turbulence, icing, and for take-off and landing on contaminated runways, according to procedures.</p>
<ul><li>Start air: APU, other engine (crossbleed, higher thrust on that engine), ground cart; electric start on some engines.</li><li>In-flight relight: <strong>windmilling</strong> (enough airspeed) or starter-assisted; relight envelope defined in altitude and speed.</li><li>Starter limits: running time and cooling time between attempts.</li></ul>
<h2>Monitoring a start</h2><p>Watch in this order: <strong>HP rotation</strong>, oil pressure, <strong>light-off</strong> (EGT rise within seconds of fuel injection), EGT peak below the limit, starter cut-out (typically around 50 % HP), stable idle.</p><div class="tw"><table><thead><tr><th>Anomaly</th><th>Sign</th><th>Common cause</th><th>Action</th></tr></thead><tbody><tr><td>Hot start</td><td>EGT rising too fast</td><td>Low starting air pressure, tailwind, residual fuel</td><td>Cut the fuel, ventilate</td></tr><tr><td>Hung start</td><td>Speed stuck, EGT rising slowly</td><td>Not enough starting air, starter cut out too early</td><td>Cut the fuel</td></tr><tr><td>No light-off (wet start)</td><td>Fuel flow without EGT</td><td>Ignition failure</td><td>Cut, ventilate ≈ 30 s, try the other igniter</td></tr><tr><td>Tailpipe fire</td><td>Flames at the nozzle, no fire warning</td><td>Fuel pooled in the turbine</td><td><strong>Ventilate</strong> the engine with the fuel cut</td></tr></tbody></table></div><p>A tailpipe fire is in the gas path, not in the nacelle: the FIRE button and the extinguishers cannot reach it, and removing the starter supply takes away the only remedy.</p>${a350(`<p>Automatic start: the EEC controls air, ignition and fuel, and by itself aborts then ventilates on the ground if something goes wrong.</p>`)}
<h2>Review questions</h2>${q("What is a hung start?", "RPM stabilises below idle without accelerating, with no initial EGT exceedance.")}${q("What to do after no light-off?", "Shut off fuel and dry-motor the engine (starter only) to clear unburnt fuel.")}${q("Ground staff report flames at the nozzle, with no fire warning on the flight deck. What do you do?", "Tailpipe fire: cut the fuel and keep ventilating on the starter; do not discharge the extinguishers.")}`,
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
${a350(`<p>The reversers use <strong>electric</strong> actuators (screws driven by electric motors): the reverser needs no hydraulic supply.</p>`)}
${exam(`<p>Reversers are not credited in the certified landing distances on a dry runway.</p>`)}
<ul><li>On a pure jet or turboprop: <strong>clamshell</strong> or <strong>bucket</strong> reversers acting on the hot jet; propeller reverse by negative blade angle.</li><li>Effectiveness: around 20 to 50 % of forward thrust; it depends on speed.</li><li>A reverser deployed in flight creates a strong yawing moment and a loss of lift (efflux over the wing): multiple locks and warnings.</li></ul>
<h2>Review questions</h2>${q("Why reduce reverse thrust at about 70 kt?", "To avoid re-ingestion of hot gas and debris and engine surge.")}${q("Which flow does the reverser of a high-bypass turbofan act on?", "The secondary (fan) flow.")}`,
        },
        {
          id: "huile",
          title: "Lubrication",
          components: ["oil-tank", "oil-sensors"],
          layers: ["moteur"],
          view: "engine",
          keywords: "oil pressure temperature consumption chip detector",
          html: `<p>Closed loop: tank → pressure pump → filter → bearings and accessory gearbox → scavenge pumps → de-aerator → cooling (fuel/oil heat exchanger) → tank.</p>
<p>Monitoring: pressure, temperature, quantity, filter clogging, <strong>magnetic chip detectors</strong>. The level is checked shortly after shutdown (the oil then drains back into the sumps).</p>
<ul><li>Oil roles: lubricate, cool, clean (filters), protect against corrosion; synthetic oils for turbines.</li><li>A <strong>breather</strong> vents air from the sumps; labyrinth seals, pressurised by air, keep oil inside the bearing chambers.</li><li>Low oil pressure: shut down per procedure; high temperature: reduce thrust.</li><li>Oil consumption is trend-monitored: an increase indicates wear or a leak.</li></ul>
<h2>Interpreting the parameters</h2><div class="tw"><table><thead><tr><th>Symptom</th><th>Likely cause</th></tr></thead><tbody><tr><td>Pressure ↓, quantity ↓</td><td>External leak</td></tr><tr><td>Pressure ↓, quantity steady</td><td>Pump, regulating valve or sensor</td></tr><tr><td>Temperature ↑</td><td>Ineffective heat exchanger, bearing overheating, quantity too low</td></tr><tr><td>Pressure ↑ when cold</td><td>Thick oil on start; normal if it falls as temperature rises</td></tr><tr><td>Quantity <strong>↑</strong> in flight</td><td>Fuel leaking into the oil inside the fuel/oil heat exchanger</td></tr><tr><td>Quantity ↓ just after start</td><td>Normal: oil from the tank fills the lines and bearings</td></tr></tbody></table></div><p>A clogged filter opens a <strong>bypass</strong>: dirty oil is better than no oil at all. The clogging warning comes before the bypass opens.</p>
<h2>Review questions</h2>${q("Why check oil level shortly after shutdown?", "After a long stop, oil drains back into the sumps and the tank reading is wrong.")}${q("What does a magnetic chip detector reveal?", "Metal particles, a sign of bearing or gear wear.")}${q("Oil quantity increases in cruise. What does it suggest?", "An internal leak in the heat exchanger: fuel, at higher pressure, enters the oil. The oil is diluted, loses viscosity and becomes flammable.")}`,
        },
      ],
    },
    piston,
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
<ul><li>Electric start (batteries or network), air intake flap opened first.</li><li>Automatic shutdowns: overspeed, fire (on the ground), temperature, loss of oil pressure…</li><li>Envelope: limited start and operating altitudes; bleed air limited at altitude.</li></ul>
<ul><li>The APU runs at constant speed (≈ 100 %) governed by its computer (ECB); the load (electrical, pneumatic) varies, not the speed.</li><li>On the ground: bleed air is reduced in favour of electrics if exhaust temperature rises.</li><li>On the ground, an APU fire causes automatic shutdown and discharge; in flight, the crew discharges the extinguisher.</li><li>Shutdown: an unloaded cooling period before stopping (except in an emergency).</li></ul>
<h2>Layout</h2><p>A <strong>gas generator</strong> (compressor, combustor, turbine) drives on the same shaft a <strong>load compressor</strong>, which supplies the air, and a gearbox carrying the electrical generator. Variable inlet guide vanes set the airflow without changing speed.</p><div class="tw"><table><thead><tr><th></th><th>On the ground</th><th>In flight</th></tr></thead><tbody><tr><td>Electricity</td><td>Full supply without a ground power unit</td><td>Replaces a failed engine generator</td></tr><tr><td>Air</td><td>Packs and engine start</td><td>Packs, only below a limiting altitude</td></tr><tr><td>Fire</td><td>Automatic shutdown and extinguishing (no one on the flight deck)</td><td>Warning; the crew shuts down and discharges</td></tr></tbody></table></div><ul><li>Electricity is available up to a higher altitude than air: delivering airflow in thin air loads the turbine more.</li><li>In ETOPS the APU may be one of the required electrical sources: its ability to start at high altitude after hours of cold soak is then demonstrated and monitored.</li><li>The crew monitors exhaust gas temperature (EGT) and speed; outside limits the controller shuts the unit down.</li></ul>
<h2>Review questions</h2>${q("Why does the APU run at constant speed?", "To provide a fixed electrical frequency and steady airflow; only the load varies.")}${q("What happens with an APU fire on the ground?", "Automatic shutdown and automatic discharge of the extinguisher.")}${q("Why let the APU run without bleed air before shutting it down?", "To even out temperatures: an abrupt hot shutdown cokes the oil in the bearings and distorts turbine parts.")}`,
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
<h2>Fire classes</h2><div class="tw"><table><tbody><tr><td>A</td><td>Solids (paper, fabric)</td><td>Water, halon</td></tr><tr><td>B</td><td>Flammable liquids</td><td>Halon, CO₂, powder — never water</td></tr><tr><td>C</td><td>Gases</td><td>Shut off the supply</td></tr><tr><td>D</td><td>Metals</td><td>Special powder</td></tr><tr><td>Electrical</td><td>Live equipment</td><td>Halon, CO₂; cut the power</td></tr></tbody></table></div>
<ul><li>Fire triangle: fuel, oxygen, heat; extinguishing removes one of the three.</li><li>Loop test from the flight deck (continuity and warning).</li><li>Zones: engines and APU (fire), cargo holds, lavatories, avionics bay (smoke); overheat of air ducts.</li></ul>
<h2>Three loop technologies</h2><div class="tw"><table><thead><tr><th>Loop</th><th>Quantity monitored</th><th>When it gets hot</th></tr></thead><tbody><tr><td>Resistive (thermistor, eutectic)</td><td>Resistance between core and sheath</td><td>It <strong>drops</strong>: a current flows</td></tr><tr><td>Capacitive</td><td>Capacitance between core and sheath</td><td>It <strong>increases</strong></td></tr><tr><td>Pneumatic</td><td>Pressure of a sealed gas</td><td>Helium expands (general heating); a core releases hydrogen (very hot spot). A switch closes</td></tr></tbody></table></div><ul><li>A loop monitors its whole length, unlike a spot detector. The warning stops when the zone cools: this is how you know whether the extinguisher worked.</li><li>Airbus logic: a fire is announced if both loops detect, if one detects and the other has failed, or if <strong>both fail within 5 s</strong> (a torching flame has cut them).</li><li><strong>Fire</strong> and <strong>overheat</strong> are two different warnings: the first is red with an aural alert, the second is first dealt with by reducing thrust or isolating the hot air.</li></ul>
<h2>Review questions</h2>${q("Why two loops in AND logic?", "To avoid false warnings: the warning only comes if both loops detect; if one loop fails, the other is enough.")}${q("Which agent for a flammable liquid fire?", "Halon, CO₂ or powder; never water.")}${q("Both loops of an engine fail 3 s apart. Failure or fire?", "The aircraft announces a fire: two almost simultaneous failures are better explained by a flame cutting the loops.")}`,
        },
        {
          id: "extinction",
          title: "Extinguishing",
          components: ["fire-bottle-eng", "fire-bottle-apu", "cargo-bottle"],
          layers: ["incendie"],
          view: "engine",
          keywords: "fire bottle squib FIRE pushbutton discharge cargo halon",
          html: `<p>Engine fire: the <strong>FIRE</strong> pushbutton isolates the engine (LP fuel valve, hydraulics, bleed, generators) and arms the extinguishers; the discharge (<strong>DISCH</strong>) fires a pyrotechnic squib that ruptures the bottle head. Two bottles per engine, the second if the fire persists.</p>
<p>Holds: an initial high-rate discharge then a reduced flow to keep the concentration up for the diversion time (decisive for long-haul and EDTO flights).</p>
<ul><li>Agents: <strong>halon</strong> (effective but harmful to the ozone layer, gradually being replaced), CO₂, water, powder, foam.</li><li>Bottles: pressure monitored; a frangible disc shows a thermal (overpressure) or normal discharge.</li><li>Portable extinguishers: halon in the cabin and flight deck, water for class A fires; protective breathing equipment (PBE) for crew fighting a fire.</li><li>Lavatories: automatic extinguisher in the waste bin (fusible nozzle).</li></ul>
<h2>Engine fire in flight: the order and the reason</h2><ol><li><strong>Thrust lever to idle</strong>: reduces energy and sometimes clears a simple hot air leak.</li><li><strong>Engine master switch OFF</strong>: closes the HP fuel valve.</li><li><strong>FIRE button</strong>: closes the LP fuel valve at the spar, the hydraulics and the bleed air, trips the generator, arms the squibs.</li><li><strong>Wait ≈ 10 s</strong>: the engine spools down, airflow through the nacelle drops and the agent stays concentrated.</li><li><strong>AGENT 1</strong>; if the warning persists after <strong>30 s</strong>, <strong>AGENT 2</strong>.</li></ol><h2>Cargo compartment classes (CS 25.857)</h2><div class="tw"><table><thead><tr><th>Class</th><th>Detection</th><th>Extinguishing</th></tr></thead><tbody><tr><td>A</td><td>Visible to the crew</td><td>Portable extinguisher, full access</td></tr><tr><td>C</td><td>Smoke detectors</td><td><strong>Fixed system controlled from the flight deck</strong>; holds of airliners</td></tr><tr><td>E</td><td>Smoke detectors</td><td>Freighter: ventilation shut off, no extinguishing system required</td></tr></tbody></table></div><p>Red disc blown: the bottle emptied through <strong>thermal overpressure</strong>. Yellow disc blown: it was discharged by the crew.</p>
<h2>Review questions</h2>${q("When is the second engine bottle discharged?", "If the fire warning persists after a delay set by the procedure (for example 30 s).")}${q("Why two discharge phases in the cargo hold?", "An initial discharge puts out the fire; the reduced-rate discharge keeps the concentration until landing.")}${q("Why wait about 10 s before discharging in flight?", "The engine spools down: less air goes through the nacelle, the agent is not dispersed and its concentration is high enough to put the fire out.")}${q("A red disc is missing on the walk-around. Meaning?", "The extinguisher emptied through thermal overpressure: the bottle is empty.")}`,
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
${exam(`<p>Never grease an oxygen fitting: risk of spontaneous ignition (oil + oxygen under pressure).</p>`)}
<ul><li>Passenger oxygen: <strong>chemical generators</strong> (sodium chlorate, exothermic reaction, about 12 to 22 min, cannot be stopped) or gaseous bottles (long duration, useful over high terrain).</li><li>Requirements (CAT.IDE.A.235, pressurised aircraft): flight crew oxygen for the whole time above 13,000 ft cabin altitude and beyond 30 min between 10,000 and 13,000 ft, with a minimum of 2 h for an aircraft certified above 25,000 ft; passengers according to cabin altitude and descent profile (including over mountainous areas).</li><li>Time of useful consciousness: a few tens of seconds at 35,000 ft, less after a rapid decompression.</li></ul>
<h2>Review questions</h2>${q("How does a passenger mask start flowing?", "By pulling the mask towards you, which fires the generator or opens the flow.")}${q("EMERGENCY position of the crew regulator?", "100 % oxygen under slight overpressure, against smoke and fumes.")}`,
        },
        {
          id: "evacuation",
          title: "Evacuation and emergency lighting",
          parts: ["doors"],
          components: ["slide", "emer-light", "elt"],
          layers: ["oxygene", "feux"],
          view: "side",
          keywords: "slide raft ELT emergency lighting floor path marking",
          html: `<p>Slides (some usable as rafts), self-powered emergency lighting and floor path marking, emergency locator transmitter (ELT 406 MHz), life jackets, portable extinguishers, crash axes, smoke hoods (PBE), first-aid kits.</p>
<ul><li>Certification: full evacuation in <strong>90 s</strong>, with half the exits, at night, with representative passengers.</li><li>Type A exits (large doors, dual-lane slide), type I, III (overwing windows), etc.; their number and type set the maximum number of passengers.</li><li>Emergency lighting: comes on automatically when normal power is lost, at least 10 min endurance; floor path marking to guide through smoke.</li><li>Slide-rafts: detachable, with survival equipment; life jackets for every occupant on flights over water.</li><li>Automatic ELT (triggered by impact) and portable ones; 406 MHz signal picked up by satellites.</li></ul>
<h2>Exit types (CS 25.807)</h2><div class="tw"><table><thead><tr><th>Type</th><th>Minimum opening (w × h)</th><th>Passengers allowed per pair</th></tr></thead><tbody><tr><td>A</td><td>1.07 × 1.83 m</td><td>110</td></tr><tr><td>B</td><td>0.81 × 1.83 m</td><td>75</td></tr><tr><td>C</td><td>0.76 × 1.22 m</td><td>55</td></tr><tr><td>I</td><td>0.61 × 1.22 m</td><td>45</td></tr><tr><td>III</td><td>0.51 × 0.91 m</td><td>35</td></tr></tbody></table></div>${a350(`<p>Four pairs of type A doors: 4 × 110 = <strong>440</strong> passengers at most for certification.</p>`)}<ul><li>An evacuation demonstration is required above <strong>44 seats</strong>. A descent aid (slide) is required if the exit sill is more than 1.83 m above the ground; it must remain usable in a 25 kt wind.</li><li>Cabin crew: at least <strong>one member for every 50 seats</strong> installed.</li><li>Smoke hood (PBE): at least 15 min of protection.</li><li>Before evacuating, the crew stops the aircraft, shuts down the engines and depressurises: a door will not open against residual pressure, and a running engine sucks in or blows over people.</li></ul>
<h2>Review questions</h2>${q("Under which conditions is the evacuation demonstration done?", "In 90 s, with half the exits, at night.")}${q("Which frequency for a modern ELT?", "406 MHz (satellites), often with 121.5 MHz for homing.")}${q("A 320-seat aircraft: minimum number of cabin crew?", "320 / 50 = 6.4 → 7.")}`,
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
<tr><td>Logo, wing inspection</td><td>Tail, fuselage</td><td>Identification, ice checks</td></tr></tbody></table></div>
<ul><li>Navigation lights define sectors: red on the left and green on the right, from 0 to 110° from the axis; white at the rear over 140°. Seeing the <strong>red</strong> light of another aircraft means seeing its left side: if it is converging, it comes from your right and you give way. Seeing its green: it comes from your left and must give way.</li><li>White strobes may be switched off in cloud or fog if they dazzle.</li><li>The anti-collision beacon tells ground staff that an engine is about to start or is running.</li></ul>
<h2>Review questions</h2>${q("At night you see a green light and a flashing white light, no red. Where is the other aircraft going?", "You see its right side: it is moving from your left to your right.")}${q("When is the anti-collision beacon switched on?", "Before engine start, until engine shutdown.")}`,
        },
      ],
    },
  ],
};
