# -*- coding: utf-8 -*-
"""Ampliación v2 de Mi Plato (NO forma parte del paquete nutricional v1).
 - EXTRA: medidas domésticas nuevas para alimentos que no las tenían (no cambia ningún valor nutricional).
 - NUEVOS: alimentos añadidos. Valores aproximados típicos (tablas USDA/ICBF y etiquetas); confianza C. Verifica con la etiqueta.
Cantidades en g (o ml si u='ml'). Todo lo de este archivo se marca como aproximado en la app."""
FV, CER, LAC, PRO, GRA, AZU, BEB, SUP = ('Frutas y verduras', 'Cereales, raíces y plátanos', 'Lácteos', 'Carnes, huevos y leguminosas', 'Grasas', 'Azúcares y dulces', 'Bebidas', 'Suplementos')
def j(*a): return ', '.join(a)
def _f(x): return ('%g' % round(x, 1))
def rec(d): return [(l, round(v * d, 1), v, 'rec') for l, v in (('¼ recipiente', 125), ('½ recipiente', 250), ('¾ recipiente', 375), ('1 recipiente', 500))]
def vas(d): return [(l, round(v * d, 1), v, 'vas') for l, v in (('¼ vaso', 62.5), ('½ vaso', 125), ('¾ vaso', 187.5), ('1 vaso', 250))]
def cda(d): return [('1 cucharada sopera rasa (15 ml)', round(15 * d, 1), 15, 'cda'), ('1 cucharadita rasa (5 ml)', round(5 * d, 1), 5, 'cdta')]
def pal(): return [(l, g, 0, 'pal') for l, g in (('½ palma', 45), ('1 palma', 90), ('1½ palmas', 135), ('2 palmas', 180))]
def puno(d): return [('1 puño (≈150 ml)', round(150 * d, 1), 150, 'pun')]
def pun(g): return [('½ puñado (≈ %s g)' % _f(g / 2), g / 2, 0, 'pun'), ('1 puñado (≈ %s g)' % _f(g), g, 0, 'pun'), ('2 puñados (≈ %s g)' % _f(2 * g), 2 * g, 0, 'pun')]
def ud(*pairs): return [(l, g, 0, 'ud') for l, g in pairs]

# ---------- medidas para alimentos que no las tenían (valores nutricionales intactos) ----------
EXTRA = {
 'papac': rec(.75) + ud(('4 unidades', 100), ('8 unidades', 200)),
 'yuca': rec(.65) + ud(('1 trozo', 100), ('1 porción grande', 150)),
 'platm': ud(('1 tajada (≈ 40 g)', 40), ('1 porción', 100), ('½ plátano', 150)),
 'platv': ud(('1 tajada (≈ 40 g)', 40), ('1 porción', 100), ('½ plátano', 150)),
 'mazorca': ud(('½ mazorca', 75), ('1 mazorca', 150), ('2 mazorcas', 300)),
 'queso': ud(('1 tajada', 30), ('1 porción', 50)) + cda(.4),
 'mani': pun(30) + cda(.6),
 'whey': ud(('½ scoop', 15), ('1 scoop', 30), ('2 scoops', 60)),
 'banano': ud(('½ unidad', 50), ('1 unidad', 100), ('1 unidad grande (≈ 130 g)', 130)),
 'mango': rec(.66) + ud(('½ mango mediano (≈ 150 g)', 150)),
 'papaya': rec(.58) + ud(('1 tajada (≈ 200 g)', 200)),
 'pina': rec(.66) + ud(('1 tajada', 80)),
 'naranja': ud(('½ unidad', 65), ('1 unidad', 130), ('2 unidades', 260)),
 'guayaba': ud(('1 unidad', 80), ('2 unidades', 160)),
 'fresa': rec(.6) + ud(('5 fresas (≈ 75 g)', 75)),
 'manzana': ud(('½ unidad', 90), ('1 unidad', 180)),
 'tomate': ud(('½ mediano', 60), ('1 mediano', 120)),
 'cebolla': ud(('1 porción', 40)) + cda(.6),
 'zanahoria': ud(('1 unidad', 70)) + rec(.45),
 'lechuga': rec(.2),
 'brocoli': rec(.6),
 'espinaca': rec(.16),
 'habichuela': rec(.5),
 'remolacha': ud(('1 unidad', 100)) + rec(.6),
 'aguacate': ud(('¼ unidad', 50), ('½ unidad', 100), ('1 unidad (≈ 200 g de pulpa)', 200)) + cda(.9),
 'mantequilla': cda(.95),
 'panela': cda(.9),
 'bandeja': ud(('½ plato (≈ 250 g)', 250), ('1 plato (est.)', 500)),
 'ajiaco': rec(1.0) + ud(('1 plato (est.)', 450)),
 'sancocho': rec(1.0) + ud(('1 plato (est.)', 450)),
 'tamal': ud(('½ tamal', 125), ('1 tamal (est.)', 250)),
 'lechona': pal() + ud(('1 porción (est.)', 200)),
 'atollado': rec(.8) + ud(('1 plato (est.)', 300)),
 'mute': rec(1.0) + ud(('1 plato (est.)', 400)),
 'mazamorra': rec(1.0) + ud(('1 plato (est.)', 400)),
 'rondon': rec(1.0) + ud(('1 plato (est.)', 400)),
 'mote': rec(1.0) + ud(('1 plato (est.)', 350)),
 'sbagre': rec(1.0) + ud(('1 plato (est.)', 400)),
 'viudo': rec(1.0) + ud(('1 plato (est.)', 350)),
 'clavado': rec(.8) + ud(('1 plato (est.)', 300)),
 'chicharron_pirarucu': pal(),
 'cuy_asado': pal(),
 'friche_chivo': pal(),
 'pisillo_chiguiro': pal(),
 'sudao_piangua': rec(.9),
 'papa_frita': ud(('1 porción pequeña (≈ 80 g)', 80), ('1 porción mediana (≈ 115 g)', 115), ('1 porción grande (≈ 150 g)', 150)) + rec(.35),
 'huevo_revuelto': ud(('1 huevo (≈ 55 g)', 55), ('2 huevos (≈ 110 g)', 110), ('3 huevos (≈ 165 g)', 165)),
 'almendra': pun(30) + ud(('10 almendras (≈ 12 g)', 12)) + cda(.6),
 'nuez': pun(30) + ud(('4 mitades (≈ 10 g)', 10)) + cda(.5),
 'patacon_frito': ud(('1 patacón (≈ 50 g)', 50), ('2 patacones (≈ 100 g)', 100), ('3 patacones (≈ 150 g)', 150)),
 'yuca_frita': ud(('1 trozo (≈ 40 g)', 40), ('1 porción (≈ 120 g)', 120)) + rec(.4),
 'platano_maduro_frito': ud(('1 tajada (≈ 30 g)', 30), ('3 tajadas (≈ 90 g)', 90), ('5 tajadas (≈ 150 g)', 150)),
 'papa_guisada': rec(.85),
 'lenteja_guisada': rec(.85),
 'frijol_guisado': rec(.85),
 'huevo_frito': ud(('1 huevo (≈ 46 g)', 46), ('2 huevos (≈ 92 g)', 92)),
 'yogur_azucarado': vas(1.04) + cda(1.05) + ud(('1 pote (≈ 150 g)', 150)),
 'queso_costeno': ud(('1 tajada (≈ 30 g)', 30), ('1 porción (≈ 50 g)', 50)),
 'pan_integral': ud(('1 tajada (≈ 28 g)', 28), ('2 tajadas (≈ 56 g)', 56)),
 'galleta_dulce': ud(('1 galleta (≈ 8 g)', 8), ('3 galletas (≈ 24 g)', 24)),
 'arequipe': cda(1.3),
 'chocolate_amargo': ud(('1 cuadrito (≈ 10 g)', 10), ('2 cuadritos (≈ 20 g)', 20), ('1 barra pequeña (≈ 40 g)', 40)),
 'sandia': rec(.6) + ud(('1 tajada (≈ 280 g)', 280)),
 'melon': rec(.65) + ud(('1 tajada (≈ 200 g)', 200)),
 'pepino': ud(('½ pepino (≈ 100 g)', 100)) + rec(.45),
 'ahuyama_cocida': rec(.85),
}

# ---------- alimentos nuevos: (id, nombre, categoría, kcal, prot, grasa, carbo, unidad, medidas) ----------
N = []
def a(i, n, c, k, p, f, ch, rows, u='g'): N.append((i, n, c, k, p, f, ch, u, rows))
# Frutas y verduras
a('arandano', 'Arándanos frescos', FV, 57, .7, .3, 14.5, rec(.62) + pun(40))
a('mora', 'Mora de Castilla fresca', FV, 43, 1.4, .5, 9.6, rec(.6))
a('uva', 'Uvas', FV, 69, .7, .2, 18.1, rec(.64) + ud(('1 racimo pequeño (≈ 100 g)', 100)))
a('pera', 'Pera', FV, 57, .4, .1, 15.2, ud(('½ unidad', 90), ('1 unidad mediana (≈ 180 g)', 180)))
a('durazno', 'Durazno', FV, 39, .9, .3, 9.5, ud(('1 unidad mediana (≈ 150 g)', 150), ('2 unidades (≈ 300 g)', 300)))
a('kiwi', 'Kiwi', FV, 61, 1.1, .5, 14.7, ud(('1 unidad (≈ 70 g)', 70), ('2 unidades (≈ 140 g)', 140)))
a('maracuya', 'Maracuyá, pulpa', FV, 97, 2.2, .7, 23.4, ud(('1 maracuyá (≈ 35 g de pulpa)', 35)) + cda(1.0))
a('lulo', 'Lulo, pulpa', FV, 25, .6, .1, 5.7, ud(('1 lulo (≈ 80 g)', 80)))
a('granadilla', 'Granadilla, pulpa', FV, 58, 1.3, .6, 12, ud(('1 granadilla (≈ 70 g de pulpa)', 70)))
a('mandarina', 'Mandarina', FV, 53, .8, .3, 13.3, ud(('1 unidad (≈ 90 g)', 90), ('2 unidades (≈ 180 g)', 180)))
a('uchuva', 'Uchuva', FV, 52, 1.9, .7, 11.2, rec(.6))
a('tomate_arbol', 'Tomate de árbol', FV, 31, 2, .4, 3.8, ud(('1 unidad (≈ 80 g)', 80), ('2 unidades (≈ 160 g)', 160)))
a('guanabana', 'Guanábana, pulpa', FV, 66, 1, .3, 16.8, rec(.9))
a('chontaduro', 'Chontaduro cocido', FV + ', ' + CER, 185, 3, 8, 26, ud(('1 chontaduro (≈ 40 g)', 40), ('3 chontaduros (≈ 120 g)', 120)))
a('pimenton', 'Pimentón', FV, 31, 1, .3, 6, ud(('½ unidad', 60), ('1 unidad (≈ 120 g)', 120)))
a('repollo', 'Repollo crudo', FV, 25, 1.3, .1, 5.8, rec(.38))
a('coliflor', 'Coliflor cocida', FV, 25, 1.9, .3, 5, rec(.45))
a('arveja_verde', 'Arveja verde cocida', FV, 84, 5.4, .2, 15.6, rec(.67))
a('champinon', 'Champiñones salteados', FV, 22, 3.1, .3, 3.3, rec(.3))
a('ensalada_mixta', 'Ensalada mixta sin aderezo (lechuga, tomate, zanahoria)', FV, 18, 1, .2, 3.8, rec(.25))
a('arandano_seco', 'Arándanos deshidratados (con azúcar)', FV, 308, .1, 1.4, 82.4, pun(30) + cda(.45))
a('pasa', 'Pasas', FV, 299, 3.1, .5, 79.2, pun(30) + cda(.7))
a('ciruela_pasa', 'Ciruelas pasas', FV, 240, 2.2, .4, 63.9, ud(('1 ciruela pasa (≈ 8 g)', 8), ('5 ciruelas pasas (≈ 40 g)', 40)))
a('datil', 'Dátiles', FV, 282, 2.5, .4, 75, ud(('1 dátil (≈ 24 g)', 24), ('3 dátiles (≈ 72 g)', 72)))
# Frutos secos y semillas
a('anacardo', 'Marañón (anacardo) tostado', GRA, 553, 18.2, 43.8, 30.2, pun(30) + cda(.55))
a('pistacho', 'Pistacho', GRA, 560, 20.2, 45.3, 27.2, pun(30))
a('avellana', 'Avellana', GRA, 628, 15, 60.8, 16.7, pun(30))
a('girasol', 'Semillas de girasol', GRA, 584, 20.8, 51.5, 20, cda(.55) + pun(30))
a('ajonjoli', 'Semillas de ajonjolí (sésamo)', GRA, 573, 17.7, 49.7, 23.4, cda(.55))
a('linaza', 'Linaza molida', GRA, 534, 18.3, 42.2, 28.9, cda(.58))
a('mix_frutos_secos', 'Mix de frutos secos y pasas (tipo tienda D1)', j(GRA, FV), 480, 12, 28, 48, pun(30) + cda(.5))
a('mix_arandanos', 'Mix de maní, almendra y arándanos deshidratados', j(GRA, FV), 470, 13, 26, 50, pun(30))
a('mani_confitado', 'Maní con sal de paquete', GRA, 590, 24, 49, 17, pun(30))
# Cereales, snacks y panes
a('arroz_integral', 'Arroz integral cocido', CER, 123, 2.7, 1, 25.6, rec(.65) + puno(.65))
a('arroz_pollo', 'Arroz con pollo (receta casera aprox.)', j(CER, PRO), 160, 8.5, 5.5, 19, rec(.8) + ud(('1 plato (≈ 300 g)', 300)))
a('calentado', 'Calentado de arroz con fríjoles', j(CER, PRO), 160, 6, 5, 23, rec(.8) + ud(('1 plato (≈ 300 g)', 300)))
a('quinua_cocida', 'Quinua cocida', CER, 120, 4.4, 1.9, 21.3, rec(.74) + puno(.74))
a('crispetas_aire', 'Crispetas (maíz pira) sin aceite', CER, 387, 13, 4.5, 78, rec(.04) + ud(('1 bolsa grande (≈ 30 g)', 30)))
a('crispetas_aceite', 'Crispetas de maíz con aceite y sal', CER, 500, 7, 28, 57, rec(.05) + ud(('1 bolsa grande (≈ 50 g)', 50)))
a('maiz_tostado', 'Maíz tostado salado (cancha)', CER, 417, 7, 16, 64, pun(30))
a('granola', 'Granola con azúcar', CER, 471, 10, 20, 64, rec(.5) + cda(.4))
a('cereal_maiz', 'Cereal de hojuelas de maíz azucaradas', CER, 380, 6, 1, 87, rec(.12))
a('galleta_soda', 'Galletas saladas tipo soda', CER, 420, 9, 11, 71, ud(('1 galleta (≈ 3 g)', 3), ('5 galletas (≈ 15 g)', 15), ('1 paquete (≈ 30 g)', 30)))
a('galleta_arroz', 'Galleta de arroz inflado', CER, 387, 8, 2.8, 81, ud(('1 torta (≈ 9 g)', 9), ('2 tortas (≈ 18 g)', 18)))
a('tortilla_harina', 'Tortilla de harina de trigo', CER, 306, 8, 8, 50, ud(('1 tortilla (≈ 45 g)', 45), ('2 tortillas (≈ 90 g)', 90)))
a('croissant', 'Croissant', CER, 406, 8.2, 21, 45.8, ud(('1 croissant (≈ 55 g)', 55)))
a('pan_hamburguesa', 'Pan de hamburguesa o perro', CER, 265, 9, 4, 49, ud(('1 pan (≈ 50 g)', 50)))
a('papas_paquete', 'Papas fritas de paquete', CER + ', ' + GRA, 536, 7, 35, 53, ud(('1 paquete pequeño (≈ 25 g)', 25), ('1 paquete grande (≈ 40 g)', 40)))
a('arepa_choclo', 'Arepa de choclo asada', CER, 250, 8, 10, 31, ud(('1 arepa (≈ 100 g)', 100)))
a('arepa_queso', 'Arepa con queso asada', j(CER, LAC), 260, 9, 10, 34, ud(('1 arepa (≈ 120 g)', 120)))
# Comida rápida y fritos
a('hamburguesa', 'Hamburguesa sencilla con pan, queso y salsas', j(CER, PRO), 255, 13, 11, 27, ud(('1 hamburguesa sencilla (≈ 120 g)', 120), ('1 hamburguesa doble (≈ 220 g)', 220)))
a('perro_caliente', 'Perro caliente con pan y salsas', j(CER, PRO), 250, 9, 14, 21, ud(('1 perro (≈ 130 g)', 130), ('2 perros (≈ 260 g)', 260)))
a('pizza', 'Pizza de queso', j(CER, LAC), 266, 11, 10, 33, ud(('1 porción (≈ 110 g)', 110), ('2 porciones (≈ 220 g)', 220)))
a('empanada', 'Empanada de carne frita', j(CER, PRO), 270, 8, 17, 22, ud(('1 empanada pequeña (≈ 45 g)', 45), ('1 empanada mediana (≈ 80 g)', 80)))
a('papa_rellena', 'Papa rellena frita', j(CER, PRO), 230, 8, 13, 20, ud(('1 papa rellena (≈ 150 g)', 150)))
a('carimanola', 'Carimañola frita', j(CER, PRO), 250, 9, 13, 24, ud(('1 carimañola (≈ 100 g)', 100)))
a('aborrajado', 'Aborrajado (plátano frito con queso)', j(CER, LAC), 270, 6, 15, 28, ud(('1 aborrajado (≈ 110 g)', 110)))
a('salchipapa', 'Salchipapa (papas fritas con salchicha)', j(CER, PRO), 290, 8, 19, 24, ud(('1 porción (≈ 300 g)', 300)))
a('sandwich_jq', 'Sándwich de jamón y queso', j(CER, PRO, LAC), 250, 12, 10, 28, ud(('1 sándwich (≈ 150 g)', 150)))
a('pastel_pollo', 'Pastel de pollo (hojaldre)', j(CER, PRO), 290, 8, 17, 27, ud(('1 pastel (≈ 90 g)', 90)))
a('nuggets', 'Nuggets de pollo', PRO, 296, 15, 18, 17, ud(('1 nugget (≈ 18 g)', 18), ('6 nuggets (≈ 108 g)', 108), ('10 nuggets (≈ 180 g)', 180)))
a('alitas_fritas', 'Alitas de pollo fritas', PRO, 300, 24, 21, 3, pal() + ud(('1 alita (≈ 40 g)', 40), ('4 alitas (≈ 160 g)', 160)))
a('muslo_frito', 'Muslo de pollo frito apanado', PRO, 260, 20, 17, 8, pal())
a('milanesa_pollo', 'Milanesa de pollo apanada frita', PRO, 250, 17, 13, 16, pal())
a('milanesa_res', 'Milanesa de res apanada frita', PRO, 260, 18, 14, 15, pal())
a('chuleta_cerdo', 'Chuleta de cerdo frita', PRO, 255, 25, 16, 2, pal())
a('carne_frita', 'Carne de res frita (bistec)', PRO, 260, 27, 17, 0, pal())
a('pescado_frito', 'Pescado frito (bocachico, bagre; aprox.)', PRO, 230, 22, 14, 3, pal())
a('chicharron_cerdo', 'Chicharrón de cerdo (panceta frita)', PRO, 530, 27, 47, 0, pal() + ud(('1 trozo (≈ 40 g)', 40)))
a('huevos_pericos', 'Huevos pericos (con tomate y cebolla)', PRO, 130, 8.5, 9.5, 2.8, ud(('1 huevo perico (≈ 70 g)', 70), ('2 huevos pericos (≈ 140 g)', 140)))
# Vísceras, cerdo y mar
a('pata_cerdo', 'Pata de cerdo cocida (parte comestible)', PRO, 212, 18, 15.1, 0, pal())
a('costilla_cerdo', 'Costilla de cerdo asada (parte comestible)', PRO, 290, 22, 22, 0, pal())
a('higado_res', 'Hígado de res cocido', PRO, 175, 26.5, 4.7, 5.2, pal())
a('higado_pollo', 'Hígado de pollo cocido', PRO, 167, 24.5, 6.5, .9, pal())
a('higado_encebollado', 'Hígado de res encebollado (aprox.)', PRO, 150, 21, 5.5, 4, pal())
a('mondongo', 'Callo / mondongo de res cocido', PRO, 94, 13, 4.2, 0, pal())
a('camaron', 'Camarones cocidos', PRO, 99, 24, .3, .2, pal())
a('salmon', 'Salmón cocido', PRO, 206, 22, 12.4, 0, pal())
a('sardina_lata', 'Sardinas en lata (en aceite, escurridas)', PRO, 208, 24.6, 11.5, 0, ud(('½ lata (≈ 45 g)', 45), ('1 lata (≈ 90 g escurrida)', 90)))
a('atun_aceite', 'Atún en aceite, escurrido', PRO, 198, 29, 8.2, 0, ud(('½ lata (≈ 55 g)', 55), ('1 lata (≈ 110 g escurrido)', 110)))
# Embutidos
a('salchicha', 'Salchicha tipo viena', PRO, 290, 10.4, 26.1, 3, ud(('1 salchicha (≈ 45 g)', 45), ('2 salchichas (≈ 90 g)', 90)))
a('salchichon', 'Salchichón o mortadela', PRO, 300, 12, 26, 3, ud(('1 tajada (≈ 25 g)', 25), ('3 tajadas (≈ 75 g)', 75)))
a('jamon_cerdo', 'Jamón de cerdo cocido', PRO, 145, 21, 5.5, 1.5, ud(('1 tajada (≈ 28 g)', 28), ('3 tajadas (≈ 84 g)', 84)))
a('jamon_pavo', 'Jamón de pavo', PRO, 104, 17, 2.8, 2.7, ud(('1 tajada (≈ 28 g)', 28), ('3 tajadas (≈ 84 g)', 84)))
a('tocineta', 'Tocineta frita', PRO, 541, 37, 42, 1.4, ud(('1 tira (≈ 8 g)', 8), ('3 tiras (≈ 24 g)', 24)))
a('chorizo', 'Chorizo de cerdo', PRO, 280, 14, 24, 2, ud(('1 chorizo (≈ 70 g)', 70)))
a('morcilla', 'Morcilla con arroz', PRO, 220, 9, 12, 19, ud(('1 morcilla (≈ 80 g)', 80)))
# Platos
a('changua', 'Changua (leche, huevo y cilantro)', j(LAC, PRO), 70, 3.5, 3.5, 6, rec(1.0))
a('caldo_costilla', 'Caldo de costilla', PRO, 30, 2.5, 1.8, 1, rec(1.0))
# Lácteos
a('leche_deslactosada', 'Leche deslactosada entera', LAC, 61, 3.2, 3.3, 4.7, vas(1.03))
a('leche_polvo', 'Leche entera en polvo', LAC, 496, 26, 27, 38, cda(.53))
a('kumis', 'Kumis', LAC, 70, 3, 2.5, 9, vas(1.03))
a('yogur_griego', 'Yogur griego natural', LAC, 97, 9, 5, 4, cda(1.04) + ud(('1 pote (≈ 150 g)', 150)))
a('mozzarella', 'Queso mozzarella', LAC, 300, 22, 22, 2.2, ud(('1 tajada (≈ 30 g)', 30), ('1 porción (≈ 50 g)', 50)))
a('queso_doble_crema', 'Queso doble crema', LAC, 320, 22, 25, 2, ud(('1 tajada (≈ 30 g)', 30), ('1 porción (≈ 50 g)', 50)))
a('queso_crema', 'Queso crema', LAC, 342, 6, 34, 4, cda(1.0))
a('crema_leche', 'Crema de leche', LAC, 340, 2.8, 36, 2.7, cda(1.0))
a('leche_condensada', 'Leche condensada azucarada', LAC + ', ' + AZU, 321, 7.9, 8.7, 54.4, cda(1.3))
# Grasas y salsas
a('aceite_oliva', 'Aceite de oliva', GRA, 884, 0, 100, 0, cda(.91))
a('aceite_coco', 'Aceite de coco', GRA, 892, 0, 99, 0, cda(.92))
a('margarina', 'Margarina', GRA, 717, .2, 81, .7, cda(.95))
a('mayonesa', 'Mayonesa', GRA, 680, 1, 75, .6, cda(.95))
a('ketchup', 'Salsa de tomate (kétchup)', AZU, 100, 1, .1, 26, cda(1.1))
a('salsa_rosada', 'Salsa rosada (mayonesa + kétchup, aprox.)', GRA, 450, .8, 45, 11, cda(1.0))
a('hogao', 'Hogao (guiso de tomate y cebolla con aceite)', FV + ', ' + GRA, 80, 1, 5.5, 7, cda(1.0))
a('hummus', 'Hummus', PRO, 166, 8, 9.6, 14, cda(1.05))
# Dulces y postres
a('miel', 'Miel de abejas', AZU, 304, .3, 0, 82.4, cda(1.4))
a('mermelada', 'Mermelada de fruta', AZU, 250, .4, .1, 65, cda(1.3))
a('gelatina', 'Gelatina de sabores preparada', AZU, 62, 1.3, 0, 14.5, ud(('1 copa (≈ 120 g)', 120)))
a('natilla', 'Natilla casera', j(LAC, AZU), 145, 3.5, 4.5, 22, ud(('1 porción (≈ 100 g)', 100)))
a('arroz_leche', 'Arroz con leche', j(LAC, CER, AZU), 130, 3, 3.5, 22, rec(.95))
a('brownie', 'Brownie de chocolate', AZU, 466, 5.5, 22, 63, ud(('1 brownie (≈ 60 g)', 60)))
a('dona', 'Dona glaseada', AZU, 452, 5, 25, 51, ud(('1 dona (≈ 60 g)', 60)))
a('torta_chocolate', 'Torta de chocolate (porción)', AZU, 371, 5, 16, 53, ud(('1 porción (≈ 80 g)', 80)))
a('helado', 'Helado de crema', j(LAC, AZU), 207, 3.5, 11, 24, ud(('1 bola (≈ 70 g)', 70), ('2 bolas (≈ 140 g)', 140)))
a('chocolatina', 'Chocolate con leche (barra)', AZU, 535, 7.7, 30, 59, ud(('1 barra (≈ 40 g)', 40), ('1 barra grande (≈ 100 g)', 100)))
a('chocolate_mesa', 'Chocolate de mesa (pastilla)', AZU, 440, 6, 24, 56, ud(('1 pastilla (≈ 25 g)', 25), ('2 pastillas (≈ 50 g)', 50)))
a('cocada', 'Cocada', AZU, 420, 3, 22, 55, ud(('1 cocada (≈ 40 g)', 40)))
a('oblea_arequipe', 'Oblea con arequipe', AZU, 340, 4, 6, 66, ud(('1 oblea (≈ 40 g)', 40)))
a('gomitas', 'Gomitas', AZU, 343, 6.9, .2, 77, ud(('10 gomitas (≈ 30 g)', 30)))
a('caramelo', 'Caramelo duro', AZU, 394, 0, .1, 98, ud(('1 caramelo (≈ 5 g)', 5), ('5 caramelos (≈ 25 g)', 25)))
a('galleta_crema', 'Galleta rellena de crema', AZU, 480, 4.5, 20, 70, ud(('1 galleta (≈ 11 g)', 11), ('4 galletas (≈ 44 g)', 44)))
# Bebidas (ml)
def b(i, n, k, p, f, c): a(i, n, BEB, k, p, f, c, vas(1.0), 'ml')
b('jugo_lulo_az', 'Jugo de lulo en agua con azúcar', 40, .2, 0, 10)
b('jugo_maracuya_az', 'Jugo de maracuyá en agua con azúcar', 45, .3, 0, 11)
b('jugo_guanabana_az', 'Jugo de guanábana en agua con azúcar', 50, .3, .1, 12)
b('jugo_tomate_arbol_az', 'Jugo de tomate de árbol en agua con azúcar', 42, .4, .1, 10)
b('jugo_pina_az', 'Jugo de piña en agua con azúcar', 50, .2, 0, 12.5)
b('jugo_mora_leche', 'Jugo de mora en leche con azúcar', 85, 2.2, 2.2, 14)
b('limonada_natural', 'Limonada sin azúcar', 6, .1, 0, 2)
b('jugo_caja', 'Jugo de fruta de caja', 48, 0, 0, 12)
b('te_botella', 'Té en botella con azúcar', 30, 0, 0, 7.5)
b('gaseosa_zero', 'Gaseosa sin azúcar (zero / light)', 1, 0, 0, 0)
b('malta', 'Bebida de malta', 52, .3, 0, 12.5)
b('cerveza', 'Cerveza', 43, .5, 0, 3.6)
b('vino_tinto', 'Vino tinto', 85, .1, 0, 2.6)
b('aguardiente', 'Aguardiente (≈ 29 % alcohol)', 160, 0, 0, 0)
b('achocolatada_leche', 'Bebida achocolatada preparada con leche', 85, 3.3, 3.2, 10.8)
b('bebida_soya', 'Bebida de soya sin azúcar', 33, 2.9, 1.6, 1.7)
b('leche_almendras', 'Bebida de almendras sin azúcar', 15, .6, 1.2, .3)
b('energizante', 'Bebida energizante', 45, 0, 0, 11)
b('isotonica', 'Bebida isotónica deportiva', 26, 0, 0, 6.4)
b('agua_coco', 'Agua de coco', 19, .7, .2, 3.7)
# Suplementos
a('creatina', 'Creatina monohidrato en polvo', SUP, 0, 0, 0, 0, ud(('1 dosis (≈ 5 g)', 5), ('½ dosis (≈ 2,5 g)', 2.5)))
a('caseina', 'Caseína en polvo (etiqueta típica)', SUP, 380, 75, 3, 8, ud(('½ scoop (≈ 15 g)', 15), ('1 scoop (≈ 30 g)', 30), ('2 scoops (≈ 60 g)', 60)))
a('proteina_vegetal', 'Proteína vegetal en polvo (etiqueta típica)', SUP, 380, 70, 6, 10, ud(('½ scoop (≈ 15 g)', 15), ('1 scoop (≈ 30 g)', 30), ('2 scoops (≈ 60 g)', 60)))
a('gainer', 'Ganador de masa / gainer (etiqueta típica)', SUP, 380, 15, 3, 75, ud(('½ scoop (≈ 50 g)', 50), ('1 scoop (≈ 100 g)', 100)))
a('barra_proteina', 'Barra de proteína (típica)', SUP, 350, 30, 12, 35, ud(('½ barra (≈ 30 g)', 30), ('1 barra (≈ 60 g)', 60)))
NUEVOS = N
