// 010 — Air law
import { exam, a350 } from "../_h.js";
export default {
  code: "010", id: "droit", name: "Air law",
  chapters: [
    { id: "regles", title: "Rules of the air (SERA)", topics: [
      { id: "feux", title: "Aircraft lights", layers: ["feux"], view: "top",
        keywords: "SERA navigation lights anti-collision night right of way",
        html: `<p>Under the rules of the air (SERA.3215), at night an aircraft in flight must display its <strong>anti-collision lights</strong> and <strong>navigation lights</strong>; on the ground, on the movement area, its navigation lights and a light showing that the engines are running (beacon).</p>
<ul><li>Red light on the left, green on the right (110° sectors), white at the rear (140°).</li><li>A pilot who sees the <strong>red</strong> light of another aircraft on their right, on a converging track, must give way (the aircraft coming from the right has priority).</li><li>Lights may be switched off if their glare hinders the crew (e.g. strobes in cloud), except navigation lights.</li></ul>
${exam(`<p>Converging: the aircraft on the right has priority; head-on: each turns right; overtaking: pass on the right.</p>`)}` },
      { id: "transpondeur", title: "Transponder and regulatory codes", components: ["xpdr-ant", "aess"], layers: ["sondes"], view: "below",
        keywords: "7500 7600 7700 2000 mode S squawk",
        html: `<ul><li><strong>7700</strong>: distress. <strong>7600</strong>: radio failure. <strong>7500</strong>: unlawful interference.</li><li><strong>2000</strong>: entering controlled airspace without an assigned code (local rules apply); <strong>1000</strong>: used in Europe for Mode S identification.</li><li>Mode S: a unique 24-bit address per aircraft, selected data (heading, speed, selected level) and ADS-B.</li></ul>` },
    ] },
    { id: "navigabilite", title: "Airworthiness and registration", topics: [
      { id: "certificats", title: "Type certificate and certificate of airworthiness", parts: ["fuselage", "wing-*"], view: "overview",
        keywords: "CS-25 type certificate airworthiness ARC Part-21 Part-M",
        html: `<ul><li><strong>Type certificate</strong> (TC): issued to the manufacturer when the type meets the certification specifications, <strong>CS-25</strong> for large aeroplanes (EASA, Part-21).</li><li><strong>Certificate of airworthiness</strong> (CofA): specific to each aircraft, conforming to the type and in a condition for safe operation; its validity depends on a renewed <strong>airworthiness review certificate</strong> (ARC).</li><li>Maintenance: Part-M / Part-CAMO (continuing airworthiness management), Part-145 (maintenance organisations), Part-66 (engineer licences).</li></ul>
${a350(`<p>Certified by EASA and the FAA in 2014 (CS-25).</p>`)}` },
      { id: "immatriculation", title: "Nationality and registration marks", parts: ["fuselage", "fin"], view: "side",
        keywords: "ICAO annex 7 marks F- documents on board",
        html: `<p>ICAO Annex 7: every aircraft carries its <strong>nationality</strong> mark (e.g. F for France) and <strong>registration</strong> mark, on the fuselage or fin and under the left wing, plus a fireproof identification plate. An aircraft may be registered in one State only.</p>
<p>Documents on board (international flight, Annex 6 / OPS): certificate of registration, certificate of airworthiness, crew licences, radio station licence, journey log, noise documents, and manifest and general declaration where applicable.</p>` },
    ] },
    { id: "conventions", title: "Conventions and organisations", topics: [
      { id: "chicago", title: "Chicago Convention and freedoms of the air", view: "overview", parts: ["fuselage"],
        keywords: "ICAO 1944 freedoms of the air cabotage annexes",
        html: `<p>The <strong>Chicago Convention</strong> (1944) created <strong>ICAO</strong> and established that each State has complete and exclusive sovereignty over its airspace. Its 19 annexes contain the standards and recommended practices (SARPs); a State that departs from them files a "difference".</p>
<ul><li>1st freedom: overflight. 2nd: technical stop. 3rd and 4th: carriage from / to the State of registry. 5th: between two third States as an extension. Cabotage (8th/9th): within a foreign State.</li><li>Tokyo Convention (1963): offences on board, powers of the commander. The Hague (1970): unlawful seizure. Montreal (1971): unlawful acts; Montreal (1999): carrier liability.</li></ul>
${exam(`<p>Pilot-in-command: authority over crew and passengers; may disembark a person who endangers safety (Tokyo).</p>`)}` },
    ] },
  ],
};
