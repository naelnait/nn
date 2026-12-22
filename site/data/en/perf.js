// 032 — Performance
import { exam, a350, f, q, quiz } from "../_h.js";
export default {
  code: "032", id: "perf", name: "Performance",
  chapters: [
    { id: "bases", title: "General concepts and theory", topics: [
      { id: "generalites", title: "Performance classes, gross and net, influencing factors", parts: ["wing-*", "engine-*"], view: "overview",
        keywords: "class A B C gross net performance safety margin pressure altitude density altitude mass temperature wind slope wet contaminated runway factors 50 % 150 % wind",
        html: `<h2>Performance classes</h2>
<div class="tw"><table><tbody>
<tr><td><strong>Class A</strong></td><td>Multi-engine turboprop aeroplanes with more than 9 passenger seats or more than 5,700 kg, and all multi-engine turbojet aeroplanes. CS-25 certification: failure of the critical engine is accounted for at any point of the take-off.</td></tr>
<tr><td><strong>Class B</strong></td><td>Propeller aeroplanes with 9 passenger seats or fewer and 5,700 kg or less (CS-23). An engine failure on take-off is not necessarily covered.</td></tr>
<tr><td>Class C</td><td>Piston-engine aeroplanes with more than 9 seats or more than 5,700 kg.</td></tr></tbody></table></div>
<h2>Gross, net and factors</h2>
<ul><li><strong>Gross performance</strong>: the average performance demonstrated in flight tests, without margin.</li>
<li><strong>Net performance</strong>: gross performance reduced by a margin (for example a gradient reduced by 0.8 % for a twin on take-off) to cover differences between aircraft, wear and piloting technique. It is used for obstacle clearance.</li>
<li>Regulatory <strong>factors</strong> (1.15, 1.67…) apply to distances. If a question asks for a "required" distance, apply the factors; if it asks for the actual distance, do not.</li>
<li><strong>Wind</strong>: take only <strong>50 % of the headwind component</strong> and <strong>150 % of the tailwind component</strong> (class A: already built into the manufacturer's charts; class B: apply if the chart does not).</li></ul>
<h2>Effect of the parameters</h2>
<div class="tw"><table><thead><tr><th>Parameter ↑</th><th>Effect</th></tr></thead><tbody>
<tr><td>Mass</td><td>Take-off and landing speeds ↑, distances ↑, climb gradient ↓, ceiling ↓</td></tr>
<tr><td>Pressure altitude, temperature (hence density altitude)</td><td>Density ↓: thrust ↓ and TAS ↑ for the same IAS → distances ↑, gradients ↓</td></tr>
<tr><td>Headwind</td><td>Ground distances ↓, ground gradient ↑; rate of climb unchanged</td></tr>
<tr><td>Upslope runway</td><td>Longer take-off, shorter stop; on landing, distance ↓</td></tr>
<tr><td>Wet or contaminated runway</td><td>Braking ↓: stopping distances ↑; deep contaminant: acceleration drag ↑</td></tr>
<tr><td>Flaps</td><td>Speeds and ground roll ↓, but drag ↑ and climb gradient ↓</td></tr></tbody></table></div>
<p><strong>Pressure altitude</strong>: altitude read with 1013.25 hPa set. <strong>Density altitude</strong>: pressure altitude corrected for the deviation from standard temperature (about 120 ft per °C). It is density altitude that governs performance.</p>
${exam(`<ul><li>Class A: all multi-jets; class B: propellers ≤ 9 seats and ≤ 5,700 kg.</li><li>Net = gross − margin; obstacles = net flight path.</li><li>Wind: 50 % headwind, 150 % tailwind.</li></ul>`)}
${quiz(
  q("A twin turboprop with 8 seats and 5,600 kg: which performance class?", "Class B (propeller aeroplane, 9 seats or fewer and 5,700 kg or less)."),
  q("The actual headwind is 20 kt. What value is used for the calculation?", "10 kt (50 % of the headwind component)."),
)}` },
      { id: "theorie", title: "Theory: drag curves, characteristic speeds, climb and descent", parts: ["wing-*", "engine-*"], view: "side",
        keywords: "drag curve power required VMD VMP Vx Vy climb gradient (T-D)/W rate of climb jet propeller back of the drag curve absolute service ceiling endurance range glide lift-to-drag descent constant Mach constant IAS",
        html: `<h2>Drag and power curves</h2>
<ul><li><strong>Total drag</strong> = induced drag (decreasing with speed) + parasite drag (increasing with the square of speed). Its minimum is at <strong>VMD</strong>, the speed of maximum lift-to-drag ratio.</li>
<li><strong>Power required</strong> = drag × TAS. Its minimum, <strong>VMP</strong>, is below VMD.</li>
<li>Below VMD, the aircraft is on the <strong>back of the drag curve</strong>: slowing down needs more thrust; speed is unstable and must be controlled with thrust.</li>
<li>Mass ↑: the curve moves up and to the right (higher VMD). Flaps and gear extended: parasite drag ↑, lower VMD.</li></ul>
<h2>Climb</h2>
${f(`sin γ ≈ gradient = (T − D) / W   ·   rate of climb = gradient × TAS = (T − D) · V / W`)}
<div class="tw"><table><thead><tr><th></th><th>Jet (thrust ≈ constant)</th><th>Propeller (power ≈ constant)</th></tr></thead><tbody>
<tr><td><strong>Vx</strong> (max gradient, obstacle clearance)</td><td>VMD (maximum excess thrust)</td><td>Below VMD, near VMP</td></tr>
<tr><td><strong>Vy</strong> (max rate)</td><td>Above VMD (maximum excess power)</td><td>VMD</td></tr>
<tr><td>Maximum endurance (time)</td><td>VMD (minimum fuel flow)</td><td>VMP</td></tr>
<tr><td>Maximum range</td><td>≈ 1.32 VMD (maximum V/D)</td><td>VMD</td></tr></tbody></table></div>
<ul><li>Always Vx &lt; Vy. With altitude, Vx (as IAS) rises slightly and Vy falls; they meet at the <strong>absolute ceiling</strong>.</li>
<li><strong>Absolute ceiling</strong>: zero rate of climb. <strong>Service ceiling</strong>: rate of climb still 100 ft/min (operators often use 300 ft/min for jets).</li>
<li>The maximum gradient is obtained in still air; a headwind increases the gradient over the ground (better obstacle clearance) without changing the rate of climb.</li>
<li>Climb at constant IAS: TAS and Mach increase. Above the <strong>crossover altitude</strong>, the climb continues at constant Mach, so IAS decreases.</li>
<li>Engine failure on a twin: thrust is halved, but <strong>excess thrust</strong> drops by more than 50 % (drag rises: sideslip, rudder deflection). Vx and Vy decrease.</li></ul>
<h2>Descent and glide</h2>
<ul><li>Minimum glide angle at VMD (maximum lift-to-drag ratio); it does not depend on mass, but the corresponding speed increases with mass.</li>
<li>Headwind: fly slightly faster than VMD to maximise ground distance; tailwind: slightly slower.</li>
<li>Descent at <strong>constant Mach</strong>: IAS increases as you descend (watch VMO). At <strong>constant IAS</strong>: drag constant, gradient roughly constant.</li>
<li>Continuous descent (CDA): the aircraft stays high longer with engines at idle: less noise and fuel.</li></ul>
${exam(`<ul><li>Jet: Vx = VMD, Vy > VMD, max range ≈ 1.32 VMD.</li><li>Propeller: Vy = VMD, max endurance = VMP.</li><li>Gradient = (T − D)/W; rate = gradient × TAS.</li><li>Wind changes the ground gradient, not the rate of climb.</li></ul>`)}
${quiz(
  q("A jet must clear a nearby obstacle after take-off. At what speed should it climb?", "At Vx, which for a jet is VMD (maximum excess thrust)."),
  q("An aircraft climbs at a 10 % gradient with a ground speed of 150 kt. What is its approximate rate of climb?", "About 1,500 ft/min (gradient × ground speed: 0.10 × 150 kt × 101.3 ft/min per kt ≈ 1,520 ft/min)."),
  q("Why does excess thrust fall by more than half after an engine failure on a twin?", "Thrust is halved, but drag increases (dead engine, rudder deflection, sideslip)."),
)}` },
    ] },
    { id: "decollage", title: "Take-off", topics: [
      { id: "distances-declarees", title: "Declared distances: TORA, TODA, ASDA, LDA", scene: "declared", parts: [],
        keywords: "TORA TODA ASDA LDA stopway clearway displaced threshold declared distances runway balanced field",
        html: `<p>The view shows a 3000 m runway with a 300 m displaced threshold, a 200 m stopway and a 400 m clearway. The coloured bars beside the runway are the four distances published by the aerodrome operator (AIP).</p>
<figure class="rwy-fig"><svg viewBox="0 0 640 250" role="img" aria-label="Declared distances diagram">
<style>.t{font:600 12px Inter,system-ui,sans-serif;fill:#e6edf5}.s{font:11px Inter,system-ui,sans-serif;fill:#9fb0c3}</style>
<rect x="0" y="0" width="640" height="250" fill="#14211a" rx="8"/>
<rect x="40" y="60" width="480" height="34" fill="#34373c"/>
<rect x="520" y="60" width="32" height="34" fill="#55585d"/>
<path d="M524 66l10 11-10 11M536 66l10 11-10 11" stroke="#e0b12a" stroke-width="3" fill="none"/>
<rect x="520" y="40" width="64" height="74" fill="none" stroke="#6fe0a0" stroke-dasharray="5 4"/>
<line x1="88" y1="60" x2="88" y2="94" stroke="#fff" stroke-width="3"/>
<g stroke="#fff" stroke-width="2"><path d="M50 77h26M70 72l7 5-7 5"/></g>
<line x1="40" y1="77" x2="520" y2="77" stroke="#fff" stroke-dasharray="8 6" opacity=".55"/>
<text class="s" x="40" y="30">Displaced threshold</text><text class="s" x="470" y="30">Stopway</text><text class="s" x="560" y="30">Clearway</text>
<g font-family="Inter,system-ui,sans-serif">
<line x1="40" y1="128" x2="520" y2="128" stroke="#4cc2ff" stroke-width="5"/><text class="t" x="44" y="146">TORA = 3000 m</text>
<line x1="40" y1="160" x2="552" y2="160" stroke="#ff9f43" stroke-width="5"/><text class="t" x="44" y="178">ASDA = TORA + stopway = 3200 m</text>
<line x1="40" y1="192" x2="584" y2="192" stroke="#5ee08f" stroke-width="5"/><text class="t" x="44" y="210">TODA = TORA + clearway = 3400 m</text>
<line x1="88" y1="224" x2="520" y2="224" stroke="#c58bff" stroke-width="5"/><text class="t" x="92" y="242">LDA = from the displaced threshold = 2700 m</text>
</g>
<text class="s" x="300" y="52">Runway 09 →</text>
</svg><figcaption>Example runway: 3000 m, displaced threshold 300 m, stopway 200 m, clearway 400 m.</figcaption></figure>
<ul><li><strong>TORA</strong> (take-off run available): runway length available for the take-off ground run.</li>
<li><strong>ASDA</strong> (accelerate-stop distance available) = TORA + stopway. Used for a rejected take-off.</li>
<li><strong>TODA</strong> (take-off distance available) = TORA + clearway. Used for the distance to 35 ft.</li>
<li><strong>LDA</strong> (landing distance available): from the threshold (displaced here) to the end of the runway.</li></ul>
<p>The <strong>stopway</strong> has the width of the runway and must be able to support the aircraft during a stop; it is not usable for the normal ground run. The <strong>clearway</strong> is an obstacle-free area (above a plane rising at 1.25 %), under the control of the aerodrome, at least 500 ft (152 m) wide; you fly over it, not on it. The clearway length taken into account does not exceed half the TORA.</p>
<h2>Balanced field</h2>
<ul><li>Without stopway or clearway, ASDA = TODA = TORA: the runway is <strong>balanced</strong>.</li>
<li>Increasing V1 lengthens the accelerate-stop distance and shortens the take-off distance (you continue earlier). The <strong>balanced V1</strong> is the one at which both distances are equal; it gives the shortest runway length required in case of engine failure (balanced field length).</li>
<li>With a <strong>stopway</strong> (ASDA &gt; TODA): a higher V1 can be chosen. With a <strong>clearway</strong> (TODA &gt; ASDA): lower V1, but a higher take-off mass is possible.</li></ul>
${exam(`<p>Always TORA ≤ ASDA and TORA ≤ TODA. In calculations, the clearway credit is limited to half the airborne distance between VLOF and 35 ft ("TORA + ½ airborne segment" rule).</p>`)}
${quiz(
  q("A runway has neither stopway nor clearway. What is V1 at the maximum runway-limited mass?", "The balanced V1, at which the accelerate-stop distance equals the one-engine-inoperative take-off distance."),
  q("What effect does increasing V1 have on ASD and TOD?", "ASD increases and TOD (one engine inoperative) decreases."),
)}` },
      { id: "vitesses", title: "V1, VR, V2 and take-off distances", scene: "takeoff", parts: ["flap-*", "slat-*", "engine-*"], anim: { slats: 0.75, flaps: 0.3, fan: 1 }, controls: [],
        keywords: "V1 VR V2 VEF VMCG VMCA VMU VLOF VMBE VFTO TOD TOR ASD dry wet runway 15 ft 35 ft 1.15 rejected continued take-off",
        html: `<p>The animation shows an all-engine take-off (accelerated time): V1, VR and VLOF markers on the runway, rotation to the climb attitude, 35 ft gate. Typical values (V1 140 kt, VR 145 kt, V2 ≈ 157 kt); they depend on mass and conditions.</p>
<h2>The speeds</h2>
<div class="tw"><table><tbody>
<tr><td><strong>VMCG</strong></td><td>Minimum control speed on the ground: critical engine failure, control by rudder alone (no nosewheel steering), lateral deviation ≤ 30 ft</td></tr>
<tr><td><strong>VMCA</strong></td><td>Minimum control speed in the air: bank ≤ 5° towards the live engine; at most 1.13 VSR</td></tr>
<tr><td><strong>VEF</strong></td><td>Speed at which the critical engine is assumed to fail; VEF ≥ VMCG</td></tr>
<tr><td><strong>V1</strong></td><td>Decision speed: the maximum speed at which the pilot can initiate the stop, and the minimum speed at which they can continue after a failure at VEF. VMCG ≤ V1 ≤ VR and V1 ≤ VMBE</td></tr>
<tr><td><strong>VR</strong></td><td>Rotation speed: VR ≥ V1 and ≥ 1.05 VMCA; allows V2 to be reached at 35 ft</td></tr>
<tr><td><strong>VMU</strong></td><td>Minimum unstick speed (tail on the ground); VLOF ≥ 1.1 VMU all engines, 1.05 VMU one engine inoperative</td></tr>
<tr><td><strong>VLOF</strong></td><td>Lift-off speed</td></tr>
<tr><td><strong>V2</strong></td><td>Take-off safety speed, reached at 35 ft with one engine inoperative: ≥ 1.13 VSR (jets, twin and three-engine turboprops; 1.08 VSR for four-engine turboprops) and ≥ 1.1 VMCA</td></tr>
<tr><td><strong>VMBE</strong></td><td>Maximum brake energy speed: above it, the brakes cannot absorb the energy of a stop</td></tr>
<tr><td><strong>VTIRE</strong></td><td>Maximum tyre speed</td></tr>
<tr><td><strong>VFTO</strong></td><td>Final take-off speed, in clean configuration: ≥ 1.18 VSR</td></tr></tbody></table></div>
<h2>Class A distances</h2>
<ul><li><strong>Take-off distance</strong> (TOD): the greater of the distance to 35 ft with a failure at VEF, and 1.15 × the all-engine distance to 35 ft. It must be ≤ TODA.</li>
<li><strong>Take-off run</strong> (TOR): with a clearway, to the point midway between VLOF and 35 ft (same 1.15 rule for all engines). It must be ≤ TORA.</li>
<li><strong>Accelerate-stop distance</strong> (ASD): acceleration to VEF, recognition to V1, then the equivalent of 2 s at V1, and a full stop; the greater of the all-engine and one-engine-inoperative values. Braking is assumed to start at V1. Must be ≤ ASDA. Reversers are credited only on wet or contaminated runways.</li>
<li><strong>Wet</strong> runway: the one-engine-inoperative screen height is reduced to <strong>15 ft</strong> (instead of 35 ft); V1 is often lower.</li>
<li>Mass, altitude, temperature, wind and slope change these distances; the maximum take-off mass is the lowest of the masses limited by runway, climb, obstacles, tyres, brake energy and structure.</li></ul>
${exam(`<ul><li>VMCG ≤ VEF &lt; V1 ≤ VR; V1 ≤ VMBE.</li><li>V2 ≥ 1.13 VSR and ≥ 1.1 VMCA; VR ≥ 1.05 VMCA.</li><li>TOD = max(OEI, 1.15 × AEO).</li><li>Wet runway: 15 ft.</li></ul>`)}
${quiz(
  q("Why can V1 not be lower than VMCG?", "If an engine fails and the pilot continues, they must be able to keep control on the runway with the rudder alone, which requires being above VMCG."),
  q("The one-engine-inoperative take-off distance is 2,400 m; all engines 2,000 m. Which TOD is used?", "2,400 m (1.15 × 2,000 = 2,300 m, less than 2,400 m)."),
  q("On a wet runway, at what height does the one-engine-inoperative take-off distance end?", "15 ft."),
)}` },
      { id: "configuration", title: "Configuration choice, reduced thrust and maximum mass", parts: ["flap-*", "slat-*"], view: "wingRear", anim: { slats: 0.85, flaps: 0.5 }, controls: ["flaps"],
        keywords: "CONF 1+F 2 3 flex assumed temperature derate reduced thrust 25 % maximum take-off mass limitations runway climb obstacles brakes tyres structure PLTOM",
        html: `<h2>Configuration</h2>
<p>More flap: speeds and ground roll ↓, but climb gradient ↓ (drag). Short runway → more flap; distant obstacles or long runway → less flap for the climb. A distant obstacle is better cleared with little flap (better gradient), a close one with more flap (shorter take-off).</p>
<h2>Reduced thrust</h2>
<ul><li><strong>Assumed temperature (FLEX)</strong>: thrust is computed for a fictitious temperature higher than ambient, as long as performance remains sufficient. Reduction of at most <strong>25 %</strong> of maximum take-off thrust. Maximum thrust (TOGA) can be selected at any time. Control speeds remain those for maximum thrust.</li>
<li><strong>Derate</strong>: a reduced take-off thrust certified as a limit in its own right. You cannot return to TOGA after a failure (speeds were computed with a lower VMCG). Benefit: lower VMCG, hence lower V1 and higher mass on a short or contaminated runway; permitted on contaminated runways, unlike FLEX (generally accepted on a wet runway if the performance data cover it, prohibited on a contaminated one).</li>
<li>Benefits: less wear, lower EGT and maintenance costs.</li></ul>
<h2>Maximum take-off mass</h2>
<p>The mass used is the lowest of:</p>
<ul><li>the maximum structural mass;</li>
<li>the <strong>runway</strong>-limited mass (TOD, TOR, ASD);</li>
<li>the <strong>climb</strong>-limited mass (minimum segment gradients);</li>
<li>the <strong>obstacle</strong>-limited mass (net flight path);</li>
<li>the brake energy (VMBE) and tyre speed limited masses;</li>
<li>the mass that respects the maximum landing mass at destination (after burning the planned fuel).</li></ul>
${a350(`<p>Take-off configurations 1+F, 2 or 3 depending on runway and obstacles; performance (speeds, reduced thrust) is computed with the operator's performance tool and entered into the FMS.</p>`)}
${exam(`<ul><li>FLEX: TOGA always available; reduction ≤ 25 %; generally prohibited on contaminated runways.</li><li>Derate: no return to TOGA; lower VMCG; usable on contaminated runways.</li><li>Take-off mass = minimum of all limitations.</li></ul>`)}
${quiz(
  q("Why can a derate allow a higher mass on a short, slippery runway?", "It lowers VMCG, allowing a lower V1; the stop on the slippery runway is then shorter."),
  q("After an engine failure during a FLEX take-off, can TOGA be selected?", "Yes: maximum thrust remains available at all times with assumed temperature."),
)}` },
      { id: "obstacles", title: "Take-off flight path and obstacle clearance", parts: ["engine-*", "wing-*"], view: "side",
        keywords: "take-off flight path net gross 35 ft 0.8 % 0.9 % 1 % obstacle accountability area 90 m 0.125 D 60 m half wingspan 300 m 600 m 900 m bank 15° 25° 400 ft acceleration height 1500 ft",
        html: `<ul><li>The <strong>take-off flight path</strong> starts from a standstill and ends at 1,500 ft above the take-off surface, or at the end of the transition to the en-route configuration at VFTO, whichever is higher.</li>
<li>The <strong>net flight path</strong> (gross gradient reduced by <strong>0.8 %</strong> for a twin, 0.9 % for a three-engine, 1 % for a four-engine aeroplane) must clear all obstacles in the accountability area by at least <strong>35 ft</strong>.</li>
<li>The critical engine is assumed to fail at VEF. The acceleration height (start of flap retraction) is at least 400 ft.</li></ul>
<h2>Obstacle accountability area</h2>
<ul><li>Initial half-width: <strong>90 m</strong> (or 60 m + half the wingspan if the wingspan is less than 60 m), plus <strong>0.125 × D</strong>, D being the distance travelled from the end of the TODA (or of the TOD if a turn starts earlier).</li>
<li>Maximum half-width: <strong>300 m</strong> if the track change does not exceed 15° and navigation accuracy is sufficient, 600 m otherwise; 600 m and 900 m if the track change exceeds 15°.</li></ul>
<h2>Turns</h2>
<ul><li>No bank before 50 ft (or half the wingspan if greater).</li>
<li>Up to 400 ft: 15° maximum. Above: 25° maximum (intermediate bank possible with approval).</li>
<li>A turn increases stall speed and drag: the gradient decreases and must be accounted for.</li></ul>
${exam(`<ul><li>Net = gross − 0.8 % (twin); 35 ft margin.</li><li>90 m + 0.125 D; max 300 / 600 m (≤ 15°), 600 / 900 m (> 15°).</li><li>End of flight path: 1,500 ft.</li></ul>`)}
${quiz(
  q("At 2,000 m from the end of the TODA, what is the half-width of the accountability area (wingspan over 60 m)?", "90 + 0.125 × 2,000 = 340 m; capped at 300 m if the track changes by less than 15° with accurate navigation, otherwise 340 m (up to 600 m)."),
  q("A twin has a gross gradient of 3.0 %. Which net gradient is used for obstacle clearance?", "2.2 % (3.0 − 0.8)."),
)}` },
      { id: "classe-b", title: "Class B aeroplanes: take-off and landing", parts: ["wing-*", "engine-*"], view: "overview",
        keywords: "class B CS-23 screen height 50 ft TODR 1.25 1.3 1.15 grass 1.2 1.3 slope 5 % per 1 % landing 70 % 1.43 wet 1.15 VREF 1.3 VSO bank engine failure",
        html: `<h2>Take-off</h2>
<ul><li>Screen height: <strong>50 ft</strong>. Performance is all-engines (an engine failure is not necessarily covered).</li>
<li>Without stopway or clearway: take-off distance × <strong>1.25</strong> ≤ TORA.</li>
<li>With stopway or clearway: distance × 1.25 ≤ TORA, × <strong>1.3</strong> ≤ ASDA, × <strong>1.15</strong> ≤ TODA.</li>
<li>Dry grass: × <strong>1.2</strong>; wet grass: × <strong>1.3</strong>; wet paved runway: × 1.0.</li>
<li>Upslope: + <strong>5 % per 1 %</strong> of slope; no credit for downslope.</li>
<li>Wind: 50 % headwind, 150 % tailwind.</li>
<li>Bank after take-off: 0° below 50 ft (or half the wingspan), 25° at most above.</li></ul>
<h2>Climb</h2>
<ul><li>Minimum all-engine take-off climb gradient: 4 %. En route, one engine inoperative: net gradient = gross gradient − 0.5 %.</li>
<li>For a twin, one-engine climb: the best single-engine rate-of-climb speed (VYSE) is below VY, specific fuel consumption rises and excess thrust falls by more than 50 %.</li>
<li>Calculate all-engines up to cloud base (gradient × 0.77), then one-engine-inoperative above it.</li></ul>
<h2>Landing</h2>
<ul><li>Landing from 50 ft within <strong>70 %</strong> of the LDA (× 1.43).</li>
<li>Wet runway: × <strong>1.15</strong>; grass: × 1.15; downslope: + 5 % per 1 %; no credit for upslope.</li>
<li>VREF ≥ 1.3 VSO (class B); in class A, 1.23 VSR0.</li></ul>
<h2>Propellers</h2>
<ul><li><strong>Fixed-pitch</strong> propeller: during take-off, blade angle of attack falls as speed rises, so thrust decreases.</li>
<li><strong>Constant-speed</strong> propeller: thrust decreases less quickly, rpm stays constant.</li></ul>
${exam(`<ul><li>Class B: 50 ft; TORA ×1.25, ASDA ×1.3, TODA ×1.15.</li><li>Grass 1.2 / 1.3; slope +5 % per 1 %.</li><li>Landing: 70 % of LDA; wet ×1.15.</li></ul>`)}
${quiz(
  q("The gross take-off distance is 600 m on dry grass with a 2 % upslope. What required distance is compared with the TORA?", "600 × 1.2 × 1.10 × 1.25 = 990 m."),
  q("The gross landing distance is 500 m on a wet runway. What LDA is needed?", "500 / 0.7 × 1.15 ≈ 821 m."),
)}` },
    ] },
    { id: "montee", title: "Climb, cruise and descent", topics: [
      { id: "segments", title: "Climb segments (class A)", parts: ["engine-*", "main-gear-*"], view: "side", anim: { gear: 0 }, controls: ["gear"],
        keywords: "climb segments first second third final 2.4 % 2.7 % 3 % 1.2 % gross net gradient 35 ft 400 ft 1500 ft gear retraction flaps VFTO climb limit",
        html: `<p>The gradients are those of the <strong>gross</strong> flight path, one engine inoperative, out of ground effect.</p>
<div class="tw"><table><thead><tr><th>Segment</th><th>Configuration</th><th>Twin</th><th>Three-engine</th><th>Four-engine</th></tr></thead><tbody>
<tr><td>1st</td><td>From VLOF to gear fully retracted; take-off flaps, take-off thrust, speed from VLOF to V2</td><td>&gt; 0 %</td><td>0.3 %</td><td>0.5 %</td></tr>
<tr><td><strong>2nd</strong></td><td>Gear up, take-off flaps, take-off thrust, V2; up to at least 400 ft</td><td><strong>2.4 %</strong></td><td>2.7 %</td><td>3.0 %</td></tr>
<tr><td>3rd</td><td>Level (or nearly) acceleration and flap retraction</td><td colspan="3">Available acceleration at least equivalent to 1.2 / 1.5 / 1.7 %</td></tr>
<tr><td>Final</td><td>Clean, maximum continuous thrust, VFTO, up to 1,500 ft</td><td>1.2 %</td><td>1.5 %</td><td>1.7 %</td></tr></tbody></table></div>
<ul><li>The <strong>2nd segment</strong> is often limiting: it sets the <strong>climb-limited mass</strong> (independent of runway length and wind, since the gradient is measured relative to the air).</li>
<li>On the climb chart, the curve has a kink: at low temperature, thrust is pressure-limited (flat rating); above the flat-rating temperature, temperature-limited.</li>
<li>Take-off thrust time is limited (generally 5 min, 10 min after an engine failure): it sets the maximum duration of the 3rd segment and therefore the maximum acceleration height.</li>
<li>Obstacle clearance: <strong>net</strong> flight path = gross − 0.8 % (twin), at least 35 ft above obstacles.</li></ul>
${exam(`<ul><li>2nd segment: 2.4 / 2.7 / 3.0 %; final: 1.2 / 1.5 / 1.7 %.</li><li>Climb-limited mass: independent of wind.</li><li>Acceleration ≥ 400 ft; end at 1,500 ft.</li></ul>`)}
${quiz(
  q("Why does the climb-limited mass not depend on wind?", "The regulatory gradients are measured relative to the air mass; wind only changes the gradient relative to the ground."),
  q("What is the minimum gross second-segment gradient for a four-engine aeroplane?", "3.0 %."),
)}` },
      { id: "croisiere", title: "Cruise, ceiling and cost index", parts: ["wing-*", "engine-*"], view: "top",
        keywords: "specific range NM/kg specific fuel consumption MRC LRC 99 % cost index CI optimum altitude step climb buffet ceiling 1.3 g margin coffin corner crossover constant Mach cruise",
        html: `<h2>Definitions</h2>
<ul><li><strong>Specific range</strong> (SR, in NM/kg) = TAS / fuel flow. It increases with altitude (up to the optimum) and decreases as mass or temperature increases.</li>
<li><strong>Specific fuel consumption</strong> (SFC): fuel flow per unit of thrust (jet) or power (piston).</li>
<li><strong>Specific endurance</strong> = 1 / fuel flow (hours per kg); it does not depend on wind.</li></ul>
<h2>Cruise speeds</h2>
<ul><li><strong>MRC</strong> (maximum range cruise): maximum specific range; for a jet, about 1.32 VMD.</li>
<li><strong>LRC</strong> (long range cruise): a higher speed (about 3 to 5 %) for only <strong>1 % less specific range</strong>; a good compromise.</li>
<li><strong>Cost index</strong> (CI) = cost of time (crew, maintenance, leasing) / cost of fuel. CI 0 = MRC (minimum fuel); maximum CI = maximum speed (minimum time). The FMS computes the "ECON" speed.</li>
<li>Headwind: fly slightly faster to maximise ground range; tailwind: slightly slower.</li></ul>
<h2>Cruise altitude</h2>
<ul><li>The <strong>optimum altitude</strong> (maximum specific range) increases as mass decreases: as fuel burns, the aircraft should climb, hence <strong>step climbs</strong>, generally by 2,000 or 4,000 ft depending on the available levels.</li>
<li>Flying 2,000 ft below optimum costs a few % of fuel; above optimum, the margin to buffet shrinks.</li>
<li>The <strong>maximum altitude</strong> is the lowest of: the maximum certified altitude, the altitude where residual climb falls to 300 ft/min (thrust limit), and the altitude giving a <strong>1.3 g</strong> margin to buffet (protection in turns and turbulence).</li>
<li>"<strong>Coffin corner</strong>": at very high altitude, the low-speed buffet speed and the high-speed buffet Mach get closer; the aerodynamic ceiling is reached when they meet.</li>
<li>Constant-Mach cruise: below the optimum altitude, the LRC Mach decreases as altitude decreases.</li></ul>
${exam(`<ul><li>SR = TAS / FF.</li><li>LRC = 99 % of MRC specific range, faster.</li><li>CI 0 = MRC.</li><li>Optimum altitude ↑ as mass ↓.</li><li>Buffet margin 1.3 g.</li></ul>`)}
${quiz(
  q("An aircraft flies at 480 kt TAS with a fuel flow of 6,000 kg/h. What is its specific range?", "0.08 NM/kg (480 / 6,000), i.e. 80 NM per tonne."),
  q("What does a cost index of zero mean?", "Only fuel cost matters: the aircraft flies at maximum range cruise (MRC)."),
)}` },
      { id: "panne-route", title: "En-route engine failure, drift-down and descent", parts: ["engine-*", "wing-*"], view: "side",
        keywords: "en-route engine failure drift down net flight path 1.1 % 1.4 % 1.6 % 2000 ft 1000 ft 5 NM fuel jettison drift-down speed level-off altitude depressurisation terrain",
        html: `<h2>Requirements</h2>
<ul><li>After an en-route engine failure, the aircraft descends to the altitude where the remaining thrust balances drag: the <strong>drift-down</strong>, flown at the maximum lift-to-drag speed (about VMD) to descend as slowly as possible.</li>
<li>Calculations use the <strong>net</strong> flight path: gross gradient reduced by <strong>1.1 %</strong> (twin), 1.4 % (three-engine), 1.6 % (four-engine).</li>
<li>The net flight path must clear terrain and obstacles by at least <strong>2,000 ft</strong> during the descent, and 1,000 ft in level flight, within a corridor of 5 NM either side of track (10 NM if navigation accuracy is insufficient). It must have a positive gradient at 1,500 ft above the aerodrome where the landing is planned.</li>
<li>For the calculation: altitude, temperature and mass at the start of drift-down. The failure is assumed at the most critical point. Fuel jettison may be taken into account (if a procedure provides for it).</li></ul>
<h2>In practice</h2>
<ul><li>On level-off altitude tables, temperature is accounted for: above ISA + 10 °C, a higher equivalent mass is used.</li>
<li>Drift-down tables often assume air conditioning off or reduced, and anti-ice as required.</li>
<li>On a route over mountainous terrain, decision points and escape routes are prepared for engine failure or depressurisation.</li>
<li>For long-range twins, flights far from an aerodrome are governed by EDTO rules (see Flight planning).</li></ul>
${exam(`<ul><li>En-route net: 1.1 / 1.4 / 1.6 %.</li><li>2,000 ft in descent, 1,000 ft level, ± 5 NM.</li><li>Drift down at the maximum L/D speed.</li></ul>`)}
${quiz(
  q("What vertical margin must the net flight path respect during a drift-down?", "2,000 ft above terrain and obstacles within the lateral corridor."),
  q("Why descend at the maximum lift-to-drag speed after an engine failure in cruise?", "For minimum drag: the descent gradient is the shallowest, the aircraft stays high longer and levels off at the highest possible altitude."),
)}` },
    ] },
    { id: "atterrissage", title: "Landing", topics: [
      { id: "distances", title: "Landing distances and climb requirements", scene: "landing", parts: ["spoiler-*", "reverser-*", "main-gear-*"], components: ["brakes", "antiskid"], anim: { slats: 1, flaps: 1 }, controls: [],
        keywords: "LDA VREF 1.23 VSR0 60 % 70 % 1.67 1.43 1.15 wet contaminated 50 ft approach climb 2.1 % landing climb 3.2 % maximum landing mass in-flight assessment 15 % slope 2 %",
        html: `<p>The animation shows an approach on a 3° path, crossing the threshold at 50 ft, the flare, touchdown (spoilers then reversers) and braking to a stop. Beside the runway: certified distance, required distance (÷ 0.6) and LDA.</p>
<h2>Distances (class A)</h2>
<ul><li><strong>VREF</strong> ≥ 1.23 VSR0 (landing configuration).</li>
<li>Certified distance: from 50 ft above the threshold to a full stop, on a dry runway, without reversers.</li>
<li>Required distance at dispatch: certified distance within <strong>60 %</strong> of the LDA for jets (× 1.67), <strong>70 %</strong> for turboprops (× 1.43).</li>
<li>Wet runway: dry required distance × <strong>1.15</strong> (i.e. × 1.92 for a jet). Contaminated: the greater of the wet required distance and the contaminated distance × 1.15.</li>
<li>Both the runway in use (forecast wind) and the most favourable runway in still air are checked; the dispatch mass is limited so that the planned landing mass meets these conditions at destination and alternate.</li>
<li>Runway slopes beyond ± 2 %: specific data.</li>
<li>Deceleration devices: ground spoilers (essential), brakes with anti-skid, reversers (not credited on a dry runway).</li></ul>
<h2>Climb requirements</h2>
<ul><li><strong>Approach climb</strong> (go-around with one engine inoperative, approach flaps, gear up): minimum gradient <strong>2.1 %</strong> (twin), 2.4 % (three-engine), 2.7 % (four-engine).</li>
<li><strong>Landing climb</strong> (balked landing with all engines, landing configuration, gear down): <strong>3.2 %</strong>.</li>
<li>These requirements set a climb-limited maximum landing mass, important at hot and high aerodromes.</li></ul>
<h2>In flight</h2>
<p>Before the approach, the crew checks the landing distance with the reported runway condition (GRF RWYCC code): the actual landing distance plus <strong>15 %</strong> must remain below the LDA.</p>
${exam(`<ul><li>VREF ≥ 1.23 VSR0.</li><li>60 % (jet), 70 % (turboprop); wet × 1.15.</li><li>Approach climb 2.1 % (twin); landing climb 3.2 %.</li><li>In flight: 15 % margin.</li></ul>`)}
${quiz(
  q("A jet's certified landing distance is 1,500 m. What LDA is needed on a wet runway?", "1,500 / 0.6 × 1.15 = 2,875 m."),
  q("Which configuration corresponds to the approach climb requirement?", "One engine inoperative, approach flaps, gear up, go-around thrust."),
)}` },
      { id: "contaminee", title: "Wet and contaminated runways, hydroplaning", parts: ["main-gear-*"], components: ["brakes", "antiskid", "tpis"], view: "gear",
        keywords: "dry damp wet contaminated runway 3 mm slush wet snow ice contaminant drag hydroplaning aquaplaning 9√P 7.7√P tyre pressure RCAM RWYCC GRF maximum depth 13 mm derate FLEX prohibited",
        html: `<h2>Surface conditions</h2>
<div class="tw"><table><tbody>
<tr><td>Dry</td><td>Neither damp nor contaminated</td></tr>
<tr><td>Wet</td><td>Surface covered by visible moisture or water up to 3 mm</td></tr>
<tr><td>Contaminated</td><td>More than 25 % of the surface (within the length and width used) covered by standing water, slush, snow, ice or frost beyond the thresholds (for example more than 3 mm of water)</td></tr></tbody></table></div>
<p>Runway condition is reported in the <strong>GRF</strong> format: runway condition code <strong>RWYCC</strong> from 6 (dry) to 0 (wet ice, no braking) for each runway third. Braking deteriorates in the order: compacted snow, ice, wet ice.</p>
<h2>Effects</h2>
<ul><li>Reduced braking: longer stopping distances (ASD and landing distance).</li>
<li>Deep contaminants (water, slush, wet snow): <strong>displacement and spray impingement drag</strong>, which increases with speed until hydroplaning starts and then decreases; acceleration is lower, TOD increases.</li>
<li>Spray can damage the aircraft or be ingested by the engines. The maximum depth allowed for take-off is set by the manufacturer (often around 13 mm of water or slush).</li>
<li>Lower V1 on contaminated runways (stopping is harder); <strong>VMCG</strong> may become limiting because directional control is degraded. A <strong>derate</strong> lowers VMCG; assumed-temperature reduced thrust is generally not permitted.</li>
<li>The data are in the operations manual (part B) and the flight manual.</li></ul>
<h2>Hydroplaning</h2>
<ul><li>Dynamic: the tyre is lifted by a layer of water. Onset speed, with P the tyre pressure in psi:
${f(`rotating wheel (take-off): VP ≈ 9 √P   ·   non-rotating wheel (touchdown): VP ≈ 7.7 √P`)}</li>
<li>Viscous: thin film of water on a smooth or contaminated (rubber) surface, possible at low speed.</li>
<li>Reverted rubber: locked wheel, heat turns the water into steam.</li>
<li>Defences: firm touchdown, spoilers and reversers quickly, braking with anti-skid, grooved runway.</li></ul>
${exam(`<ul><li>Wet ≤ 3 mm; contaminated > 25 % of the surface.</li><li>Hydroplaning: 9 √P (rotating), 7.7 √P (non-rotating).</li><li>Derate allowed on contaminated runways; FLEX generally prohibited.</li></ul>`)}
${quiz(
  q("Tyres are inflated to 196 psi. At about what speed can dynamic hydroplaning start at touchdown?", "7.7 × √196 = 7.7 × 14 ≈ 108 kt."),
  q("Why does take-off acceleration decrease on slush?", "Because of the displacement and spray impingement drag of the contaminant on the wheels."),
)}` },
    ] },
  ],
};
