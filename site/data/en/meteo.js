// 050 — Meteorology
import { exam, a350, f } from "../_h.js";
export default {
  code: "050", id: "meteo", name: "Meteorology",
  chapters: [
    { id: "atmosphere", title: "Atmosphere", topics: [
      { id: "isa", title: "International standard atmosphere (ISA) and temperature", components: ["tat", "static"], layers: ["sondes"], view: "front",
        keywords: "ISA 15 °C 1013.25 lapse rate 2 °C 1000 ft tropopause 36090 ft -56.5",
        html: `<ul><li>Sea level: <strong>15 °C</strong>, <strong>1013.25 hPa</strong>, ρ = 1.225 kg/m³.</li><li>Lapse rate: <strong>−1.98 °C / 1000 ft</strong> (−6.5 °C/km) up to the tropopause (<strong>11 km, 36,090 ft</strong>), then a constant −56.5 °C up to 20 km.</li><li>Pressure: about 1 hPa per 27 ft near the surface; 500 hPa around 18,000 ft.</li></ul>
${f("TAT = SAT + ram rise ;  SAT(K) ≈ TAT(K) / (1 + 0.2·M²)")}
<p>The aircraft's TAT probe measures air brought to rest; the computers derive the SAT, used for the speed of sound, the TAS and performance.</p>` },
    ] },
    { id: "phenomenes", title: "Hazardous phenomena", topics: [
      { id: "givrage", title: "In-flight icing", components: ["ice-det", "wai-valve", "eai-valve", "piccolo"], layers: ["antigivrage"], view: "wing",
        keywords: "supercooled water rime clear ice freezing rain 0 -40 SLD ice crystals",
        html: `<p>Icing occurs when droplets of <strong>supercooled water</strong> (liquid below 0 °C) freeze on contact with the aircraft. Most favourable range: 0 to −15 °C; rare below −40 °C.</p>
<ul><li><strong>Clear ice</strong>: large drops, slow freezing, dense ice that spreads back and distorts the aerofoil: the most dangerous.</li><li><strong>Rime ice</strong>: small drops, instant freezing, porous ice on the leading edge.</li><li><strong>Freezing rain</strong>: rain falling through an inversion (warm layer aloft); very dangerous.</li><li><strong>Ice crystals</strong> at high altitude near thunderstorms: engine and probe icing (loss of indicated airspeed).</li></ul>
${exam(`<p>Ice reduces CL max and the stalling angle of attack, and increases drag and mass: Vs ↑ without reliable warning.</p>`)}` },
      { id: "orages", title: "Thunderstorms, windshear and weather radar", components: ["wxr", "aess"], layers: ["sondes"], view: "front",
        keywords: "cumulonimbus microburst windshear hail radar reflectivity tilt",
        html: `<p>The cumulonimbus combines severe turbulence, icing, hail, lightning, <strong>microbursts</strong> (a downdraught that spreads out at the surface: headwind then a violent tailwind) and windshear.</p>
<ul><li>Radar sees <strong>liquid water</strong>: dry hail and ice crystals reflect little. Avoid strong echoes by at least 20 NM, preferably upwind; never overfly a top closely.</li><li>Antenna tilt setting to scan the useful levels; attenuation: a strong echo can hide what lies behind it.</li><li>Low-level windshear: predictive (radar) and reactive warnings; escape manoeuvre: maximum thrust, reference pitch attitude, configuration unchanged.</li></ul>` },
      { id: "turbulence", title: "Jet stream and clear air turbulence", parts: ["wing-*"], view: "overview",
        keywords: "jet stream CAT tropopause 60 kt vertical wind shear",
        html: `<p>The <strong>jet stream</strong> is a strong wind (≥ 60 kt) near the tropopause, above zones of strong temperature contrast (polar fronts). <strong>Clear air turbulence</strong> (CAT) is found mainly on the cold (polar) side, below the core, and where vertical shear is strong.</p>
<p>On long-haul flights the jet is used eastbound and avoided westbound; in turbulence, slow to the recommended turbulence penetration speed and use the autothrust according to the procedures.</p>` },
    ] },
  ],
};
