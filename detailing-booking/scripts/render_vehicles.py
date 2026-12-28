"""Rendu studio des quatre véhicules 3D génériques (une vue par angle, fond transparent).

Usage : python3 render_vehicles.py <dossier des .glb> <dossier de sortie> <catégorie> [images] [largeur] [échantillons]
Dépendance : bpy (Blender en module Python). Sources et licences : src/data/vehicles3d.json.
"""
import math, sys
import bpy
from mathutils import Matrix, Vector

SRC, OUT, CAT = sys.argv[1:4]
FRAMES = int(sys.argv[4]) if len(sys.argv) > 4 else 48
WIDTH = int(sys.argv[5]) if len(sys.argv) > 5 else 800
SAMPLES = int(sys.argv[6]) if len(sys.argv) > 6 else 64
# fichier, rotation pour orienter l'avant vers +X, longueur réelle en mètres
CARS = {'citadine': ('ace', 180, 4.0), 'suv': ('urban', 180, 4.4), 'utilitaire': ('ducato', 90, 5.4), 'moto': ('bike3', -90, 2.1)}
name, turn, length = CARS[CAT]
PAINT = (.16, .17, .175, 1) if 'gris' in sys.argv else (.006, .036, .023, 1)  # vert sapin du site

bpy.ops.wm.read_factory_settings(use_empty=True)
bpy.ops.import_scene.gltf(filepath=f'{SRC}/{name}.glb')
scene = bpy.context.scene
meshes = [o for o in bpy.data.objects if o.type == 'MESH']
for o in meshes:  # à plat, sans hiérarchie
    m = o.matrix_world.copy(); o.parent = None; o.data = o.data.copy(); o.data.transform(m); o.matrix_world = Matrix()
    if m.determinant() < 0: o.data.flip_normals()

def bounds():
    p = [Vector(c) for o in meshes for c in o.bound_box]
    return Vector([min(q[i] for q in p) for i in range(3)]), Vector([max(q[i] for q in p) for i in range(3)])

for o in meshes: o.data.transform(Matrix.Rotation(math.radians(turn), 4, 'Z'))
bpy.context.view_layer.update()
lo, hi = bounds()
k = length / (hi.x - lo.x)
fit = Matrix.Scale(k, 4) @ Matrix.Translation(-Vector(((lo.x + hi.x) / 2, (lo.y + hi.y) / 2, lo.z)))
for o in meshes: o.data.transform(fit)
bpy.context.view_layer.update()
lo, hi = bounds()

if CAT == 'utilitaire':  # retire l'écusson de la marque, à l'avant et à l'arrière
    import bmesh
    for o in meshes:
        if 'exterior' not in o.name: continue
        bm = bmesh.new(); bm.from_mesh(o.data); seen = set(); kill = []
        for v in bm.verts:
            if v in seen: continue
            part, todo = [], [v]; seen.add(v)
            while todo:
                a = todo.pop(); part.append(a)
                for e in a.link_edges:
                    b = e.other_vert(a)
                    if b not in seen: seen.add(b); todo.append(b)
            a = [min(p.co[i] for p in part) for i in range(3)]; b = [max(p.co[i] for p in part) for i in range(3)]
            size = max(b[1] - a[1], b[2] - a[2])
            if '-v' in sys.argv and (a[0] > 2 or b[0] < -2.4) and abs(a[1] + b[1]) < .3 and size < .5: print('pièce', o.name, len(part), [round(x, 2) for x in a + b])
            rond = size < .22 and b[0] < -2.4 and abs((a[1] + b[1]) / 2 - .45) < .1 and abs((a[2] + b[2]) / 2 - 1.32) < .1  # porte arrière
            if rond or size < .3 and abs(a[1] + b[1]) < .1 and (a[0] > 2 or b[0] < -2.4) and .8 < (a[2] + b[2]) / 2 < 1.6:
                print('écusson retiré', o.name, [round(x, 2) for x in a + b]); kill += part
        bmesh.ops.delete(bm, geom=kill, context='VERTS'); bm.to_mesh(o.data); bm.free()

def mat(label, color, rough, metal=0., coat=0., tex=None, alpha=1.):
    m = bpy.data.materials.new(label); m.use_nodes = True
    b = m.node_tree.nodes['Principled BSDF']
    b.inputs['Base Color'].default_value = color; b.inputs['Roughness'].default_value = rough
    b.inputs['Metallic'].default_value = metal; b.inputs['Coat Weight'].default_value = coat; b.inputs['Coat Roughness'].default_value = .03
    b.inputs['Alpha'].default_value = alpha
    if tex:
        nt = m.node_tree; t = nt.nodes.new('ShaderNodeTexImage'); t.image = tex
        mix = nt.nodes.new('ShaderNodeMix'); mix.data_type = 'RGBA'; mix.blend_type = 'MULTIPLY'; mix.inputs[0].default_value = 1
        mix.inputs[7].default_value = color
        nt.links.new(t.outputs[0], mix.inputs[6]); nt.links.new(mix.outputs[2], b.inputs['Base Color'])
    return m

def texture(m):
    if not (m and m.node_tree): return None
    b = next((n for n in m.node_tree.nodes if n.type == 'BSDF_PRINCIPLED'), None)
    todo = [l.from_node for l in b.inputs['Base Color'].links] if b else []
    while todo:
        n = todo.pop()
        if n.type == 'TEX_IMAGE': return n.image
        todo += [l.from_node for i in n.inputs for l in i.links]

paint = mat('Peinture', PAINT, .32, .55, 1)
glass = mat('Vitre', (.006, .008, .009, 1), .16)
glass.node_tree.nodes['Principled BSDF'].inputs['Specular IOR Level'].default_value = .22
lens = mat('Optique', (.9, .92, .95, 1), .02, 0, 1, alpha=.12)
for o in meshes:
    for i, m in enumerate(o.data.materials):
        n, t = m.name, texture(m)
        if n in ('dust_body', 'varnish', 'Paint'): o.data.materials[i] = paint
        elif n == 'MODERNHATCH_body':
            o.data.materials[i] = mat('Roue', (.3, .31, .32, 1), .3, .3, .2, t) if 'wheel' in o.name else mat('Carrosserie', PAINT, .32, .45, 1, t)
        elif n in ('GLASS', 'dust_glass', 'glass'):
            o.data.materials[i] = lens if 'light' in o.name else glass
        elif n in ('dust_bottom', 'dust_void') and t: o.data.materials[i] = mat(n, (.26, .27, .28, 1), .35, .4, .1, t)
        elif n in ('brakelights_red', 'Red_Plastic_Shiny'): o.data.materials[i] = mat(n, (.22, .008, .008, 1), .2, 0, 1)
        elif n == 'metal.001': o.data.materials[i] = mat(n, (.2, .205, .21, 1), .35, .5, 0, t)
        elif n in ('wheel_rubber', 'WX220_tier_1t'): o.data.materials[i] = mat(n, (.022, .022, .022, 1), .7, 0, 0, t)
        elif n in ('Forks', 'Anodized', 'Shock_Coil', 'Brass'): o.data.materials[i] = mat(n, (.25, .25, .26, 1), .3, 1)

# Studio : grande boîte à lumière au plafond, deux latérales, ambiance grise
def light(loc, size, power, target=(0, 0, .6)):
    d = bpy.data.lights.new('L', 'AREA'); d.shape = 'RECTANGLE'; d.size, d.size_y = size; d.energy = power
    o = bpy.data.objects.new('L', d); scene.collection.objects.link(o); o.location = loc
    o.rotation_euler = (Vector(target) - Vector(loc)).to_track_quat('-Z', 'Y').to_euler(); return o
rig = bpy.data.objects.new('Rig', None); scene.collection.objects.link(rig)
s = length / 4
for l in (light((0, 0, 4.2 * s), (5 * s, 2.2 * s), 380 * s * s), light((2.5 * s, -5.5 * s, 2.2 * s), (4 * s, 1.4 * s), 120 * s * s),
          light((-5.5 * s, -2.5 * s, 2 * s), (1.2 * s, 3 * s), 90 * s * s), light((5.5 * s, 3 * s, 2.4 * s), (1.2 * s, 3 * s), 110 * s * s)):
    l.parent = rig
    l.visible_glossy = l.location.z > 4 * s  # seul le plafond se reflète, sinon les vitres deviennent blanches
w = bpy.data.worlds.new('W'); scene.world = w; w.use_nodes = True
w.node_tree.nodes['Background'].inputs[0].default_value = (.55, .57, .58, 1); w.node_tree.nodes['Background'].inputs[1].default_value = .4
bpy.ops.mesh.primitive_plane_add(size=60); floor = bpy.context.object; floor.is_shadow_catcher = True

cam = bpy.data.objects.new('C', bpy.data.cameras.new('C')); scene.collection.objects.link(cam); scene.camera = cam
cam.data.lens = 85; cam.data.sensor_width = 36
r = scene.render; r.resolution_x = WIDTH; r.resolution_y = round(WIDTH * .56); r.film_transparent = True
r.image_settings.file_format = 'PNG'; r.image_settings.color_mode = 'RGBA'; r.use_persistent_data = True
scene.render.engine = 'CYCLES'; scene.cycles.samples = SAMPLES; scene.cycles.use_denoising = True; scene.cycles.max_bounces = 6
scene.view_settings.view_transform = 'AgX'; scene.view_settings.look = 'AgX - Medium High Contrast'; scene.view_settings.exposure = .35

# Cadre : le véhicule tient dans l'image sous tous les angles
span_x, span_y = hi.x - lo.x, hi.y - lo.y
wide = math.hypot(span_x, span_y) * .97; tall = hi.z + .12 * span_x
dist = max(wide, tall / .56 * 1.05) * 85 / 36 + span_x * .3
el = math.radians(9); centre = Vector((0, 0, hi.z * .47))
only = [int(x) for x in sys.argv[7].split(',')] if len(sys.argv) > 7 else range(FRAMES)
for f in only:  # image 0 : trois quarts avant, avant vers la droite
    a = math.radians(-58 + 360 * f / FRAMES)
    v = Vector((math.cos(a) * math.cos(el), math.sin(a) * math.cos(el), math.sin(el)))
    cam.location = centre + v * dist; cam.rotation_euler = (-v).to_track_quat('-Z', 'Y').to_euler()
    rig.rotation_euler = (0, 0, a + math.radians(58))  # l'éclairage suit la caméra
    r.filepath = f'{OUT}/{CAT}-{f:02d}.png'; bpy.ops.render.render(write_still=True)
