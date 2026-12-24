import { LANG } from "../js/i18n.js";
import droit from "./droit.js";
import agk from "./agk.js";
import instruments from "./instruments.js";
import masse from "./masse.js";
import perf from "./perf.js";
import prep from "./prep.js";
import fh from "./fh.js";
import meteo from "./meteo.js";
import navgen from "./navgen.js";
import radionav from "./radionav.js";
import ops from "./ops.js";
import pof from "./pof.js";
import com from "./com.js";
import droitEn from "./en/droit.js";
import agkEn from "./en/agk.js";
import instrumentsEn from "./en/instruments.js";
import masseEn from "./en/masse.js";
import perfEn from "./en/perf.js";
import prepEn from "./en/prep.js";
import fhEn from "./en/fh.js";
import meteoEn from "./en/meteo.js";
import navgenEn from "./en/navgen.js";
import radionavEn from "./en/radionav.js";
import opsEn from "./en/ops.js";
import pofEn from "./en/pof.js";
import comEn from "./en/com.js";

// English copies share ids, components, layers and views with the French files; only text differs.
export const SUBJECTS = LANG === "fr"
  ? [droit, agk, instruments, masse, perf, prep, fh, meteo, navgen, radionav, ops, pof, com]
  : [droitEn, agkEn, instrumentsEn, masseEn, perfEn, prepEn, fhEn, meteoEn, navgenEn, radionavEn, opsEn, pofEn, comEn];

// Additions from the manuals: placed before the closing boxes and review questions of the lesson, with their references.
import { MANUALS, VOLUMES } from "./manuals.js";
const EN = LANG === "en" ? 1 : 0;
const QUIZ = EN ? "<h2>Review questions</h2>" : "<h2>Questions de contrôle</h2>";
for (const s of SUBJECTS) for (const c of s.chapters) for (const t of c.topics) {
  const m = MANUALS[`${s.id}/${c.id}/${t.id}`];
  if (!m) continue;
  let [, body, quiz] = t.html.includes(QUIZ) ? t.html.match(new RegExp(`^([\\s\\S]*)(${QUIZ}[\\s\\S]*)$`)) : [0, t.html, ""];
  const box = body.lastIndexOf('<div class="box exam">');
  if (m.exam && box >= 0) {
    const ul = body.indexOf("</ul>", box);
    if (ul > 0) body = body.slice(0, ul) + m.exam.map((e) => `<li>${e[EN]}</li>`).join("") + body.slice(ul);
  }
  const at = body.search(/<div class="box (a350|exam)">/);
  if (m.more) body = at < 0 ? body + m.more[EN] : body.slice(0, at) + m.more[EN] + body.slice(at);
  if (m.quiz) quiz = (quiz || QUIZ) + m.quiz.map((q) => `<details class="q"><summary>${q[EN * 2]}</summary><p>${q[EN * 2 + 1]}</p></details>`).join("");
  t.html = body + quiz + `<p class="ref">${EN ? "To go further in your documents: " : "Pour aller plus loin dans tes documents : "}${m.ref.map(([v, p]) => `${VOLUMES[v][EN]}, p. ${EN ? p.replace(" et ", " and ") : p}`).join(EN ? "; " : " ; ")} ${EN ? "(PDF pages)" : "(pages du PDF)"}.</p>`;
}
