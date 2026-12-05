// 010 — Droit aérien
import { exam, a350 } from "./_h.js";
export default {
  code: "010", id: "droit", name: "Droit aérien",
  chapters: [
    { id: "regles", title: "Règles de l'air (SERA)", topics: [
      { id: "feux", title: "Feux réglementaires des aéronefs", layers: ["feux"], view: "top",
        keywords: "SERA feux de navigation anticollision nuit priorité",
        html: `<p>Selon les règles de l'air (SERA.3215), de nuit, un aéronef en vol doit allumer ses <strong>feux anticollision</strong> et ses <strong>feux de navigation</strong> ; au sol, sur l'aire de mouvement, les feux de navigation et un feu indiquant que les moteurs tournent (beacon).</p>
<ul><li>Feu rouge à gauche, vert à droite (secteurs de 110°), blanc arrière (140°).</li><li>Un pilote qui voit le feu <strong>rouge</strong> d'un autre aéronef à sa droite, en route convergente, doit lui céder le passage (l'aéronef venant de droite est prioritaire).</li><li>Les feux peuvent être éteints si leur éclat gêne l'équipage (ex. strobes dans les nuages), sauf feux de navigation.</li></ul>
${exam(`<p>Convergence : priorité à droite ; face-à-face : chacun dégage vers sa droite ; dépassement : par la droite.</p>`)}` },
      { id: "transpondeur", title: "Transpondeur et codes réglementaires", components: ["xpdr-ant", "aess"], layers: ["sondes"], view: "below",
        keywords: "7500 7600 7700 2000 mode S squawk",
        html: `<ul><li><strong>7700</strong> : détresse. <strong>7600</strong> : panne radio. <strong>7500</strong> : intervention illicite.</li><li><strong>2000</strong> : entrée en espace contrôlé sans code attribué (selon règles locales) ; <strong>1000</strong> : utilisé en Europe pour l'identification Mode S.</li><li>Mode S : adresse unique de 24 bits par aéronef, données de sélection (cap, vitesse, niveau sélecté) et ADS-B.</li></ul>` },
    ] },
    { id: "navigabilite", title: "Navigabilité et immatriculation", topics: [
      { id: "certificats", title: "Certificat de type et de navigabilité", parts: ["fuselage", "wing-*"], view: "overview",
        keywords: "CS-25 certificat de type navigabilité ARC Part-21 Part-M",
        html: `<ul><li><strong>Certificat de type</strong> (TC) : délivré au constructeur quand le type satisfait aux spécifications de certification, <strong>CS-25</strong> pour les grands avions (EASA, Part-21).</li><li><strong>Certificat de navigabilité</strong> (CofA) : propre à chaque avion, conforme au type et en état de vol sûr ; validité conditionnée par un <strong>certificat d'examen de navigabilité</strong> (ARC) renouvelé.</li><li>Entretien : Part-M / Part-CAMO (gestion du maintien de navigabilité), Part-145 (organismes d'entretien), Part-66 (licences de mécanicien).</li></ul>
${a350(`<p>Certifié par l'EASA et la FAA en 2014 (CS-25).</p>`)}` },
      { id: "immatriculation", title: "Marques de nationalité et d'immatriculation", parts: ["fuselage", "fin"], view: "side",
        keywords: "OACI annexe 7 marques F- documents de bord",
        html: `<p>Annexe 7 OACI : chaque aéronef porte ses marques de <strong>nationalité</strong> (ex. F pour la France) et d'<strong>immatriculation</strong>, sur le fuselage ou la dérive et sous l'aile gauche, ainsi qu'une plaque d'identification ignifugée. Un aéronef n'est immatriculé que dans un seul État.</p>
<p>Documents à bord (vol international, annexe 6 / OPS) : certificat d'immatriculation, de navigabilité, licences de l'équipage, licence de station radio, carnet de route, documents de bruit, manifeste et déclaration générale selon les cas.</p>` },
    ] },
    { id: "conventions", title: "Conventions et organismes", topics: [
      { id: "chicago", title: "Convention de Chicago et libertés de l'air", view: "overview", parts: ["fuselage"],
        keywords: "OACI 1944 libertés de l'air cabotage annexes",
        html: `<p>La <strong>Convention de Chicago</strong> (1944) crée l'<strong>OACI</strong> et pose la souveraineté complète et exclusive de chaque État sur son espace aérien. Ses 19 annexes contiennent les normes et pratiques recommandées (SARPs) ; un État qui s'en écarte notifie une « différence ».</p>
<ul><li>1re liberté : survol. 2e : escale technique. 3e et 4e : transport depuis / vers l'État d'immatriculation. 5e : entre deux États tiers en prolongement. Cabotage (8e/9e) : à l'intérieur d'un État étranger.</li><li>Convention de Tokyo (1963) : infractions à bord, pouvoirs du commandant. La Haye (1970) : capture illicite. Montréal (1971) : actes illicites ; Montréal (1999) : responsabilité du transporteur.</li></ul>
${exam(`<p>Commandant de bord : autorité sur l'équipage et les passagers ; il peut débarquer une personne qui compromet la sécurité (Tokyo).</p>`)}` },
    ] },
  ],
};
