// 090 — Communications
import { exam } from "./_h.js";
export default {
  code: "090", id: "com", name: "Communications",
  chapters: [
    { id: "radio", title: "Radiotéléphonie", topics: [
      { id: "vhf", title: "VHF, HF et SATCOM", components: ["vhf-ant", "hf", "satcom"], layers: ["sondes"], view: "side",
        keywords: "VHF 118-137 MHz espacement 8,33 kHz HF SELCAL SATCOM CPDLC",
        html: `<ul><li><strong>VHF</strong> 118–136,975 MHz, espacement 8,33 kHz en Europe, portée optique.</li><li><strong>HF</strong> 2,8–22 MHz pour l'aéronautique, réflexion ionosphérique : fréquences basses de nuit, hautes de jour ; <strong>SELCAL</strong> pour ne pas veiller en permanence.</li><li><strong>CPDLC</strong> (liaison de données contrôleur-pilote) et ADS-C en océanique par SATCOM ou VHF données.</li></ul>` },
      { id: "detresse", title: "Détresse, urgence et panne radio", components: ["xpdr-ant", "elt"], layers: ["sondes"], view: "overview",
        keywords: "MAYDAY PAN PAN 121,5 7700 7600 panne de communications",
        html: `<ul><li><strong>MAYDAY</strong> ×3 : danger grave et imminent, assistance immédiate. <strong>PAN PAN</strong> ×3 : urgence sans danger immédiat.</li><li>Fréquence d'urgence <strong>121,5 MHz</strong> ; transpondeur 7700.</li><li>Panne radio : 7600, poursuite selon les règles de l'air (dernière clairance, plan de vol, temps d'approche prévu).</li><li>Format du message de détresse : station appelée, MAYDAY, indicatif, nature, intentions, position, niveau, cap.</li></ul>
${exam(`<p>« MAYDAY FUEL » : carburant prévu à l'atterrissage inférieur à la réserve finale.</p>`)}` },
    ] },
  ],
};
