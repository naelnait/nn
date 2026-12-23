"""Photos de profil des véhicules, détourées, en noir et blanc.

Source : Wikimedia Commons (photos réelles sous licence libre : domaine public, CC0, CC BY, CC BY-SA).
Chaque image publiée est une adaptation (détourage, noir et blanc, recadrage) : elle garde la licence
de l'original et son auteur est crédité dans src/data/car_credits.json (affiché dans « Crédits photos »).

Étape 1, candidates : python3 scripts/car_images.py candidates <dossier de travail>
  -> <dossier>/candidates.json + vignettes <dossier>/thumbs/<slug>_<n>.jpg pour la relecture humaine.
Étape 2, production : python3 scripts/car_images.py build <dossier de travail> scripts/car_images_choice.json
  -> src/assets/cars/<slug>.webp + src/data/car_credits.json + src/data/car_images.json
  Le fichier de choix associe chaque slug à {"file": "File:....jpg", "flip": true|false}.
"""
import html
import io
import json
import os
import re
import sys
import time
import urllib.parse
import urllib.request

API = 'https://commons.wikimedia.org/w/api.php'
UA = 'DetailingCatalogBuild/1.0 (one-off image lookup; low volume)'
ROOT = os.path.join(os.path.dirname(__file__), '..')
OK_LICENSES = re.compile(r'^(CC0|Public domain|PD|CC BY(-SA)? [0-9.]+|CC BY(-SA)?)', re.I)

# slug -> (marque du catalogue, modèle du catalogue, recherche Commons)
# Les catégories (citadine, suv, utilitaire, moto) servent d'image de secours.
MODELS = {
    'cat-citadine': (None, 'citadine', 'Renault Clio V side'),
    'cat-suv': (None, 'suv', 'Peugeot 3008 2016 side'),
    'cat-utilitaire': (None, 'utilitaire', 'Renault Trafic III side'),
    'cat-moto': (None, 'moto', 'Yamaha MT-07 side'),
    'renault-clio': ('RENAULT', 'CLIO', 'Renault Clio side'),
    'renault-megane': ('RENAULT', 'MEGANE', 'Renault Megane side'),
    'renault-captur': ('RENAULT', 'CAPTUR', 'Renault Captur side'),
    'renault-twingo': ('RENAULT', 'TWINGO', 'Renault Twingo side'),
    'renault-scenic': ('RENAULT', 'SCENIC', 'Renault Scenic side'),
    'renault-kangoo': ('RENAULT', 'KANGOO', 'Renault Kangoo side'),
    'renault-trafic': ('RENAULT', 'TRAFIC', 'Renault Trafic side'),
    'renault-master': ('RENAULT', 'MASTER', 'Renault Master side'),
    'renault-kadjar': ('RENAULT', 'KADJAR', 'Renault Kadjar side'),
    'renault-austral': ('RENAULT', 'AUSTRAL', 'Renault Austral side'),
    'renault-arkana': ('RENAULT', 'ARKANA', 'Renault Arkana side'),
    'renault-zoe': ('RENAULT', 'ZOE', 'Renault Zoe side'),
    'renault-espace': ('RENAULT', 'ESPACE', 'Renault Espace side'),
    'renault-laguna': ('RENAULT', 'LAGUNA', 'Renault Laguna side'),
    'renault-5': ('RENAULT', '5 E-TECH', 'Renault 5 E-Tech side'),
    'peugeot-208': ('PEUGEOT', '208', 'Peugeot 208 side'),
    'peugeot-2008': ('PEUGEOT', '2008', 'Peugeot 2008 side'),
    'peugeot-308': ('PEUGEOT', '308', 'Peugeot 308 side'),
    'peugeot-3008': ('PEUGEOT', '3008', 'Peugeot 3008 side'),
    'peugeot-5008': ('PEUGEOT', '5008', 'Peugeot 5008 side'),
    'peugeot-508': ('PEUGEOT', '508', 'Peugeot 508 side'),
    'peugeot-206': ('PEUGEOT', '206', 'Peugeot 206 side'),
    'peugeot-207': ('PEUGEOT', '207', 'Peugeot 207 side'),
    'peugeot-307': ('PEUGEOT', '307', 'Peugeot 307 side'),
    'peugeot-108': ('PEUGEOT', '108', 'Peugeot 108 side'),
    'peugeot-107': ('PEUGEOT', '107', 'Peugeot 107 side'),
    'peugeot-partner': ('PEUGEOT', 'PARTNER', 'Peugeot Partner side'),
    'peugeot-expert': ('PEUGEOT', 'EXPERT', 'Peugeot Expert side'),
    'peugeot-boxer': ('PEUGEOT', 'BOXER', 'Peugeot Boxer side'),
    'peugeot-rifter': ('PEUGEOT', 'RIFTER', 'Peugeot Rifter side'),
    'citroen-c3': ('CITROEN', 'C3', 'Citroen C3 side'),
    'citroen-c4': ('CITROEN', 'C4', 'Citroen C4 side'),
    'citroen-c3-aircross': ('CITROEN', 'C3 AIRCROSS', 'Citroen C3 Aircross side'),
    'citroen-c5-aircross': ('CITROEN', 'C5 AIRCROSS', 'Citroen C5 Aircross side'),
    'citroen-berlingo': ('CITROEN', 'BERLINGO', 'Citroen Berlingo side'),
    'citroen-c1': ('CITROEN', 'C1', 'Citroen C1 side'),
    'citroen-jumpy': ('CITROEN', 'JUMPY', 'Citroen Jumpy side'),
    'citroen-jumper': ('CITROEN', 'JUMPER', 'Citroen Jumper side'),
    'citroen-c4-picasso': ('CITROEN', 'C4 PICASSO', 'Citroen C4 Picasso side'),
    'citroen-xsara-picasso': ('CITROEN', 'XSARA PICASSO', 'Citroen Xsara Picasso side'),
    'dacia-sandero': ('DACIA', 'SANDERO', 'Dacia Sandero side'),
    'dacia-duster': ('DACIA', 'DUSTER', 'Dacia Duster side'),
    'dacia-logan': ('DACIA', 'LOGAN', 'Dacia Logan side'),
    'dacia-jogger': ('DACIA', 'JOGGER', 'Dacia Jogger side'),
    'dacia-spring': ('DACIA', 'SPRING', 'Dacia Spring side'),
    'vw-golf': ('VOLKSWAGEN', 'GOLF', 'Volkswagen Golf side'),
    'vw-polo': ('VOLKSWAGEN', 'POLO', 'Volkswagen Polo side'),
    'vw-t-roc': ('VOLKSWAGEN', 'T-ROC', 'Volkswagen T-Roc side'),
    'vw-tiguan': ('VOLKSWAGEN', 'TIGUAN', 'Volkswagen Tiguan side'),
    'vw-passat': ('VOLKSWAGEN', 'PASSAT', 'Volkswagen Passat side'),
    'vw-touran': ('VOLKSWAGEN', 'TOURAN', 'Volkswagen Touran side'),
    'vw-t-cross': ('VOLKSWAGEN', 'T-CROSS', 'Volkswagen T-Cross side'),
    'vw-transporter': ('VOLKSWAGEN', 'TRANSPORTER', 'Volkswagen Transporter side'),
    'vw-id3': ('VOLKSWAGEN', 'ID.3', 'Volkswagen ID.3 side'),
    'vw-up': ('VOLKSWAGEN', 'UP!', 'Volkswagen up! side'),
    'toyota-yaris': ('TOYOTA', 'YARIS', 'Toyota Yaris side'),
    'toyota-yaris-cross': ('TOYOTA', 'YARIS CROSS', 'Toyota Yaris Cross side'),
    'toyota-c-hr': ('TOYOTA', 'C-HR', 'Toyota C-HR side'),
    'toyota-rav4': ('TOYOTA', 'RAV4', 'Toyota RAV4 side'),
    'toyota-corolla': ('TOYOTA', 'COROLLA', 'Toyota Corolla side'),
    'toyota-aygo': ('TOYOTA', 'AYGO', 'Toyota Aygo side'),
    'ds-3': ('DS', 'DS 3', 'DS 3 Crossback side'),
    'ds-7': ('DS', 'DS 7', 'DS 7 Crossback side'),
    'ford-fiesta': ('FORD', 'FIESTA', 'Ford Fiesta side'),
    'ford-focus': ('FORD', 'FOCUS', 'Ford Focus side'),
    'ford-kuga': ('FORD', 'KUGA', 'Ford Kuga side'),
    'ford-puma': ('FORD', 'PUMA', 'Ford Puma side'),
    'ford-transit': ('FORD', 'TRANSIT', 'Ford Transit side'),
    'ford-transit-custom': ('FORD', 'TRANSIT CUSTOM', 'Ford Transit Custom side'),
    'opel-corsa': ('OPEL', 'CORSA', 'Opel Corsa side'),
    'opel-astra': ('OPEL', 'ASTRA', 'Opel Astra side'),
    'opel-mokka': ('OPEL', 'MOKKA', 'Opel Mokka side'),
    'opel-grandland': ('OPEL', 'GRANDLAND', 'Opel Grandland side'),
    'opel-vivaro': ('OPEL', 'VIVARO', 'Opel Vivaro side'),
    'fiat-500': ('FIAT', '500', 'Fiat 500 side'),
    'fiat-panda': ('FIAT', 'PANDA', 'Fiat Panda side'),
    'fiat-ducato': ('FIAT', 'DUCATO', 'Fiat Ducato side'),
    'fiat-tipo': ('FIAT', 'TIPO', 'Fiat Tipo side'),
    'bmw-serie-1': ('BMW', 'SERIE 1', 'BMW 1 Series side'),
    'bmw-serie-3': ('BMW', 'SERIE 3', 'BMW 3 Series G20 side'),
    'bmw-serie-5': ('BMW', 'SERIE 5', 'BMW 5 Series side'),
    'bmw-x1': ('BMW', 'X1', 'BMW X1 side'),
    'bmw-x3': ('BMW', 'X3', 'BMW X3 side'),
    'bmw-x5': ('BMW', 'X5', 'BMW X5 side'),
    'mercedes-classe-a': ('MERCEDES', 'CLASSE A', 'Mercedes-Benz A-Class side'),
    'mercedes-classe-c': ('MERCEDES', 'CLASSE C', 'Mercedes-Benz C-Class side'),
    'mercedes-classe-e': ('MERCEDES', 'CLASSE E', 'Mercedes-Benz E-Class side'),
    'mercedes-gla': ('MERCEDES', 'GLA', 'Mercedes-Benz GLA side'),
    'mercedes-glc': ('MERCEDES', 'GLC', 'Mercedes-Benz GLC side'),
    'mercedes-sprinter': ('MERCEDES', 'SPRINTER', 'Mercedes-Benz Sprinter side'),
    'mercedes-vito': ('MERCEDES', 'VITO', 'Mercedes-Benz Vito side'),
    'audi-a1': ('AUDI', 'A1', 'Audi A1 side'),
    'audi-a3': ('AUDI', 'A3', 'Audi A3 side'),
    'audi-a4': ('AUDI', 'A4', 'Audi A4 side'),
    'audi-a6': ('AUDI', 'A6', 'Audi A6 side'),
    'audi-q3': ('AUDI', 'Q3', 'Audi Q3 side'),
    'audi-q5': ('AUDI', 'Q5', 'Audi Q5 side'),
    'tesla-model-3': ('TESLA', 'MODEL 3', 'Tesla Model 3 side'),
    'tesla-model-y': ('TESLA', 'MODEL Y', 'Tesla Model Y side'),
    'hyundai-tucson': ('HYUNDAI', 'TUCSON', 'Hyundai Tucson side'),
    'hyundai-kona': ('HYUNDAI', 'KONA', 'Hyundai Kona side'),
    'hyundai-i10': ('HYUNDAI', 'I10', 'Hyundai i10 side'),
    'hyundai-i20': ('HYUNDAI', 'I20', 'Hyundai i20 side'),
    'kia-sportage': ('KIA', 'SPORTAGE', 'Kia Sportage side'),
    'kia-niro': ('KIA', 'NIRO', 'Kia Niro side'),
    'kia-picanto': ('KIA', 'PICANTO', 'Kia Picanto side'),
    'kia-ceed': ('KIA', 'CEED', 'Kia Ceed side'),
    'nissan-qashqai': ('NISSAN', 'QASHQAI', 'Nissan Qashqai side'),
    'nissan-juke': ('NISSAN', 'JUKE', 'Nissan Juke side'),
    'nissan-micra': ('NISSAN', 'MICRA', 'Nissan Micra side'),
    'skoda-octavia': ('SKODA', 'OCTAVIA', 'Skoda Octavia side'),
    'skoda-fabia': ('SKODA', 'FABIA', 'Skoda Fabia side'),
    'skoda-kodiaq': ('SKODA', 'KODIAQ', 'Skoda Kodiaq side'),
    'seat-ibiza': ('SEAT', 'IBIZA', 'SEAT Ibiza side'),
    'seat-leon': ('SEAT', 'LEON', 'SEAT Leon side'),
    'seat-arona': ('SEAT', 'ARONA', 'SEAT Arona side'),
    'cupra-formentor': ('CUPRA', 'FORMENTOR', 'Cupra Formentor side'),
    'mg-4': ('MG', 'MG4', 'MG4 Electric side'),
    'mg-zs': ('MG', 'ZS', 'MG ZS side'),
    'byd-atto-3': ('BYD', 'ATTO 3', 'BYD Atto 3 side'),
    'mini-mini': ('MINI', 'MINI', 'Mini Hatch side'),
    'suzuki-swift': ('SUZUKI', 'SWIFT', 'Suzuki Swift side'),
    'volvo-xc40': ('VOLVO', 'XC40', 'Volvo XC40 side'),
    'volvo-xc60': ('VOLVO', 'XC60', 'Volvo XC60 side'),
    'land-rover-evoque': ('LAND ROVER', 'RANGE ROVER EVOQUE', 'Range Rover Evoque side'),
    'jeep-renegade': ('JEEP', 'RENEGADE', 'Jeep Renegade side'),
    'porsche-911': ('PORSCHE', '911', 'Porsche 911 side'),
    'porsche-cayenne': ('PORSCHE', 'CAYENNE', 'Porsche Cayenne side'),
}


def api(params):
    params = {**params, 'format': 'json'}
    url = API + '?' + urllib.parse.urlencode(params)
    for attempt in range(8):
        req = urllib.request.Request(url, headers={'User-Agent': UA})
        try:
            with urllib.request.urlopen(req, timeout=40) as r:
                time.sleep(2.5)
                return json.load(r)
        except (urllib.error.URLError, TimeoutError, json.JSONDecodeError) as e:
            if isinstance(e, urllib.error.HTTPError) and e.code != 429:
                raise
            wait = int((getattr(e, 'headers', None) or {}).get('retry-after') or 30) + 5
            print(f'  429, attente {wait} s', file=sys.stderr, flush=True)
            time.sleep(wait)
    raise RuntimeError('Commons injoignable (limite de requêtes)')


def fetch(url):
    for attempt in range(8):
        req = urllib.request.Request(url, headers={'User-Agent': UA})
        try:
            with urllib.request.urlopen(req, timeout=60) as r:
                data = r.read()
                time.sleep(2)
                return data
        except urllib.error.HTTPError as e:
            if e.code != 429:
                raise
            time.sleep(int(e.headers.get('retry-after') or 30) + 5)
        except (urllib.error.URLError, TimeoutError):
            time.sleep(10)
    raise RuntimeError('téléchargement impossible')


def clean(s):
    return html.unescape(re.sub(r'<[^>]+>', '', s or '')).strip()


def info(titles, width):
    data = api({'action': 'query', 'prop': 'imageinfo', 'titles': '|'.join(titles),
                'iiprop': 'url|size|extmetadata', 'iiurlwidth': width})
    out = {}
    for p in data.get('query', {}).get('pages', {}).values():
        ii = (p.get('imageinfo') or [None])[0]
        if not ii:
            continue
        meta = ii.get('extmetadata', {})
        lic = clean(meta.get('LicenseShortName', {}).get('value'))
        out[p['title']] = {
            'thumb': ii.get('thumburl'), 'width': ii.get('width'), 'height': ii.get('height'),
            'license': lic, 'license_url': clean(meta.get('LicenseUrl', {}).get('value')),
            'author': clean(meta.get('Artist', {}).get('value'))[:120],
            'page': ii.get('descriptionurl'),
        }
    return out


def candidates(work):
    """Une seule requête par modèle (recherche + licences), puis téléchargement des vignettes."""
    os.makedirs(os.path.join(work, 'thumbs'), exist_ok=True)
    path = os.path.join(work, 'candidates.json')
    result = json.load(open(path)) if os.path.exists(path) else {}
    for slug, (_, _, query) in MODELS.items():
        if slug in result and result[slug]:
            continue
        data = api({'action': 'query', 'generator': 'search', 'gsrnamespace': 6, 'gsrlimit': 20,
                    'gsrsearch': query, 'prop': 'imageinfo', 'iiprop': 'url|size|extmetadata', 'iiurlwidth': 480})
        pages = sorted(data.get('query', {}).get('pages', {}).values(), key=lambda p: p.get('index', 99))
        keep = []
        for p in pages:
            t = p['title']
            ii = (p.get('imageinfo') or [None])[0]
            if not ii or re.search(r'interior|engine|badge|logo|wheel|detail|dashboard|cockpit|rear|heck|motor|innen', t, re.I):
                continue
            meta = ii.get('extmetadata', {})
            lic = clean(meta.get('LicenseShortName', {}).get('value'))
            w, h = ii.get('width', 0), ii.get('height', 1)
            if not OK_LICENSES.match(lic) or w < 1000 or w < h * 1.3 or not ii.get('thumburl'):
                continue
            keep.append({'file': t, 'thumb': ii['thumburl'], 'width': w, 'height': h, 'license': lic,
                         'license_url': clean(meta.get('LicenseUrl', {}).get('value')),
                         'author': clean(meta.get('Artist', {}).get('value'))[:120], 'page': ii.get('descriptionurl'),
                         'side': bool(re.search(r'side|profile|seitenansicht|lateral|profil', t, re.I))})
        keep.sort(key=lambda c: 0 if c['side'] else 1)
        keep = keep[:5]
        for i, c in enumerate(keep):
            open(os.path.join(work, 'thumbs', f'{slug}_{i}.jpg'), 'wb').write(fetch(c['thumb']))
        result[slug] = keep
        print(f'{slug}: {len(keep)} candidate(s)', file=sys.stderr, flush=True)
        json.dump(result, open(path, 'w'), ensure_ascii=False, indent=1)


def build(work, choice_path):
    from PIL import Image, ImageOps, ImageEnhance
    from rembg import new_session, remove

    session = new_session('isnet-general-use')
    choice = json.load(open(choice_path))
    outdir = os.path.join(ROOT, 'src', 'assets', 'cars')
    os.makedirs(outdir, exist_ok=True)
    credits = {}
    index = {}
    for slug, c in choice.items():
        meta = info([c['file']], 1600)[c['file']]
        raw = Image.open(io.BytesIO(fetch(meta['thumb']))).convert('RGB')
        cut = remove(raw, session=session, post_process_mask=True)
        alpha = cut.getchannel('A')
        gray = ImageEnhance.Contrast(ImageOps.grayscale(cut.convert('RGB'))).enhance(1.12)
        img = Image.merge('LA', (gray, alpha))
        img = img.crop(alpha.getbbox())
        if c.get('flip'):
            img = ImageOps.mirror(img)
        img.thumbnail((900, 450))
        img.convert('RGBA').save(os.path.join(outdir, f'{slug}.webp'), 'WEBP', quality=80, method=6)
        brand, model, _ = MODELS[slug]
        index[slug] = {'brand': brand, 'model': model}
        credits[slug] = {'source': meta['page'], 'author': meta['author'], 'license': meta['license'],
                         'license_url': meta['license_url'], 'changes': 'détourage, noir et blanc, recadrage'}
        print(f'{slug}: ok', file=sys.stderr)
    json.dump(credits, open(os.path.join(ROOT, 'src', 'data', 'car_credits.json'), 'w'), ensure_ascii=False, indent=1)
    json.dump(index, open(os.path.join(ROOT, 'src', 'data', 'car_images.json'), 'w'), ensure_ascii=False, indent=1)


if __name__ == '__main__':
    mode, work = sys.argv[1], sys.argv[2]
    if mode == 'candidates':
        candidates(work)
    else:
        build(work, sys.argv[3])
