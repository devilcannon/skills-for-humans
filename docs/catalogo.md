# Generar y comprobar el catálogo

La fuente editorial es cada SKILL.md bajo skills/. El generador de Node.js usa el lector de la semana 1 y markdown-it con HTML incrustado desactivado. No requiere servidor de aplicaciones. La portada se genera desde templates/home.html. La raíz conserva una copia para Pages desde main. El sitio generado sustituye el bloque de tarjetas al compilar.

## Desarrollo

1. Instala Node.js 22 o superior y ejecuta `npm ci --ignore-scripts`.
2. Crea la ficha con la plantilla del idioma. Mantén los encabezados y un único título de nivel 1. Si cambias contenido publicado, incrementa su versión.
3. Ejecuta `npm run catalog`. Revisa y añade al commit los README que cambiaron. El directorio dist/ se regenera por completo. No guardes allí archivos propios.
4. Ejecuta `npm run check`. Para comprobar versiones localmente, define BASE_SHA con el hash completo del commit base antes de validar. En PowerShell usa `$env:BASE_SHA = git rev-parse origin/main`.
5. Sirve dist/ como raíz de un servidor estático para probar las rutas absolutas. No se requiere JavaScript para leer la ficha.

## Salida

- index.html contiene una tarjeta por habilidad. Si existe traducción, la tarjeta enlaza ambas fichas. Las habilidades solo en español se identifican por idioma.
- catalog.json incluye metadatos, título, ruta de origen y URL de cada edición, sin el cuerpo Markdown.
- /es/skills/next-action/ y /es/skills/active-recall/ son las dos fichas nuevas. Las URL públicas no dependen de la categoría.
- sitemap.xml, CNAME, robots.txt, .nojekyll, LICENSE y assets/ acompañan al sitio.
- Las tablas de los README incluyen las fichas disponibles en su idioma. El bloque delimitado por los comentarios catalog:start y catalog:end se actualiza automáticamente.

## Integración continua

[Validate catalog](../.github/workflows/validate.yml) usa permisos de lectura, valida los enlaces locales Markdown, las secciones y metadatos, ejecuta pruebas, comprueba los README, compara dos compilaciones y conserva el sitio durante siete días. Los PR comparan con su base y los pushes a main con el commit anterior. Los pushes a otras ramas ejecutan las comprobaciones independientes de la base. Consulta el [procedimiento de publicación](publicacion.md).

## Prueba de los reportes

Cada ficha muestra el identificador y la versión junto al botón de GitHub. Antes de enviar un informe real, comprueba los campos y evita datos personales. Los formularios mantienen las cinco valoraciones de 1 a 5. Estado es obligatorio. Minutos reales, resultados inicial y final y motivo de abandono son opcionales.

Los [ejemplos sintéticos](../tests/fixtures/reports.json) sirven para probar ambos idiomas sin publicar issues ficticios. Ambos formularios usan practice-report. El agregador también reconoce reporte-de-practica e informes previos sin estado. Consulta la [guía de calificaciones](calificaciones.md).

## Búsqueda y accesibilidad

Abre /es/ para el catálogo español o / para la portada inglesa. El buscador ignora mayúsculas y tildes y combina palabras de título, descripción, autor y categoría. Los filtros se aplican simultáneamente. El límite de minutos es inclusivo. La URL conserva la selección al recargar o cambiar de idioma. Las fichas siguen siendo legibles sin JavaScript.

Ejecuta `npm run build` y después `npm run test:browser` con Edge en Windows o Chrome en Linux. El recorrido prueba teclado, filtros, recarga y rutas a 360 y 1280 píxeles.
