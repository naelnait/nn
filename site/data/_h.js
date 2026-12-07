import { t as tx } from "../js/i18n.js";
export const box = (t, html, cls = "") => `<div class="box ${cls}"><span class="t">${t}</span>${html}</div>`;
export const exam = (html) => box(tx("À retenir pour l'examen", "Key points for the exam"), html, "exam");
export const a350 = (html) => box(tx("Sur l'A350-900", "On the A350-900"), html, "a350");
export const f = (s) => `<div class="formula">${s}</div>`;
// Self-check question: the answer opens on click.
export const q = (question, answer) => `<details class="q"><summary>${question}</summary><p>${answer}</p></details>`;
// Group of self-check questions under a heading.
export const quiz = (...items) => `<h2>${tx("Questions de contrôle", "Review questions")}</h2>${items.join("")}`;
// Animated airflow figure (see js/flow.js), mounted when the topic is shown.
export const flow = (id) => `<div class="flow" data-flow="${id}"></div>`;
