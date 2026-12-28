"""Prépare les photos du professionnel pour le site : recadrage, plaques et logos tiers floutés, sans métadonnées.
Usage : python3 scripts/work_photos.py <dossier des originaux> <dossier de travail> ; les originaux ne sont pas versionnés."""
import glob, sys
from pathlib import Path
from PIL import Image, ImageDraw, ImageFilter

SRC, TMP = Path(sys.argv[1]), Path(sys.argv[2])
OUT = Path(__file__).parent.parent / 'src/assets/work'

def blur(im, poly, radius):
    mask = Image.new('L', im.size)
    ImageDraw.Draw(mask).polygon(poly, fill=255)
    im.paste(im.filter(ImageFilter.GaussianBlur(radius)), mask=mask.filter(ImageFilter.GaussianBlur(3)))

def job(name, src, box, blurs=(), width=None):
    im = Image.open(src).convert('RGB')
    for poly, r in blurs:
        blur(im, poly, r)
    im = im.crop(box)
    if width and im.width > width:
        im = im.resize((width, round(im.height * width / im.width)), Image.LANCZOS)
    im.save(OUT / f'{name}.webp', quality=78, method=6)
    print(name, im.size, (OUT / f'{name}.webp').stat().st_size // 1024, 'Ko')

one = lambda p: glob.glob(str(SRC / f'{p}*'))[0]
job('mousse', one('8bcbf525'), (0, 590, 820, 1400), [([(0, 1135), (235, 1170), (235, 1240), (0, 1205)], 16)])
job('jante-avant', one('8c51e0bb'), (100, 330, 878, 1300), width=600)
job('jante-apres', one('ba2236f0'), (100, 500, 878, 1470), width=600)
job('montant', one('06aaf6ff'), (330, 400, 850, 1240), width=600)
job('brun', one('eb9d4f82'), (110, 430, 878, 1390), width=700)
job('polissage', TMP / 'polish.png', (40, 200, 480, 750), [([(118, 268), (185, 268), (185, 325), (118, 325)], 7)])
job('gt3', one('1f5a1b2d'), (0, 560, 878, 1330), [([(530, 665), (612, 665), (612, 765), (530, 765)], 14), ([(848, 1090), (878, 1090), (878, 1168), (848, 1168)], 14)])
