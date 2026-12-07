# Mi Plato 2.1 — Informe de ampliación

## Qué cambió
- **Todos los alimentos tienen medidas domésticas** (265 de 265, 0 sin medidas): se agregaron medidas a los 66 alimentos que no las tenían (26 de ellos no tenían ninguna) sin cambiar un solo valor nutricional.
- **147 alimentos nuevos** (catálogo total: 265): frutas y verduras (arándanos, mora, uvas, kiwi, uchuva, lulo…), frutos secos por puñados (almendra, marañón, pistacho, avellana…), mix de frutos secos y pasas tipo tienda, mix con arándanos deshidratados, arándanos deshidratados, crispetas/cancha, hígado de res y de pollo, pata de cerdo, costilla, mondongo, chicharrón, **fritos** (carne, pollo, milanesas, chuleta, pescado, alitas, nuggets, empanada, papa rellena, carimañola, aborrajado, salchipapa), embutidos (salchicha, jamón, mortadela, tocineta, chorizo, morcilla), comida rápida (hamburguesa, perro, pizza, sándwich), lácteos, salsas, dulces y postres, 20 bebidas (jugos, gaseosa zero, malta, cerveza, aguardiente, isotónica…) y suplementos.
- Medidas nuevas: puñado (frutos secos y deshidratados), palma (carnes, fritos, vísceras), unidades (empanada, tajada, dona…), recipiente 500 ml, vaso 250 ml, cucharadas.
- **Progreso**: ahora muestra calorías, proteína, carbohidratos, grasas y agua, con resumen de promedios y % de la meta, y selector de 7 o 30 días.

## Importante: origen y confianza de los datos nuevos
- Los 118 alimentos del paquete v1 siguen con su fuente y confianza originales.
- Los 147 alimentos nuevos y TODAS las medidas agregadas en esta versión son **estimaciones mías** (valores típicos de tablas USDA/ICBF y etiquetas, cargados de memoria, sin verificar fuente por fuente). Están marcados en la app como «Referencia aprox.» con confianza C y la medida dice «estimada (v2)». Úsalos como orientación; la etiqueta del producto real prevalece. Convendría que el análisis de datos los revise.

- El aguardiente, la cerveza y el vino tienen calorías de alcohol que no se reflejan en proteína/carbohidratos/grasas.
- Pata de cerdo, costilla y similares se registran como parte comestible cocida (sin hueso).

## Pruebas
- 912 medidas de los 265 alimentos probadas por la interfaz: nutrientes = valor por 100 g/ml × cantidad ÷ 100 (0 fallos). Las 180 equivalencias del paquete × (0,5; 1; 2; 3) siguen coincidiendo con el paquete.
- Todos los alimentos tienen al menos una medida; filtros por 8 categorías; los 66 originales y las 18 preparaciones ICBF intactos; registros anteriores, favoritos y personalizados conservados; Progreso 7/30 días; 0 errores de consola.

## Regenerar
`python3 tools/generar_catalogo.py` lee el JSON v1 + `datos/ampliacion_v2.py` y reescribe `foods.js`. Para corregir un valor, edita ese archivo y vuelve a correr el comando.