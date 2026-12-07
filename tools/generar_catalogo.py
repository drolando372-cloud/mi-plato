#!/usr/bin/env python3
"""Genera app/src/main/assets/foods.js a partir de datos/MiPlato_datos_nutricionales_v1.json.
Uso:  python3 tools/generar_catalogo.py
No modifica ningún valor nutricional: solo copia, mapea categorías/fuentes y agrupa medidas."""
import json, os, sys
sys.path.insert(0, os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), 'datos'))
import ampliacion_v2 as V2   # medidas y alimentos añadidos en la versión 2
AQUI = os.path.dirname(os.path.abspath(__file__))
RAIZ = os.path.dirname(AQUI)
d = json.load(open(os.path.join(RAIZ, 'datos', 'MiPlato_datos_nutricionales_v1.json'), encoding='utf-8'))
old = json.load(open(os.path.join(RAIZ, 'datos', 'grupos_v1.json'), encoding='utf-8'))  # grupos que ya tenían los 66 originales

CATS = [('Cereales, raíces y plátanos', 'cer'), ('Frutas y verduras', 'fv'), ('Lácteos', 'lac'),
        ('Carnes, huevos y leguminosas', 'pro'), ('Grasas', 'gra'), ('Azúcares y dulces', 'azu'),
        ('Bebidas', 'beb'), ('Suplementos', 'sup')]

def grupos(c):
    g = [k for n, k in CATS if n in c['categoria']]
    for x in old.get(c['id'], []):      # conserva el crédito de grupo que ya tenían
        if x not in g: g.append(x)
    return g

def fuente(f):
    l = f.lower()
    if l.startswith('tcac'): return 'T'
    if l.startswith('icbf'): return 'P'
    if l.startswith('usda'): return 'D'
    if 'receta' in l: return 'E'
    return 'R'

def fam(m):
    for k, v in (('recipiente', 'rec'), ('vaso', 'vas'), ('palma', 'pal'), ('puño', 'pun'), ('cucharadita', 'cdta'), ('cucharada', 'cda')):
        if k in m: return v
    return 'ud'

notas, nidx = [], {}
def nota(t):
    if t not in nidx: nidx[t] = len(notas); notas.append(t)
    return nidx[t]

por_food = {}
for e in d['equivalencias']:
    por_food.setdefault(e['id_alimento'], []).append(e)

NOTA_V2 = 'Medida estimada (v2): peso o densidad aproximados; valida con tu porción habitual o la etiqueta.'
NOTA_PALMA = 'Palma ≈ 90 g de alimento cocido comestible; el tamaño de la mano cambia el peso. Medida estimada (v2).'
def filas(rows):
    return [[l, g, v, f, 'C', nota(NOTA_PALMA if f == 'pal' else NOTA_V2)] for l, g, v, f in rows]
FS_V2 = 'Referencia aproximada v2 (valores típicos de tablas USDA/ICBF y etiquetas; verificar con la etiqueta)'
out = []
ids = set()
for c in d['catalogo']:
    assert c['id'] not in ids, 'id repetido ' + c['id']; ids.add(c['id'])
    m = [[e['medida'], e['gramos_o_ml'], e['volumen_ml'] or 0, fam(e['medida']), e['confianza'][:3].strip(' ·'), nota(e['nota'])] for e in por_food.get(c['id'], [])]
    out.append({'id': c['id'], 'name': c['alimento'], 'grp': grupos(c), 'k': c['kcal_100'], 'p': c['proteina_100_g'],
                'f': c['grasa_100_g'], 'c': c['carbohidratos_100_g'], 'u': c['unidad_base'], 's': fuente(c['fuente']),
                'q': c['calidad'][:1], 'fs': c['fuente'], 'obs': c['observacion'], 'por': c['porciones_previas'], 'm': m or filas(V2.EXTRA.get(c['id'], []))})
for (i, nom, cg, k, p, f, ch, u, rows) in V2.NUEVOS:
    assert i not in ids, 'id repetido ' + i; ids.add(i)
    out.append({'id': i, 'name': nom, 'grp': [x for n, x in CATS if n in cg], 'k': k, 'p': p, 'f': f, 'c': ch, 'u': u, 's': 'R', 'q': 'C',
                'fs': FS_V2, 'obs': 'Alimento agregado en la versión 2: valores aproximados; la etiqueta del producto real prevalece.', 'por': [], 'm': filas(rows)})
faltan = [o['id'] for o in out if not o['m'] and not o['por']]
assert not faltan, 'sin medidas: %s' % faltan

enc = lambda o: json.dumps(o, ensure_ascii=False, separators=(',', ':'))
txt = """'use strict';
/* GENERADO por tools/generar_catalogo.py desde datos/MiPlato_datos_nutricionales_v1.json — no editar a mano.
   Valores por 100 g (u:'g') o por 100 ml (u:'ml').
   s = tipo de fuente · q = confianza (A colombiana, B tabla/receta estandarizada, C aproximación) · fs = fuente textual del paquete
   por = medidas del catálogo anterior · m = equivalencias domésticas [medida, g o ml equivalentes, ml del utensilio, familia, confianza, nota] */
const SRC={T:'ICBF · TCAC',P:'ICBF · preparación tradicional',D:'USDA',E:'Receta estimada',R:'Referencia aprox.',U:'Creado por ti',L:'Etiqueta del fabricante'};
const NOTES=%s;
const FOODS=[
%s
];
""" % (enc(notas), ',\n'.join(enc(o) for o in out))
dest = os.path.join(RAIZ, 'app', 'src', 'main', 'assets', 'foods.js')
open(dest, 'w', encoding='utf-8').write(txt)
print('alimentos:', len(out), '| equivalencias:', sum(len(o['m']) for o in out), '| archivo:', len(txt) // 1024, 'KB')
