#!/usr/bin/env python3
"""Build site/pages/hydraulique.en.html from the French page: same figure and code, English text."""
import re, pathlib
root = pathlib.Path(__file__).resolve().parent.parent / "site" / "pages"
src = (root / "hydraulique.html").read_text(encoding="utf-8")
art = (pathlib.Path(__file__).resolve().parent / "hyd-en-article.html").read_text(encoding="utf-8")

PAIRS = [
    ('<html lang="fr">', '<html lang="en">'),
    ("<title>AGK · Systèmes hydrauliques</title>", "<title>AGK · Hydraulic systems</title>"),
    ("Circuit hydraulique · banc d'essai", "Hydraulic circuit · test bench"),
    ("Levier : ← → · Pompe : P", "Lever: ← → · Pump: P"),
    ("0 psi · accu 0,00 L · vérin 0 %", "0 psi · accu 0.00 L · actuator 0 %"),
    ("Banc hydraulique. P met la pompe en marche ou à l'arrêt ; flèches gauche et droite : levier du distributeur ; flèche bas : neutre.",
     "Hydraulic bench. P starts or stops the pump; left and right arrows: selector valve lever; down arrow: neutral."),
    ('aria-label="Commandes du banc"', 'aria-label="Bench controls"'),
    ('</span>Pompe</button>', '</span>Pump</button>'),
    ('>Rentrer</button>', '>Retract</button>'),
    ('>Neutre</button>', '>Neutral</button>'),
    ('>Sortir</button>', '>Extend</button>'),
    ("Tige du vérin : la force F = P × S qui déplace la charge", "Actuator rod: the force F = P × S that moves the load"),
    ("Haute pression : pompe → filtre → clapet → bloc → vérin / accumulateur", "High pressure: pump → filter → check valve → manifold → actuator / accumulator"),
    ("Basse pression : aspiration et retour au réservoir", "Low pressure: suction and return to the reservoir"),
    ("Zone rouge du manomètre : au-delà de 3 000 psi (soupape tarée à 3 400)", "Gauge red zone: above 3,000 psi (relief valve set at 3,400)"),
    ("Circuit à pression constante de 3 000 psi (207 bar). La pompe à cylindrée variable remplit l'accumulateur jusqu'à 3 000 psi puis se met en débit nul ; le clapet anti-retour empêche le fluide de refluer quand elle s'arrête. Avec 1 000 psi d'azote de précharge dans 1 L, l'accumulateur stocke 0,67 L utile : pompe arrêtée, il fait encore manœuvrer le vérin, et la pression chute selon la loi de Boyle-Mariotte. Le voyant du réservoir baisse quand l'accumulateur se charge et quand la tige sort.",
     "Constant-pressure circuit at 3,000 psi (207 bar). The variable-displacement pump fills the accumulator up to 3,000 psi and then goes to zero flow; the check valve stops the fluid flowing back when the pump stops. With a 1,000 psi nitrogen precharge in 1 L, the accumulator stores 0.67 L of usable fluid: with the pump stopped it can still move the actuator, and the pressure falls according to Boyle's law. The reservoir sight glass drops as the accumulator charges and as the rod extends."),
    ('const fmt = (v, d) => v.toFixed(d).replace(".", ",");', 'const fmt = (v, d) => v.toFixed(d);'),
    ("L · vérin ${", "L · actuator ${"),
    ("Pompe en marche : la pression monte, l'accumulateur se charge.", "Pump running: pressure rises, the accumulator charges."),
    ("Levier sur SORTIR : le fluide pousse le piston côté fond.", "Lever at EXTEND: fluid pushes the piston on the full-bore side."),
    ("Neutre : le vérin est bloqué hydrauliquement.", "Neutral: the actuator is hydraulically locked."),
    ("RENTRER : le fluide arrive côté tige, la section est plus petite.", "RETRACT: fluid enters on the rod side, the area is smaller."),
    ("Pompe arrêtée : le clapet anti-retour garde la pression.", "Pump stopped: the check valve holds the pressure."),
    ("Sortie sur l'accumulateur seul : la pression chute (Boyle-Mariotte).", "Extension on the accumulator alone: pressure falls (Boyle's law)."),
    ("Rentrée : l'accumulateur se vide jusqu'à la précharge.", "Retraction: the accumulator empties down to the precharge."),
    ("Accumulateur vide : le manomètre d'azote lit la précharge, 1 000 psi.", "Accumulator empty: the nitrogen gauge reads the precharge, 1,000 psi."),
    ('"Pompe en marche."', '"Pump running."'),
    ("Pompe arrêtée : l'accumulateur seul alimente le circuit.", "Pump stopped: the accumulator alone supplies the circuit."),
    ("Distributeur au neutre : vérin verrouillé hydrauliquement.", "Selector valve at neutral: actuator hydraulically locked."),
    ("Distributeur sur SORTIR.", "Selector valve at EXTEND."),
    ("Distributeur sur RENTRER.", "Selector valve at RETRACT."),
]
out = src
for fr, en in PAIRS:
    n = out.count(fr)
    if n == 0:
        raise SystemExit(f"not found: {fr[:70]}")
    out = out.replace(fr, en)
a, b = out.index('<article class="agk"'), out.index("</article>") + len("</article>")
out = out[:a] + art.strip() + out[b:]
(root / "hydraulique.en.html").write_text(out, encoding="utf-8")
print("written", len(out))
