// 062 — Radio navigation
import { exam, a350, f } from "../_h.js";
export default {
  code: "062", id: "radionav", name: "Radio navigation",
  chapters: [
    { id: "moyens", title: "Radio aids", topics: [
      { id: "vor-dme", title: "VOR and DME", components: ["vor-ant", "dme-ant", "mmr"], layers: ["sondes"], view: "tail",
        keywords: "VOR radial 108 117.95 MHz DME slant range 1 GHz cone of silence",
        html: `<ul><li><strong>VOR</strong> (108–117.95 MHz): compares the phase of a reference signal and a rotating variable signal; gives the <strong>radial</strong> (magnetic bearing from the station). Line-of-sight range; cone of silence overhead.</li><li><strong>DME</strong> (UHF ≈ 960–1215 MHz): measures the round-trip time of interrogation/reply → <strong>slant range</strong>; maximum error overhead (it shows the height in NM).</li></ul>
${f("Line-of-sight range (NM) ≈ 1.23 × (√h_aircraft + √h_station), h in ft")}` },
      { id: "ils", title: "ILS and precision approaches", components: ["ils-ant", "mmr", "radalt"], layers: ["sondes"], view: "front",
        keywords: "localizer glide slope 3° markers categories CAT I II III autoland",
        html: `<ul><li><strong>Localizer</strong> (108.1–111.95 MHz, odd tenths): runway centreline by comparing two lobes modulated at 90 and 150 Hz.</li><li><strong>Glide slope</strong> (329–335 MHz, paired): descent path ≈ <strong>3°</strong>; false glide paths above (the first near 6°).</li><li>Categories: CAT I (DH ≥ 200 ft), CAT II (100 ft), CAT III (automatic landing, reduced RVR).</li></ul>
<p>At 3°, height on the slope ≈ 300 ft/NM; vertical speed ≈ ground speed × 5.</p>
${a350(`<p>Multi-mode receivers (ILS, GLS, GNSS); automatic landing certified for low-visibility operations.</p>`)}` },
      { id: "gnss", title: "GNSS and performance-based navigation", components: ["gnss-ant", "mmr", "fms"], layers: ["sondes"], view: "top",
        keywords: "GPS GNSS RAIM SBAS EGNOS PBN RNAV RNP LPV",
        html: `<ul><li>Position from pseudo-range measurements on at least <strong>4 satellites</strong> (3 dimensions + clock).</li><li><strong>RAIM</strong>: integrity monitoring by the receiver (5 satellites to detect an error, 6 to exclude it).</li><li><strong>SBAS</strong> (EGNOS): corrections and integrity → LPV approaches; GBAS → GLS.</li><li><strong>PBN</strong>: RNAV x (accuracy x NM 95 % of the time); RNP x = RNAV + on-board performance monitoring and alerting.</li></ul>` },
      { id: "radar", title: "Primary, secondary and airborne radar", components: ["wxr", "xpdr-ant", "radalt"], layers: ["sondes"], view: "front",
        keywords: "primary radar SSR mode A C S weather radar radio altimeter",
        html: `<ul><li><strong>Primary radar</strong>: passive echo from the aircraft (range from round-trip time).</li><li><strong>Secondary radar</strong> (SSR): interrogation on 1030 MHz, transponder reply on 1090 MHz (mode A code, mode C altitude, mode S data).</li><li>On board: weather radar (X band, ≈ 9.3 GHz), radio altimeter (4.2–4.4 GHz).</li></ul>` },
    ] },
  ],
};
