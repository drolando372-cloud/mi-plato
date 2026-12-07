# Mi Plato

Registro de alimentación para ganar masa muscular, con comida colombiana.

## Obtener la APK desde Termux
Descarga `MiPlato-proyecto.zip` en el teléfono y ejecuta:

    pkg install -y unzip && unzip -o "$(ls -t ~/storage/downloads/MiPlato-proyecto*.zip | head -1)" -d ~ && bash ~/mi-plato/subir.sh

La APK queda en Descargas como `MiPlato.apk`. Para actualizar, descarga el zip nuevo y repite el comando.
La llave de firma se crea una vez en `~/miplato-llave/` (guárdala) y se sube como secreto de GitHub, no al repositorio.

## Metas
Gasto: Mifflin-St Jeor × actividad. Meta = gasto + superávit (editable). Proteína 1,4–2,0 g/kg (ISSN 2017),
unos 0,25 g/kg por comida y 30–40 g antes de dormir. Grasas 25 % de las calorías; carbohidratos, el resto.

## Datos de alimentos
- Catálogo de 265 alimentos con medidas domésticas (paquete v1 + ampliación v2; ver `INFORME_INTEGRACION.md` e `INFORME_AMPLIACION_V2.md`). `python3 tools/generar_catalogo.py` regenera `foods.js`.

## Aún no incluido
Escáner de códigos de barras, búsqueda en Open Food Facts, fotos de comidas, más alimentos de la TCAC.

## Versión 3.0 · imagen
Interfaz rediseñada («noche cálida»: anillo calórico con degradado, macros con anillos, gotas de agua, navegación flotante, hojas con animación, gráficos con degradado) y nuevo icono (`logo/mi-plato-icono.svg`; recursos en `app/src/main/res/drawable/ic_back.xml`, `ic_fg.xml`, `ic_mono.xml`). Sin cambios de datos ni de cálculos.
