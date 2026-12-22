// 061 — General navigation
import { exam, a350, f, q, quiz } from "../_h.js";
export default {
  code: "061", id: "navgen", name: "General navigation",
  chapters: [
    { id: "terre", title: "The Earth, distances and routes", topics: [
      { id: "forme-coordonnees", title: "Shape of the Earth, coordinates and distances", components: ["gnss-ant", "adiru"], layers: ["sondes"], view: "top",
        keywords: "ellipsoid WGS-84 latitude longitude change of longitude departure nautical mile conversion km ft",
        html: `<p>The Earth is an <strong>oblate spheroid</strong>, flattened at the poles: equatorial radius ≈ 6378 km, polar radius ≈ 6357 km (flattening ≈ 1/298). Aviation uses the <strong>WGS-84</strong> geodetic datum, the same as GNSS; a coordinate expressed in another datum can be offset by several hundred metres.</p>
<h2>Coordinates</h2>
<ul><li><strong>Latitude</strong>: angle at the centre of the Earth, measured from 0° to 90° N or S of the equator. <strong>Parallels</strong> are small circles (except the equator, a great circle).</li>
<li><strong>Longitude</strong>: angle between the Greenwich meridian and the local meridian, from 0° to 180° E or W. <strong>Meridians</strong> are semi-great circles.</li>
<li><strong>Change of latitude</strong> (ch.lat) and <strong>change of longitude</strong> (ch.long): the difference between two points, with its direction (N/S, E/W). If the points lie on either side of the equator (or of Greenwich), add; if ch.long > 180°, take 360° − ch.long and reverse the direction.</li></ul>
<h2>Distances</h2>
${f("1 NM = 1 minute of arc of a great circle = 1852 m ≈ 6076 ft   ;   1 km ≈ 0.54 NM   ;   1 statute mile = 1609 m   ;   1 m ≈ 3.28 ft")}
<ul><li>Along a <strong>meridian</strong>: distance (NM) = ch.lat in minutes. 1° of latitude = 60 NM everywhere.</li>
<li>Along a <strong>parallel</strong>: the distance is the <strong>departure</strong>.</li></ul>
${f("Departure (NM) = ch.long (minutes) × cos(latitude)")}
<p>Example: from 60° N 010° W to 60° N 010° E, ch.long = 20° = 1200′, departure = 1200 × cos 60° = <strong>600 NM</strong>. On the equator the same change of longitude would be 1200 NM.</p>
<h2>Speed</h2><p>1 knot (kt) = 1 NM/h. Distance = speed × time; an aircraft at 480 kt covers 8 NM per minute.</p>
${exam(`<ul><li>1° of latitude = 60 NM; 1° of longitude = 60 × cos(lat) NM.</li><li>Meridians converge: the same change of longitude "shrinks" towards the poles.</li><li>Classic traps: km/NM/ft conversions and the change of longitude across the antimeridian (180°).</li></ul>`)}
${quiz(
  q("Distance from 45° N 030° W to 45° N 020° W along the parallel?", "ch.long = 10° = 600′; departure = 600 × cos 45° ≈ 424 NM."),
  q("Change of longitude from 170° E to 170° W?", "Across the antimeridian: 20° east (not 340° west)."),
  q("How many km is 250 NM?", "250 × 1.852 ≈ 463 km."),
)}` },
      { id: "orthodromie", title: "Great circle, rhumb line and convergency", components: ["fms", "adiru"], layers: ["sondes"], view: "top",
        keywords: "great circle rhumb line convergency of meridians conversion angle initial final track nautical mile",
        html: `<ul><li><strong>Great circle</strong>: the intersection of the Earth with a plane through its centre. The <strong>great-circle</strong> arc is the shortest path between two points; it crosses the meridians at changing angles, so the true track changes continuously (except along a meridian or the equator).</li>
<li><strong>Rhumb line</strong>: a line that crosses every meridian at the <strong>same angle</strong>; constant true track, easier to fly but longer. It spirals towards the pole.</li>
<li>The two coincide along a meridian and on the equator; elsewhere the difference grows with latitude and change of longitude.</li></ul>
<h2>Convergency and conversion angle</h2>
${f("Earth convergency = ch.long × sin(mean latitude)      Conversion angle = ½ convergency")}
<p><strong>Convergency</strong> is the angle between two meridians at a given latitude; it is also the difference between the initial and final great-circle tracks. The rhumb line has a constant track, equal to the mean of the two:</p>
${f("Rhumb line track = initial GC track ± conversion angle   ;   final GC track = initial GC track ± convergency")}
<p>In the <strong>northern hemisphere</strong>, the great circle always lies on the <strong>pole side</strong> of the rhumb line. Example: eastbound from 50° N 020° W to 50° N 020° E. ch.long = 40°, convergency = 40 × sin 50° ≈ 30.6°, conversion angle ≈ 15.3°. Rhumb line track 090°; initial great-circle track ≈ 074.7° (towards the pole), final ≈ 105.3°.</p>
<p>The FMS flies great-circle segments between flight-plan waypoints: this is why Europe–North America flights curve up to high latitudes, and why the displayed track changes along a long leg.</p>
${exam(`<ul><li>Northern hemisphere: great circle on the pole side; southern hemisphere: on the south pole side.</li><li>Initial GC track + convergency = final GC track (sign depends on hemisphere and direction).</li><li>Convergency with sin(mean latitude): exact for the Earth, approximate for a chart (see projections).</li></ul>`)}
${quiz(
  q("Westbound in the northern hemisphere, rhumb line track 270°, conversion angle 6°. Initial great-circle track?", "The great circle is on the pole (north) side: the initial track is further north, 276°; the final track will be 264°."),
  q("Why is the rhumb line longer?", "It keeps a constant angle with converging meridians: it drifts away from the shortest path, which \"cuts\" towards the pole."),
)}` },
      { id: "directions", title: "Directions: true, magnetic and compass north", components: ["compass", "adiru"], layers: ["sondes"], view: "cockpit",
        keywords: "true magnetic compass heading variation deviation isogonal agonic line TVMDC",
        html: `<p>Three north references coexist: <strong>true north</strong> (geographic meridian), <strong>magnetic north</strong> (direction of the horizontal component of the Earth's field) and <strong>compass north</strong> (what a compass installed in the aircraft shows).</p>
<ul><li><strong>Variation</strong> (VAR, declination): the angle between true and magnetic north, East or West. It changes with position and slowly with time (charts are dated, with an annual change).</li>
<li><strong>Deviation</strong> (DEV): the angle between magnetic and compass north, caused by the aircraft's ferromagnetic masses and electrical fields; it depends on heading (deviation card).</li></ul>
${f("True → (VAR) → Magnetic → (DEV) → Compass      East = subtract, West = add (from true to compass)")}
<p>Mnemonic: "variation West, magnetic best; variation East, magnetic least": with a westerly variation, the magnetic heading is greater than the true heading.</p>
<p>Example: true track 100°, VAR 8° W → magnetic track 108°; deviation 2° E → compass heading 106°.</p>
<ul><li><strong>Isogonals</strong>: lines of equal variation; <strong>agonic line</strong>: zero variation.</li><li>Airways, runways and VOR radials are published magnetic; upper winds from the met office are true, surface winds from the tower are magnetic.</li><li>Near the magnetic poles the horizontal component is too weak and variation changes very quickly: navigation uses <strong>true heading</strong> (or grid).</li></ul>
${a350(`<p>The ADIRUs compute true heading; magnetic heading comes from a stored variation table. The crew can select the TRUE reference (polar areas).</p>`)}
${quiz(
  q("True heading 250°, variation 5° E, deviation 3° W. Compass heading?", "Magnetic = 250 − 5 = 245°; compass = 245 + 3 = 248°."),
  q("Is the surface wind given by the tower true or magnetic?", "Magnetic (so it can be compared directly with the runway QFU). METAR/TAF and chart winds are true."),
)}` },
      { id: "temps", title: "Time, time zones, sunrise and sunset", parts: ["cockpit"], view: "cockpit",
        keywords: "UTC local mean time LMT standard time 15° per hour date line civil twilight seasons solar declination",
        html: `<h2>Arc and time</h2>
${f("360° = 24 h   →   15° = 1 h   ;   1° = 4 min   ;   1′ = 4 s")}
<ul><li><strong>UTC</strong>: coordinated universal time, the aviation reference (flight plans, METAR, NOTAM).</li>
<li><strong>Local mean time (LMT)</strong>: tied to the local meridian. LMT = UTC + east longitude (converted to time); − west longitude.</li>
<li><strong>Standard time</strong>: the zone time chosen by the State (published in the AIP / tables), possibly with daylight saving time.</li>
<li><strong>Date line</strong> (≈ 180°): crossing it westbound adds a day, eastbound subtracts a day.</li></ul>
<p>Example: 1000 UTC at 045° E → LMT = 1000 + 3 h 00 = 1300 LMT. At 075° W → 1000 − 5 h 00 = 0500 LMT.</p>
<h2>Sun, seasons and twilight</h2>
<ul><li>The Earth's axis is tilted by 23.44°: the sun's <strong>declination</strong> varies from +23.44° (June solstice) to −23.44° (December solstice), 0° at the equinoxes (≈ 20 March, ≈ 23 September).</li>
<li><strong>Sunrise / sunset</strong>: upper limb of the sun on the horizon. Tables give them in LMT; for a given date and latitude, the LMT is the same whatever the longitude. It must then be converted to UTC.</li>
<li><strong>Civil twilight</strong>: until the centre of the sun is 6° below the horizon (nautical 12°, astronomical 18°). Its duration increases with latitude and is longest in summer. Aviation "night" is often defined from the end of evening civil twilight to the beginning of morning civil twilight.</li>
<li>Beyond the polar circle (66.56°), midnight sun in summer and polar night in winter.</li></ul>
${exam(`<ul><li>East longitude: local time ahead of UTC (UTC + longitude); West: behind (UTC − longitude).</li><li>Sunrise/sunset tables are in LMT: always convert the longitude into time.</li><li>Aeronautical night (night flying, lights): based on civil twilight. Flight time limitation (FTL) rules use local time instead.</li></ul>`)}
${quiz(
  q("Sunset 1842 LMT at 52° N 004° E. Time in UTC?", "004° E = 16 min; UTC = LMT − 16 min = 1826 UTC."),
  q("You cross the date line flying eastbound. What happens to the local date?", "Subtract one day (westbound, add one). UTC itself does not change."),
)}` },
    ] },
    { id: "magnetisme", title: "Terrestrial magnetism and compasses", topics: [
      { id: "champ", title: "The Earth's magnetic field and the direct-reading compass", components: ["compass"], layers: ["sondes"], view: "cockpit",
        keywords: "dip horizontal vertical component magnetic poles compass acceleration turning errors ANDS UNOS",
        html: `<p>The Earth's field resembles that of a magnet tilted relative to the spin axis; the magnetic poles do not coincide with the geographic poles and they move.</p>
<ul><li><strong>Dip (inclination)</strong>: the angle of the field with the horizontal; 0° at the magnetic equator, 90° at the magnetic poles.</li>
<li><strong>Horizontal</strong> component H = T·cos(dip): this is what aligns the needle. <strong>Vertical</strong> component Z = T·sin(dip): it tilts the needle and causes the errors.</li>
<li>Near the magnetic poles H becomes too weak: the magnetic compass is unusable (an area of a few hundred to about a thousand NM, depending on the accuracy required).</li></ul>
<h2>Errors of the direct-reading compass (northern hemisphere)</h2>
<div class="tw"><table><thead><tr><th>Error</th><th>Greatest on</th><th>Effect (northern hemisphere)</th></tr></thead><tbody>
<tr><td>Acceleration / deceleration</td><td>East and West headings</td><td>Accelerating → indicates a turn towards <strong>north</strong>; decelerating → towards south (ANDS: Accelerate North, Decelerate South)</td></tr>
<tr><td>Turning</td><td>North and South headings</td><td>Near north the compass <strong>lags</strong> the turn; near south it <strong>leads</strong>. Turning onto a northerly heading: roll out before the desired reading; onto a southerly heading: after it (UNOS: Undershoot North, Overshoot South)</td></tr></tbody></table></div>
<p>In the southern hemisphere the effects are reversed; they are zero at the magnetic equator and grow with dip. Read the compass in straight, unaccelerated flight.</p>
<h2>Qualities of a compass</h2><p><strong>Horizontality</strong> (pendulous suspension), <strong>sensitivity</strong> (strong magnets, low-friction pivot), <strong>aperiodicity</strong> (liquid damping: the needle settles without oscillating). Deviation is compensated on the ground (compass swing) and the residual is recorded on the deviation card.</p>
${a350(`<p>A standby direct-reading compass is installed on the flight deck; normal heading references come from the ADIRUs.</p>`)}
${quiz(
  q("Northern hemisphere, heading 090°, the aircraft accelerates. What does the compass do?", "It shows a turn towards north (decreasing heading) while the aircraft flies straight."),
  q("Left turn from 030° to 330° in the northern hemisphere: when do you stop the turn?", "Turning towards north the compass lags: roll out before it reads 330° (undershoot)."),
)}` },
    ] },
    { id: "cartes", title: "Charts and projections", topics: [
      { id: "projections", title: "Properties of projections: Mercator, Lambert, polar stereographic", components: ["fms"], view: "top",
        keywords: "Mercator Lambert conformal conic polar stereographic conformality scale constant of the cone parallel of origin chart convergency",
        html: `<p>A projection represents the sphere on a plane; none is perfect. Aeronautical charts are <strong>conformal</strong> (orthomorphic): angles and local shapes are preserved, which is essential for measuring tracks.</p>
<div class="tw"><table><thead><tr><th></th><th>Direct Mercator</th><th>Lambert conformal conic</th><th>Polar stereographic</th></tr></thead><tbody>
<tr><td>Surface</td><td>Cylinder tangent at the equator</td><td>Cone secant at two standard parallels</td><td>Plane tangent at the pole</td></tr>
<tr><td>Meridians</td><td>Parallel, equally spaced straight lines</td><td>Converging straight lines</td><td>Straight lines radiating from the pole</td></tr>
<tr><td>Parallels</td><td>Straight lines, spacing increasing with latitude</td><td>Arcs of concentric circles</td><td>Concentric circles</td></tr>
<tr><td>Scale</td><td>Correct at the equator, ∝ sec(lat)</td><td>Correct on the standard parallels, smaller between them, larger outside; nearly constant</td><td>Correct at the pole, increasing away from it</td></tr>
<tr><td>Chart convergency</td><td>0</td><td>ch.long × n  (n = sin parallel of origin)</td><td>ch.long (n = 1)</td></tr>
<tr><td>Rhumb line</td><td><strong>Straight line</strong></td><td>Curve concave to the pole</td><td>Curve concave to the pole</td></tr>
<tr><td>Great circle</td><td>Curve concave to the equator</td><td>≈ straight line (slightly concave to the parallel of origin)</td><td>≈ straight line near the pole</td></tr>
<tr><td>Use</td><td>Low latitudes, constant-track navigation</td><td>Mid-latitudes: ICAO 1:500,000 charts, en-route charts</td><td>Polar regions</td></tr></tbody></table></div>
<p>The <strong>constant of the cone</strong> n = sin(parallel of origin) links chart convergency to the change of longitude. On a Lambert chart, chart convergency is the same everywhere; it equals Earth convergency only at the parallel of origin.</p>
${exam(`<ul><li>Mercator: rhumb line straight, zero convergency, unusable near the poles.</li><li>Lambert: great circle ≈ straight, scale nearly constant, convergency = ch.long × sin(parallel of origin).</li><li>Polar stereographic: n = 1, chart convergency = ch.long.</li></ul>`)}
${quiz(
  q("On a Lambert chart with its parallel of origin at 45° N, what is the angle between the 010° W and 010° E meridians?", "Chart convergency = 20 × sin 45° ≈ 14.1°."),
  q("On which projection does a straight line represent a constant true track?", "Mercator: the rhumb line is a straight line."),
)}` },
      { id: "echelle", title: "Scale and chart reading", components: ["fms"], view: "top",
        keywords: "scale 1:500000 1:1000000 ICAO chart relief minimum grid altitude contour lines symbols",
        html: `${f("Scale = chart distance / Earth distance (same units)")}
<p>Example: on a 1:500,000 chart, 1 cm represents 500,000 cm = 5 km ≈ 2.7 NM. On a 1:1,000,000 chart, 10 cm = 100 km ≈ 54 NM. A "large" scale (1:250,000) shows more detail over a smaller area.</p>
<h2>Reading an aeronautical chart</h2>
<ul><li><strong>Relief</strong>: contour lines and layer tints; spot heights; <strong>minimum grid</strong> or sector altitude (MEF/GRID MORA) shown in each square.</li>
<li><strong>Obstacles</strong>: elevation of the top (AMSL) and sometimes height (AGL).</li>
<li><strong>Airspace</strong>: classes, vertical limits, restricted areas (P, R, D), frequencies.</li>
<li><strong>Radio aids</strong>: VOR, DME, NDB with ident and frequency; magnetic compass rose around VORs.</li>
<li>Variation: isogonals with the reference year.</li></ul>
<p>Measuring a track: centre the protractor on the <strong>meridian at the middle of the leg</strong> (on a Lambert the meridians converge: the true track read along a straight line changes).</p>
${quiz(
  q("On a 1:500,000 chart two points are 18 cm apart. Distance in NM?", "18 × 5 km = 90 km ≈ 48.6 NM."),
  q("Why measure a track at the mid meridian on a Lambert chart?", "The straight line drawn is ≈ a great circle whose true track changes; the mid value approximates the mean rhumb line track."),
)}` },
      { id: "grille", title: "Grid navigation and polar regions", components: ["adiru", "fms", "compass"], layers: ["sondes"], view: "top",
        keywords: "grid north datum meridian grivation convergence polar stereographic grid heading polar area true heading TRUE reference",
        html: `<p>Near the poles, meridians converge so fast that the true track of a straight line changes by several degrees within minutes, and magnetic variation becomes large and unstable. True north is then replaced by a fixed <strong>grid north</strong>.</p>
<h2>Principle</h2><ul><li>A grid is drawn on the chart parallel to a <strong>datum meridian</strong> (often Greenwich). Grid north is the direction of that meridian, the same everywhere on the chart.</li>
<li>A straight line on a polar stereographic chart (≈ great circle) keeps a <strong>constant grid track</strong>, while its true track varies.</li>
<li>The angle between true north and grid north at a point is the <strong>convergence</strong> between the local meridian and the datum meridian: ch.long × n (n = 1 for polar stereographic, n = sine of the parallel of origin for Lambert).</li></ul>
${f("Northern hemisphere, Greenwich datum: grid track = true track + West longitude (− East longitude) × n")}
<p>Example: point at 80° N 060° W, polar stereographic, true track 030° → grid track = 030 + 60 = <strong>090°</strong>.</p>
<h2>Grivation</h2><p><strong>Grivation</strong> is the angle between grid north and magnetic north: it combines variation and convergence. Lines of equal grivation (isogrivs) are shown on polar charts. In the previous example, with a variation of 20° W, the magnetic track is 050° and the grid track 090°: grivation is <strong>40° E</strong>. Check: true north lies 60° east of grid north and magnetic north 20° west of true north, hence 40° east of grid north; 090 − 40 = 050°.</p>
<h2>In flight</h2><ul><li>Inertial reference systems provide true and grid heading; the magnetic compass is no longer reliable where the horizontal component of the field is weak.</li>
<li>The crew switches the heading reference to <strong>TRUE</strong> on entering the published polar area, then back to magnetic on leaving it.</li>
<li>Points of attention: choice of alternates, fuel temperature (freezing risk), HF/SATCOM communications, cosmic radiation and solar activity.</li></ul>
${exam(`<ul><li>Constant grid track on a straight line; varying true track.</li><li>Convergence = ch.long × n relative to the datum meridian.</li><li>Grivation = angle between grid north and magnetic north.</li></ul>`)}
${quiz(
  q("80° N 030° E, polar stereographic chart, Greenwich datum, true track 120°. Grid track?", "East longitude: grid = 120 − 30 = 090°."),
  q("Why is magnetic heading not used near the north magnetic pole?", "The horizontal component of the field is too weak there and variation changes very quickly: the compass becomes sluggish, inaccurate, then unusable."),
)}` },
    ] },
    { id: "estime", title: "Dead reckoning", topics: [
      { id: "triangle", title: "Triangle of velocities and wind components", components: ["adiru", "pitot"], layers: ["sondes"], view: "top",
        keywords: "drift wind heading track ground speed TAS headwind crosswind component computer",
        html: `<p>Three vectors: the <strong>air vector</strong> (true heading, TAS), the <strong>wind</strong> (direction it blows from, speed) and the <strong>ground vector</strong> (true track, ground speed GS). Air vector + wind = ground vector. <strong>Drift</strong> is the angle between heading and track: wind from the left → drift to the right (track to the right of heading).</p>
${f("Max drift ≈ 60 × wind speed / TAS (°)   ;   drift ≈ max drift × sin(wind angle to track)")}
${f("Headwind component = wind × cos θ   ;   crosswind component = wind × sin θ   (θ = angle between the wind and the track or runway)")}
<p>Values to know: sin 30° = 0.5; sin 45° ≈ 0.7; sin 60° ≈ 0.87; cos 60° = 0.5.</p>
<p>Example: track 090°, TAS 300 kt, wind 030°/40 kt. θ = 60°. Crosswind = 40 × 0.87 ≈ 35 kt from the left → drift ≈ 35 × 60 / 300 = 7° right: heading ≈ 083°. Headwind = 40 × 0.5 = 20 kt → GS ≈ 280 kt.</p>
<p>Inertial units and GNSS give ground speed, track and drift directly; the wind is computed as the difference with the air vector (ADR).</p>
${exam(`<ul><li>Wind is given where it comes from; track is where you are going.</li><li>Correct for drift by pointing the nose "into wind".</li><li>Pure crosswind: GS ≈ TAS (slightly less), maximum drift.</li></ul>`)}
${quiz(
  q("Runway 27, wind 310°/20 kt. Components?", "θ = 40°; headwind = 20 × cos 40 ≈ 15 kt; crosswind = 20 × sin 40 ≈ 13 kt from the right."),
  q("TAS 450 kt, direct crosswind 45 kt. Drift?", "≈ 60 × 45 / 450 = 6°."),
)}` },
      { id: "un-sur-soixante", title: "1 in 60 rule, track errors and corrections", components: ["fms"], view: "top",
        keywords: "1 in 60 rule track error closing angle correction ETA revision double the error",
        html: `<p>For a small angle, 1° off track corresponds to 1 NM at 60 NM (tan 1° ≈ 1/60).</p>
${f("Track error (°) = distance off track (NM) × 60 / distance flown (NM)")}
${f("Closing angle (°) = distance off × 60 / distance to go   ;   heading change to reach the destination = track error + closing angle")}
<p>Example: after 40 NM, the aircraft is 4 NM right of track; 80 NM remain. Track error = 4 × 60 / 40 = 6°. Closing angle = 4 × 60 / 80 = 3°. Turn <strong>9° left</strong> to reach the destination; turning only 6° would give a parallel track.</p>
<p>To <strong>regain track</strong> halfway along the remaining distance: double the track error, then return to the single correction once back on track.</p>
<h2>Revising the ETA</h2><p>New GS = distance flown / time; ETA = current time + distance to go / GS. In descent the rule also works for glide paths: 1° ≈ 100 ft/NM (106 ft exactly).</p>
<h2>Three uses on the line</h2><ul><li><strong>VOR deviation</strong>: 1° at 60 NM = 1 NM. At 30 NM with 4° of deviation: 4 × 30 / 60 = 2 NM.</li><li><strong>Descent path</strong>: 3° at 10 NM ≈ 3 × 10 × 100 = 3000 ft above the threshold (3180 ft exactly).</li><li><strong>Drift</strong>: drift (°) ≈ crosswind × 60 / TAS. Crosswind 30 kt, TAS 450 kt: 4°.</li></ul><h2>Know the limit of the rule</h2><p>The approximation stays within 10 % up to about 20°. Beyond that use the tangent or sine: at 45° the rule would give 45/60 = 0.75 instead of 1.</p><p>Example of revising an estimate: 90 NM flown in 13 min → GS = 90 × 60 / 13 ≈ <strong>415 kt</strong>; 240 NM to go → 240 × 60 / 415 ≈ <strong>35 min</strong>. If the difference from the estimate passed exceeds 2 min in controlled airspace, inform ATC.</p>
${quiz(
  q("3 NM left of track after 30 NM; 90 NM to go. Correction?", "Track error = 6°, closing angle = 2°, turn 8° right."),
  q("How many feet per NM for a 3° path?", "≈ 3 × 106 ≈ 318 ft/NM (usual rule: 300 ft/NM)."),
  q("Crosswind 25 kt, TAS 300 kt: drift?", "25 × 60 / 300 = 5°."),
)}` },
      { id: "montee-descente", title: "Climb and descent profiles", parts: ["engine-*"], view: "side",
        keywords: "gradient percent ft/NM vertical speed top of descent 3° descent distance",
        html: `${f("Gradient (%) ≈ ft/NM ÷ 60.76   ;   vertical speed (ft/min) ≈ gradient (%) × GS (kt)   ;   3° path: VS ≈ 5 × GS")}
<ul><li>A 3° gradient is ≈ 5.2 % ≈ 318 ft/NM.</li><li>Descent distance on a 3° path: <strong>D (NM) ≈ height to lose (ft) / 300</strong> (3 NM per 1000 ft).</li><li>Wind changes the ground distance but not the air gradient: tailwind → start descent earlier, or use a higher VS to keep the same ground gradient.</li></ul>
<p>Example: from FL350 to an altitude of 3000 ft on approach: 32,000 ft to lose → ≈ 107 NM, plus a margin to decelerate (≈ 10 NM). At GS 420 kt, a 3° path needs ≈ 2100 ft/min.</p>
<p>Climb: at constant gradient, vertical speed increases with ground speed. With a required gradient of 3.3 % (standard departure procedure) and GS 180 kt: 3.3 × 180 ≈ 600 ft/min.</p>
${a350(`<p>The FMS computes the top of descent (T/D) and a managed vertical profile; the crew cross-checks it with these simple rules.</p>`)}
<h2>Full descent example</h2><p>FL370, altitude to reach 4000 ft, 40 kt tailwind, mean TAS 400 kt:</p><ol><li>To lose: 33,000 ft → 33,000 / 300 = <strong>110 NM</strong>.</li><li>Deceleration: + 10 NM → <strong>120 NM</strong>.</li><li>Mean GS = 440 kt; vertical speed for 3° ≈ 5 × 440 = <strong>2200 ft/min</strong>.</li><li>Time: 33,000 / 2200 = <strong>15 min</strong>. Check: 110 NM at 440 kt = 15 min.</li></ol><p>In an idle descent it is the <em>air</em> gradient that is fixed, and the wind carries the aircraft throughout the descent: distance to add = wind × time = 40 kt × 15 min = <strong>10 NM</strong> (to subtract with a headwind).</p><p><strong>Trap</strong>: <em>air</em> gradient (aircraft performance) versus <em>ground</em> gradient (obstacles, procedures). Published gradients are ground gradients: with a tailwind in the climb the ground gradient falls although the air gradient has not changed.</p>
${quiz(
  q("5 % gradient at GS 200 kt: vertical speed?", "≈ 5 × 200 = 1000 ft/min."),
  q("Losing 9000 ft on a 3° path: what distance?", "≈ 30 NM."),
  q("A SID requires 5 % up to 4000 ft. The aircraft climbs at 1500 ft/min, GS 280 kt. Is that enough?", "It takes 5 × 280 ≈ 1400 ft/min: yes, with little margin. With 40 kt more tailwind (GS 320) it would take 1600 ft/min: no."),
)}` },
      { id: "calculs", title: "Navigation computations: TAS, Mach, time and fuel", components: ["adiru", "pitot", "tat", "fms"], layers: ["sondes"], view: "cockpit",
        keywords: "computer TAS CAS Mach speed of sound temperature time distance fuel fuel flow ETA computed wind",
        html: `<p>Computation questions rely on a few relations, worked on a navigation computer or mentally.</p>
<h2>Speeds</h2>
${f("TAS ≈ CAS × (1 + 0.02 × altitude in thousands of ft)   (approximation, standard conditions)")}
${f("Speed of sound a (kt) = 38.94 × √T (T in kelvin)   ;   TAS = M × a")}
<ul><li>At ISA sea level (15 °C, 288.15 K): a ≈ 661 kt.</li><li>At FL350 ISA (−54.3 °C): a ≈ 576 kt; M 0.85 gives a TAS ≈ 490 kt.</li><li>At constant Mach, TAS increases with temperature: at ISA +10 at FL350, a ≈ 589 kt and M 0.85 ≈ 501 kt.</li><li>Example of the 2 % rule: CAS 280 kt at FL350 → ≈ 280 × 1.70 ≈ 476 kt (actual value ≈ 472 kt).</li></ul>
<h2>Time, distance, fuel</h2>
${f("Time = distance / GS   ;   fuel = fuel flow × time   ;   range = fuel / fuel flow × GS")}
<p>Example: 540 NM at GS 450 kt → 1.2 h = <strong>72 min</strong>; at 6 t/h, 7.2 t is needed. With an extra 20 kt headwind (GS 430 kt), time becomes ≈ 75 min and fuel ≈ 7.5 t.</p>
<h2>Finding the wind</h2><p>By comparing the observed air vector (true heading, TAS) and ground vector (track, GS), the triangle of velocities is rebuilt: the difference between the two vectors is the wind. The navigation system does this continuously (ADR + IR/GNSS).</p>
<h2>Useful conversions</h2><ul><li>1 NM = 1.852 km; 1 ft = 0.3048 m; 1 kt ≈ 0.514 m/s.</li><li>Fuel: mass = volume × density (≈ 0.8 kg/L for kerosene); 1 USG = 3.785 L; 1 lb = 0.4536 kg.</li></ul>
${exam(`<ul><li>a = 38.94 √T; TAS = M × a.</li><li>At constant Mach, warmer = higher TAS.</li><li>Check units (kg/L, USG, lb) before any fuel computation.</li></ul>`)}
${quiz(
  q("Speed of sound at −40 °C?", "T = 233.15 K; √T ≈ 15.27; a ≈ 38.94 × 15.27 ≈ 595 kt."),
  q("Distance 900 NM, GS 480 kt, fuel flow 5.6 t/h. Trip fuel?", "Time = 1.875 h (1 h 52 min 30 s); fuel = 5.6 × 1.875 = 10.5 t."),
)}` },
      { id: "position", title: "Position lines, fixes and bearings", components: ["mmr", "adiru", "fms"], layers: ["sondes"], view: "top",
        keywords: "position line DR position fix bearing QDM QDR relative bearing DME slant range running fix",
        html: `<p>A <strong>position line</strong> is the locus of points where the aircraft can be according to a measurement. Two crossing lines give a <strong>fix</strong>; without a measurement, only a <strong>dead reckoning</strong> (DR) position is available, computed from heading, TAS, forecast wind and time.</p>
<h2>Classic position lines</h2>
<div class="tw"><table><thead><tr><th>Measurement</th><th>Position line</th></tr></thead><tbody>
<tr><td>VOR radial (QDR)</td><td>Straight line from the station; apply the variation at the <strong>station</strong></td></tr>
<tr><td>NDB bearing</td><td>Straight line through the station; measured on board: variation at the <strong>aircraft</strong></td></tr>
<tr><td>DME distance</td><td>Circle centred on the station</td></tr>
<tr><td>Radio altitude, terrain</td><td>Useful to confirm a position, not for a horizontal fix</td></tr></tbody></table></div>
${f("QDM = magnetic heading + relative bearing (modulo 360)   ;   QDR = QDM ± 180")}
<p>Example: magnetic heading 060°, ADF relative bearing 330° → QDM 030°, the aircraft is on the beacon's QDR 210°.</p>
<h2>DME slant range</h2>
${f("Ground distance ≈ √(DME² − h²)   (h in NM: 1 NM ≈ 6076 ft)")}
<p>Example: 10 NM DME at FL360 (h ≈ 5.9 NM) → ground distance ≈ 8.1 NM. The difference is negligible far from the station, large overhead (the DME then reads the height in NM).</p>
<h2>Fix quality</h2><ul><li>Ideal cut angle 90°; below 30° the position is very inaccurate.</li><li>Three lines form an error triangle ("cocked hat") that shows the quality.</li><li><strong>Running fix</strong>: a first line is moved parallel to itself by the path flown (track and distance) up to the second measurement.</li></ul>
<p>On a modern aircraft the FMS blends IRS, GNSS and DME/DME; the crew monitors accuracy (EPU/ANP compared with RNP) and cross-checks with radio aids when in doubt.</p>
${quiz(
  q("Magnetic heading 300°, relative bearing 090°. QDM and QDR?", "QDM = 300 + 90 = 030°; QDR = 210°."),
  q("Why do a co-located VOR and DME give a good fix?", "The radial (straight line) and the DME arc (circle centred at the same point) always cross at 90°."),
)}` },
    ] },
  ],
};
