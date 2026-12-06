# Mi Plato 2.0 — Informe de integración

Fecha: 2026-12-06 · Base: `datos/MiPlato_datos_nutricionales_v1.json` (JSON como referencia principal; CSV/XLSX solo para verificar).

## 1. Resumen

- Catálogo integrado: **118 alimentos/preparaciones** (66 originales + 52 nuevos), **180 equivalencias** domésticas, 0 ids repetidos, 0 nombres repetidos.
- Las 18 preparaciones tradicionales del ICBF ya estaban dentro del catálogo (17 por id idéntico y 1 por diferencia de tilde): se verificaron sus valores contra la sección `preparaciones_icbf_18` y **coinciden en las 18**. No se duplicó ninguna.
- Categorías: se mantuvieron las 6 existentes y se añadieron **Bebidas** (12) y **Suplementos** (1). Las categorías múltiples del paquete (p. ej. «Carnes… , Cereales…») se tratan como pertenencia a varios grupos.
- Los 66 alimentos originales conservan nombre, valores por 100 g, medidas anteriores e id. Para no perder el crédito de grupo del «Plato saludable» se conserva el grupo que ya tenían: mani (también Carnes), whey (también Carnes y Lácteos), aguapanela y gaseosa (también Azúcares) y jugo (también Frutas y verduras).
- Fuentes y confianza (A/B/C) se conservan tal cual vienen en el paquete y se muestran en cada alimento y medida. Tipos de fuente en la app: ICBF·TCAC, ICBF·preparación tradicional, USDA, Receta estimada, Referencia aproximada, Etiqueta del fabricante (la que registra el usuario) y Creado por ti.

## 2. Medidas domésticas implementadas

- Recipiente 500 ml (¼, ½, ¾, 1), vaso 250 ml (¼, ½, ¾, 1), cucharada 15 ml, cucharadita 5 ml, palma (½, 1, 1½, 2), puño (150 ml) y unidades/porciones. Cada alimento muestra **solo** las que trae el paquete (p. ej. arroz → recipiente y puño; leche → vaso; pechuga → palma).
- Cada medida se convierte con la equivalencia propia del alimento (nunca 1 ml = 1 g). Nutriente = valor por 100 g/ml × cantidad ÷ 100. Las bebidas por 100 ml se calculan en ml; las que el paquete trae por 100 g (leche, yogur, jugo, tinto, gaseosa, aguapanela) usan los gramos de su equivalencia y muestran también los ml.
- «Cantidad» multiplica la medida (2 vasos, 3 cucharadas, 2 palmas). Además existe cantidad exacta en g/ml.
- Las medidas del catálogo anterior (1 taza, 1 plato…) se conservan bajo «Otras porciones»; se omiten solo si el paquete trae la misma medida con el mismo nombre.
- Producto de marca: en suplementos, bebidas y dulces hay «Usar su etiqueta»; admite valores por 100 g/ml **o por porción** (convierte a 100 g/ml) y guarda el alimento como «Etiqueta del fabricante». Los alimentos personalizados ahora pueden medirse en g o ml.

## 3. Relación de alimentos incorporados (nuevos: 52)

**Carnes, huevos y leguminosas** (16): Chicharrón de pirarucú [A]; Cuy asado [A]; Friche de chivo [A]; Pisillo de chigüiro [A]; Sudado de piangua [A]; Pechuga de pollo frita, empanizada no especificada [B]; Lomo de cerdo asado, magro [B]; Huevo revuelto, sin leche [B]; Lentejas guisadas con hogao y aceite [C]; Fríjoles guisados con hogao y aceite [C]; Pollo broaster, pieza con piel y apanado [C]; Pollo sudado, carne comestible con salsa [C]; Carne de res guisada, corte magro [C]; Huevo frito [C]; Mojarra frita, parte comestible [C]; Tilapia frita, sin apanado [C]

**Cereales, raíces y plátanos** (13): Arepa de maíz frita [A]; Almojábana (referencia Bogotá) [A]; Almojábana (referencia vallecaucana) [A]; Pandebono [A]; Papa frita tipo bastón [B]; Amaranto natural en grano, crudo [B]; Patacón frito [C]; Yuca frita [C]; Plátano maduro frito [C]; Papa guisada con hogao y aceite [C]; Pan integral, genérico [C]; Calado de pan, genérico [C]; Buñuelo colombiano, genérico [C]

**Grasas** (3): Almendras naturales [B]; Semillas de chía secas [B]; Nuez de nogal natural [B]

**Lácteos** (3): Leche descremada [B]; Yogur endulzado natural, genérico [C]; Queso costeño, genérico [C]

**Azúcares y dulces** (5): Ponqué sencillo, tajada genérica [C]; Galleta dulce sencilla [C]; Arequipe [C]; Bocadillo de guayaba [C]; Chocolate oscuro 70–85% cacao, genérico [B]

**Frutas y verduras** (4): Sandía fresca, pulpa [B]; Melón fresco, pulpa [B]; Pepino cohombro fresco [B]; Ahuyama cocida [B]

**Bebidas** (8): Avena casera con leche, sin colar (receta base) [C]; Avena casera en agua, sin colar (receta base) [C]; Chocolate preparado en leche, receta base [C]; Café con leche sin azúcar, mitad y mitad [C]; Batido de banano con leche, sin azúcar [C]; Jugo de mango en agua con azúcar, receta base [C]; Jugo de mora en agua con azúcar, receta base [C]; Limonada con azúcar, receta base [C]

## 4. Pruebas realizadas (automatizadas, en navegador real con la interfaz)

| Prueba | Resultado |
|---|---|
| 118 alimentos disponibles, ids y nombres únicos, mismo orden que el paquete | OK |
| Valores, nombres y medidas anteriores de los 66 originales idénticos a la versión 1 | OK (66/66) |
| 18 preparaciones ICBF = sección `preparaciones_icbf_18` | OK (18/18) |
| Filtros por categoría (8) y «Todos» (118 + personalizados) | OK |
| 180 equivalencias: la medida aparece como botón, gramos/ml exactos, nutrientes = valor del paquete (kcal, proteína, grasa, carbohidratos) | OK (180/180) |
| Multiplicación ×1, ×2, ×3 de las 180 equivalencias | OK (540/540) |
| Multiplicación ×0,5 de las 180 | OK (180/180) |
| Fracciones de recipiente/vaso, cucharada, cucharadita, palma, puño, unidades | OK (incluidas en las 180) |
| Medidas contextuales por alimento (no aparece vaso en arroz, etc.) | OK |
| Bebidas registradas en ml; sólidos en g | OK |
| Crudo≠cocido, frito≠cocido, avena cruda≠avena con leche (valores distintos) | OK |
| Registros previos (formato 1.0): se cargan, conservan id, favoritos, agua, personalizados y peso | OK |
| Metas (2890 kcal / 126 P / 80 G / 417 C) y flujo anterior: agregar, editar, favoritos, exportar/importar, saneamiento, recordatorios | OK (sin cambios) |
| Producto de marca por porción (120 kcal/30 g → 400 kcal/100 g; registro de 1 scoop = 120 kcal) | OK |
| Errores de consola | 0 |

Los resultados nutricionales coinciden con el paquete dentro de su redondeo (2 decimales).

## 5. Datos incompatibles, faltantes o a revisar

1. **26 alimentos nuevos no traen ninguna equivalencia doméstica** (ni medidas anteriores): solo se pueden registrar con cantidad exacta en g. Son: Chicharrón de pirarucú; Cuy asado; Friche de chivo; Pisillo de chigüiro; Sudado de piangua; Papa frita tipo bastón; Huevo revuelto, sin leche; Almendras naturales; Nuez de nogal natural; Patacón frito; Yuca frita; Plátano maduro frito; Papa guisada con hogao y aceite; Lentejas guisadas con hogao y aceite; Fríjoles guisados con hogao y aceite; Huevo frito; Yogur endulzado natural, genérico; Queso costeño, genérico; Pan integral, genérico; Galleta dulce sencilla; Arequipe; Chocolate oscuro 70–85% cacao, genérico; Sandía fresca, pulpa; Melón fresco, pulpa; Pepino cohombro fresco; Ahuyama cocida. El paquete dice tener 180 equivalencias para 52 alimentos; los otros 66 catalogados dependen de medidas heredadas. Convendría que el análisis de datos agregue medidas para estos. Al actualizar el JSON basta regenerar con `python3 tools/generar_catalogo.py`.
2. **40 alimentos originales solo tienen las medidas anteriores** (taza, plato, unidad…), sin equivalencia nueva (frutas, verduras, queso, aguacate, etc.). Se mantienen tal como estaban.
3. Los id de la sección `preparaciones_icbf_18` y del catálogo difieren en un caso: `pisillo_chigüiro` (con diéresis) vs `pisillo_chiguiro`. La app usa el id sin diéresis del catálogo.
4. El suplemento (proteína en polvo) no trae medida de cucharón/«scoop»; se recomienda usar la etiqueta del producto real.
5. Equivalencias de bebidas por 100 g con densidad aproximada (confianza C) y palma/puño (C): son estimaciones; la app lo indica en cada medida.
6. No hay alimentos distintos con valores nutricionales idénticos.
7. La puntuación de confianza viene del paquete: A=32, B=14, C=72 alimentos. Ninguna estimación se presenta como dato oficial.

## 6. Registros anteriores

La clave de almacenamiento (`miplato.v1`), los identificadores de alimentos y de registros no cambiaron. Los registros viejos no tienen unidad ni medida: se muestran como antes (en g). Favoritos, personalizados, peso, agua y recordatorios se conservan.

## 7. APK

La APK no se puede compilar en este entorno (sin Android SDK). Se genera con el mismo método de GitHub Actions: el comando de Termux compila y deja `MiPlato.apk` en Descargas. Versión 2.0 (versionCode 2) sobre la misma firma, así se instala encima de la anterior sin perder datos.