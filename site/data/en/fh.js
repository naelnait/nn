// 040 — Human performance and limitations
import { exam, a350, f, q, quiz } from "../_h.js";
export default {
  code: "040", id: "fh", name: "Human performance",
  chapters: [
    { id: "bases", title: "Basic concepts and safety", topics: [
      { id: "securite", title: "Human factors, the SHELL model, safety culture and SMS", parts: ["cockpit"], components: ["cvr", "fdr"], view: "cockpit",
        keywords: "human factors competencies SHELL software hardware environment liveware safety culture just culture reporting SMS policy risk management assurance promotion Reason model Swiss cheese active failures latent conditions",
        html: `<h2>Why human factors</h2>
<p>Most accidents involve a human contribution. The aim is not to eliminate error, which is impossible, but to <strong>design a system that tolerates it</strong>: prevent it, detect it, limit its consequences.</p>
<p>The competencies expected of a pilot (EASA/ICAO framework) go beyond handling:</p>
<ul><li>Technical: knowledge, application of procedures, manual flight, automated flight.</li>
<li>Non-technical: communication, <strong>situation awareness</strong>, workload management, problem solving and decision making, leadership and teamwork.</li>
<li>All of it rests on <strong>attitude</strong>: skill is useless if it is not applied.</li></ul>
<h2>The SHELL model</h2>
<p>The human (<strong>L</strong>iveware, at the centre) interfaces with four elements; errors arise at the interfaces.</p>
<div class="tw"><table><thead><tr><th>Interface</th><th>Content</th><th>Example problem</th></tr></thead><tbody>
<tr><td>L–S (Software)</td><td>Procedures, checklists, symbols, software</td><td>Ambiguous checklist, confusing abbreviations</td></tr>
<tr><td>L–H (Hardware)</td><td>Controls, displays, seats</td><td>Two identical levers side by side</td></tr>
<tr><td>L–E (Environment)</td><td>Noise, temperature, lighting, time zones, economic context</td><td>Night-time fatigue, commercial pressure</td></tr>
<tr><td>L–L (Liveware)</td><td>Crew, controller, engineer</td><td>Authority gradient, poor communication</td></tr></tbody></table></div>
<h2>Reason's model ("Swiss cheese")</h2>
<ul><li>Every barrier (design, organisation, training, procedures, crew) has holes.</li>
<li><strong>Active failures</strong>: errors by front-line operators, with an immediate effect.</li>
<li><strong>Latent conditions</strong>: design or organisational decisions (understaffing, poor training, a badly written procedure) that lie dormant in the system until an active failure exposes them.</li>
<li>An accident happens when the holes line up. Acting on latent conditions is more effective than blaming the operator.</li></ul>
<h2>Safety culture</h2>
<p>It is built within the organisation, but it is influenced by national and professional culture. A good safety culture is:</p>
<ul><li><strong>Informed</strong>: the organisation knows where its risks are; this is what makes risk management effective.</li>
<li><strong>Reporting</strong>: everyone reports errors and events without fear.</li>
<li><strong>Just</strong>: no punishment for honest error, but no impunity for gross negligence or deliberate violation. The line is drawn in advance.</li>
<li><strong>Flexible</strong> and <strong>learning</strong>: it adapts and draws lessons.</li></ul>
<p>The opposite, a <strong>closed</strong> culture ("the captain shouts, nobody speaks") or a punitive one, stifles weak signals. Responsibility for an act remains individual; accountability for the system lies with management.</p>
<h2>Safety management system (SMS)</h2>
<div class="tw"><table><tbody>
<tr><td>1. Policy and objectives</td><td>Management commitment, responsibilities, accountable manager, emergency response plan</td></tr>
<tr><td>2. Risk management</td><td>Hazard identification, assessment (probability × severity), mitigation</td></tr>
<tr><td>3. Safety assurance</td><td>Performance monitoring (indicators, flight data analysis), management of change, continuous improvement</td></tr>
<tr><td>4. Safety promotion</td><td>Training, communication, lessons learned</td></tr></tbody></table></div>
${exam(`<ul><li>SHELL: L at the centre; errors at the interfaces.</li><li>Reason: active failures (immediate) + latent conditions (organisational).</li><li>Just culture ≠ no-blame culture.</li><li>SMS: 4 pillars (policy, risk management, assurance, promotion).</li></ul>`)}
${quiz(
  q("A procedure that has been badly written for years one day leads to an error. What kind of failure is it?", "A latent (organisational) condition, exposed by an active failure of the crew."),
  q("Which SHELL interface is involved when two identically shaped selectors sit side by side?", "L–H (Liveware–Hardware)."),
  q("In a just culture, is a deliberate violation punished?", "Yes. A just culture protects honest error, not gross negligence or deliberate violation."),
)}` },
      { id: "tem", title: "Threat and error management (TEM)", parts: ["cockpit"], components: ["fms", "radalt"], view: "cockpit",
        keywords: "TEM threats errors undesired aircraft state UAS latent environmental organisational threat handling procedural communication error countermeasures hardware systemic ACAS GPWS SOP checklist",
        html: `<p>The TEM model describes a flight as a series of <strong>threats</strong> to manage, <strong>errors</strong> to detect and <strong>undesired aircraft states</strong> (UAS) to recover from.</p>
<h2>Threats</h2>
<p>Events or errors outside the crew's influence that increase complexity and must be managed.</p>
<ul><li><strong>Environmental</strong>: weather, terrain, traffic, contaminated runway, ATC (late runway change, complex clearance).</li>
<li><strong>Organisational</strong>: commercial pressure, out-of-date charts, wrong documentation, maintenance (MEL items), schedules.</li>
<li><strong>Latent</strong>: not obvious at first, for example a cockpit design flaw or a call sign similar to another.</li>
<li>Threats can be anticipated (briefing), unexpected (failure) or latent.</li></ul>
<h2>Errors</h2>
<p>Crew actions or inactions that deviate from intentions or expectations.</p>
<ul><li><strong>Handling</strong>: manual flight, automation, systems. Example: wrong speed selected.</li>
<li><strong>Procedural</strong>: checklist omitted, missing callout, wrong value entered in the FMS.</li>
<li><strong>Communication</strong>: incorrect readback, misunderstanding between pilots.</li></ul>
<h2>Undesired aircraft states (UAS)</h2>
<p>A deviation in position, speed or configuration that reduces margins: leaving the cleared flight path, excessive speed on approach, wrong configuration, less fuel than planned. The UAS is the last point at which the crew can recover before an incident or accident. Error → poorly managed UAS → further error: this is the accident chain.</p>
<h2>Countermeasures</h2>
<ul><li><strong>Hardware</strong>: ACAS, GPWS/TAWS, warnings, flight envelope protections.</li>
<li><strong>Systemic</strong>: SOPs, checklists, briefings, training, MEL.</li>
<li><strong>Individual and team</strong>: planning (threat briefing), execution (cross-checking, monitoring), review (re-assess and modify the plan).</li></ul>
${exam(`<ul><li>Threat = external; error = crew; UAS = aircraft state.</li><li>ACAS and GPWS: hardware countermeasures. SOPs and checklists: systemic countermeasures.</li></ul>`)}
${quiz(
  q("An approach continues 15 kt above target speed. Threat, error or UAS?", "An undesired aircraft state (UAS), to be recovered by a go-around if the stabilisation criteria are not met."),
  q("A late runway change imposed by ATC is classified as…", "An environmental threat (ATC)."),
)}` },
    ] },
    { id: "physiologie", title: "Aviation physiology", topics: [
      { id: "respiration", title: "Atmosphere, respiration and circulation", components: ["crew-o2", "crew-mask"], layers: ["oxygene"], view: "cockpit",
        keywords: "atmosphere nitrogen oxygen partial pressure Dalton Henry Boyle Fick law external internal respiration tidal volume breathing rate haemoglobin saturation blood pressure cardiac output hyperventilation alkalosis carbon monoxide",
        html: `<h2>Composition and pressure</h2>
<p>Dry air contains about <strong>78 % nitrogen, 21 % oxygen</strong>, 0.9 % argon and 0.04 % CO₂. These proportions stay constant up to flight altitudes; it is the pressure that falls.</p>
<div class="tw"><table><thead><tr><th>Altitude</th><th>Pressure (fraction of sea level)</th></tr></thead><tbody>
<tr><td>8,000 ft</td><td>≈ 3/4</td></tr><tr><td>18,000 ft</td><td>≈ 1/2</td></tr><tr><td>27,000 ft</td><td>≈ 1/3</td></tr><tr><td>34,000 ft</td><td>≈ 1/4</td></tr></tbody></table></div>
<h2>The useful gas laws</h2>
<ul><li><strong>Dalton</strong>: total pressure is the sum of the partial pressures. The O₂ partial pressure is 21 % of ambient pressure: it falls with altitude → <strong>hypoxia</strong>.</li>
<li><strong>Henry</strong>: the amount of gas dissolved in a liquid is proportional to its partial pressure → <strong>decompression sickness</strong>.</li>
<li><strong>Boyle</strong>: at constant temperature, the volume of a gas varies inversely with pressure → <strong>trapped gases</strong> (ears, sinuses, teeth, gut).</li>
<li><strong>Fick</strong>: diffusion across a membrane depends on the partial pressure difference, the area and the thickness → alveolar exchange.</li></ul>
<h2>Respiration</h2>
<ul><li><strong>External</strong>: O₂/CO₂ exchange between the alveoli and the blood, by passive diffusion. Tidal volume ≈ 0.5 L; resting rate ≈ 12 to 16 breaths/min; residual volume ≈ 1.2 L (the lungs never empty completely); total lung capacity ≈ 5 to 6 L.</li>
<li><strong>Internal</strong>: exchange between the blood and the cells, driven by the same pressure gradient.</li>
<li>Breathing is driven mainly by the blood's <strong>CO₂ level</strong>, not by lack of O₂: this is why hypoxia gives no feeling of breathlessness.</li>
<li>O₂ is carried by the <strong>haemoglobin</strong> of red blood cells. Saturation ≈ 97 % at sea level, ≈ 90 % at 10,000 ft, falling quickly above that (S-shaped dissociation curve).</li></ul>
<h2>Circulation</h2>
<ul><li>The right heart pumps blood to the lungs (pulmonary artery: low-oxygen blood); the left heart pumps it to the body.</li>
<li><strong>Cardiac output</strong> = stroke volume × heart rate ≈ 5 L/min at rest.</li>
<li>Normal <strong>blood pressure</strong> ≈ 120/80 mmHg (systolic: heart contraction; diastolic: rest). Hypertension from about 140/90: risk of heart attack and stroke; some treatments are incompatible with flying. Hypotension: shock, some anti-hypertensive drugs. Measured at heart level.</li>
<li>Anaemia: lack of haemoglobin → less O₂ transport. Plasma: blood without its cells.</li>
<li>Heart attack: blocked coronary artery → death of part of the heart muscle. Stroke: blood supply to part of the brain cut off.</li></ul>
<h2>Hyperventilation</h2>
<ul><li>Breathing too fast or too deep (stress, fear, pain, also hypoxia) → too much CO₂ exhaled → <strong>alkaline</strong> blood → constriction of the brain's blood vessels.</li>
<li>Symptoms: dizziness, tingling in the extremities and around the mouth, feeling hot or cold, hand cramps, rapid heart rate, up to loss of consciousness.</li>
<li>The symptoms resemble those of hypoxia. Above about 10,000 ft, if in doubt, <strong>treat it as hypoxia</strong>: 100 % oxygen. Otherwise: deliberately slow the breathing, talk (it slows the rate), breathe into a bag.</li></ul>
<h2>Carbon monoxide (CO)</h2>
<p>A colourless, odourless gas (exhaust leak, heater, cigarette smoke). Its affinity for haemoglobin is about <strong>200 to 250 times</strong> that of O₂: anaemic hypoxia. Symptoms: headache, nausea, drowsiness, no fever. Its effects add to those of altitude; several days may be needed to clear all the bound CO. Treatment: shut off the source, ventilate, 100 % oxygen.</p>
${exam(`<ul><li>Pressure ½ at 18,000 ft; ¼ around 34,000 ft.</li><li>Dalton → hypoxia; Henry → decompression sickness; Boyle → trapped gases.</li><li>Breathing is driven by CO₂.</li><li>Hyperventilation = too little CO₂, alkaline blood; if in doubt at altitude → oxygen.</li></ul>`)}
${quiz(
  q("Why does a hypoxic pilot not feel short of breath?", "Because breathing is driven mainly by the CO₂ level, which stays normal; the lack of O₂ is not felt."),
  q("Which law explains ear pain during descent?", "Boyle's law: the gas in the middle ear contracts as pressure rises."),
  q("At FL300 with the cabin depressurised, a pilot has tingling and dizziness. Hypoxia or hyperventilation?", "The symptoms cannot tell them apart: apply 100 % oxygen (treat it as hypoxia)."),
)}` },
      { id: "hypoxie", title: "Hypoxia, time of useful consciousness and oxygen", components: ["crew-mask", "pax-mask", "outflow", "crew-o2"], layers: ["oxygene", "pneumatique"], view: "side",
        keywords: "hypoxia hypoxic anaemic stagnant histotoxic stages indifferent compensatory disturbance critical TUC time of useful consciousness cabin altitude 100 % oxygen diluter pressure breathing decompression",
        html: `<p>Hypoxia is a lack of oxygen in the tissues. The brain and the retina are the most sensitive. It is <strong>insidious</strong>: euphoria and loss of judgement prevent the victim from noticing it.</p>
<h2>The four types</h2>
<div class="tw"><table><tbody>
<tr><td><strong>Hypoxic</strong></td><td>O₂ partial pressure too low (altitude, decompression)</td></tr>
<tr><td><strong>Anaemic</strong></td><td>Blood unable to carry O₂: CO, anaemia, smoking, blood donation</td></tr>
<tr><td><strong>Stagnant</strong> (ischaemic)</td><td>Inadequate circulation: g-loading, cold, heart failure</td></tr>
<tr><td><strong>Histotoxic</strong></td><td>Cells unable to use O₂: alcohol, some drugs, cyanide</td></tr></tbody></table></div>
<h2>Stages (without oxygen, at rest)</h2>
<div class="tw"><table><thead><tr><th>Stage</th><th>Altitude</th><th>Effects</th></tr></thead><tbody>
<tr><td>Indifferent</td><td>0 to 10,000 ft</td><td>Night vision degraded from about 5,000 ft; otherwise few signs</td></tr>
<tr><td>Compensatory</td><td>10,000 to 15,000 ft</td><td>Faster breathing and heart rate; fatigue, headache, judgement and memory already affected</td></tr>
<tr><td>Disturbance</td><td>15,000 to 20,000 ft</td><td>Euphoria, impaired judgement and coordination, tunnel vision, cyanosis (lips, nails), failing short-term memory</td></tr>
<tr><td>Critical</td><td>above 20,000 ft</td><td>Confusion, rapid loss of consciousness, death</td></tr></tbody></table></div>
<p>The thresholds drop with fatigue, smoking, alcohol, cold, exertion and poor fitness.</p>
<h2>Time of useful consciousness (TUC)</h2>
<p>The time during which the pilot remains able to act effectively after oxygen deprivation. Typical values, at rest:</p>
<div class="tw"><table><tbody>
<tr><td>18,000 ft</td><td>20 to 30 min</td></tr><tr><td>22,000 ft</td><td>5 to 10 min</td></tr><tr><td>25,000 ft</td><td>3 to 5 min</td></tr><tr><td>30,000 ft</td><td>1 to 2 min</td></tr><tr><td>35,000 ft</td><td>30 to 60 s</td></tr><tr><td>40,000 ft</td><td>15 to 20 s</td></tr></tbody></table></div>
<p>TUC is roughly <strong>halved in a rapid decompression</strong> (the forced exhalation empties the lungs) and with exertion. Hence the rule: <strong>mask on first</strong>, then communicate and descend.</p>
<h2>Oxygen and equivalent altitude</h2>
<div class="tw"><table><thead><tr><th>Altitude</th><th>Breathing required</th></tr></thead><tbody>
<tr><td>Sea level to 10,000 ft</td><td>Ambient air</td></tr>
<tr><td>10,000 to 34,000 ft</td><td>Air + O₂ mixture ("diluter-demand" regulator)</td></tr>
<tr><td>34,000 to 40,000 ft</td><td>Pure O₂: at 34,000 ft it restores the sea-level partial pressure</td></tr>
<tr><td>above 40,000 ft</td><td>Pure O₂ <strong>under positive pressure</strong>: at 40,000 ft, pure O₂ only gives the equivalent of 10,000 ft</td></tr></tbody></table></div>
<p>The crew quick-donning mask has three settings: <em>N</em> (diluter), <em>100 %</em> and <em>Emergency</em> (positive pressure, also against smoke).</p>
${a350(`<p>The maximum cruise cabin altitude is about 6,000 ft (against 8,000 ft, the regulatory maximum, on many aircraft), and cabin humidity is higher: less fatigue and fewer sleep problems on long flights. The passenger masks drop automatically if cabin altitude exceeds about 14,000 ft.</p>`)}
${exam(`<ul><li>Hypoxic / anaemic (CO) / stagnant (g) / histotoxic (alcohol).</li><li>Stages: 10,000 / 15,000 / 20,000 ft.</li><li>TUC FL350 ≈ 30–60 s, FL400 ≈ 15–20 s; ÷ 2 in a rapid decompression.</li><li>Pure O₂ at 34,000 ft ≈ sea level; at 40,000 ft ≈ 10,000 ft.</li></ul>`)}
${quiz(
  q("Which type of hypoxia does CO poisoning cause?", "Anaemic hypoxia: CO takes the place of O₂ on the haemoglobin."),
  q("Why is pressure breathing needed above 40,000 ft?", "Because even pure O₂ at ambient pressure no longer gives enough partial pressure: the physiological equivalent rises above 10,000 ft."),
  q("Which function degrades first, from about 5,000 ft?", "Night vision (the retina is very sensitive to lack of O₂)."),
)}` },
      { id: "pressions", title: "Trapped gases, decompression sickness, acceleration and radiation", components: ["outflow", "safety-valve"], layers: ["pneumatique"], view: "side",
        keywords: "barotrauma ear Eustachian tube Valsalva sinus barodontalgia gut gas decompression sickness bends chokes creeps staggers diving 12 h 24 h acceleration load factor grey-out blackout G-LOC cosmic radiation mSv ozone humidity",
        html: `<h2>Trapped gases (Boyle's law)</h2>
<ul><li><strong>Middle ear</strong>: connected to the throat by the <strong>Eustachian tube</strong>. In the climb, excess air escapes easily; in the <strong>descent</strong>, the tube opens poorly and the eardrum is pushed in (barotrauma, pain, temporary deafness). Remedy: swallow, yawn, <strong>Valsalva</strong> manoeuvre (blow with nose and mouth closed), slow the descent. Do not fly with a cold.</li>
<li><strong>Sinuses</strong>: same mechanism, pain in the forehead or cheeks, mostly in descent.</li>
<li><strong>Teeth</strong> (barodontalgia): air trapped under a filling or in a cavity, pain mostly in the climb.</li>
<li><strong>Gut</strong>: gases expand in the climb → pain, breathing discomfort. Avoid fizzy food and drinks before flight.</li></ul>
<h2>Decompression sickness (Henry's law)</h2>
<p>Nitrogen dissolved in the tissues forms bubbles when pressure drops too fast or too far. Rare below a cabin altitude of 18,000 ft.</p>
<ul><li><strong>Bends</strong>: joint pain (the most common form).</li>
<li><strong>Chokes</strong>: bubbles in the lungs, cough, chest pain.</li>
<li><strong>Creeps</strong>: bubbles under the skin, itching, mottling.</li>
<li><strong>Staggers</strong>: neurological involvement (visual disturbance, paralysis), the most serious.</li></ul>
<p>Treatment: 100 % oxygen, descend, land, recompression in a chamber. After <strong>scuba diving</strong>, the tissues are already loaded with nitrogen: wait at least <strong>12 h</strong> after a dive without decompression stops, <strong>24 h</strong> after a dive with stops (or several dives).</p>
<h2>Acceleration</h2>
<ul><li>+Gz (positive load factor, blood towards the feet): <strong>grey-out</strong> (loss of peripheral and colour vision), then <strong>blackout</strong>, then loss of consciousness (G-LOC). Vision goes before consciousness because the retina must overcome the pressure inside the eye.</li>
<li>−Gz: blood towards the head, "red-out". Fore-and-aft and lateral accelerations are better tolerated.</li></ul>
<h2>Cosmic radiation</h2>
<ul><li>Galactic cosmic radiation: constant and predictable, stronger at high altitude and high latitude (the Earth's magnetic field protects less near the poles).</li>
<li>Solar particle events: brief and unpredictable, sometimes intense.</li>
<li>The operator assesses the exposure of crew likely to exceed 1 mSv/year, adapts rosters and informs staff. Occupational limit: 20 mSv/year. Pregnancy: no more than 1 mSv for the rest of the pregnancy. A long-haul crew member typically receives a few mSv per year.</li></ul>
<h2>Ozone and humidity</h2>
<ul><li><strong>Ozone</strong> is concentrated in the lower stratosphere: irritation of the eyes and airways. Catalytic converters destroy it in the bleed air; cabin concentrations are limited by regulation.</li>
<li>Outside air in cruise is very cold and therefore very dry: <strong>cabin humidity</strong> is low (often 10 to 20 %). Effects: dry eyes (contact lenses poorly tolerated), sore throat, dehydration. Drink water regularly, limit alcohol and caffeine.</li></ul>
${exam(`<ul><li>Ears: trouble in descent; teeth: in the climb.</li><li>Diving: 12 h (no stops) / 24 h (with stops).</li><li>Bends = joints; chokes = lungs; creeps = skin; staggers = nervous system.</li><li>Grey-out → blackout → G-LOC.</li></ul>`)}
${quiz(
  q("Why does ear pain occur mainly in descent?", "Because the Eustachian tube lets air out easily in the climb, but opens poorly to let air in as outside pressure rises."),
  q("A passenger made a dive with decompression stops this morning. Can they fly this afternoon?", "No: wait at least 24 h after a dive with decompression stops."),
  q("Why is radiation exposure higher on polar routes?", "The Earth's magnetic field deflects fewer particles near the poles, and atmospheric shielding is weaker at high altitude there."),
)}` },
      { id: "sens", title: "Vision, hearing and balance", parts: ["cockpit", "cabin-windows"], view: "cockpit",
        keywords: "eye cornea lens accommodation ciliary muscles retina fovea cones rods rhodopsin vitamin A dark adaptation blind spot binocular monocular vision myopia hypermetropia presbyopia astigmatism glaucoma cataract contact lenses ossicles cochlea presbycusis noise vestibular semicircular canals otoliths utricle saccule motion sickness",
        html: `<h2>The eye</h2>
<ul><li><strong>Cornea</strong>: the clear front part, which does most of the refraction. The <strong>pupil</strong> controls the amount of light.</li>
<li><strong>Lens</strong>: its shape is changed by the <strong>ciliary muscles</strong> to focus (<strong>accommodation</strong>). It stiffens with age.</li>
<li><strong>Retina</strong>: carries the photoreceptors and turns light into nerve signals.
<ul><li><strong>Cones</strong>: concentrated in the <strong>fovea</strong> (about 2° at the centre of the field), colour and detail vision, by day (photopic vision). Acuity falls off very quickly away from the fovea.</li>
<li><strong>Rods</strong>: in the periphery, sensitive to low light and movement, no colour (scotopic vision). Their pigment, <strong>rhodopsin</strong>, needs vitamin A and is bleached by bright light.</li></ul></li>
<li><strong>Dark adaptation</strong>: cones ≈ 7 min, rods ≈ 30 min. A white flash destroys it instantly; red lighting preserves it (but distorts colour-coded charts).</li>
<li><strong>Blind spot</strong>: where the optic nerve leaves the retina, with no receptors. Binocular vision covers it; a windscreen pillar can hide a collision aircraft that stays still in the field of view.</li>
<li>At night the fovea (cones only) becomes a blind area: look <strong>slightly to the side</strong> of an object (10 to 15°).</li></ul>
<h2>Depth and scanning</h2>
<ul><li><strong>Binocular</strong> cues (convergence, disparity): effective at short range only.</li>
<li><strong>Monocular</strong> cues, the only useful ones in flight: linear perspective, relative size, overlap, texture, aerial perspective (distant objects look hazier and bluer), motion parallax.</li>
<li><strong>Empty-field myopia</strong>: with nothing to focus on (uniform sky), the eye focuses at 1 to 2 m and misses a distant aircraft. Scan the sky in sectors of about 10°, holding each sector for about 1 s.</li>
<li>An aircraft on a <strong>collision course</strong> stays still in the windscreen and only grows at the last moment.</li></ul>
<h2>Vision defects</h2>
<div class="tw"><table><tbody>
<tr><td>Myopia</td><td>Eye too long: image in front of the retina, distant objects blurred; diverging lenses</td></tr>
<tr><td>Hypermetropia</td><td>Eye too short: image behind, near objects blurred; converging lenses</td></tr>
<tr><td>Presbyopia</td><td>Loss of lens elasticity with age (around 40–45), reduced accommodation; varifocals or half-moon glasses</td></tr>
<tr><td>Astigmatism</td><td>Irregularly curved cornea: distorted image</td></tr>
<tr><td>Glaucoma</td><td>Raised pressure inside the eye, damage to the optic nerve and loss of the peripheral field, often without early symptoms</td></tr>
<tr><td>Cataract</td><td>Clouding of the lens</td></tr></tbody></table></div>
<p>Contact lenses are accepted if well tolerated (usually soft lenses; they cope poorly with low humidity and hypoxia). A pilot who must wear correction carries a spare pair of glasses. Polarised sunglasses are not recommended (they can hide some displays and useful reflections).</p>
<h2>The ear and hearing</h2>
<ul><li>Outer ear → eardrum → middle ear (ossicles: hammer, anvil, stirrup) → oval window → <strong>cochlea</strong>, filled with fluid, whose hair cells encode frequencies.</li>
<li>Audible range ≈ 20 to 20,000 Hz; speech ≈ 500 to 3,000 Hz.</li>
<li><strong>Conductive</strong> deafness (outer or middle ear: wax, infection, barotrauma) or <strong>sensorineural</strong> deafness (inner ear or nerve: noise, age).</li>
<li>Noise: prolonged exposure above about 85–90 dB(A) → gradual, irreversible hearing loss, first around 4,000 Hz. Protection: noise-cancelling headset.</li>
<li><strong>Presbycusis</strong>: loss of high tones with age.</li></ul>
<h2>Balance (vestibular system)</h2>
<ul><li><strong>Three semicircular canals</strong>, at right angles to each other: sense <strong>angular accelerations</strong> (rotations). A steady rotation is no longer felt after a few seconds (threshold ≈ 2°/s²).</li>
<li><strong>Otoliths</strong> (utricle and saccule): sense <strong>gravity and linear accelerations</strong>, without being able to tell them apart.</li>
<li><strong>Proprioception</strong> ("seat of the pants"): receptors in muscles and joints, misleading in flight because in a coordinated turn the load factor presses the pilot straight into the seat.</li>
<li><strong>Motion sickness</strong>: conflict between vision and the vestibular system. Nausea, sweating, sometimes hyperventilation. Look at the horizon, ventilate; motion-sickness drugs are generally incompatible with flying.</li></ul>
${exam(`<ul><li>Cones = fovea, day, colour; rods = periphery, night, movement, rhodopsin (vitamin A).</li><li>Dark adaptation ≈ 30 min.</li><li>Semicircular canals = rotations; otoliths = linear + gravity.</li><li>Presbyopia = lens (age); astigmatism = cornea.</li></ul>`)}
${quiz(
  q("Why should you look slightly to the side of a faint light at night?", "Because the fovea contains only cones, which are insensitive to low light; the rods are in the periphery."),
  q("Another aircraft stays fixed in the same place in the windscreen and slowly grows. What does it mean?", "It is on a collision course: the lack of relative motion makes it hard to detect."),
  q("Which organ senses a fore-and-aft acceleration on take-off?", "The otoliths, which cannot tell it apart from a tilt of gravity (hence the somatogravic illusion)."),
)}` },
      { id: "desorientation", title: "Spatial disorientation and illusions", parts: ["cockpit"], view: "cockpit",
        keywords: "disorientation somatogravic somatogyral graveyard spiral leans Coriolis inversion elevator illusion visual black hole sloping runway narrow wide haze rain false horizon autokinesis",
        html: `<p>Disorientation occurs when the information from the inner ear and the body contradicts reality, especially without outside visual references. It affects all pilots, whatever their experience. The only reliable defence: <strong>trust the instruments</strong>, cross-check between pilots, use the autopilot.</p>
<h2>Vestibular illusions</h2>
<div class="tw"><table><thead><tr><th>Illusion</th><th>Cause</th><th>Danger</th></tr></thead><tbody>
<tr><td><strong>Somatogravic</strong></td><td>Strong linear acceleration (take-off, go-around) sensed by the otoliths as a nose-up attitude</td><td>The pilot pushes forward → dive into the ground after a night take-off or go-around</td></tr>
<tr><td>Reverse somatogravic</td><td>Deceleration (speedbrake extension, thrust reduction)</td><td>Nose-down feeling → excessive pitch-up</td></tr>
<tr><td><strong>Somatogyral</strong> (graveyard spiral)</td><td>A prolonged rotation is no longer felt; on recovery, a feeling of rotation the other way</td><td>The pilot re-enters the original rotation and the spiral tightens</td></tr>
<tr><td><strong>Leans</strong></td><td>Slow bank below the threshold, then a return to wings level</td><td>Feeling of bank to the opposite side; the pilot leans over</td></tr>
<tr><td><strong>Coriolis</strong></td><td>Head movement during a rotation (looking for something on the floor)</td><td>Very violent tumbling sensation</td></tr>
<tr><td>Inversion</td><td>Abrupt change from climb to level flight</td><td>Feeling of tumbling backwards</td></tr>
<tr><td>Elevator</td><td>Vertical up- or downdraught</td><td>Feeling of pitching up or down</td></tr></tbody></table></div>
<h2>Visual illusions on approach</h2>
<div class="tw"><table><thead><tr><th>Situation</th><th>Impression</th><th>Tendency</th></tr></thead><tbody>
<tr><td>Upsloping runway</td><td>Too high</td><td>Approach too low</td></tr>
<tr><td>Downsloping runway</td><td>Too low</td><td>Approach too high</td></tr>
<tr><td>Runway narrower or longer than usual</td><td>Too high</td><td>Approach too low</td></tr>
<tr><td>Runway wider than usual</td><td>Too low</td><td>Approach too high, flare too high</td></tr>
<tr><td><strong>Black hole</strong> (night, unlit water or desert, town behind)</td><td>Too high</td><td>Approach too low, impact short of the runway</td></tr>
<tr><td>Haze, rain on the windscreen</td><td>Farther and higher</td><td>Approach too low</td></tr>
<tr><td>Terrain rising towards the runway</td><td>Too high</td><td>Approach too low</td></tr></tbody></table></div>
<ul><li><strong>False horizon</strong>: sloping cloud layer, a row of ground lights taken for the horizon, aurora.</li>
<li><strong>Autokinesis</strong>: a fixed light stared at in the dark seems to move.</li>
<li>Defence: use flight path aids (ILS, PAPI, VASI, vertical guidance) and altitude callouts.</li></ul>
${exam(`<ul><li>Night take-off or go-around: nose-up illusion → risk of a dive.</li><li>Upsloping or narrow runway, black hole, haze → feeling high → approach too low.</li><li>Wide or downsloping runway → feeling low → approach too high.</li></ul>`)}
${quiz(
  q("At night, just after a go-around, the pilot feels an excessive nose-up attitude. What should they do?", "Check the attitude indicator and hold the commanded pitch: this is the somatogravic illusion, and giving in to it would dive the aircraft into the ground."),
  q("A runway wider than the pilot is used to leads to which error?", "A feeling of being too low, hence an approach that is too high and a high flare."),
)}` },
      { id: "sante", title: "Health, lifestyle and fitness to fly", parts: ["cockpit", "fuselage"], view: "side",
        keywords: "medical fitness AME alcohol 0.2 g/l 8 h elimination smoking caffeine medication self-medication anaesthesia blood donation BMI obesity diabetes sleep apnoea nutrition dehydration food poisoning tropical climates malaria dengue disinsection pregnancy IMSAFE",
        html: `<h2>Fitness</h2>
<p>The medical certificate attests fitness at the time of the examination. Between examinations, a pilot must <strong>not fly</strong> if they know they are impaired, and must consult an aeromedical examiner (AME) after illness, injury, hospital admission, regular medication or pregnancy. Before each flight, the <strong>IMSAFE</strong> checklist serves as a self-check: Illness, Medication, Stress, Alcohol, Fatigue, Eating.</p>
<h2>Alcohol</h2>
<ul><li>Histotoxic hypoxia: it reduces the cells' ability to use oxygen and worsens the effects of altitude. It impairs judgement, coordination and the inner ear (the vestibular system can stay disturbed longer than the blood alcohol).</li>
<li>Elimination ≈ <strong>0.1 to 0.15 g/L per hour</strong>, at a constant rate: neither coffee, a shower nor exercise speeds it up.</li>
<li>European rule: no duty on board with a blood alcohol above <strong>0.2 g/L</strong> (0.2 ‰), and no alcohol in the <strong>8 h</strong> before reporting (operators often impose more).</li>
<li>After heavy drinking, you can still be over the limit the next morning.</li></ul>
<h2>Smoking, caffeine and others</h2>
<ul><li><strong>Smoking</strong>: CO binds a few % of the haemoglobin (5 to 8 % in a heavy smoker) → anaemic hypoxia, as if already at several thousand feet; long-term cardiovascular and lung disease.</li>
<li><strong>Caffeine</strong>: an effective stimulant in moderate doses; textbooks quote about 250 mg/day (2 to 3 cups). Beyond that: nervousness, tremor, heart rhythm and sleep disturbance, diuretic effect.</li>
<li><strong>Medication</strong>: no self-medication. Antihistamines, sleeping pills, strong painkillers, motion-sickness drugs: often incompatible with flying. Try a new treatment on the ground first. Anaesthesia: usual waiting times of 12 h (local, dental) and 48 h (general), to be confirmed by the AME.</li>
<li><strong>Blood donation</strong>: reduced O₂ carrying capacity; no flying for at least 24 h (longer for bone marrow or plasma donation, on medical advice).</li>
<li>Drugs: prohibited; some persist in the body for several days.</li></ul>
<h2>Nutrition and illness</h2>
<ul><li><strong>Hypoglycaemia</strong>: skipping a meal → reduced alertness, irritability, tremor. The pilots do not eat the same meal, or eat at different times, to avoid simultaneous food poisoning.</li>
<li><strong>Dehydration</strong>: dry cabin air, heat; fatigue and headache. Drink regularly.</li>
<li><strong>BMI</strong> = mass (kg) / height² (m²). 25 to 30: overweight; above 30: obesity, with risks of hypertension, type 2 diabetes, coronary disease and <strong>sleep apnoea</strong> (daytime sleepiness).</li>
<li><strong>Diabetes</strong>: type 1 (insulin-dependent, often from youth), type 2 (linked to excess weight and age). Treatment with insulin or some glucose-lowering drugs raises fitness issues.</li>
<li>Gastroenteritis, cold, ear infection, sinusitis: do not fly (barotrauma, incapacitation).</li></ul>
<h2>Tropical climates</h2>
<ul><li>Food and water hygiene (dysentery, cholera, hepatitis A); vaccinations up to date (yellow fever mandatory in some countries).</li>
<li>Mosquito-borne diseases: malaria (prophylaxis on medical advice, check compatibility with flying), dengue. Some can kill within a short time.</li>
<li>Cabin <strong>disinsection</strong> is required by some countries, for example before descent, at least 30 min before landing, or on the ground.</li>
<li>Heat: dehydration, heatstroke; acclimatisation takes several days.</li></ul>
${exam(`<ul><li>Alcohol: 0.2 g/L, 8 h; elimination ≈ 0.1–0.15 g/L/h, cannot be speeded up.</li><li>Alcohol = histotoxic hypoxia; smoking (CO) = anaemic hypoxia.</li><li>BMI > 30 = obesity.</li><li>Blood donation: no flying for 24 h.</li></ul>`)}
${quiz(
  q("A pilot has a blood alcohol of 0.8 g/L at midnight. At the earliest, when will it be below 0.2 g/L?", "They must eliminate 0.6 g/L at 0.1–0.15 g/L/h, i.e. 4 to 6 h: between 4 and 6 a.m. At a slow rate, rather 6 a.m.; and the 8-hour no-alcohol rule also applies."),
  q("Why do the two pilots avoid eating the same dish?", "So that food poisoning cannot incapacitate both at once."),
)}` },
    ] },
    { id: "psychologie", title: "Aviation psychology", topics: [
      { id: "information", title: "Information processing, memory and attention", parts: ["cockpit"], components: ["fms"], view: "cockpit",
        keywords: "information processing sensory memory iconic echoic short-term memory 7 ± 2 20 s working memory long-term episodic semantic procedural schema attention selective divided vigilance perception bottom-up top-down expectation Gestalt situation awareness Endsley Anderson cognitive associative autonomous",
        html: `<h2>The information processing model</h2>
<p>Stimulus → <strong>sensory receptors</strong> → <strong>sensory memory</strong> → <strong>perception</strong> (interpretation) → <strong>decision</strong> → <strong>action</strong>, with a feedback loop. The system has limited capacity: <strong>attention</strong> chooses what gets processed.</p>
<h2>Memory</h2>
<div class="tw"><table><thead><tr><th>Memory</th><th>Duration</th><th>Capacity</th></tr></thead><tbody>
<tr><td>Sensory: iconic (sight) / echoic (hearing)</td><td>≈ 0.5 to 1 s / ≈ 2 to 8 s</td><td>Large, not conscious</td></tr>
<tr><td>Short-term (working)</td><td>≈ 20 s without rehearsal</td><td><strong>7 ± 2 items</strong>; chunking (frequency 121.375 remembered as "121" "375") increases capacity</td></tr>
<tr><td>Long-term</td><td>Unlimited</td><td>Unlimited</td></tr></tbody></table></div>
<ul><li><strong>Episodic</strong> long-term memory: lived events, rebuilt at each recall, distorted by suggestion and time.</li>
<li><strong>Semantic</strong>: meaning of words, general knowledge, very stable.</li>
<li><strong>Procedural</strong>: skills, motor patterns, hard to put into words.</li>
<li><strong>Mental schemas</strong>: organised models of familiar situations (e.g. "a normal approach"); they speed up processing but make you see what you expect.</li></ul>
<p>In practice: write down a long clearance; an interruption wipes the working memory (interrupted checklist = restart at the beginning of the section).</p>
<h2>Attention</h2>
<ul><li><strong>Selective</strong>: picking one signal among others (hearing your call sign in busy radio traffic).</li>
<li><strong>Divided</strong>: two tasks can only run in parallel if at least one is automatic.</li>
<li><strong>Vigilance</strong>: the ability to sustain attention over a long period, poor in monotonous monitoring tasks.</li>
<li>Traps: <strong>fixation</strong> (focusing on one problem and forgetting the rest, as with a failed gear light bulb), <strong>inattentional blindness</strong>.</li></ul>
<h2>Perception</h2>
<ul><li><strong>Bottom-up</strong>: driven by the sensory data.</li>
<li><strong>Top-down</strong>: driven by experience and expectation. In poor visibility the brain fills in the picture; you hear the clearance you expected rather than the one given. Advantage: speed. Risk: missing inconsistent details.</li>
<li><strong>Gestalt laws</strong>: the brain organises what it sees into forms (proximity, similarity, continuity, closure).</li></ul>
<h2>Situation awareness (Endsley)</h2>
<p>Three levels: <strong>perceive</strong> the elements, <strong>comprehend</strong> their meaning, <strong>project</strong> their future state. Signs of loss: confusion, a feeling that "something is wrong", unexplained deviations, fixation, procedure not followed. Response: say so, step back, return to basics (aviate, navigate, communicate).</p>
<h2>Skill acquisition (Anderson)</h2>
<ol><li><strong>Cognitive</strong>: the beginner reasons through each step, slowly, with many errors (the student, the type-rating trainee).</li>
<li><strong>Associative</strong>: steps chained together, fewer errors.</li>
<li><strong>Autonomous</strong>: automatic action, fast, low attention cost (the experienced pilot), but exposed to routine errors.</li></ol>
${exam(`<ul><li>Short-term memory: 7 ± 2 items, ≈ 20 s.</li><li>Episodic = events (suggestible); semantic = meaning; procedural = skills.</li><li>Top-down: you perceive what you expect.</li><li>Endsley: perceive, comprehend, project.</li></ul>`)}
${quiz(
  q("Why does a pilot sometimes read back the level they expected instead of the one given?", "Because of top-down perception: expectation completes or replaces the information received."),
  q("About how many items does working memory hold?", "7 ± 2 items, for about twenty seconds without rehearsal."),
)}` },
      { id: "erreur-decision", title: "Human error and decision making", parts: ["cockpit"], components: ["fms"], view: "cockpit",
        keywords: "human error slip lapse mistake violation routine situational exceptional Rasmussen skill rule knowledge habit capture environmental capture decision DECIDE FORDEC bias confirmation anchoring plan continuation availability groupthink hazardous attitudes anti-authority impulsivity invulnerability macho resignation",
        html: `<h2>Classification of errors (Reason)</h2>
<div class="tw"><table><thead><tr><th>Type</th><th>Definition</th><th>Example</th></tr></thead><tbody>
<tr><td><strong>Slip</strong></td><td>Right intention, wrong execution</td><td>Selecting heading instead of speed</td></tr>
<tr><td><strong>Lapse</strong></td><td>Memory failure</td><td>Forgetting to reset the transponder</td></tr>
<tr><td><strong>Mistake</strong></td><td>The plan itself is wrong</td><td>Deciding to continue under a storm after a poor assessment</td></tr>
<tr><td><strong>Violation</strong></td><td><strong>Deliberate</strong> deviation from a rule</td><td>Skipping the checklist "because we know it"</td></tr></tbody></table></div>
<p><strong>Routine</strong> violations (habitual, tolerated), <strong>situational</strong> (the rule seems impossible to follow in the context), <strong>exceptional</strong> (rare, often in an emergency).</p>
<h2>Levels of behaviour (Rasmussen)</h2>
<ul><li><strong>Skill-based</strong>: automatic actions. Errors: slips and lapses. <strong>Habit (environmental) capture</strong>: the frequent action replaces the intended one, for example a reflex from the previous aircraft type on the new one, or taking the usual exit instead of the right one.</li>
<li><strong>Rule-based</strong>: applying procedures, checklists, "if… then…". Errors: wrong rule applied, right rule applied badly.</li>
<li><strong>Knowledge-based</strong>: new situation, reasoning from knowledge. Slow, demanding, error-prone. Example: an unforeseen failure.</li></ul>
<p>The more routine the situation, the more an error is a slip; the newer it is, the more it is a reasoning mistake.</p>
<h2>Decision making</h2>
<p>The <strong>DECIDE</strong> model: <strong>D</strong>etect the change, <strong>E</strong>stimate the need to react, <strong>C</strong>hoose the objective, <strong>I</strong>dentify the options, <strong>D</strong>o, <strong>E</strong>valuate the result. A widespread variant: <strong>FORDEC</strong> (facts, options, risks and benefits, decision, execution, check).</p>
<h2>Decision biases</h2>
<ul><li><strong>Confirmation</strong>: seeking information that confirms your idea, ignoring the rest.</li>
<li><strong>Plan continuation</strong> (get-there-itis): pressing on with an approach or flight despite the signs, all the more as the goal gets closer.</li>
<li><strong>Anchoring</strong>: sticking to the first estimate.</li>
<li><strong>Availability</strong>: overestimating what comes easily to mind (a recent event).</li>
<li><strong>Groupthink</strong>: seeking agreement rather than the best solution; <strong>risky shift</strong>: a group takes riskier decisions than an individual alone.</li>
<li><strong>Sunk cost</strong>: not giving up because of what has already been invested.</li></ul>
<h2>Hazardous attitudes and antidotes</h2>
<div class="tw"><table><tbody>
<tr><td>Anti-authority: "Don't tell me what to do."</td><td>Follow the rules, they are usually right.</td></tr>
<tr><td>Impulsivity: "Do something, quickly."</td><td>Not so fast, think first.</td></tr>
<tr><td>Invulnerability: "It won't happen to me."</td><td>It could happen to me.</td></tr>
<tr><td>Macho: "I can do it."</td><td>Taking chances is foolish.</td></tr>
<tr><td>Resignation: "What's the use?"</td><td>I'm not helpless, I can make a difference.</td></tr></tbody></table></div>
<p><strong>Self-concept</strong>, the set of attitudes towards oneself, shapes behaviour: a newly promoted captain may be tempted to overcompensate by being authoritarian.</p>
${exam(`<ul><li>Slip and lapse = execution; mistake = planning; violation = deliberate.</li><li>Rasmussen: skill (slips), rule, knowledge (mistakes).</li><li>DECIDE: Detect, Estimate, Choose, Identify, Do, Evaluate.</li><li>Five hazardous attitudes and their antidotes.</li></ul>`)}
${quiz(
  q("A pilot who changed type reflexively reaches for the lever where it was on their previous aircraft. What type of error?", "A slip by habit (environmental) capture, at the skill-based level."),
  q("Continuing an unstabilised approach because the runway is in sight reflects which bias?", "Plan continuation bias."),
  q("What is the antidote to the attitude \"It won't happen to me\"?", "\"It could happen to me.\""),
)}` },
      { id: "stress", title: "Stress, workload and vigilance", parts: ["cockpit"], view: "cockpit",
        keywords: "stress stressors general adaptation syndrome Selye alarm resistance exhaustion autonomic nervous system Yerkes-Dodson inverted U overload underload workload coping strategies acute chronic stress",
        html: `<h2>Stress and stressors</h2>
<p>Stress is the body's response to a perceived demand. It arises from a <strong>perceived imbalance</strong> between the demand and the ability to cope: the same situation stresses one pilot and not another.</p>
<ul><li><strong>Physical</strong> stressors: noise, heat, cold, vibration, hypoxia, hunger, fatigue.</li>
<li><strong>Psychological and social</strong>: conflict, bereavement, family problems, exams.</li>
<li><strong>Economic and organisational</strong>: commercial pressure, delays, fear of losing one's job.</li>
<li>Stress from private life adds to operational stress: the effects are cumulative.</li></ul>
<h2>General adaptation syndrome (Selye)</h2>
<p>A response controlled by the <strong>autonomic nervous system</strong> (sympathetic) and hormones (adrenaline, cortisol).</p>
<ol><li><strong>Alarm</strong>: brief dip, then mobilisation: faster heart and breathing, dry mouth, sweating, tense muscles, sugar released into the blood. Stress first boosts physical rather than mental capability.</li>
<li><strong>Resistance</strong>: the body copes by drawing on its reserves (fat turned into sugar). If it lasts, psychosomatic disorders appear (digestion, sleep, blood pressure).</li>
<li><strong>Exhaustion</strong>: reserves are used up; performance collapses, illness.</li></ol>
<p><strong>Acute</strong> stress (a single event, for example a failure) or <strong>chronic</strong> stress (lasting, private or professional life).</p>
<h2>Performance and arousal (Yerkes-Dodson)</h2>
<p>Performance follows an <strong>inverted U</strong> as a function of arousal: too little (boredom, underload, night cruise) as well as too much (overload, serious failure) degrades it. The optimum is lower for a complex task than for a simple one.</p>
<ul><li><strong>Overload</strong>: fixation, tunnel vision, low-priority tasks dropped, reversion to old behaviour, communication errors. Defence: prioritise (aviate, navigate, communicate), delegate, use automation, buy time (holding, diversion).</li>
<li><strong>Underload</strong>: reduced vigilance, complacency, drowsiness. Defence: active monitoring, conversation, planned check activities.</li></ul>
<h2>Managing stress</h2>
<ul><li>Act on the cause: preparation, training, known procedures (stress falls when you know what to do).</li>
<li>Act on the perception: step back, reframe.</li>
<li>Act on the symptoms: slow breathing, relaxation, physical exercise, sleep. No alcohol or medication to "unwind".</li></ul>
${exam(`<ul><li>Stress = <em>perceived</em> demand/capacity imbalance.</li><li>Selye: alarm → resistance → exhaustion.</li><li>Yerkes-Dodson: inverted U; lower optimum for a complex task.</li><li>Stressors are cumulative.</li></ul>`)}
${quiz(
  q("Why do two pilots not feel the same stress facing the same failure?", "Because stress depends on the perceived gap between demand and capability, which varies with experience, training and current state."),
  q("In which phase of the general adaptation syndrome do psychosomatic disorders appear?", "In the resistance phase, when stress is prolonged."),
)}` },
      { id: "crm", title: "CRM: communication, leadership and crew cooperation", components: ["fms", "prim"], layers: ["commandes"], view: "cockpit",
        keywords: "CRM communication verbal non-verbal paralanguage metacommunication readback briefing assertiveness leadership autocratic laissez-faire synergistic authority gradient PF PM cross-check conformity conflict",
        html: `<p><strong>CRM</strong> (crew resource management) aims to use all available resources (crew, cabin crew, ATC, maintenance, automation, procedures) for a safe flight. It is built into training and checking (assessment of non-technical skills).</p>
<h2>Communication</h2>
<ul><li>Message sent ≠ message received: noise, expectation, vocabulary, culture, language. <strong>Readback</strong> and standard phraseology close the loop.</li>
<li><strong>Paralanguage</strong>: tone, intonation, pace, pauses or broken-off sentences. It carries much of the meaning.</li>
<li><strong>Metacommunication</strong> (non-verbal): gestures, expressions, posture. A large part of face-to-face communication goes through it; it is missing on the radio.</li>
<li>Good practice: short, precise messages addressed by name or function; check understanding; do not interrupt during critical phases (<strong>sterile cockpit</strong> below 10,000 ft).</li>
<li><strong>Briefings</strong>: interactive, focused on the real threats, not a recitation.</li></ul>
<h2>Assertiveness</h2>
<p>Stating a concern clearly, respectfully but firmly, whatever the rank. Classic sequence: get attention ("Captain…"), state the problem, propose a solution, obtain a response. If safety is directly threatened and nothing changes, procedures provide for the other pilot to take control.</p>
<h2>Leadership and authority gradient</h2>
<div class="tw"><table><tbody>
<tr><td><strong>Autocratic</strong> (steep gradient)</td><td>The captain decides alone; the first officer dares not speak. Effective in a brief emergency, dangerous otherwise; the captain is quickly overloaded.</td></tr>
<tr><td><strong>Laissez-faire</strong> (flat gradient)</td><td>Nobody decides; drift, late decisions.</td></tr>
<tr><td><strong>Synergistic</strong> (moderate gradient)</td><td>The captain listens, consults, then decides and takes responsibility. The target style.</td></tr></tbody></table></div>
<p>Personalities: an over-compliant first officer (accepting a steep gradient) does not speak up; an over-dominant pilot does not listen. Conflict is resolved on <strong>"what is right"</strong>, not <strong>"who is right"</strong>.</p>
<h2>Task sharing</h2>
<ul><li><strong>PF</strong> (pilot flying): flight path, handling. <strong>PM</strong> (pilot monitoring): monitoring, radio, checklists, deviation callouts.</li>
<li>A PM who monitors poorly is a lost barrier: monitoring is an active task in its own right.</li>
<li>Cross-check every change (selected altitude, FMS): one changes, the other checks.</li></ul>
${exam(`<ul><li>Steep authority gradient = silent first officer; flat = no decision; synergistic = ideal.</li><li>Paralanguage = tone, pace; metacommunication = non-verbal.</li><li>Sterile cockpit below 10,000 ft.</li></ul>`)}
${quiz(
  q("Which leadership style creates an authority gradient that is too steep?", "The autocratic style: the first officer no longer dares to intervene."),
  q("The first officer notices a wrong selected altitude. What assertive approach should they take?", "Get attention, state the fact (\"selected altitude 5000, cleared 4000\"), propose the correction, obtain a response."),
)}` },
      { id: "fatigue", title: "Sleep, fatigue and jet lag", parts: ["cockpit", "fuselage"], view: "side",
        keywords: "sleep cycles 90 min slow-wave deep sleep REM paradoxical circadian rhythm 25 h free-running WOCL 2 to 6 am sleep credit debt fatigue acute chronic microsleep jet lag eastward westward resynchronisation controlled rest nap FRMS",
        html: `<h2>Sleep</h2>
<ul><li>A night has 4 to 6 <strong>cycles</strong> of about <strong>90 min</strong>.</li>
<li>Each cycle: light sleep (stages 1 and 2), <strong>slow-wave deep sleep</strong> (stages 3–4: physical recovery, mostly early in the night), then <strong>REM (paradoxical) sleep</strong> (dreams, memory, mental recovery), whose share grows towards the end of the night.</li>
<li>Waking from deep sleep causes <strong>sleep inertia</strong> (grogginess, disorientation) for 15 to 30 min: nap briefly (≤ 30 min) or for a full cycle.</li>
<li><strong>Credit/debt</strong>: as a rule of thumb, 1 h of sleep "pays for" 2 h awake. A debt builds up with short nights and is not fully recovered in one night.</li></ul>
<h2>Circadian rhythm</h2>
<ul><li>An internal clock reset each day by light (the main time cue), meals and social activity. Without cues it free-runs at about <strong>25 h</strong>.</li>
<li>Body temperature is lowest around 4–5 a.m.: the low point of alertness. Regulations define the <strong>WOCL</strong> (window of circadian low) as <strong>02:00 to 05:59</strong> in the time zone the body is acclimatised to. A second, smaller dip occurs in the early afternoon.</li>
<li>Melatonin, secreted in darkness, promotes sleep.</li></ul>
<h2>Fatigue</h2>
<ul><li><strong>Acute</strong>: after a long period awake or of effort; recovered by a good night.</li>
<li><strong>Chronic</strong>: builds up over weeks (sleep debt, stress); needs extended rest.</li>
<li>Effects: longer reaction time, reduced attention, failing memory, poorer communication, accepting lower standards, unnoticed <strong>microsleeps</strong>. 17 to 19 h of continuous wakefulness degrade performance as much as a blood alcohol of about 0.5 g/L.</li>
<li>A tired person judges their own fatigue poorly.</li></ul>
<h2>Jet lag</h2>
<ul><li>The body resynchronises by about 1 h to 1 h 30 per day.</li>
<li><strong>Westward</strong>, the day lengthens: this goes with the free-running rhythm (25 h), so adaptation is easier. <strong>Eastward</strong>, the day shortens: harder.</li>
<li>On a short layover, it is often better to stay on home time.</li>
<li>Defences: managing light, regular sleep times, naps, hydration, no alcohol or sleeping pills without medical advice.</li></ul>
<h2>Operational measures</h2>
<ul><li>Flight and duty time limitations (FTL), augmented crews with rest bunks.</li>
<li><strong>Controlled rest</strong> on the flight deck, if the operator allows it: one pilot at a time, short duration, the other pilot briefed and the cabin informed, wake-up planned before descent.</li>
<li>Fatigue risk management (<strong>FRMS</strong>): a data-driven approach, non-punitive fatigue reporting.</li></ul>
${a350(`<p>On very long flights, the augmented crew uses a crew rest compartment with bunks, located above the cabin; the lower cabin altitude and higher humidity also reduce fatigue.</p>`)}
${exam(`<ul><li>Cycle ≈ 90 min; deep sleep early in the night, REM late.</li><li>Free-running rhythm ≈ 25 h; WOCL 02:00–05:59.</li><li>Eastward = harder.</li><li>1 h of sleep for 2 h awake.</li></ul>`)}
${quiz(
  q("Why is an eastbound flight more tiring than a westbound one?", "Because it shortens the day, against the free-running rhythm of about 25 h; the body clock must be advanced, which is harder."),
  q("What is the risk of a 60-minute nap in flight?", "Waking from deep sleep: sleep inertia for 15 to 30 min. A short nap is preferable."),
)}` },
      { id: "automatisation", title: "Automation and the modern flight deck", components: ["fms", "prim", "adiru"], layers: ["commandes"], view: "cockpit",
        keywords: "automation complacency overreliance skill decay mode surprise mode confusion out of the loop FMA automation levels ironies of automation workload ergonomics warnings user-centred design",
        html: `<h2>What automation changes</h2>
<ul><li>It reduces workload in quiet phases, improves accuracy and frees attention for monitoring.</li>
<li>It shifts workload: many FMS entries at a time when workload is already high (late runway change). This is "clumsy" automation.</li>
<li>It turns the pilot into a <strong>monitor</strong>, a task at which humans perform poorly over time (vigilance).</li></ul>
<h2>The traps</h2>
<ul><li><strong>Complacency and overreliance</strong>: trusting the system without checking.</li>
<li><strong>Out of the loop</strong>: the pilot no longer follows the flight mentally; after a disconnection, it takes time to rebuild the picture.</li>
<li><strong>Mode surprise and confusion</strong>: the system does not do what the pilot thinks (mode armed but not engaged, automatic mode reversion). Defence: <strong>read and call out the FMA</strong> at every change.</li>
<li><strong>Loss of manual skills</strong>: regular manual flying practice when conditions allow.</li>
<li>"What's it doing now?": a sign of lost situation awareness.</li></ul>
<h2>Good practice</h2>
<ol><li>Aviate, navigate, communicate, in that order.</li>
<li>Choose the <strong>appropriate level of automation</strong>: reduce it if the system does not do what is expected (selected rather than managed, then manual flight).</li>
<li>Always know which mode is engaged and what will happen next.</li>
<li>Only one head in the FMS at a time; the PF does not program during critical phases.</li></ol>
<h2>Ergonomics</h2>
<ul><li>Prioritised alerts (red warning, amber caution), distinct tones and voices, without overloading (too many alerts saturate attention).</li>
<li>Controls of different shapes and colours, natural movement logic (lever up to go up), fewer reading errors (combined digital and analogue displays).</li>
<li>Design eye point: seat adjustment to see both the instruments and outside (runway visibility on approach).</li></ul>
${exam(`<ul><li>Risks: complacency, out of the loop, mode surprise, loss of manual skills.</li><li>Defence: FMA read and called out; reduce automation level when in doubt.</li></ul>`)}
${quiz(
  q("The aircraft does not capture the expected altitude. What is the first recommended reaction?", "Read the FMA and, if the behaviour is not understood, reduce the level of automation (selected mode or manual flight) to regain control of the flight path."),
  q("Why are humans poor monitors of an automatic system?", "Because vigilance drops in monotonous tasks with few events: detecting a rare anomaly becomes slow."),
)}` },
    ] },
  ],
};
