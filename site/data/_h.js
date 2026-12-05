export const box = (t, html, cls = "") => `<div class="box ${cls}"><span class="t">${t}</span>${html}</div>`;
export const exam = (html) => box("À retenir pour l'examen", html, "exam");
export const a350 = (html) => box("Sur l'A350-900", html, "a350");
export const f = (s) => `<div class="formula">${s}</div>`;
