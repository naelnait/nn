// Flat list of the lessons with everything attached to them: figures, airflow animations, 3D scenes.
import { SUBJECTS } from "../data/index.js";
import { VISUALS } from "../data/visuals.js";
import { t as T } from "./i18n.js";
import aero from "./fig/pof.js";
import aero2 from "./fig/pof2.js";
import agk4 from "./fig/agk4.js";
import perf2 from "./fig/perf2.js";
import meteo2 from "./fig/meteo2.js";
import navgen2 from "./fig/navgen2.js";
import radionav2 from "./fig/radionav2.js";
import ops2 from "./fig/ops2.js";
import droit2 from "./fig/droit2.js";
import pof3 from "./fig/pof3.js";
import agk from "./fig/agk.js";
import com from "./fig/com.js";
import droit from "./fig/droit.js";
import fh from "./fig/fh.js";
import instruments from "./fig/instruments.js";
import masse from "./fig/masse.js";
import meteo from "./fig/meteo.js";
import navgen from "./fig/navgen.js";
import ops from "./fig/ops.js";
import perf from "./fig/perf.js";
import prep from "./fig/prep.js";
import radionav from "./fig/radionav.js";

export { SUBJECTS };
export const FIGS = Object.assign({}, aero, agk, com, droit, fh, instruments, masse, meteo, navgen, ops, perf, prep, radionav);
for (const set of [aero2, agk4, perf2, meteo2, navgen2, radionav2, ops2, droit2, pof3]) for (const [key, more] of Object.entries(set)) FIGS[key] = [...(FIGS[key] ?? []), ...more];

// subjects as they are known in a training organisation
const SHORT = { droit: T("Droit", "Law"), agk: "AGK", instruments: T("Instr.", "Instr."), masse: T("Masse", "M & B"), perf: "Perf", prep: T("Prép.", "Plan"), fh: T("FH", "HPL"), meteo: T("Météo", "Met"), navgen: T("Nav G", "GNav"), radionav: T("Nav R", "RNav"), ops: "Ops", pof: "POF", com: "Com" };
export const CRAFT = {
  a350: "A350-900",
  c172: "Cessna 172",
  piston: T("Moteur à pistons", "Piston engine"),
  csu: T("Hélice à calage variable", "Variable-pitch propeller"),
  turboprop: T("Turbopropulseur", "Turboprop"),
};

const FLOW_RE = /<div class="flow" data-flow="([^"]+)"><\/div>/g;
export const topics = [];
for (const s of SUBJECTS) {
  s.short = SHORT[s.id] ?? s.id;
  s.href = `#/${s.id}`;
  s.topics = [];
  for (const c of s.chapters)
    for (const t of c.topics) {
      t.subject = s;
      t.chapter = c;
      t.key = `${s.id}/${c.id}/${t.id}`;
      t.href = `#/${t.key}`;
      t.figs = FIGS[t.key] ?? [];
      t.flows = [...t.html.matchAll(FLOW_RE)].map((m) => m[1]);
      t.body = t.html.replace(FLOW_RE, "");
      const v = VISUALS[t.key] ?? {};
      // a 3D view is offered only when the lesson points at something on the aircraft
      const own = !t.figs.length || t.explode || t.flight || t.scene || [t.parts, t.layers, t.components, t.overlays, t.controls].some((x) => x?.length);
      t.scenes = (v.scenes ?? (own ? ["a350"] : [])).map((x) => (x === "a350" ? { ac: "a350", own: true } : x));
      t.tabs = [
        ...t.scenes.map((sc, i) => ({ id: `3d${i || ""}`, kind: "3d", sc, label: sc.name ?? (t.explode ? T("Vue éclatée", "Exploded view") : sc.ac === "a350" || sc.ac === "c172" ? `${CRAFT[sc.ac]} ${T("en 3D", "in 3D")}` : CRAFT[sc.ac]) })),
        ...t.flows.map((f, i) => ({ id: `flux${i || ""}`, kind: "flow", flow: f, label: T("Écoulement animé", "Animated airflow") })),
        ...t.figs.map((f, i) => ({ id: `fig${i + 1}`, kind: "fig", fig: f, n: i + 1, label: f.t })),
      ];
      // the lesson opens on its most telling view: the aircraft when the subject is a part, a system or a
      // manoeuvre, the interactive figure otherwise
      const on3d = v.first || t.explode || t.flight || t.scene || !t.figs.length || s.id === "agk" || (t.overlays ?? []).some((o) => /^flow-|vortex/.test(o));
      t.open = on3d ? t.tabs[0] : t.tabs.find((x) => x.kind === "fig");
      s.topics.push(t);
      topics.push(t);
    }
}
export const NFIG = topics.reduce((n, t) => n + t.figs.length + t.flows.length, 0);
