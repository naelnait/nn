// 021 — piston engine, propeller and turboprop, on the Cessna 172 (AGK chapter "piston")
import { box, exam, f, q, quiz } from "../_h.js";
const c172 = (html) => box("On the Cessna 172", html, "a350");
const table = (head, rows) => `<div class="tw"><table><thead><tr>${head.map((h) => `<th>${h}</th>`).join("")}</tr></thead><tbody>${rows.map((r) => `<tr>${r.map((c) => `<td>${c}</td>`).join("")}</tr>`).join("")}</tbody></table></div>`;

export default {
  id: "piston",
  title: "Piston engine and propeller (Cessna 172)",
  topics: [
    {
      id: "avion",
      title: "The training aircraft: airframe and systems",
      keywords: "Cessna 172 C172 light aircraft single engine high wing strut fixed gear fuel selector sump drain vent battery alternator 28 V cables P-Mentor Tecnam Rotax",
      html: `<p>The Cessna 172 is the reference here for everything an airliner cannot show: piston engine, propeller, cable controls, gravity-fed fuel. The "Explode" slider separates the assemblies; the second view shows the systems through the skin.</p>
<h2>Airframe</h2>
<ul><li>Aluminium alloy <strong>semi-monocoque</strong>: frames, stringers and stressed skin. <strong>Semi-cantilever</strong> high wing: the strut works in tension in flight and reduces bending at the root.</li>
<li>The steel-tube <strong>engine mount</strong> is bolted to the <strong>firewall</strong>. Rubber mounts filter out vibration.</li>
<li>Fixed tricycle gear: spring legs at the back, steerable air-oil strut at the front.</li></ul>
<h2>Systems</h2>
${table(["System", "Principle", "What to check"], [
  ["<strong>Fuel</strong>", "One tank per wing, <strong>gravity</strong> feed to a selector (left, both, right), then strainer and engine", "Drain every low point, vents clear, gauges confirmed by a visual check"],
  ["<strong>Electrics</strong>", "Engine-driven alternator and battery, <strong>28 V</strong> DC, one or two buses, circuit breakers", "Ammeter, low-voltage warning"],
  ["<strong>Controls</strong>", "Cables, pulleys and bellcranks; electric flaps", "Full, free and correct movement"],
  ["<strong>Brakes</strong>", "One master cylinder per toe brake, separate left and right circuits", "Firm pressure, no leak"],
])}
<h2>A low wing changes the fuel system</h2>
<p>With tanks below the engine, gravity is not enough. It takes an engine-driven <strong>mechanical pump</strong> backed up by an <strong>electric pump</strong>, switched on for start, take-off and landing, and the selector usually offers only left or right. This is the case on a low-wing trainer such as the Tecnam P-Mentor.</p>
${c172(`<p>S version: four seats, 11 m wing span, 1,157 kg (2,550 lb) maximum take-off mass, 180 hp fuel-injected engine. Injected engines add an electric auxiliary pump, even with a high wing.</p>`)}
${exam(`<ul><li>High wing: gravity feed is possible. Low wing: pumps are required.</li><li>Blocked vent: suction in the tank, falling flow, possible engine stoppage with fuel on board.</li><li>Water is denser than petrol: it settles at the low point, hence the drain check before the first flight and after every refuelling.</li></ul>`)}
${quiz(
  q("Alternator failure in flight: does the engine stop?", "No. Ignition comes from the magnetos, which are independent of the electrical system. Shed load and land before the battery is exhausted. Exception: engines with electronic ignition and injection, which need an electrical source and therefore a redundant supply."),
  q("What load does the strut of a high wing carry in normal flight?", "Tension: lift pulls the wing up. On the ground it works in compression."),
)}`,
    },
    {
      id: "cycle",
      title: "The four-stroke cycle",
      keywords: "four stroke intake induction compression combustion power exhaust Otto cycle displacement swept volume compression ratio stroke bore connecting rod crankshaft camshaft valve overlap firing order diesel",
      html: `<p>One cycle takes <strong>four piston strokes, that is two turns of the crankshaft</strong>. Only one stroke produces work. Turn the crankshaft by hand with the slider to follow pistons and valves.</p>
${table(["Stroke", "Piston", "Valves", "What happens"], [
  ["1. <strong>Induction</strong>", "Down", "Intake open", "The air-fuel mixture enters"],
  ["2. <strong>Compression</strong>", "Up", "Closed", "Pressure and temperature rise; spark at about 25° before top dead centre"],
  ["3. <strong>Power</strong>", "Down", "Closed", "Combustion at almost constant volume, the only working stroke"],
  ["4. <strong>Exhaust</strong>", "Up", "Exhaust open", "Burnt gas leaves"],
])}
<h2>Real timing</h2>
<ul><li>The intake valve opens <strong>before</strong> top dead centre and closes <strong>after</strong> bottom dead centre: gas inertia improves filling. The exhaust valve opens before bottom dead centre and closes after top dead centre.</li>
<li><strong>Valve overlap</strong>: both valves are open together around top dead centre. The outgoing gas draws in fresh mixture.</li>
<li><strong>Ignition advance</strong>: combustion takes time. The spark is early enough for pressure to peak just after top dead centre.</li>
<li>The <strong>camshaft</strong> turns at half crankshaft speed: each valve opens once every two turns.</li></ul>
<h2>Quantities</h2>
${f("Displacement = piston area × stroke × number of cylinders")}
${f("Compression ratio = (swept volume + clearance volume) / clearance volume")}
<p>A high compression ratio improves efficiency and calls for a fuel that resists detonation better.</p>
<h2>Layouts and diesel</h2>
<ul><li><strong>Horizontally opposed</strong> cylinders: compact, well balanced, small frontal area, easy air cooling. In-line, V and radial layouts also exist.</li>
<li><strong>Diesel</strong>: air alone is highly compressed and the injected fuel ignites without a plug. No magneto, no carburettor icing, lower consumption, runs on Jet A-1. Power is set by the quantity injected.</li></ul>
${c172(`<p>Four opposed cylinders, 5.9 l (361 cu in), ratio 8.5, direct drive to the propeller, 180 hp at 2,700 rpm. Firing order 1-3-2-4: one power stroke every 180° of crankshaft.</p>`)}
${exam(`<ul><li>Four strokes = two turns = one useful spark per cylinder.</li><li>Camshaft: half engine speed.</li><li>The volumetric efficiency of a normally aspirated engine is always below 100%.</li></ul>`)}
${quiz(
  q("At 2,400 rpm, how many times a minute does one cylinder's intake valve open?", "1,200 times: once every two turns."),
  q("Swept volume 1,500 cm³, clearance volume 200 cm³: what is the compression ratio?", "(1,500 + 200) / 200 = 8.5."),
  q("Why does the spark occur before top dead centre?", "The flame needs a finite time to cross the chamber. The advance puts the pressure peak just after top dead centre, where it pushes best on the connecting rod."),
)}`,
    },
    {
      id: "carburation",
      title: "Carburettor, injection and icing",
      keywords: "carburettor carburetor venturi jet throttle butterfly float idle accelerator pump economiser carburettor heat icing fuel injection vapour lock priming avgas 100LL Jet A-1 mogas octane rating",
      html: `<p>The engine needs about <strong>15 kg of air for 1 kg of petrol</strong>. A carburettor meters fuel with the suction of a venturi; injection pushes it under pressure close to each valve.</p>
<h2>Float carburettor</h2>
<ul><li>The <strong>float</strong> keeps the chamber level constant. Air speeds up in the <strong>venturi</strong>, its pressure falls, fuel rises through the jet.</li>
<li>The <strong>throttle valve</strong> sets the amount of mixture. The <strong>mixture</strong> control reduces fuel flow, and idle cut-off (fully out) stops the engine.</li>
<li>An <strong>idle</strong> circuit, an <strong>accelerator pump</strong> for quick throttle opening and an <strong>economiser</strong> that enriches at full power.</li></ul>
<h2>Carburettor icing</h2>
<p>Expansion at the venturi and evaporation of the fuel cool the air by <strong>20 to 30 °C</strong>. In moist air, ice forms at the throttle valve in clear weather with a positive outside temperature.</p>
${table(["Propeller", "First sign", "Action"], [
  ["Fixed pitch", "<strong>Rpm</strong> falls without touching the throttle", "Carburettor heat <strong>fully on</strong>"],
  ["Constant speed", "<strong>Manifold pressure</strong> falls, rpm does not move", "Carburettor heat fully on"],
])}
<ul><li>The risk is highest at low power, with the throttle almost closed in the descent. Apply heat <strong>before</strong> reducing power.</li>
<li>Heated air is less dense and bypasses the filter: richer mixture, less power. Turn it off for take-off and go-around.</li>
<li>If ice melts, the engine runs rough and then rpm rises above its initial value. Keep the heat on.</li></ul>
<h2>Injection</h2>
<ul><li>Pump, metering unit (servo), flow divider, then one nozzle per cylinder upstream of the valve. More even distribution, better response, <strong>no venturi icing</strong>.</li>
<li>Drawbacks: difficult hot starts because of vapour bubbles (<strong>vapour lock</strong>), fine nozzles sensitive to dirt. An <strong>alternate air</strong> source takes over if the filter ices up.</li></ul>
<h2>Fuels</h2>
${table(["Fuel", "Colour", "Use"], [
  ["Avgas <strong>100LL</strong>", "Blue", "Spark-ignition piston engines"],
  ["Avgas UL91 / UL94", "Undyed", "Approved engines only"],
  ["<strong>Jet A-1</strong>", "Clear to straw", "Turbines and diesels"],
])}
${exam(`<ul><li>Octane rating too low: detonation. You may go up a grade, never down.</li><li>Jet A-1 in a petrol engine causes destructive detonation on take-off.</li><li>Carburettor icing: most severe with high humidity and mild temperatures, at descent power.</li></ul>`)}
${quiz(
  q("Fixed pitch, cruising at 15 °C in moist air: rpm falls slowly. First action?", "Apply full carburettor heat and leave it on, even if the engine runs rough while the ice melts."),
  q("Why not take off with carburettor heat on?", "Hot, less dense air reduces power and brings the engine closer to detonation. It is also unfiltered."),
)}`,
    },
    {
      id: "allumage",
      title: "Ignition, magnetos and starting",
      keywords: "magneto dual ignition spark plug advance impulse coupling P-lead ground wire magneto check rpm drop starter solenoid start flooded engine live propeller",
      html: `<p>Each cylinder has <strong>two spark plugs</strong>, each fed by a different magneto. A magneto is an engine-driven magnet: it makes its own high voltage, with no battery or alternator.</p>
<h2>Why two circuits</h2>
<ul><li><strong>Safety</strong>: one failed magneto does not stop the engine.</li>
<li><strong>Power</strong>: two flame fronts burn the mixture faster and more completely. That is why rpm drops a little on a single magneto.</li></ul>
<h2>Switching a magneto off means grounding it</h2>
<p>With the key at OFF, the primary windings are connected to ground through a wire, the <strong>P-lead</strong>. If it breaks, the magneto stays <strong>live with the key at OFF</strong>. Turning the propeller by hand can then start the engine.</p>
<h2>Magneto check</h2>
${table(["Observation", "Meaning"], [
  ["Small rpm drop on L and on R", "Normal"],
  ["Excessive drop or rough running", "Fouled plug, faulty lead or magneto"],
  ["<strong>No drop</strong>", "The other magneto is not switched off: broken ground wire, or timing too far advanced"],
  ["The engine stops on one position", "The selected magneto has failed"],
])}
<p>Usual limits: a drop of 150 to 175 rpm at most and 50 rpm between the two. The flight manual applies.</p>
<h2>Starting</h2>
<ul><li>At starter speed a magneto turns too slowly. The <strong>impulse coupling</strong> holds the magnet back with a spring, then releases it: a stronger and <strong>delayed</strong> spark that prevents kick-back.</li>
<li>Oil pressure in the green within <strong>30 seconds</strong>, otherwise shut down at once. A little longer in very cold weather.</li>
<li>Starter light stays on: starter still engaged, stop the engine.</li>
<li>Carburettor fire during start: <strong>keep cranking</strong> to draw the flames in, then shut off the fuel.</li>
<li>Flooded engine: mixture at idle cut-off, throttle open, crank, then a normal start.</li></ul>
${exam(`<ul><li>Magneto off = primary grounded.</li><li>Total electrical failure: an engine with magnetos keeps running.</li><li>The engine is stopped with idle cut-off to empty the cylinders: no mixture is left to ignite.</li></ul>`)}
${quiz(
  q("No rpm drop on position R: is that good news?", "No. The left magneto is probably not switched off. The aircraft could start unexpectedly: report it and do not fly."),
  q("What does the impulse coupling do?", "It spins the magnet quickly during the start and retards the spark. It disengages as soon as the engine runs."),
)}`,
    },
    {
      id: "refroidissement",
      title: "Cooling and lubrication",
      keywords: "air cooling fins baffles cowl flaps CHT oil wet sump dry sump pressure temperature shock cooling cooler viscosity 15W50 W100 breather",
      html: `<p>About one third of the fuel energy becomes work. The rest goes into the exhaust and the metal: air cooling and oil must carry it away.</p>
<h2>Air cooling</h2>
<ul><li>Air enters at the nose, flows <strong>downwards</strong> between the fins guided by <strong>baffles</strong>, then leaves under the cowling. A missing baffle creates a hot spot.</li>
<li><strong>Cowl flaps</strong> control the outlet on more powerful engines: open on the ground and in the climb, closed in cruise and descent.</li>
<li>The indication is <strong>CHT</strong>, cylinder head temperature. The limit is around 260 °C (500 °F) on this type of engine.</li></ul>
<h2>Temperature too high: what to do</h2>
<ol><li>Lower the nose: more speed, more air.</li><li>Enrich the mixture.</li><li>Reduce power.</li><li>Open the cowl flaps if fitted.</li></ol>
<p>Conversely, a long descent at idle cools the cylinders too fast. Keep some power on and reduce in steps.</p>
<h2>Lubrication</h2>
<ul><li>Oil <strong>lubricates, cools, seals, cleans and protects</strong> against corrosion.</li>
<li><strong>Wet sump</strong>: oil is stored in the bottom of the engine, one pump is enough. <strong>Dry sump</strong>: separate tank and scavenge pump, used for aerobatics and on radial engines.</li>
<li>Gear pump → pressure relief valve → filter → cooler with thermostatic bypass → bearings. A bypass valve gets round a blocked filter.</li></ul>
${table(["Pressure", "Temperature", "Likely cause", "Action"], [
  ["Low", "<strong>High</strong>", "Lack of oil, leak", "Land as soon as possible, expect engine failure"],
  ["Low", "Normal", "Gauge or relief valve", "Watch the temperature, land at the nearest suitable aerodrome"],
  ["High", "Low", "Cold oil, too viscous", "Wait for it to warm up"],
])}
${c172(`<p>No cowl flaps: the air outlet is fixed. Wet sump holding about 8 US quarts. The open-cowling view shows the baffles and the oil cooler.</p>`)}
${exam(`<ul><li>Slow climb at full power = worst case for cooling.</li><li>Rich mixture = cooler cylinders.</li><li>Cold engine: oil pressure is high at first, then falls as the oil warms up.</li></ul>`)}
${quiz(
  q("Oil pressure falls and temperature rises. Diagnosis?", "A real loss of oil: both indications agree. Land as soon as possible and prepare for a landing without power."),
  q("Why does air flow downwards inside the cowling of a flat engine?", "The baffles form a high-pressure chamber above the cylinders. Air crosses the fins towards the low-pressure area at the bottom of the cowling, where the outlet also is."),
)}`,
    },
    {
      id: "melange",
      title: "Mixture, detonation and pre-ignition",
      keywords: "mixture stoichiometric lean rich EGT CHT best power best economy lean of peak rich of peak detonation pre-ignition knocking carbon deposits leaning altitude",
      html: `<p>In the climb air becomes less dense while fuel flow changes little: the mixture <strong>gets richer by itself</strong>. Leaning restores power, cuts consumption and keeps the plugs clean.</p>
${table(["Air / fuel ratio (mass)", "Setting", "Effect"], [
  ["≈ 9 to 11", "Full rich", "Cools, keeps detonation away; take-off at sea level"],
  ["≈ 12.5", "<strong>Best power</strong>", "EGT 50 to 80 °C below peak, on the rich side"],
  ["≈ 15", "<strong>Chemically correct</strong>", "Peak EGT"],
  ["≈ 16", "<strong>Best economy</strong>", "Peak EGT or just on the lean side"],
  ["> 18", "Too lean", "Misfiring, rough running"],
])}
<h2>Leaning in practice</h2>
<ul><li><strong>With EGT</strong>: lean to the peak, then enrich by the amount given in the manual.</li>
<li><strong>Without EGT, fixed pitch</strong>: lean to maximum rpm, then to the first roughness, and enrich until the engine runs smoothly.</li>
<li>Above 75% power: <strong>full rich</strong>, unless the manual says otherwise. High aerodrome (above 3,000 ft pressure altitude): lean for maximum static rpm before take-off.</li>
<li>In the descent, <strong>enrich progressively</strong>: a mixture set at altitude becomes too lean lower down.</li></ul>
<h2>Detonation and pre-ignition</h2>
${table(["", "Detonation", "Pre-ignition"], [
  ["<strong>What</strong>", "The remaining mixture explodes spontaneously <strong>after</strong> the spark", "The mixture ignites <strong>before</strong> the spark"],
  ["<strong>Cause</strong>", "Fuel grade too low, lean mixture at high power, excessive temperature or manifold pressure", "Hot spot: carbon deposit, glowing plug or valve"],
  ["<strong>Sign</strong>", "CHT rising quickly, loss of power, knocking rarely audible", "Vibration, rising CHT, backfiring"],
  ["<strong>Action</strong>", "Enrich, reduce power, increase speed", "Reduce power, enrich"],
])}
<p>One leads to the other: detonation overheats the chamber and the resulting hot spot causes pre-ignition.</p>
${exam(`<ul><li>Peak EGT = close to the chemically correct mixture.</li><li>Maximum CHT is slightly on the rich side of peak EGT.</li><li>Detonation: spark first. Pre-ignition: combustion first.</li></ul>`)}
${quiz(
  q("Why does a rich mixture protect against detonation?", "The excess fuel absorbs heat as it evaporates and slows combustion: the end-of-combustion temperature falls."),
  q("Cruise at FL085 with the mixture set, then descent to 2,000 ft without touching it. Consequence?", "Air density increases and the mixture becomes lean: loss of power, rising temperatures, and the engine may stop when power is reapplied."),
)}`,
    },
    {
      id: "puissance",
      title: "Power, altitude and supercharging",
      keywords: "power torque BHP manifold pressure MAP volumetric efficiency density altitude turbocharger supercharger wastegate critical altitude intercooler overboost normally aspirated FADEC specific fuel consumption",
      html: `${f("Power = torque × rotational speed")}
<p>Torque depends on the mass of mixture burnt in each cycle, and so on <strong>manifold pressure</strong> (MAP) and temperature. For a given mixture, MAP and rpm set the power.</p>
<h2>Normally aspirated engine</h2>
<ul><li>MAP never exceeds ambient pressure. Full throttle at sea level: about 29 inHg with the engine running, 29.92 when stopped in the standard atmosphere.</li>
<li>Maximum power falls by about <strong>3% per 1,000 ft</strong> of density altitude. 75% power is no longer available above 7,000 to 8,000 ft.</li>
<li>Hot, low-pressure or humid air: less oxygen per litre, less power.</li>
<li>At part throttle, with constant MAP and rpm, power <strong>increases slightly</strong> with altitude: colder intake air and lower exhaust back-pressure.</li></ul>
<h2>Supercharging</h2>
${table(["", "Supercharger", "Turbocharger"], [
  ["<strong>Drive</strong>", "Crankshaft, through gears", "Turbine in the exhaust"],
  ["<strong>Cost</strong>", "Takes power from the engine", "Mostly recovered energy, some back-pressure"],
  ["<strong>Control</strong>", "Throttle, sometimes two speeds", "<strong>Wastegate</strong> that diverts part of the gas"],
  ["<strong>Watch for</strong>", "Overboost at low altitude", "Response time, temperatures, cooling before shutdown"],
])}
<ul><li><strong>Critical altitude</strong>: the highest altitude at which maximum MAP is held at full throttle. The wastegate is fully closed there. Above it, the engine behaves like a normally aspirated one.</li>
<li>Compressing air heats it: smaller margin to detonation. An <strong>intercooler</strong> cools it.</li>
<li>Rapid throttle opening: risk of exceeding the MAP limit (<strong>overboost</strong>).</li></ul>
<h2>Electronic control</h2>
<p>A piston-engine <strong>FADEC</strong> sets ignition, mixture and pitch from a single lever. It needs a backed-up electrical supply. The Rotax 912 iS of the Tecnam P-Mentor comes close: duplicated electronic injection and ignition, a gearbox between the crankshaft (5,800 rpm at take-off) and the propeller, liquid-cooled cylinder heads.</p>
${exam(`<ul><li>Normally aspirated: power ↓ as soon as density altitude ↑.</li><li>Turbo: wastegate open on the ground, closed at critical altitude.</li><li>Engine stopped: the MAP gauge reads ambient pressure.</li></ul>`)}
${quiz(
  q("Why let a turbocharged engine idle before shutting it down?", "The turbine is very hot and spins fast. The oil that lubricates and cools it stops with the engine: without prior cooling, it turns to carbon in the bearings."),
  q("A normally aspirated engine gives 180 hp at sea level. Order of magnitude at full throttle at 8,000 ft density altitude?", "About 24% less, that is 135 to 140 hp: roughly 75%."),
)}`,
    },
    {
      id: "helice",
      title: "Constant-speed propeller and governor",
      keywords: "constant speed propeller CSU governor flyweights speeder spring fixed pitch fine pitch coarse pitch oil pressure centrifugal twisting moment feather accumulator blue lever rpm",
      html: `<p>A <strong>fixed-pitch</strong> propeller is efficient only around one speed. A <strong>constant-speed</strong> propeller changes its blade angle to hold the selected rpm. Move the three sliders: rpm always returns to the selected value as long as the blades are not on a stop.</p>
<h2>The governor</h2>
<ol><li>The blue lever compresses the <strong>speeder spring</strong> more or less: this is the selected rpm.</li>
<li>Engine-driven <strong>flyweights</strong> move outwards with rpm and oppose the spring.</li>
<li>Their balance positions a <strong>pilot valve</strong> that sends oil to the hub piston or lets it return.</li></ol>
${table(["Situation", "Flyweights", "Pitch", "Result"], [
  ["The aircraft accelerates: <strong>overspeed</strong>", "Move out", "Increases", "Rpm falls back"],
  ["The aircraft pitches up and slows: <strong>underspeed</strong>", "Move in", "Decreases", "Rpm recovers"],
  ["Rpm reached", "Balanced", "Constant", "Valve closed"],
])}
<h2>What happens without oil?</h2>
${table(["", "Single-engine", "Twin-engine"], [
  ["Oil drives towards", "Coarse pitch", "Fine pitch"],
  ["Return force", "Spring and centrifugal twisting moment, towards fine pitch", "Counterweights, spring or compressed gas, towards <strong>feather</strong>"],
  ["Loss of pressure", "<strong>Fine pitch</strong>: risk of overspeed, power still available", "<strong>Feather</strong>: minimum drag"],
])}
<h2>Handling</h2>
<ul><li>Increasing power: <strong>rpm first, then throttle</strong>. Reducing: <strong>throttle first</strong>, then rpm. This avoids high MAP at low rpm.</li>
<li>Run-up check: pull the lever back two or three times to send warm oil into the hub and check the response.</li>
<li>On final, full fine pitch: ready for a go-around.</li>
<li>Overspeed: close the throttle, reduce speed, pull the pitch lever back.</li></ul>
<h2>Forces on the blade</h2>
<ul><li><strong>Centrifugal twisting moment</strong>: turns the blade towards <strong>fine pitch</strong>.</li><li><strong>Aerodynamic twisting moment</strong>: pushes towards <strong>coarse pitch</strong> under power and towards fine pitch when windmilling.</li><li>The first is the stronger in normal operation.</li></ul>
${c172(`<p>Two-blade <strong>fixed-pitch</strong> propeller: rpm varies with speed at constant throttle. This mechanism is fitted to related aircraft with retractable gear or more power, such as the 172RG and the 182.</p>`)}
${exam(`<ul><li>The blue lever sets an rpm, not a blade angle.</li><li>Constant rpm and increasing speed: pitch increases.</li><li>Reducing the throttle does not change rpm until the fine-pitch stop is reached: MAP falls, pitch decreases.</li></ul>`)}
${quiz(
  q("In steady cruise you start a descent without touching the levers. What does the pitch do?", "It increases. Speed tends to raise rpm, the flyweights move out and oil pushes the blades towards coarse pitch."),
  q("Why does a twin use oil to go towards fine pitch?", "So that any loss of pressure, and therefore any engine failure, feathers the blades without needing oil. The drag of the failed engine is then minimal."),
)}`,
    },
    {
      id: "turboprop",
      title: "Turboprop: free turbine, alpha and beta ranges",
      keywords: "turboprop free turbine fixed shaft PT6 gearbox torque ITT Np Ng SHP ESHP beta range alpha reverse autofeather NTS feather propulsive efficiency",
      html: `<p>A turboprop is a gas turbine that turns almost all of its energy into <strong>shaft power</strong>. The propeller provides 85 to 90% of the thrust, the jet the rest. Follow the gas on the section: air enters at the back and leaves near the propeller.</p>
<h2>Two layouts</h2>
${table(["", "Free turbine", "Fixed shaft"], [
  ["<strong>Link</strong>", "Through the gas only: one turbine for the compressor, another for the propeller", "A single shaft for compressor, turbine and propeller"],
  ["<strong>Start</strong>", "Easy: the propeller can stay still, blades feathered", "Everything must be turned, blades at low drag"],
  ["<strong>Response</strong>", "Delay while the gas generator accelerates", "Almost immediate, constant rpm"],
  ["<strong>Ground noise</strong>", "Moderate", "High"],
])}
<h2>The gearbox</h2>
<p>The turbine runs above 30,000 rpm, the propeller below 2,200 rpm to keep its blade tips subsonic. A <strong>planetary reduction gearbox</strong> links them. A torquemeter measures the torque there.</p>
${f("Shaft power (SHP) = torque × Np")}
<h2>Parameters and limits</h2>
<ul><li><strong>Ng</strong>: gas generator speed. <strong>Np</strong>: propeller speed. <strong>ITT</strong>: inter-turbine temperature. <strong>Torque</strong>.</li>
<li>Low and cold: the limit is <strong>torque</strong> (gearbox). High or hot: the limit is <strong>ITT</strong>.</li>
<li><strong>ESHP</strong>: equivalent power, SHP plus the contribution of the jet.</li></ul>
<h2>Operating ranges</h2>
${table(["Range", "The lever controls", "Use"], [
  ["<strong>Alpha</strong>", "Fuel; the governor holds Np with pitch", "All flight"],
  ["<strong>Beta</strong>", "Blade angle directly, down to reverse", "Taxiing, braking. <strong>On the ground only</strong>"],
])}
<h2>Protections</h2>
<ul><li><strong>Autofeather</strong>: feathers automatically if torque drops on take-off.</li><li><strong>NTS</strong> (negative torque sensing) on fixed-shaft engines: increases pitch when the propeller drives the engine.</li><li>Flight fine-pitch stop: a lock that prevents beta range in the air.</li></ul>
<h2>Where it is used</h2>
<p>Excellent propulsive efficiency up to <strong>Mach 0.5 to 0.6</strong>: a large mass of air accelerated a little. Beyond that, the blade tips become supersonic and efficiency collapses. It suits short sectors and short runways.</p>
${exam(`<ul><li>Free turbine: no mechanical link between the propeller and the gas generator.</li><li>Start: watch ITT. Rising too fast = hot start, cut the fuel.</li><li>Beta range in flight: huge drag and overspeed, prohibited.</li></ul>`)}
${quiz(
  q("Why can the propeller of a PT6 be held still on the ground with the engine running?", "The power turbine is linked to the gas generator only by the gas flow. A brake can hold the propeller while the gas generator turns."),
  q("Climbing at constant torque, which limit comes next?", "ITT: less dense air cools less and more fuel is needed per kilogram of air. From that point torque has to come down."),
)}`,
    },
  ],
};
