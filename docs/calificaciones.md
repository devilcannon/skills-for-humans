# Calificaciones del catálogo

Ejecuta `npm run ratings` desde la raíz para actualizar [data/ratings.json](../data/ratings.json) con los issues públicos de devilcannon/skills-for-humans. Después ejecuta `npm run check`. El sitio usa la última copia guardada y publica dist/ratings.json sin identificadores de cuenta ni texto de los informes. La compilación ordinaria no consulta GitHub.

## Entrada y validación

El lector admite GITHUB_TOKEN opcional con lectura de issues. Recorre todas las páginas, incluidos los issues cerrados. Si falla una petición, el comando termina antes de reemplazar la última copia. Los números de informes rechazados solo aparecen en la consola para revisión.

- Se acepta practice-report o reporte-de-practica. Se excluyen PR, pruebas y etiquetas spam, invalid y duplicate. Retirar ambas etiquetas excluye el informe en el siguiente cálculo.
- Los encabezados de GitHub se interpretan según las dos plantillas YAML. Conserva sus textos o añade compatibilidad al cambiarlos.
- Se exige una edición conocida en el catálogo o releases.json, contexto, días enteros positivos y las cinco estrellas entre 1 y 5. El estado ausente se cuenta como desconocido.
- Por cuenta, idioma, habilidad y versión se conserva el informe válido más reciente según updated_at. Desempata el número mayor de issue. No se suman días de ediciones sucesivas.

## Lectura

Cada aspecto conserva su propia media simple y ponderada. El peso es el menor entre 1 y días practicados divididos por la duración de la edición. Con 5 estrellas después de 7 días de 7 y 2 después de 2 días de 7, la media ponderada es 4,33 y la simple 3,50. La interfaz redondea a dos decimales. Las medias permanecen en null sin datos. De uno a cuatro reportes se muestra «Muestra inicial».

El contador de completados refleja el estado declarado por quien practica. La comprobación del umbral del 80 % del piloto requiere conciliar los registros del piloto. La ponderación puede ocultar abandonos tempranos. Consulta también la media simple antes de proponer cambios.

El flujo Publish catalog actualiza los resultados por eventos, a diario y bajo demanda. Las insignias muestran utilidad ponderada y tamaño de muestra. La ficha conserva los cinco aspectos. Las pruebas sintéticas nunca alimentan la copia publicada.
