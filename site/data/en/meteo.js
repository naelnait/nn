// 050 — Meteorology
import { exam, a350, f, q, quiz } from "../_h.js";
export default {
  code: "050", id: "meteo", name: "Meteorology",
  chapters: [
    { id: "atmosphere", title: "Atmosphere", topics: [
      { id: "isa", title: "Composition, layers and the standard atmosphere (ISA)", components: ["tat", "static"], layers: ["sondes"], view: "front",
        keywords: "ISA 15 °C 1013.25 lapse rate 2 °C 1000 ft tropopause 36090 ft -56.5 troposphere stratosphere inversion SAT TAT",
        html: `<h2>Composition and layers</h2>
<p>Dry air: <strong>78 % nitrogen</strong>, <strong>21 % oxygen</strong>, 1 % argon and other gases; water vapour (0 to 4 % by volume) varies widely and drives most of the weather.</p>
<ul><li><strong>Troposphere</strong>: from the surface to the tropopause; holds almost all the water vapour, the clouds and convective turbulence; temperature decreases with height.</li>
<li><strong>Tropopause</strong>: the boundary where the lapse rate changes abruptly. Its height depends on the temperature of the air column: about <strong>16–17 km</strong> (≈ −75 °C) at the equator, <strong>11 km</strong> at mid-latitudes, <strong>8–9 km</strong> at the poles; higher in summer than in winter. It shows <strong>breaks</strong> near the jet streams.</li>
<li><strong>Stratosphere</strong>: temperature first constant then rising (ozone); very dry, very stable air.</li></ul>
<h2>ICAO standard atmosphere (ISA)</h2>
<div class="tw"><table><tbody>
<tr><td>Mean sea level</td><td>15 °C, 1013.25 hPa, ρ = 1.225 kg/m³</td></tr>
<tr><td>Temperature lapse rate</td><td>−6.5 °C/km, i.e. <strong>−1.98 °C / 1000 ft</strong> (≈ 2 °C)</td></tr>
<tr><td>Tropopause</td><td><strong>11 km (36,090 ft)</strong>, −56.5 °C, constant up to 20 km</td></tr>
<tr><td>Pressure change with height</td><td>≈ <strong>27 ft/hPa</strong> at sea level, ≈ 50 ft/hPa around 18,000 ft, ≈ 70 ft/hPa around FL300</td></tr></tbody></table></div>
${f("T_ISA(°C) = 15 − 2 × (pressure altitude in thousands of ft)     ;     ISA deviation = actual T − T_ISA")}
<p>Example: FL250, −40 °C. T_ISA = 15 − 50 = −35 °C; the air is at <strong>ISA −5</strong>.</p>
<p>Common pressure levels: 850 hPa ≈ FL50, 700 hPa ≈ FL100, 500 hPa ≈ FL180, 300 hPa ≈ FL300, 250 hPa ≈ FL340, 200 hPa ≈ FL390. Density halves at about 22,000 ft.</p>
<h2>Heat exchange</h2>
<ul><li>Solar radiation (short wave) passes through the atmosphere and mainly heats the <strong>ground</strong>; the air is heated from below (conduction, convection, latent heat released by condensation).</li>
<li>The ground re-radiates in long wave (terrestrial radiation), absorbed by water vapour, CO₂ and clouds: an overcast sky limits night-time cooling.</li>
<li>Diurnal variation: minimum temperature shortly after sunrise, maximum in the early afternoon; larger range over land than over sea (high specific heat of water), with clear skies and light wind, in deserts.</li>
<li><strong>Inversion</strong>: temperature increasing with height. Radiation inversion (clear night, at the surface), subsidence inversion (anticyclone, descending air warming), frontal, turbulence. It blocks vertical motion: haze, pollution and fog below, possible wind shear at its top.</li></ul>
${f("TAT = SAT + ram rise ;  SAT(K) ≈ TAT(K) / (1 + 0.2·M²)")}
<p>The aircraft's TAT probe measures air brought to rest; the computers derive the SAT, used for the speed of sound, TAS and performance.</p>
${exam(`<ul><li>ISA: 15 °C, 1013.25 hPa, −2 °C/1000 ft, tropopause 36,090 ft at −56.5 °C.</li><li>Tropopause higher (and colder) at the equator, lower at the poles.</li><li>The atmosphere is heated by the ground, not directly by the sun.</li></ul>`)}
${quiz(
  q("FL330, SAT −45 °C: what ISA deviation?", "T_ISA = 15 − 66 = −51 °C; −45 − (−51) = <strong>ISA +6</strong>."),
  q("Why is the tropical tropopause colder than the polar one?", "It is much higher (16–17 km): temperature has decreased through a much thicker layer before the lapse rate stops."),
  q("Why are cloudless nights the coldest?", "Terrestrial radiation escapes freely to space; clouds absorb it and send it back to the ground."),
)}` },
      { id: "altimetrie", title: "Pressure and altimetry", components: ["static", "tat"], layers: ["sondes"], view: "side",
        keywords: "QNH QFE QFF QNE pressure altitude density altitude temperature correction high to low look out below transition level",
        html: `<h2>Settings</h2>
<div class="tw"><table><tbody>
<tr><td><strong>QFE</strong></td><td>Pressure at aerodrome elevation (threshold). Altimeter set to QFE: it reads <strong>height</strong> above the aerodrome.</td></tr>
<tr><td><strong>QNH</strong></td><td>QFE reduced to mean sea level <strong>using the standard atmosphere</strong>. Altimeter set to QNH: it reads aerodrome <strong>elevation</strong> on the ground.</td></tr>
<tr><td><strong>QFF</strong></td><td>QFE reduced to mean sea level using the <strong>actual temperature</strong>: used by meteorologists to draw isobars.</td></tr>
<tr><td><strong>1013.25 (STD)</strong></td><td>Pressure altitude and flight levels. QNE: altimeter reading on the ground with 1013 set.</td></tr></tbody></table></div>
<p>QNH − QFE ≈ aerodrome elevation / 27 (ft per hPa). For an aerodrome above sea level with a fictitious column <strong>colder</strong> than ISA: <strong>QFF &gt; QNH</strong>; warmer: QFF &lt; QNH. At sea level, QFE = QNH = QFF.</p>
<h2>Pressure altitude and density altitude</h2>
${f("Pressure altitude = indicated altitude on QNH + (1013 − QNH) × 27 ft")}
${f("Density altitude ≈ pressure altitude + 120 ft × (T − T_ISA)")}
<p>Density altitude governs performance (lift, thrust): hot and high means degraded performance.</p>
<h2>Altimeter errors</h2>
<ul><li><strong>Pressure error</strong>: flying towards low pressure without resetting, the altimeter <strong>over-reads</strong>: the aircraft is lower than indicated (≈ 27 ft per hPa).</li>
<li><strong>Temperature error</strong>: in air <strong>colder than ISA</strong>, pressure surfaces are closer together; true altitude is <strong>lower</strong> than indicated altitude. "From high to low, or hot to cold: look out below".</li></ul>
${f("Correction ≈ 4 % × (height above the station) per 10 °C of ISA deviation  (≈ 4 ft / 1000 ft / °C)")}
<p>Example: minimum altitude 3000 ft above a sea-level aerodrome, ISA −20: 3000 × 0.08 = 240 ft. You must fly 3240 ft indicated to keep the margin. Published minimum altitudes are corrected by the crew in cold weather (tables, cold temperature procedures).</p>
<h2>Lowest usable flight level</h2><p>The lowest usable flight level depends on the lowest QNH in the area and on temperature: with low pressure, a flight level referenced to 1013 comes closer to the ground. The <strong>transition level</strong> is the first level above the transition altitude; it changes with QNH.</p>
${a350(`<p>The ADRs compute pressure altitude from static pressure; cold temperature correction is not applied automatically to the altimeter: the crew applies it to the procedure altitudes.</p>`)}
${exam(`<ul><li>QNH: altitude; QFE: height; QFF: isobars on charts.</li><li>Cold air or low pressure: the aircraft is lower than the altimeter shows.</li><li>4 % per 10 °C; 27 ft per hPa.</li></ul>`)}
${quiz(
  q("Indicated altitude 5000 ft, QNH 993 hPa: what pressure altitude?", "5000 + (1013 − 993) × 27 = 5000 + 540 = <strong>5540 ft</strong>."),
  q("Aerodrome at 1500 ft, air column at ISA −15. Which is higher, QFF or QNH?", "QFF &gt; QNH: the cold fictitious column is denser, so pressure increases faster going down."),
  q("Flying at FL100 from a high-pressure area towards a low. What happens to true altitude?", "It decreases: the aircraft follows the 1013 pressure surface, which slopes down; indicated altitude stays FL100."),
)}` },
      { id: "humidite", title: "Humidity, lapse rates and stability", components: ["tat"], layers: ["sondes"], view: "overview",
        keywords: "relative humidity dew point mixing ratio DALR SALR ELR stability instability conditional cloud base latent heat",
        html: `<h2>Humidity</h2>
<ul><li><strong>Relative humidity</strong>: water vapour present / maximum vapour at that temperature (%). With constant content it rises as the air cools (maximum at the end of the night).</li>
<li><strong>Dew point</strong>: the temperature to which air must be cooled, at constant pressure, to become saturated. A small spread T − Td means air close to saturation.</li>
<li><strong>Mixing ratio</strong>: mass of vapour per kg of dry air; constant as long as there is no condensation or evaporation.</li>
<li>Changes of state: evaporation, melting and sublimation <strong>absorb</strong> latent heat; condensation, freezing and deposition <strong>release</strong> it (the energy of thunderstorms and cyclones).</li></ul>
<h2>Adiabatic lapse rates</h2>
<div class="tw"><table><tbody>
<tr><td><strong>DALR</strong> (dry, unsaturated air)</td><td>≈ <strong>3 °C / 1000 ft</strong> (9.8 °C/km)</td></tr>
<tr><td><strong>SALR</strong> (saturated air)</td><td>≈ <strong>1.5 to 1.8 °C / 1000 ft</strong> on average: smaller in warm air (much condensation), close to the DALR in very cold air</td></tr>
<tr><td>Dew point of an unsaturated parcel</td><td>≈ 0.5 °C / 1000 ft</td></tr>
<tr><td><strong>ELR</strong> (environment)</td><td>Actual measured lapse rate (ISA: 2 °C/1000 ft)</td></tr></tbody></table></div>
${f("Cumulus base (ft AGL) ≈ 400 × (T − Td)     (the spread closes by 2.5 °C per 1000 ft)")}
<p>Example: T = 22 °C, Td = 12 °C: base ≈ 4000 ft.</p>
<h2>Stability</h2>
<p>Compare the lifted parcel (following DALR or SALR) with the surrounding air (ELR): if it becomes colder it sinks back (stable); if warmer it keeps rising (unstable).</p>
<ul><li><strong>ELR &lt; SALR</strong>: absolutely stable (inversions and isothermal layers are very stable).</li>
<li><strong>ELR &gt; DALR</strong>: absolutely unstable (rare, near a heated surface).</li>
<li><strong>SALR &lt; ELR &lt; DALR</strong>: <strong>conditional instability</strong>: stable for dry air, unstable once saturated. The most common case, the origin of cumulus and cumulonimbus.</li></ul>
<div class="tw"><table><thead><tr><th>Stable air</th><th>Unstable air</th></tr></thead><tbody>
<tr><td>Layer clouds (ST, SC, AS, NS)</td><td>Heap clouds (CU, TCU, CB)</td></tr>
<tr><td>Continuous precipitation</td><td>Showers</td></tr>
<tr><td>Poor visibility (haze, trapped pollutants)</td><td>Good visibility outside showers</td></tr>
<tr><td>Smooth air, little turbulence (except waves)</td><td>Gusts, turbulence</td></tr></tbody></table></div>
<p>Air is destabilised by heating from below or cooling aloft (cold advection); stabilised by cooling from below or subsidence.</p>
${exam(`<ul><li>DALR 3 °C, SALR ≈ 1.5–1.8 °C, ISA 2 °C per 1000 ft.</li><li>Conditional instability: SALR &lt; ELR &lt; DALR.</li><li>Base = 400 × spread.</li></ul>`)}
${quiz(
  q("The measured lapse rate is 2.5 °C/1000 ft. Stability?", "Conditional instability: stable while the air is unsaturated, unstable once it is saturated."),
  q("Why is the SALR smaller than the DALR?", "Condensation releases latent heat that offsets part of the cooling by expansion."),
  q("T = 30 °C, Td = 18 °C. Likely cumulus base?", "400 × 12 = <strong>4800 ft</strong> above the ground."),
)}` },
    ] },
    { id: "vent", title: "Wind", topics: [
      { id: "vent-general", title: "Forces, geostrophic wind and surface wind", components: ["aoa"], layers: ["sondes"], view: "top",
        keywords: "pressure gradient Coriolis geostrophic wind gradient wind friction Buys Ballot veer back boundary layer",
        html: `<h2>Forces</h2>
<ul><li><strong>Pressure gradient force</strong>: from high to low pressure, perpendicular to the isobars, stronger as the isobars get closer.</li>
<li><strong>Coriolis force</strong>: due to the Earth's rotation; deflects motion to the <strong>right in the northern hemisphere</strong> (left in the south). Proportional to speed and to <strong>sin(latitude)</strong>: zero at the equator, maximum at the poles.</li>
<li><strong>Centrifugal force</strong>: on curved paths.</li>
<li><strong>Friction</strong>: in the boundary layer (≈ 2000–3000 ft), slows the wind.</li></ul>
<h2>Geostrophic wind and gradient wind</h2>
<p>Above the friction layer, with straight isobars, the pressure gradient force balances Coriolis: the wind blows <strong>parallel to the isobars</strong>, low pressure on the left in the northern hemisphere.</p>
${f("V_geo ∝ pressure gradient / (ρ · sin latitude)")}
<p>For the same gradient, the geostrophic wind is stronger at low latitudes and at altitude (lower density). The model does not apply below about 15° of latitude.</p>
<p>With curved isobars (<strong>gradient wind</strong>): around a low it is <strong>weaker</strong> than geostrophic; around a high it is <strong>stronger</strong> (but gradients there are usually slack).</p>
<p><strong>Buys Ballot's law</strong> (northern hemisphere): with your back to the wind, low pressure is on your left. The wind circulates anticlockwise around a low, clockwise around a high.</p>
<h2>Surface wind</h2>
<p>Friction reduces speed, therefore Coriolis: the wind crosses the isobars towards low pressure. In the northern hemisphere, the surface wind is <strong>backed</strong> and weaker than the 2000 ft wind:</p>
<div class="tw"><table><tbody><tr><td>Over sea</td><td>≈ 10° of deflection, ≈ 70 % of the speed</td></tr><tr><td>Over land</td><td>≈ 30° of deflection, ≈ 50 % of the speed</td></tr></tbody></table></div>
<p>Climbing from the surface, the wind <strong>veers</strong> and strengthens (northern hemisphere). Diurnal variation: by day, convective mixing brings upper wind down (stronger surface wind, closer to geostrophic, maximum in the early afternoon); at night, the inversion decouples the surface: light, backed wind and possible shear at the top of the inversion.</p>
<p>Vocabulary: <strong>veer</strong> = clockwise change (270 → 310); <strong>back</strong> = anticlockwise. Wind direction: true in meteorological messages (METAR, TAF), magnetic in tower information and the ATIS.</p>
<p>Gust: a deviation of at least 10 kt from the mean wind (10-minute mean for the METAR, 2-minute for runway information). Squall: a sudden increase of at least 16 kt reaching 22 kt or more, lasting at least one minute.</p>
${exam(`<ul><li>Coriolis ∝ sin(lat), zero at the equator.</li><li>Buys Ballot (NH): back to the wind, low on the left.</li><li>Surface wind backed and weaker; it veers with height.</li></ul>`)}
${quiz(
  q("2000 ft wind 270/40 kt over land (NH). Likely surface wind?", "About 240/20 kt: backed by about 30° and reduced by about 50 %."),
  q("With your back to the wind in the southern hemisphere, where is low pressure?", "On your right (the opposite of the northern hemisphere)."),
  q("For the same pressure gradient, is the geostrophic wind stronger at 30°N or 60°N?", "At 30°N: sin 30° &lt; sin 60°, Coriolis is weaker, so more speed is needed to balance."),
)}` },
      { id: "vents-locaux", title: "Local winds, föhn and mountain waves", parts: ["wing-*"], components: ["aoa"], layers: ["sondes"], view: "side",
        keywords: "sea breeze land breeze anabatic katabatic föhn mistral bora sirocco harmattan mountain waves rotor lenticular",
        html: `<h2>Breezes</h2>
<ul><li><strong>Sea breeze</strong> (day): land heats faster, air rises, sea air replaces it; 10–15 kt, a few tens of km inland, strongest in the afternoon.</li>
<li><strong>Land breeze</strong> (night): the reverse, weaker.</li>
<li><strong>Anabatic wind</strong>: up-slope flow along heated slopes by day, light. <strong>Katabatic wind</strong>: flow of cold dense air down slopes at night, stronger, can pool cold air (fog, frost) in valleys.</li></ul>
<h2>Föhn</h2>
<p>Moist air forced over high ground first cools at the DALR, then at the SALR after condensation: cloud and precipitation on the <strong>windward</strong> side. Now drier, it descends on the lee side at the <strong>DALR</strong>: it arrives <strong>warmer and drier</strong> than at the start, under clear skies (föhn wall on the crests). Examples: Alpine föhn, chinook (Rockies).</p>
<h2>Regional winds</h2>
<div class="tw"><table><tbody>
<tr><td>Mistral</td><td>Cold, dry northerly, channelled down the Rhône valley to the Mediterranean</td></tr>
<tr><td>Bora</td><td>Cold north-easterly katabatic wind from the Balkans onto the Adriatic, violent gusts</td></tr>
<tr><td>Sirocco</td><td>Hot southerly from the Sahara; dusty, humid after crossing the sea</td></tr>
<tr><td>Harmattan</td><td>Dry, dusty north-easterly over West Africa in winter; visibility severely reduced</td></tr>
<tr><td>Pampero</td><td>Surge of cold southerly air in South America, squalls and thunderstorms</td></tr></tbody></table></div>
<h2>Mountain waves (standing waves)</h2>
<p>Conditions: wind <strong>roughly perpendicular</strong> to the ridge (within 30°), at least <strong>15–20 kt</strong> at crest level and increasing with height, a <strong>stable</strong> layer at crest level with less stable air above and below.</p>
<ul><li>Typical clouds: stationary <strong>lenticular</strong> clouds (altocumulus lenticularis) at the wave crests, <strong>rotor clouds</strong> below the wave crests, cap cloud on the summit.</li>
<li>Hazards: <strong>severe turbulence in the rotor</strong> and on the lee side, downdraughts of several thousand ft/min, altimeter errors; waves can reach the stratosphere without cloud if the air is dry.</li>
<li>Crossing a range: with a large vertical margin above the crests, at right angles, at turbulence penetration speed; avoid flying low on the lee side.</li></ul>
${exam(`<ul><li>Föhn: up at DALR then SALR, down at DALR → warmer, drier air on the lee side.</li><li>Waves: wind ⟂ ridge ≥ 15–20 kt, stable at crest level; rotor = strongest turbulence.</li></ul>`)}
${quiz(
  q("Air at 15 °C at the foot of the range, cloud base 3000 ft, summit 9000 ft, lee side back at the starting level. Arrival temperature?", "Ascent: 3000 ft at the DALR (−9 °C → 6 °C), then 6000 ft at the SALR (≈ −1.5 × 6 = −9 °C → −3 °C). Descent of 9000 ft at the DALR (+27 °C): ≈ <strong>24 °C</strong>."),
  q("Where is the strongest turbulence in a wave system?", "In the rotor, on the lee side of the ridge, at or below the rotor clouds."),
)}` },
      { id: "jet-cat", title: "Upper winds, jet streams and clear air turbulence", parts: ["wing-*"], view: "overview",
        keywords: "thermal wind jet stream polar front subtropical tropical easterly jet CAT vertical shear tropopause isotachs",
        html: `<h2>Thermal wind</h2>
<p>Pressure falls faster with height in cold air than in warm air: a horizontal temperature contrast creates a wind that increases with height. This <strong>thermal wind</strong> blows parallel to the isotherms, <strong>cold air on the left</strong> in the northern hemisphere. Hence the prevailing westerlies of mid-latitudes, increasing up to the tropopause.</p>
<h2>Jet streams</h2>
<p>ICAO definition: a strong, narrow, quasi-horizontal current of at least <strong>60 kt</strong>, thousands of km long, a few hundred km wide and a few km deep, near the tropopause, above a zone of strong temperature contrast.</p>
<div class="tw"><table><thead><tr><th>Jet</th><th>Position</th><th>Level</th></tr></thead><tbody>
<tr><td>Polar front jet</td><td>40–65° of latitude, variable, follows the polar front; stronger and further south in winter</td><td>≈ FL300 (300 hPa)</td></tr>
<tr><td>Subtropical jet</td><td>≈ 25–35°, more regular</td><td>≈ FL400 (200 hPa)</td></tr>
<tr><td>Tropical easterly jet</td><td>Summer only, India and Africa (monsoon)</td><td>FL450–500</td></tr></tbody></table></div>
<p>The jet core lies near a <strong>tropopause break</strong>, on the warm side of the frontal zone. It shows on charts as closely packed isotachs, and on satellite images as elongated cirrus bands on the equatorial (warm) side.</p>
<h2>Clear air turbulence (CAT)</h2>
<ul><li>Caused by wind <strong>shear</strong> (mainly vertical); cloud-free, invisible to radar.</li>
<li>Favoured areas: the <strong>cold (polar) side</strong> of the jet, just <strong>below the core</strong>, near the tropopause; strongly curved flow (upper troughs and ridges); where two jets converge.</li>
<li>Rule of thumb: vertical shear above ≈ 5 kt per 1000 ft or horizontal shear above ≈ 20 kt per 60 NM.</li>
<li>Escape: change level by a few thousand feet, guided by other aircraft's reports, or move laterally towards the warm side of the jet. Slow to turbulence penetration speed, seat belts fastened.</li></ul>
<h2>Turbulence intensity</h2>
<div class="tw"><table><tbody>
<tr><td>Light</td><td>Slight changes in attitude and altitude; objects stay in place</td></tr>
<tr><td>Moderate</td><td>Changes in altitude and attitude, control maintained; walking difficult, unsecured objects move</td></tr>
<tr><td>Severe</td><td>Abrupt, large changes, momentary loss of control; occupants forced against their belts</td></tr>
<tr><td>Extreme</td><td>Aircraft violently tossed, control practically impossible, possible structural damage</td></tr></tbody></table></div>
${exam(`<ul><li>Jet ≥ 60 kt; polar ≈ FL300, subtropical ≈ FL400.</li><li>CAT: cold side, below the core, strong shear.</li><li>Thermal wind: cold air on the left (NH).</li></ul>`)}
${quiz(
  q("Flying east in the northern hemisphere with the jet behind you: on which side is the cold air?", "On the left, so to the north (thermal wind: cold on the left)."),
  q("Why does CAT not show on weather radar?", "Radar only detects precipitation (liquid water); CAT occurs in dry air, with no echoes."),
)}` },
    ] },
    { id: "nuages", title: "Clouds, precipitation and fog", topics: [
      { id: "nuages", title: "Cloud formation and classification, precipitation", components: ["wxr"], layers: ["sondes"], view: "front",
        keywords: "convection orographic frontal convergence cloud levels cumulus stratus nimbostratus cumulonimbus Bergeron coalescence drizzle rain hail virga",
        html: `<h2>Lifting mechanisms</h2>
<ul><li><strong>Convection</strong> (surface heating): cumulus, cumulonimbus.</li>
<li><strong>Orographic lifting</strong> (high ground): cloud on the windward side, layered or heaped depending on stability.</li>
<li><strong>Frontal lifting</strong>: warm air sliding over cold air.</li>
<li><strong>Convergence</strong> (low, trough, ITCZ).</li>
<li>Turbulence and night cooling: low stratus, fog.</li></ul>
<h2>Families (mid-latitudes)</h2>
<div class="tw"><table><thead><tr><th>Level</th><th>Base height</th><th>Genera</th></tr></thead><tbody>
<tr><td>Low</td><td>Surface – 6500 ft</td><td>Stratus (ST), stratocumulus (SC)</td></tr>
<tr><td>Medium (prefix alto)</td><td>6500 – 23,000 ft</td><td>Altocumulus (AC), altostratus (AS)</td></tr>
<tr><td>High (prefix cirro)</td><td>16,500 – 45,000 ft</td><td>Cirrus (CI), cirrocumulus (CC), cirrostratus (CS, halo)</td></tr>
<tr><td>Large vertical extent</td><td>Low base, high top</td><td>Cumulus (CU, TCU), cumulonimbus (CB), nimbostratus (NS)</td></tr></tbody></table></div>
<p>Clues: <strong>CS</strong> forms a halo round the sun, heralding a warm front; morning <strong>AC castellanus</strong> shows instability aloft, thunderstorms likely in the afternoon; <strong>AC lenticularis</strong> shows mountain waves; <strong>CB capillatus</strong> (anvil) = mature storm; <strong>mammatus</strong> under the anvil = strong turbulence.</p>
<h2>Precipitation</h2>
<ul><li><strong>Bergeron-Findeisen process</strong> (mixed clouds, mid-latitudes): the saturation vapour pressure is lower over ice than over water: ice crystals grow at the expense of the supercooled droplets, then fall (snow, melting to rain lower down).</li>
<li><strong>Coalescence</strong> (warm clouds, tropics): droplets collide and merge; updraughts speed up the process.</li></ul>
<div class="tw"><table><thead><tr><th>Type</th><th>Source</th></tr></thead><tbody>
<tr><td>Drizzle (DZ), drops &lt; 0.5 mm</td><td>Stratus, stable air</td></tr>
<tr><td>Continuous rain, snow</td><td>NS, thick AS (fronts)</td></tr>
<tr><td>Showers (SH), small hail</td><td>CU, TCU, CB: unstable air</td></tr>
<tr><td>Hail (GR, ≥ 5 mm)</td><td>CB only, strong updraughts</td></tr>
<tr><td>Freezing rain (FZRA)</td><td>Rain falling through a cold layer under an inversion (ahead of a warm front)</td></tr>
<tr><td>Ice pellets (PL)</td><td>Rain refrozen while falling through a deep cold layer</td></tr>
<tr><td>Virga</td><td>Precipitation evaporating before reaching the ground (may signal a microburst)</td></tr></tbody></table></div>
${exam(`<ul><li>Stable air: layer clouds, continuous precipitation; unstable: heap clouds, showers.</li><li>Hail: CB only.</li><li>Freezing rain: inversion, warm air above a layer below 0 °C.</li></ul>`)}
${quiz(
  q("Which cloud produces drizzle?", "Stratus (stable air, fine droplets, weak vertical currents)."),
  q("Why does ice grow at the expense of supercooled water in a mixed cloud?", "Saturation vapour pressure is lower over ice: air saturated with respect to water is supersaturated with respect to ice, so vapour deposits on the crystals."),
)}` },
      { id: "brouillard", title: "Fog, mist and visibility", components: ["ils-ant"], layers: ["sondes", "feux"], view: "front",
        keywords: "radiation fog advection fog steam fog arctic sea smoke orographic frontal haze visibility RVR",
        html: `<p>Fog (FG): visibility <strong>&lt; 1000 m</strong> due to droplets (or crystals). Mist (BR): 1000 to 5000 m, moist air. Haze (HZ): dry particles (dust, smoke), visibility ≤ 5000 m.</p>
<div class="tw"><table><thead><tr><th>Type</th><th>Formation</th><th>Dispersal</th></tr></thead><tbody>
<tr><td><strong>Radiation</strong></td><td>Over land, clear night, <strong>light wind</strong> (2–8 kt), moist air; the ground cools and the air in contact reaches its dew point. Common in autumn and winter, in valleys, under anticyclones.</td><td>Heating after sunrise, or the wind picking up; may lift into low stratus. Does not form over sea.</td></tr>
<tr><td><strong>Advection</strong></td><td>Warm moist air moving over a colder surface (cold sea, frozen ground). Possible with wind up to 15–20 kt; by day or night. E.g. Newfoundland (Gulf Stream air over the Labrador current), the English Channel in spring.</td><td>Change of air mass or wind; persistent.</td></tr>
<tr><td><strong>Steam fog</strong> (arctic sea smoke)</td><td>Very cold air over warmer water.</td><td>—</td></tr>
<tr><td><strong>Frontal</strong></td><td>Warm rain evaporating into the cold air beneath a warm front.</td><td>Frontal passage.</td></tr>
<tr><td><strong>Orographic</strong> (hill fog)</td><td>Stable moist air lifted up a slope to saturation.</td><td>Change of wind.</td></tr></tbody></table></div>
<p><strong>Freezing fog</strong> (FZFG): supercooled droplets below 0 °C; it deposits rime on aircraft on the ground.</p>
<h2>Visibility</h2>
<ul><li><strong>Meteorological visibility</strong>: the distance at which a black object can be recognised by day (or a 1000 cd light at night); METAR: prevailing visibility.</li>
<li><strong>RVR</strong>: the distance over which a pilot on the centreline can see the runway lights or markings; measured by transmissometers or forward-scatter meters. Reported when visibility or RVR is below 1500 m.</li>
<li>Slant visibility (aircraft on approach) is often less than horizontal surface visibility in shallow fog or under an inversion.</li></ul>
${exam(`<ul><li>Radiation: land, clear night, light wind, moisture; never over sea.</li><li>Advection: warm moist air over a cold surface, persists with wind.</li><li>FG &lt; 1000 m; BR 1000–5000 m.</li></ul>`)}
${quiz(
  q("Clear night, wind 20 kt, moist air: radiation fog likely?", "No: the strong wind mixes the layer and forms low stratus instead."),
  q("Why can advection fog persist all day?", "It depends on the cold surface, not on radiation: the sun does not clear it as long as warm moist air keeps arriving."),
)}` },
    ] },
    { id: "systemes", title: "Air masses, fronts and pressure systems", topics: [
      { id: "fronts", title: "Air masses and fronts", parts: ["wing-*"], components: ["wxr"], layers: ["sondes"], view: "overview",
        keywords: "air mass polar maritime tropical continental warm front cold front occlusion warm sector polar front depression",
        html: `<h2>Air masses (Europe)</h2>
<div class="tw"><table><thead><tr><th>Mass</th><th>Source</th><th>Typical weather</th></tr></thead><tbody>
<tr><td>Arctic (A)</td><td>North Pole, ice</td><td>Very cold; snow showers over sea</td></tr>
<tr><td>Polar maritime (Pm)</td><td>North Atlantic</td><td>Cold and moist, heated from below: <strong>unstable</strong>, CU/CB, showers, good visibility</td></tr>
<tr><td>Polar continental (Pc)</td><td>Siberia, Scandinavia (winter)</td><td>Very cold and dry, clear skies; snow if it crosses the sea</td></tr>
<tr><td>Tropical maritime (Tm)</td><td>Azores</td><td>Mild and moist, cooled from below: <strong>stable</strong>, ST, drizzle, advection fog</td></tr>
<tr><td>Tropical continental (Tc)</td><td>North Africa</td><td>Hot and dry, haze, dust</td></tr></tbody></table></div>
<p>An air mass colder than the surface it crosses becomes unstable; warmer, it becomes stable.</p>
<h2>Warm front</h2>
<p>Warm air replaces cold air by sliding over it; very shallow slope (≈ <strong>1:150</strong>). Sequence seen as it approaches: <strong>CI → CS (halo) → AS → NS</strong>, lowering base; continuous precipitation over 200–300 km ahead of the surface front; freezing rain possible under the inversion in winter; frontal fog; poor visibility.</p>
<p>On passage (northern hemisphere): the wind <strong>veers</strong>, temperature and dew point <strong>rise</strong>, pressure stops falling.</p>
<h2>Warm sector</h2><p>Tm air: ST, SC, drizzle, possible fog, poor visibility; steady wind, steady or slightly falling pressure.</p>
<h2>Cold front</h2>
<p>Cold air pushes the warm air back by undercutting it; steeper slope (≈ <strong>1:50 to 1:80</strong>), narrow cloud band: <strong>CB, TCU</strong>, heavy showers, thunderstorms, squalls, wind shear. On passage: sharp veer with gusts, <strong>fall</strong> in temperature and dew point, pressure <strong>rise</strong>, improving visibility. Behind: unstable polar air, scattered showers. A squall line may run 50 to 300 km ahead of the front.</p>
<h2>Occlusion</h2><p>The faster cold front catches the warm front and lifts the warm sector. <strong>Cold occlusion</strong>: the air behind is colder than the air ahead (common in summer in Europe); <strong>warm occlusion</strong>: the reverse (common in winter, cold continental air ahead). Weather combines both fronts, with CB sometimes embedded in the cloud mass.</p>
<h2>Life of a polar front depression</h2><ol><li>Wave on the stationary polar front;</li><li>young depression with a warm sector;</li><li>progressive occlusion from the centre;</li><li>filling (frontolysis). Typical life 4 to 7 days; families of 3–4 depressions follow one another.</li></ol>
<p>A frontal depression moves in the direction of the warm sector isobars. The cold front moves at about the component of the geostrophic wind perpendicular to the front; the warm front at about 2/3 of it: hence the occlusion.</p>
${a350(`<p>In cruise a front shows mainly as a change of wind and temperature (ISA deviation, fuel burn); on approach, as wind shear and reduced visibility: the weather radar and wind shear alerts then come into play.</p>`)}
${exam(`<ul><li>Warm front: CI, CS, AS, NS; slope 1:150; continuous rain ahead.</li><li>Cold front: CB, showers, slope 1:50–1:80; behind: T and Td fall, P rises, visibility improves.</li><li>Both: the wind veers on passage (NH).</li></ul>`)}
${quiz(
  q("You see a halo round the sun and clouds thickening from the west. What should you expect?", "An approaching warm front: AS then NS, continuous rain within 12 to 24 h, low ceilings."),
  q("As a cold front passes at the surface, how do pressure and visibility change?", "Pressure rises sharply and visibility improves in the polar air behind (outside showers)."),
)}` },
      { id: "pression", title: "Anticyclones, depressions and other systems", view: "top",
        keywords: "anticyclone subsidence inversion blocking high thermal low ridge trough col slack pressure secondary depression",
        html: `<h2>Anticyclones</h2>
<ul><li><strong>Subsidence</strong>: air sinks and warms by compression: <strong>subsidence inversion</strong>, little cloud, light wind, divergence at the surface.</li>
<li>Summer: fine weather, haze under the inversion, possible isolated thunderstorms late in the day over high ground. Winter: radiation fog, persistent stratus under the inversion ("anticyclonic gloom").</li>
<li><strong>Warm anticyclone</strong> (subtropical, Azores): warm through its depth, extends aloft; a quasi-stationary <strong>blocking anticyclone</strong> at mid-latitudes diverts depressions for several days.</li>
<li><strong>Cold anticyclone</strong> (thermal, Siberia in winter): shallow, replaced by a low aloft.</li></ul>
<h2>Depressions</h2>
<ul><li>Surface <strong>convergence</strong> and ascent: cloud, precipitation, stronger winds.</li>
<li><strong>Frontal depression</strong>: see fronts.</li>
<li><strong>Thermal low</strong>: intense surface heating in summer (Iberian Peninsula, deserts); shallow, showers and thunderstorms late in the day.</li>
<li><strong>Orographic low</strong>: in the lee of a range (Gulf of Genoa with the mistral).</li>
<li><strong>Polar low</strong>: arctic air over warmer sea in winter; small, intense, snow showers.</li>
<li><strong>Secondary depression</strong>: on the cold front of a primary low, circling round it (anticlockwise in the northern hemisphere) and able to deepen rapidly.</li></ul>
<h2>Other features</h2>
<div class="tw"><table><tbody>
<tr><td><strong>Ridge</strong></td><td>Extension of a high: similar, fine but short-lived weather</td></tr>
<tr><td><strong>Trough</strong></td><td>Extension of a low, V-shaped isobars: convergence, instability, showers</td></tr>
<tr><td><strong>Col</strong></td><td>Between two highs and two lows: light wind, fog in winter, thunderstorms in summer</td></tr>
<tr><td><strong>Slack pressure area</strong></td><td>Uniform pressure, light variable wind: summer thunderstorms</td></tr></tbody></table></div>
<p>Pressure tendency: a marked fall heralds deterioration; a steady rise, improvement. Closely spaced isobars = strong wind.</p>
${exam(`<ul><li>Anticyclone: subsidence, inversion, haze, fog in winter.</li><li>Depression: convergence and ascent.</li><li>Trough: unsettled weather; ridge: settled weather.</li></ul>`)}
${quiz(
  q("Why can a winter anticyclone bring several days of low ceilings?", "The subsidence inversion traps moisture in the lowest layer: stratus forms there and can neither rise nor clear by convection."),
)}` },
      { id: "climatologie", title: "Climatology and tropical cyclones", view: "overview",
        keywords: "ITCZ doldrums trade winds subtropical highs monsoon tropical cyclone hurricane typhoon eye 26 °C seasons",
        html: `<h2>General circulation</h2>
<ul><li><strong>ITCZ</strong> (intertropical convergence zone, doldrums): convergence of the trade winds near the thermal equator; CB, heavy showers, thunderstorms, mostly in the afternoon over land. It follows the sun with a lag of about 1–2 months and moves further over the continents (up to ≈ 20°N over West Africa, 25–30°N over India in July; towards 15°S in January over southern Africa and Australia).</li>
<li><strong>Trade winds</strong>: north-easterly in the northern hemisphere, south-easterly in the south; stable air aloft (trade wind inversion), fair-weather CU.</li>
<li><strong>Subtropical highs</strong> (≈ 30°, "horse latitudes"): subsidence, deserts.</li>
<li>Mid-latitude <strong>westerlies</strong> (40–60°), strong in the southern hemisphere ("roaring forties"); the zone of polar front depressions.</li></ul>
<h2>Monsoons</h2>
<p>Seasonal reversal of the wind due to the land/sea contrast and the movement of the ITCZ. India: <strong>south-west monsoon</strong> from June to September (heavy rain, thunderstorms, reduced visibility); dry <strong>north-east monsoon</strong> from December to February. West Africa: moist south-westerly monsoon in summer, dry harmattan in winter.</p>
<h2>Climates</h2><p>Equatorial (rain all year), tropical with dry and wet seasons (savannah), desert (subsidence, large diurnal ranges), Mediterranean (hot dry summers, mild wet winters), temperate maritime (depressions all year), continental, polar.</p>
<h2>Tropical cyclones</h2>
<p>Formation conditions: sea at least <strong>26–27 °C</strong> through a deep layer, moist unstable air, latitude at least <strong>5°</strong> (non-zero Coriolis), weak upper wind shear, an initial disturbance (easterly wave). The energy comes from the <strong>latent heat</strong> of condensation; the cyclone weakens over land or cold sea.</p>
<div class="tw"><table><thead><tr><th>Stage</th><th>Mean wind</th></tr></thead><tbody>
<tr><td>Tropical depression</td><td>≤ 33 kt</td></tr><tr><td>Tropical storm</td><td>34–47 kt</td></tr><tr><td>Severe tropical storm</td><td>48–63 kt</td></tr><tr><td>Hurricane / typhoon / cyclone</td><td>≥ 64 kt</td></tr></tbody></table></div>
<ul><li>Structure: a calm, clear <strong>eye</strong> (a few tens of km), the <strong>eye wall</strong> where wind and rain are most violent, spiral bands; overall diameter of several hundred km.</li>
<li>Typical track: westwards in the trades, then <strong>recurving poleward and east</strong> on reaching the westerlies.</li>
<li>Seasons and regions: North Atlantic and Caribbean (hurricanes, June–November, peak August–October), north-west Pacific (typhoons, all year, peak July–October), Bay of Bengal and Arabian Sea (May–June and October–November), southern Indian Ocean and Australia (December–April). Almost none in the South Atlantic or south-east Pacific (water too cold).</li></ul>
${exam(`<ul><li>Cyclone: sea ≥ 26–27 °C, lat ≥ 5°, weak shear; ≥ 64 kt = hurricane.</li><li>ITCZ: moves further over the continents; follows the sun with a lag.</li><li>Indian monsoon: SW in summer.</li></ul>`)}
${quiz(
  q("Why do no cyclones form on the equator?", "The Coriolis force is zero there: no rotation can organise."),
  q("Flight Dakar–Rio in July: where will you meet the ITCZ?", "North of the equator, around 5–10°N over the Atlantic (near Dakar in summer), with CB to avoid."),
)}` },
    ] },
    { id: "phenomenes", title: "Hazardous phenomena", topics: [
      { id: "givrage", title: "Airframe icing", components: ["ice-det", "wai-valve", "eai-valve", "piccolo"], layers: ["antigivrage"], view: "wing",
        keywords: "supercooled water rime clear ice mixed hoar frost freezing rain 0 -40 SLD ice crystals intensity",
        html: `<p>Icing occurs when <strong>supercooled water</strong> droplets (liquid below 0 °C) freeze on contact with the aircraft. Most favourable range: <strong>0 to −15 °C</strong>; possible down to −40 °C in convective cloud; rare below (droplets freeze spontaneously).</p>
<h2>Factors</h2><ul><li>Liquid water content and <strong>droplet size</strong> (large drops = faster icing extending further aft);</li><li>air and airframe temperature (a cold-soaked airframe descending from altitude can ice even above 0 °C);</li><li>speed (kinetic heating limits icing at high speed), profile shape (thin leading edges collect more efficiently: probes, tailplane).</li></ul>
<h2>Types of deposit</h2>
<div class="tw"><table><tbody>
<tr><td><strong>Clear ice</strong> (glaze)</td><td>Large drops, temperatures 0 to −10 °C, slow freezing: the droplet spreads before freezing. Dense, smooth, adherent ice, forms "horns": the most dangerous. CU, CB, NS, freezing rain.</td></tr>
<tr><td><strong>Rime ice</strong></td><td>Small drops, lower temperatures: instant freezing trapping air. Opaque, brittle ice on the leading edge. ST, SC.</td></tr>
<tr><td><strong>Mixed ice</strong></td><td>A mixture of both, common in mixed clouds.</td></tr>
<tr><td><strong>Hoar frost</strong></td><td>Direct deposition of vapour on a cold airframe (fast descent into moist air, overnight on the ground); thin, but must be removed before take-off.</td></tr></tbody></table></div>
<h2>By cloud type</h2>
<ul><li>CU/CB: moderate to severe icing, clear; greatest risk in the upper part of developing cells.</li>
<li>NS, thick AS: horizontally extensive icing, especially near 0 °C.</li>
<li>ST, SC: light to moderate icing, mostly rime.</li>
<li>CI: ice crystals, no airframe icing.</li>
<li><strong>Freezing rain</strong> below a warm front or inversion: very rapid clear ice outside cloud; escape by climbing into the warm layer or leaving the area.</li>
<li><strong>Supercooled large droplets (SLD)</strong>: freeze beyond the protected surfaces.</li>
<li><strong>High ice water content</strong> (near convective systems): no visible ice on the windshield but accumulation in the engines (thrust loss) and probes (unreliable airspeed). Apparent rain on the windshield at temperatures too cold for rain, weak radar echoes.</li></ul>
<h2>Intensity</h2><p>Light: no problem as long as the system is used; moderate: rapid build-up, a change of heading or level is advisable; severe: de-icing inadequate, immediate change of heading or level.</p>
${exam(`<p>Ice reduces C<sub>L max</sub> and the stalling angle of attack, increases drag and mass: Vs rises and the stall warning may come too late. Greatest danger: clear ice, large drops, 0 to −10 °C.</p>`)}
${a350(`<p>Ice detectors, hot-air anti-icing of the slats and engine intakes; the probes are electrically heated.</p>`)}
${quiz(
  q("Why is clear ice more dangerous than rime?", "It is dense and adherent, spreads aft of the leading edge and forms horns that distort the profile; hard to shed."),
  q("Freezing rain ahead of a winter warm front: why can climbing help?", "Above the inversion the air is above 0 °C: the rain is liquid there and does not freeze on the airframe."),
)}` },
      { id: "orages", title: "Thunderstorms, wind shear and weather radar", components: ["wxr", "aess"], layers: ["sondes"], view: "front",
        keywords: "cumulonimbus stages microburst wind shear hail lightning squall line radar reflectivity tilt windshear avoidance",
        html: `<h2>Conditions and stages</h2>
<p>A thunderstorm needs: deep <strong>instability</strong> (conditional), high <strong>humidity</strong> and a <strong>trigger</strong> (convection, high ground, front, convergence).</p>
<ol><li><strong>Cumulus stage</strong> (≈ 15–20 min): updraughts only, growing droplets, no precipitation at the surface.</li>
<li><strong>Mature stage</strong> (≈ 15–30 min): begins when precipitation reaches the ground; updraughts and downdraughts side by side; hail, lightning, turbulence, gust front; greatest danger.</li>
<li><strong>Dissipating stage</strong> (30 min to a few hours): downdraughts dominate, spreading anvil; rain decreasing; icing and turbulence still possible.</li></ol>
<h2>Types</h2><ul><li><strong>Air mass thunderstorm</strong> (thermal convection): isolated cells, afternoon over land in summer, night over sea.</li>
<li><strong>Multicell</strong> and <strong>supercell</strong> (rotating, long-lived cell, hail and tornadoes).</li>
<li><strong>Frontal thunderstorms</strong>: on a cold front, in lines and violent; on a warm front, embedded in layer cloud, invisible to the eye.</li>
<li><strong>Squall line</strong>: a line of active storms, often ahead of a cold front.</li></ul>
<h2>Hazards</h2>
<ul><li>Severe turbulence up to several thousand feet above and around the tops; <strong>hail</strong> sometimes several NM under the anvil, even outside echoes;</li>
<li>severe icing; lightning (limited damage on a protected composite aircraft, dazzle);</li>
<li><strong>gust front</strong> ahead of the storm (up to 10–20 NM), wind shear;</li>
<li><strong>microburst</strong>: a downdraught less than 4 km across, lasting a few minutes, descending at up to ≈ 6000 ft/min; on approach: increased headwind (aircraft goes above the path), then downdraught, then <strong>tailwind</strong> (loss of airspeed and lift): the most dangerous sequence; macroburst if more than 4 km.</li></ul>
<h2>Wind shear</h2>
<p>Increasing headwind: IAS and lift increase, the aircraft goes above the path. Increasing tailwind or decreasing headwind: IAS and lift decrease, the aircraft goes below the path: dangerous near the ground. Recovery: <strong>maximum thrust</strong>, reference pitch attitude (or follow the guidance), configuration unchanged, do not chase airspeed.</p>
<h2>Weather radar</h2>
<ul><li>It sees <strong>liquid water</strong>: dry hail, snow and crystals reflect little; CAT does not show.</li>
<li>Colours: green light, yellow moderate, red strong, magenta very strong (or turbulence detected by Doppler in precipitation).</li>
<li><strong>Tilt</strong>: antenna angle to scan the cell at the useful level; the most reflective part of a CB is around and below the 0 °C level. <strong>Attenuation</strong>: heavy rain can hide what lies behind (radar shadow); hook-shaped echoes, very sharp edges or rapidly changing shapes: severe turbulence.</li>
<li>Avoidance (common operator guidance): circumnavigate strong echoes by at least <strong>20 NM</strong> in cruise (10 NM at low level), preferably on the <strong>upwind</strong> side; never fly under the anvil; overfly a top only with a large vertical margin (≥ 5000 ft); do not fly between two cells less than 40 NM apart.</li></ul>
${a350(`<p>The A350 weather radar automatically scans several tilt angles and displays the cells along the flight path, with predictive low-altitude wind shear detection; reactive detection is provided by the flight control computers.</p>`)}
${exam(`<ul><li>Stages: cumulus (updraughts), mature (precipitation, up + downdraughts), dissipating (downdraughts).</li><li>Microburst &lt; 4 km, headwind then tailwind.</li><li>Radar: liquid water only; avoid on the upwind side.</li></ul>`)}
${quiz(
  q("What marks the start of a thunderstorm's mature stage?", "Precipitation reaching the ground, dragging down the downdraughts."),
  q("On approach near a storm, airspeed suddenly increases by 15 kt and the aircraft goes above the path. What should you expect next?", "A microburst: after the headwind come the downdraught and the tailwind, with loss of airspeed. Be ready for the wind shear recovery manoeuvre."),
  q("Why avoid a storm on its upwind side?", "Downwind, the anvil spreads hail and turbulence far from the cell."),
)}` },
      { id: "turbulence", title: "Turbulence, volcanic ash and other hazards", parts: ["wing-*"], components: ["pitot"], layers: ["sondes"], view: "overview",
        keywords: "mechanical turbulence thermal wake volcanic ash sandstorm visibility sulphur St Elmo's fire",
        html: `<h2>Sources of turbulence</h2>
<ul><li><strong>Mechanical</strong>: wind friction over terrain and obstacles; increases with wind speed and roughness; in the lee of buildings and hills.</li>
<li><strong>Thermal</strong> (convective): updraughts from strong heating, under cumulus and in CB.</li>
<li><strong>Shear</strong>: CAT, inversions, fronts.</li>
<li><strong>Mountain waves</strong> and rotors.</li>
<li><strong>Wake</strong> of another aircraft (see principles of flight).</li></ul>
<h2>Volcanic ash</h2>
<ul><li>Invisible to radar; can spread over thousands of km and rise above FL400.</li>
<li>Clues: acrid sulphur smell, smoke in the cockpit, <strong>St Elmo's fire</strong>, glow in the engine intakes, rising EGT, unreliable airspeed.</li>
<li>Effects: ash melting in the turbines (flame-out), windshield abrasion, blocked probes.</li>
<li>Actions: turn back (usually a descending 180° turn), reduce thrust if possible (ash melts less at lower turbine temperature), anti-ice and bleed air at maximum to increase the surge margin, oxygen masks, report (special AIREP). Information: VA SIGMET, VAAC (volcanic ash advisory centres).</li></ul>
<h2>Other phenomena</h2>
<ul><li>Sandstorms and duststorms (SS, DS), blowing sand (BLSA): visibility of a few hundred metres; up to several thousand feet (harmattan).</li>
<li>Tornadoes and waterspouts: linked to supercells; avoid by a wide margin.</li>
<li>Lightning: mostly between −5 and +5 °C, in or near CB, sometimes triggered by the aircraft itself in a charged cloud.</li></ul>
${exam(`<ul><li>Ash: no radar echo; turn back, reduce thrust, report.</li><li>Mechanical turbulence: strong wind + terrain.</li></ul>`)}
${quiz(
  q("Why reduce thrust in an ash cloud?", "Ash melts above about 1100 °C and deposits as glass on the turbine blades; a lower turbine temperature limits the deposit."),
)}` },
    ] },
    { id: "information", title: "Meteorological information", topics: [
      { id: "metar-taf", title: "METAR, TAF, SIGMET and charts", components: ["wxr", "satcom"], layers: ["sondes"], view: "cockpit",
        keywords: "METAR SPECI TAF TEMPO BECMG PROB CAVOK FEW SCT BKN OVC RVR NOSIG SIGMET AIRMET significant weather chart contour",
        html: `<h2>METAR</h2>
<p>Routine observation (every 30 or 60 min); <strong>SPECI</strong> for significant changes. Example:</p>
<p><code>METAR LFPG 071030Z 24015G28KT 200V280 4000 R27L/1200U -SHRA BKN014CB OVC030 09/07 Q0998 RESN TEMPO 1500 TSRA</code></p>
<div class="tw"><table><tbody>
<tr><td>071030Z</td><td>Day 07, 1030 UTC</td></tr>
<tr><td>24015G28KT 200V280</td><td><strong>True</strong> wind 240°, 15 kt, gusting 28 kt; direction varying between 200 and 280° (variation ≥ 60°)</td></tr>
<tr><td>4000</td><td>Prevailing visibility 4000 m (9999 = 10 km or more)</td></tr>
<tr><td>R27L/1200U</td><td>RVR runway 27L 1200 m, increasing (U, D, N)</td></tr>
<tr><td>-SHRA</td><td>Light rain showers</td></tr>
<tr><td>BKN014CB OVC030</td><td>5–8 oktas at 1400 ft with CB, overcast at 3000 ft (heights in hundreds of ft above the aerodrome)</td></tr>
<tr><td>09/07 Q0998</td><td>Temperature 9 °C, dew point 7 °C, QNH 998 hPa</td></tr>
<tr><td>RESN</td><td>Recent weather: snow</td></tr>
<tr><td>TEMPO 1500 TSRA</td><td>Trend forecast (2 h): temporarily 1500 m in thunderstorm</td></tr></tbody></table></div>
<p>Cloud amount: <strong>FEW</strong> 1–2 oktas, <strong>SCT</strong> 3–4, <strong>BKN</strong> 5–7, <strong>OVC</strong> 8; <strong>VV</strong> vertical visibility (sky obscured); NSC: no significant cloud; NCD: no cloud detected (automatic station). The <strong>ceiling</strong> is the base of the lowest BKN or OVC layer below 20,000 ft.</p>
<p>Weather codes: intensity <code>-</code> / <code>+</code>, VC (in the vicinity: between about 8 and 16 km). Descriptors: MI (shallow), BC (patches), PR (partial), DR (low drifting), BL (blowing), SH (shower), TS (thunderstorm), FZ (freezing). Precipitation: DZ, RA, SN, SG, PL, GR (hail ≥ 5 mm), GS (small hail). Obscuration: BR, FG, FU (smoke), VA (ash), DU, SA, HZ. Other: SQ (squall), FC (funnel cloud, tornado), SS, DS, PO (dust whirls).</p>
<p><strong>CAVOK</strong>: visibility ≥ 10 km, no cloud below 5000 ft or below the highest minimum sector altitude (whichever is greater), no CB or TCU, no significant weather.</p>
<p>Trend (TREND, 2 h): NOSIG, BECMG, TEMPO. Wind shear: WS R27. Runway state at the end of the message according to current rules.</p>
<h2>TAF</h2>
<p>Aerodrome forecast valid from <strong>9 h</strong> (short TAF) to <strong>24 or 30 h</strong> (long TAF); example: <code>TAF LFPG 070500Z 0706/0812 23012KT 9999 SCT030 TEMPO 0712/0718 4000 SHRA BKN020CB BECMG 0720/0722 31008KT PROB30 0802/0806 0800 FG</code>.</p>
<ul><li><strong>BECMG</strong>: gradual change during the period (≤ 4 h, usually 2 h), new conditions afterwards.</li>
<li><strong>TEMPO</strong>: temporary fluctuations each lasting less than 1 h, covering in total less than half the period.</li>
<li><strong>FM</strong>: rapid change from the stated time, everything is replaced.</li>
<li><strong>PROB30/40</strong>: 30 or 40 % probability, alone or before TEMPO.</li></ul>
<h2>SIGMET and AIRMET</h2>
<p><strong>SIGMET</strong>: en-route phenomena hazardous to all aircraft: thunderstorms (OBSC, EMBD, FRQ, SQL TS), tropical cyclone (TC), severe turbulence (SEV TURB), severe icing (SEV ICE), severe mountain waves (SEV MTW), sand/duststorms, volcanic ash (VA), radioactive cloud. Valid ≤ <strong>4 h</strong> (6 h for ash and cyclones). <strong>AIRMET</strong> covers less severe phenomena for low-level flights. Pilots contribute with <strong>AIREPs</strong> (in-flight reports), special ones for hazardous phenomena.</p>
<h2>Charts</h2>
<ul><li><strong>Significant weather charts</strong> (SWC): high level (FL250–630) and medium level (FL100–450); fronts, CB (ISOL, OCNL, FRQ, EMBD), jets, turbulence and icing areas, tropopause.</li>
<li><strong>Wind and temperature charts</strong> by level (FL50 to FL530).</li>
<li><strong>Constant-pressure upper-air charts</strong> (850, 700, 500, 300, 250, 200 hPa): <strong>contours</strong> join points where the pressure surface has the same height (in decametres); the wind blows parallel to them.</li>
<li>Satellite images (visible: cloud thickness, daytime; infrared: cloud-top temperature, day and night) and ground radar.</li></ul>
${exam(`<ul><li>METAR: true wind; ATIS/tower: magnetic wind.</li><li>TEMPO &lt; 1 h each time, &lt; ½ the period; BECMG = transition.</li><li>CAVOK: ≥ 10 km, no cloud below 5000 ft or MSA, no CB/TCU, no weather.</li><li>SIGMET 4 h (6 h VA/TC).</li></ul>`)}
${quiz(
  q("Decode: <code>VRB03KT 0300 R09/0550N FG VV001 M02/M02 Q1031</code>.", "Variable wind 3 kt, visibility 300 m, RVR runway 09 550 m no change, fog, vertical visibility 100 ft, −2 °C / dew point −2 °C, QNH 1031."),
  q("Can CAVOK be reported with SCT045 at an aerodrome whose minimum sector altitude is 3000 ft?", "No: CAVOK requires no cloud below 5000 ft (the greater of 5000 ft and the MSA)."),
  q("Difference between BECMG and TEMPO?", "BECMG: a lasting change reached during the period; TEMPO: brief fluctuations that return to the initial conditions."),
)}` },
    ] },
  ],
};
