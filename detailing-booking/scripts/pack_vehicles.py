"""Assemble les rendus de render_vehicles.py : une planche de 48 vues et une vue fixe par véhicule, en WebP transparent.

Usage : python3 pack_vehicles.py <dossier des rendus> [catégorie...]
"""
import os, sys
import numpy as np
from PIL import Image

SRC = sys.argv[1]
OUT = os.path.join(os.path.dirname(__file__), '..', 'src', 'assets', 'vehicles')
CATS = sys.argv[2:] or ['citadine', 'suv', 'utilitaire', 'moto']
COLS, ROWS, RATIO = 8, 6, 1.84  # RATIO : aussi dans simple.css (.v3d) et Vehicle3D.tsx
W, H = 640, 348  # taille d'une vue sur la planche ; la vue fixe garde celle du rendu
os.makedirs(OUT, exist_ok=True)

for cat in CATS:
    frames = [np.asarray(Image.open(f'{SRC}/{cat}-{i:02d}.png').convert('RGBA')).astype(np.float32) for i in range(COLS * ROWS)]
    h, w = frames[0].shape[:2]
    solid = np.any([f[..., 3] > 250 for f in frames], axis=0)
    rows = np.where(solid.any(1))[0]; cols = np.where(solid.any(0))[0]
    height = round(w / RATIO); bottom = min(h, rows[-1] + round(w * .035)); top = max(0, bottom - height)
    print(cat, 'véhicule', cols[0], cols[-1], rows[0], rows[-1], 'fenêtre', top, top + height)
    assert rows[0] >= top, 'véhicule coupé en haut'
    # Ombre : on la resserre et on l'éteint avant le bord, sinon elle est coupée net
    x = np.minimum(np.arange(w), w - 1 - np.arange(w)) / (w * .13)
    y = np.clip((top + height - 1 - np.arange(h)) / (height * .07), 0, 1)
    edge = np.clip(x, 0, 1)[None, :] * y[:, None]
    edge = edge * edge * (3 - 2 * edge)
    sheet = Image.new('RGBA', (W * COLS, H * ROWS))
    for i, f in enumerate(frames):
        a = f[..., 3] / 255
        soft = np.clip((a - .06) / .94, 0, 1) ** 1.35 * edge
        t = np.clip((a - .9) / .1, 0, 1)
        f = f.copy(); f[..., 3] = (soft * (1 - t) + a * t) * 255
        im = Image.fromarray(f.round().astype(np.uint8)).crop((0, top, w, top + height))
        sheet.paste(im.resize((W, H), Image.LANCZOS), (i % COLS * W, i // COLS * H))
        if i == 0: im.save(f'{OUT}/{cat}.webp', quality=86, method=6)
    sheet.save(f'{OUT}/{cat}-360.webp', quality=74, method=6)
    print(cat, *(os.path.getsize(f'{OUT}/{cat}{s}.webp') // 1024 for s in ('', '-360')), 'Ko')
