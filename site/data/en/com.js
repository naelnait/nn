// 090 — Communications
import { exam } from "../_h.js";
export default {
  code: "090", id: "com", name: "Communications",
  chapters: [
    { id: "radio", title: "Radiotelephony", topics: [
      { id: "vhf", title: "VHF, HF and SATCOM", components: ["vhf-ant", "hf", "satcom"], layers: ["sondes"], view: "side",
        keywords: "VHF 118-137 MHz 8.33 kHz spacing HF SELCAL SATCOM CPDLC",
        html: `<ul><li><strong>VHF</strong> 118–136.975 MHz, 8.33 kHz spacing in Europe, line-of-sight range.</li><li><strong>HF</strong> 2.8–22 MHz for aviation, ionospheric reflection: low frequencies at night, high by day; <strong>SELCAL</strong> so the crew need not keep a continuous listening watch.</li><li><strong>CPDLC</strong> (controller-pilot data link) and ADS-C over the ocean via SATCOM or VHF data.</li></ul>` },
      { id: "detresse", title: "Distress, urgency and radio failure", components: ["xpdr-ant", "elt"], layers: ["sondes"], view: "overview",
        keywords: "MAYDAY PAN PAN 121.5 7700 7600 communication failure",
        html: `<ul><li><strong>MAYDAY</strong> ×3: grave and imminent danger, immediate assistance required. <strong>PAN PAN</strong> ×3: urgency without immediate danger.</li><li>Emergency frequency <strong>121.5 MHz</strong>; transponder 7700.</li><li>Radio failure: 7600, continue according to the rules of the air (last clearance, flight plan, expected approach time).</li><li>Distress message format: station called, MAYDAY, call sign, nature, intentions, position, level, heading.</li></ul>
${exam(`<p>"MAYDAY FUEL": planned fuel at landing below final reserve fuel.</p>`)}` },
    ] },
  ],
};
