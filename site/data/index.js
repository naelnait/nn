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
