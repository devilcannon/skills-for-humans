# Publicación y recuperación

El dominio es https://skills-for-humans.org/. La fuente editorial sigue en skills/. La plantilla web es templates/home.html. Los cambios se prueban primero en una rama y después se integran en main. El responsable de publicación comprueba el flujo, la URL y el registro de la ejecución. No se guardan credenciales en Git.

## Publicar

1. Instala Node.js 22 o posterior y ejecuta `npm ci --ignore-scripts`. Ejecuta `npm run ratings`, `npm run catalog`, `npm run check` y `npm run test:browser`.
2. Mientras Pages mantenga la publicación desde la raíz, ejecuta `npm run snapshot` antes de integrar. Revisa los cambios en las páginas generadas y las insignias. Si se retira una ficha, revisa también sus rutas antiguas y las redirecciones. El contenido generado en dist/ es la referencia.
3. [Publish catalog](../.github/workflows/publish.yml) se ejecuta al actualizar main, al modificar issues y cada día a las 05:23 UTC. También admite ejecución manual sobre main. Cada ejecución vuelve a leer los issues, incluidos los cerrados, y procesa la versión actual de main. Los trabajos se serializan. El flujo espera a que termine la publicación de rama de Pages antes de desplegar el artefacto actualizado y comprueba que el SHA-256 de ratings.json servido por el dominio coincida con el archivo de ese artefacto.
4. La preparación solo lee el repositorio y los issues. El despliegue recibe únicamente permisos de Pages y de identidad del trabajo. Si falla la descarga, la validación o la navegación, el flujo no publica el artefacto. La copia de datos en Git es una referencia para compilaciones locales, no un registro en vivo.
5. Comprueba `npm run smoke` después de la propagación. Verifica fecha UTC en /ratings.json y las insignias servidas directamente por el dominio. GitHub puede almacenar las imágenes de los README en caché.

## Recuperar una versión

En Actions, identifica una ejecución satisfactoria de Publish catalog en main. Durante 30 días, usa Run workflow en main e indica su identificador numérico en restore_run. El flujo valida el origen y descarga stable-site, vuelve a probar la navegación y publica esa copia. Sin identificador se recalculan los datos actuales.

La restauración es temporal. Antes de la siguiente actualización corrige la causa en main o revierte el cambio responsable mediante un commit revisado. Si el artefacto expiró, recompila desde la etiqueta estable en una rama separada. Conserva los informes y evita reescribir el historial. Tras restaurar, verifica portada, /es/, una ficha, una insignia y /ratings.json.

Referencia anterior al MVP: [94a2dd8](https://github.com/devilcannon/skills-for-humans/commit/94a2dd85f6f663003d818945409076f09c7e0283). La [guía de coordinación](organizacion-piloto.md) cubre la validación humana previa al comienzo del piloto.
