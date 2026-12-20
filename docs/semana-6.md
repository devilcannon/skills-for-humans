# Semana 6 · Seguimiento y revisión de dificultades

El periodo de trabajo corresponde a los días 8 a 14 de cada grupo. Usa las fechas reales de inicio. El panel se abre sin conexión y no envía mensajes, solicita datos a terceros ni cambia el sitio.

## Abrir la sesión

1. Ejecuta `npm run pilot` después de instalar las dependencias o abre directamente el HTML de la semana 6. Elige **Abrir registro** y selecciona la última copia privada de la semana 5. Los registros antiguos sin historial son válidos. Conserva los controles ya marcados.
2. Verifica la fecha del grupo y el número de registros. No vuelvas a guardar el archivo actualizado utilizando el panel anterior porque su editor no conoce los controles históricos.
3. Revisa la agenda ordenada por fecha. Incluye incorporaciones tardías identificadas por separado. El panel de dificultades y el informe se limitan a la cohorte principal.

## Plan de trabajo

| Momento | Coordinación | Qué registrar |
|---|---|---|
| Días 8 y 9 | Conciliar los programas de siete días y revisar los controles omitidos | Cierre completo o parcial, abandono declarado o falta de respuesta tras el último intento |
| Días 10 a 12 | Atender los obstáculos abiertos y comprobar si el apoyo acordado funcionó | Fecha, días acumulados, categoría, resultado y siguiente contacto si procede |
| Días 13 y 14 | Confirmar el cierre de los programas de catorce días y el segundo control de los de veintiuno | Medida en la unidad inicial, días, estado y número de informe solo con permiso |
| Fin del corte | Revisar datos faltantes y emitir el informe intermedio | Mantener los casos sin resolver en la agenda privada de la semana 7 |

## Actualizar a una persona

Selecciona **Actualizar**, corrige los días acumulados y el estado. Elige un resultado en el historial para añadir una observación. Usa **Sin contestación** si no recibiste respuesta. En ese caso deja la dificultad en **Ninguno**. Si la persona sigue en curso, indica la próxima fecha acordada. Una llamada o mensaje sin respuesta no cierra el programa.

Marca por separado la casilla del control intermedio si se completó. Los controles finales se registran con el estado **Cierre**. La agenda deja de programar contactos de seguimiento al cerrar o abandonar. Para resolver un obstáculo, selecciona la misma categoría y **Resuelto**. Usa un control por categoría y conserva los días acumulados. Si necesitas corregir el último control, quítalo y vuelve a introducirlo antes de aplicar.

Pulsa **Aplicar al registro** y después **Guardar registro**. Comprueba que puedes volver a abrir el JSON. Sigue el [protocolo de privacidad](organizacion-piloto.md). Guarda los archivos en un espacio privado fuera de Git. No copies conversaciones ni nombres.

## Mensajes para adaptar en privado

**Revisión de las dificultades**

> ¿Qué paso te ha costado más esta semana? Si probaste el ajuste que acordamos, ¿te permitió retomar la práctica? Dime solo cuántos días llevas y qué ayuda te serviría. Puedes dejar de participar en cualquier momento.

**Día 14, programa de dos semanas**

> Hoy termina tu periodo de práctica. ¿Cuántos días pudiste completar? Si te resulta cómodo, comparte el resultado final con la misma unidad del primer día. Una respuesta privada es suficiente. Si ya publicaste un informe en GitHub, indícame su número solo si autorizas que lo vinculemos.

**Día 14, programa de tres semanas**

> Queda una semana. ¿Cuántos días apareció tu ancla y cuántas veces pudiste realizar la acción justo después? Si te resultó difícil, podemos revisar el mínimo que elegiste manteniendo la misma versión.

## Generación y lectura del informe

En el panel, **Descargar informe intermedio** genera un Markdown con los datos actuales. Para incluir el recuento independiente de issues públicos, ejecuta desde la raíz en PowerShell:

```powershell
$env:SFH_REGISTER = 'D:\privado\registro.json'
npm run interim -- --github
Remove-Item Env:SFH_REGISTER
```

La ruta es un ejemplo. La opción `--github` solo lee issues públicos del repositorio. El archivo no se transmite. Sin esa opción, la generación funciona sin red. Si no hay registro disponible, deja SFH_REGISTER sin definir para generar un corte de disponibilidad sin estimar resultados personales. El informe queda en `pilot-local/` y se reemplaza al repetir el corte en la misma fecha.

El denominador provisional incluye únicamente inicios cuyo plazo ya venció. Conserva en él abandonos y casos sin respuesta. Para la evaluación final usa todos los inicios del grupo. Una dificultad repetida cuenta una vez por persona y categoría. Que quede sin resolución documentada no prueba que persista. Los informes públicos no se vinculan automáticamente. No cambies la duración de una habilidad a mitad de práctica y no publiques resultados que permitan identificar grupos pequeños.
