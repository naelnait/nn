// Checks the course data: French and English files share the same structure, and every
// view, layer, component and part reference exists. Run: node tools/check-content.mjs
import { readFileSync, readdirSync } from "node:fs";
import { fileURLToPath } from "node:url";
const site = fileURLToPath(new URL("../site/", import.meta.url));
Object.assign(globalThis, { location: { search: "" }, localStorage: { getItem: () => null }, document: { documentElement: {} } });
Object.defineProperty(globalThis, "navigator", { value: { language: "fr" }, configurable: true });

const views = new Set(["overview", "front", "cockpit", "wing", "wingRear", "engine", "tail", "gear", "below", "side", "top", "wake", "skin", "root"]);
const layers = new Set(["hydraulique", "carburant", "electrique", "pneumatique", "antigivrage", "incendie", "commandes", "train", "moteur", "oxygene", "feux", "sondes"]);
const overlays = new Set(["forces", "vortex", "flow-friction", "flow-form", "flow-interference", "flow-wave"]);
const scenes = new Set(["declared", "takeoff", "landing"]);
const comps = new Set([...readFileSync(site + "data/components.en.js", "utf8").matchAll(/"([a-z0-9-]+)": \[/g)].map((m) => m[1]));
const partRe = /^(fuselage|belly-fairing|cockpit|cabin-windows|doors|cargo-doors|apu|fin|rudder|nose-gear|(wing|slat|droop-nose|flap|flap-track|aileron|spoiler(-\d)?|ths|elevator|engine|fan|reverser|pylon|main-gear)-(\*|l|r))$/;

let errors = 0;
const err = (m) => { errors++; console.log("  ✗ " + m); };
const sig = (s) => JSON.stringify(s.chapters.map((c) => [c.id, c.topics.map((t) => [t.id, t.view, t.scene, t.parts, t.components, t.layers, t.overlays, t.anim, t.controls, t.loop, t.flight, t.explode])]));
let topics = 0;
for (const file of readdirSync(site + "data/en")) {
  if (file === "piston.js") continue; // a chapter of agk.js
  const fr = (await import(site + "data/" + file)).default;
  const en = (await import(site + "data/en/" + file)).default;
  if (sig(fr) !== sig(en)) err(`${file}: French and English structures differ`);
  for (const s of [fr, en]) for (const c of s.chapters) for (const t of c.topics) {
    const where = `${file} ${c.id}/${t.id}`;
    if (t.view && !views.has(t.view)) err(`${where}: view ${t.view}`);
    if (t.scene && !scenes.has(t.scene)) err(`${where}: scene ${t.scene}`);
    if (t.flight && !["turn", "controls", "pitch", "dutch", "engine"].includes(t.flight)) err(`${where}: flight ${t.flight}`);
    if (t.explode && t.explode !== "aircraft" && !layers.has(t.explode)) err(`${where}: explode ${t.explode}`);
    for (const l of t.layers ?? []) if (!layers.has(l.split(":")[0])) err(`${where}: layer ${l}`);
    for (const o of t.overlays ?? []) if (!overlays.has(o)) err(`${where}: overlay ${o}`);
    for (const id of t.components ?? []) if (!comps.has(id)) err(`${where}: component ${id}`);
    for (const p of t.parts ?? []) if (!partRe.test(p)) err(`${where}: part ${p}`);
    if (/\$\{|undefined/.test(t.html)) err(`${where}: unexpanded template text`);
    if (!t.title || !t.keywords) err(`${where}: title or keywords missing`);
  }
  const n = fr.chapters.reduce((a, c) => a + c.topics.length, 0);
  topics += n;
  console.log(`${file.padEnd(16)} ${String(n).padStart(3)} topics  FR ${String(JSON.stringify(fr).length).padStart(6)}  EN ${String(JSON.stringify(en).length).padStart(6)} chars`);
}

// views of the lessons: every key names a lesson, every other aircraft part has its card
const { SUBJECTS } = await import(site + "data/index.js");
const keys = new Set(SUBJECTS.flatMap((s) => s.chapters.flatMap((c) => c.topics.map((t) => `${s.id}/${c.id}/${t.id}`))));
const { VISUALS } = await import(site + "data/visuals.js");
const { PART_INFO } = await import(site + "data/parts.js");
const card = (id) => Object.keys(PART_INFO).some((k) => k === id || (k.endsWith("*") && id.startsWith(k.slice(0, -1))));
for (const [key, v] of Object.entries(VISUALS)) {
  if (!keys.has(key)) err(`visuals.js: no lesson ${key}`);
  for (const sc of v.scenes ?? []) for (const id of [...(sc.labels ?? []), ...(sc.parts ?? [])]) if (!card(id)) err(`visuals.js ${key}: part ${id} has no card`);
}
for (const file of readdirSync(site + "js/fig").filter((f) => f !== "kit.js" && f !== "aero.js")) {
  const figs = (await import(site + "js/fig/" + file)).default;
  for (const [key, list] of Object.entries(figs)) {
    if (!keys.has(key)) err(`${file}: no lesson ${key}`);
    for (const d of list) for (const part of ["t", "c"]) if (d[part] && (d[part].length !== 2 || d[part].some((x) => !x))) err(`${file} ${key}: ${part} needs French and English`);
  }
}
// additions from the manuals: known lesson, known volume, both languages present
const { MANUALS, VOLUMES } = await import(site + "data/manuals.js");
for (const [key, m] of Object.entries(MANUALS)) {
  if (!keys.has(key)) err(`manuals.js: no lesson ${key}`);
  if (!m.ref?.length || m.ref.some(([v, p]) => !VOLUMES[v] || !p)) err(`manuals.js ${key}: reference`);
  if (m.more && (m.more.length !== 2 || m.more.some((x) => !x || /undefined/.test(x)))) err(`manuals.js ${key}: more needs French and English`);
  if (m.more && ["<h2>", "<li>", "<tr>", "class=\"formula\""].some((x) => m.more[0].split(x).length !== m.more[1].split(x).length)) err(`manuals.js ${key}: French and English differ in structure`);
  for (const e of m.exam ?? []) if (e.length !== 2 || e.some((x) => !x)) err(`manuals.js ${key}: exam`);
  for (const q of m.quiz ?? []) if (q.length !== 4 || q.some((x) => !x)) err(`manuals.js ${key}: quiz`);
}
console.log(`${topics} topics, ${errors} error(s)`);
process.exit(errors ? 1 : 0);
