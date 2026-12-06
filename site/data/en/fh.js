// 040 — Human performance and limitations
import { exam, a350 } from "../_h.js";
export default {
  code: "040", id: "fh", name: "Human performance",
  chapters: [
    { id: "physiologie", title: "Physiology", topics: [
      { id: "hypoxie", title: "Hypoxia and pressurisation", components: ["crew-mask", "pax-mask", "outflow"], layers: ["oxygene", "pneumatique"], view: "side",
        keywords: "hypoxia TUC time of useful consciousness cabin altitude oxygen partial pressure",
        html: `<p>The partial pressure of oxygen falls with altitude (21 % of a falling pressure): blood oxygenation drops. The symptoms are insidious: euphoria, impaired judgement, reduced vision, cyanosis; the person often does not notice.</p>
<p>Indicative <strong>time of useful consciousness</strong> (TUC): FL250 ≈ 3–5 min; FL300 ≈ 1–2 min; FL350 ≈ 30–60 s; FL400 ≈ 15–20 s (roughly halved in a rapid decompression or under exertion).</p>
${a350(`<p>Cabin altitude about 6000 ft in cruise (instead of 8000 ft on earlier generations) and higher humidity: less fatigue on long-haul flights.</p>`)}
${exam(`<p>First action in a decompression: <strong>oxygen mask</strong>, then communication and emergency descent.</p>`)}` },
      { id: "desorientation", title: "Spatial disorientation and illusions", parts: ["cockpit"], view: "cockpit",
        keywords: "inner ear somatogravic leans visual illusion black hole sloping runway",
        html: `<ul><li><strong>Somatogravic</strong>: strong acceleration (take-off, go-around) gives a nose-up sensation; risk of pushing the nose towards the ground.</li><li><strong>Leans</strong>: after a slow bank that went unnoticed, returning to wings level gives a sensation of banking the other way.</li><li><strong>Coriolis</strong>: head movement during a turn, violent disorientation.</li><li>Visual: up-sloping runway → feeling of being too high (approach flown too low); wider runway → feeling of being too low; night approach over featureless terrain ("black hole") → approach flown too low.</li></ul>
<p>Remedy: trust the instruments, procedures, cross-checking.</p>` },
    ] },
    { id: "psychologie", title: "Psychology and CRM", topics: [
      { id: "crm", title: "CRM, situational awareness and automation", components: ["fms", "prim"], layers: ["commandes"], view: "cockpit",
        keywords: "CRM TEM errors threats situational awareness complacency automation overload",
        html: `<ul><li><strong>TEM</strong> (threat and error management): anticipate threats, detect and correct errors, avoid undesired aircraft states.</li><li><strong>Situational awareness</strong>: perceive, understand, anticipate.</li><li><strong>Automation</strong>: risk of complacency, loss of manual skills and "mode surprise". Rule: choose the appropriate level of automation, read and call out the FMA.</li><li>Communication: briefings, standard callouts, assertiveness (speaking up clearly to the commander when safety is at stake).</li></ul>` },
      { id: "fatigue", title: "Fatigue, sleep and jet lag", parts: ["cockpit", "fuselage"], view: "side",
        keywords: "circadian rhythm jet lag controlled rest flight time limitations",
        html: `<p>The circadian rhythm (≈ 24 h) regulates alertness and body temperature; alertness is lowest between 02:00 and 06:00. Eastbound long-haul flights disrupt more than westbound ones (shortening the day is harder). Remedies: sleep strategy, controlled rest on the flight deck according to procedures, augmented crews and crew rest bunks.</p>` },
    ] },
  ],
};
