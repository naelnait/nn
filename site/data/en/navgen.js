// 061 — General navigation
import { exam, a350, f } from "../_h.js";
export default {
  code: "061", id: "navgen", name: "General navigation",
  chapters: [
    { id: "terre", title: "The Earth and routes", topics: [
      { id: "orthodromie", title: "Great circle, rhumb line and convergency", components: ["fms", "adiru"], layers: ["sondes"], view: "top",
        keywords: "great circle rhumb line convergency of meridians nautical mile",
        html: `<ul><li><strong>Great circle</strong>: an arc of a great circle, the shortest path; the true track changes along the way.</li><li><strong>Rhumb line</strong>: constant true track, longer (except along the equator and meridians).</li><li><strong>Convergency</strong> of the meridians between two longitudes: Δlong × sin(mean latitude). The conversion angle (great circle → rhumb line) is half of it.</li><li>1 NM = 1 minute of arc of a great circle ≈ 1852 m.</li></ul>
<p>The FMS flies great-circle segments between flight-plan waypoints: this is why Europe–North America flights curve up to high latitudes.</p>
${exam(`<p>In the northern hemisphere the great circle always lies on the pole side of the rhumb line.</p>`)}` },
      { id: "temps", title: "Time, time zones and sunrise/sunset", parts: ["cockpit"], view: "cockpit",
        keywords: "UTC local time 15° per hour date line twilight",
        html: `<p>15° of longitude = 1 h. Local mean time = UTC + east longitude (in hours); standard time follows the State's time zone. Crossing the date line westbound adds a day. Civil twilight corresponds to the sun 6° below the horizon.</p>` },
    ] },
    { id: "estime", title: "Dead reckoning and inertial navigation", topics: [
      { id: "triangle", title: "Triangle of velocities", components: ["adiru", "pitot"], layers: ["sondes"], view: "top",
        keywords: "drift wind heading track ground speed TAS 1 in 60 rule",
        html: `<p>Heading + TAS (air vector) + wind = track + ground speed (ground vector). <strong>Drift</strong> is the angle between heading and track.</p>
${f("Max drift ≈ 60 × wind speed / TAS   ;   1 in 60 rule: 1° off track ≈ 1 NM at 60 NM")}
<p>Inertial reference units give ground speed, track and drift directly; the wind is computed as the difference with the air vector (ADR).</p>` },
    ] },
  ],
};
