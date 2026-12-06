import { t as tx } from "../js/i18n.js";
export const box = (t, html, cls = "") => `<div class="box ${cls}"><span class="t">${t}</span>${html}</div>`;
export const exam = (html) => box(tx("À retenir pour l'examen", "Key points for the exam"), html, "exam");
export const a350 = (html) => box(tx("Sur l'A350-900", "On the A350-900"), html, "a350");
export const f = (s) => `<div class="formula">${s}</div>`;
