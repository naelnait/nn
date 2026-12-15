import json, os, sys, importlib.util
from PIL import Image, ImageOps
ROOT = '/home/user/nn/detailing-booking'
spec = importlib.util.spec_from_file_location('ci', f'{ROOT}/scripts/car_images.py'); ci = importlib.util.module_from_spec(spec); spec.loader.exec_module(ci)
cand = json.load(open('lot2/cand.json'))
# slug -> (fichier détouré, index de candidate, miroir pour orienter l'avant vers la droite)
KEEP = {
 'citroen-berlingo': ('cut2', 0, False), 'citroen-c3-aircross': ('cut2', 0, False), 'citroen-c4': ('cut2', 0, False),
 'ds-7': ('cut2', 0, False), 'opel-astra': ('cut2', 0, True), 'opel-mokka': ('cut2', 0, False),
 'peugeot-206': ('cut2', 0, True), 'peugeot-207': ('cut2', 0, False), 'peugeot-208': ('cut2', 0, False),
 'peugeot-308': ('cut2', 0, False), 'peugeot-508': ('cut2', 0, False), 'renault-clio': ('cut2', 0, True),
 'renault-espace': ('cut2', 0, False), 'renault-kadjar': ('cut2', 0, False), 'renault-laguna': ('cut2', 0, True),
 'renault-megane': ('cut2', 1, False), 'renault-twingo': ('cut2', 0, False),
 'vw-golf': ('cut2', 0, True), 'vw-id3': ('cut2', 0, True), 'vw-passat': ('cut2', 0, True),
 'vw-polo': ('cut2', 0, False), 'vw-touran': ('cut2', 0, True),
}
CATS = {'cat-citadine': ('peugeot-208', 'cut2', 0, False), 'cat-suv': ('ds-7', 'cut2', 0, False),
        'cat-utilitaire': ('citroen-jumper', 'cut', 0, True), 'cat-moto': ('cat-moto', 'cut', 0, True)}
out = f'{ROOT}/src/assets/cars'
os.makedirs(out, exist_ok=True)
for f in os.listdir(out):
    if f.endswith('.webp'): os.remove(os.path.join(out, f))
index, credits = {}, {}
def emit(slug, src_slug, folder, idx, flip, brand, model):
    im = Image.open(f'{folder}/{src_slug}__{idx}.png').convert('LA')
    if flip: im = ImageOps.mirror(im)
    im.thumbnail((900, 450))
    im.convert('RGBA').save(f'{out}/{slug}.webp', 'WEBP', quality=80, method=6)
    c = cand[src_slug][idx]
    index[slug] = {'brand': brand, 'model': model}
    credits[slug] = {'source': c['page'], 'author': c['author'], 'license': c['license'], 'license_url': c['license_url'],
                     'title': c['file'], 'changes': 'détourage, noir et blanc, recadrage' + (', miroir' if flip else '')}
for slug, (folder, idx, flip) in KEEP.items():
    brand, model, _ = ci.MODELS[slug]
    emit(slug, slug, folder, idx, flip, brand, model)
for slug, (src, folder, idx, flip) in CATS.items():
    emit(slug, src, folder, idx, flip, None, slug[4:])
json.dump(index, open(f'{ROOT}/src/data/car_images.json', 'w'), ensure_ascii=False, indent=1)
json.dump(credits, open(f'{ROOT}/src/data/car_credits.json', 'w'), ensure_ascii=False, indent=1)
tot = sum(os.path.getsize(os.path.join(out, f)) for f in os.listdir(out))
print(len(index), 'images,', round(tot / 1024), 'Ko au total')
missing = [k for k, v in credits.items() if not v['author'] or not v['license'] or not v['source']]
print('crédits incomplets :', missing)
