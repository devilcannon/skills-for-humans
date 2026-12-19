# Fase 1 · Contrato de contenido

## Taxonomía cerrada

Elige la categoría por el resultado principal. Si explicar sirve para comprobar lo que recuerdas, usa aprendizaje. Si buscas que otra persona te entienda, usa comunicación.

| ID estable | Carpeta ES | Carpeta EN | Alcance |
|---|---|---|---|
| productivity | productividad | productivity | Organizar acciones, tiempo y rutinas |
| learning | aprendizaje | learning | Recordar, explicar y aplicar conocimiento |
| communication | comunicacion | communication | Escuchar, intercambiar y confirmar información |

El registro de rutas está en [categories.json](../data/categories.json). La carpeta en español para comunicación se escribe sin tilde. Una nueva categoría requiere actualizar registro, esquema y pruebas en el mismo PR.

| Dificultad | Criterio de inclusión |
|---|---|
| beginner | Principiante que puede seguir el ejemplo sin práctica previa |
| intermediate | Nivel intermedio que requiere dominar un paso previo |
| advanced | Nivel avanzado que exige adaptar el procedimiento de forma autónoma |

## Datos y revisión

Usa [el esquema](../schemas/skill.schema.json). La clave de catálogo es la pareja de nombre e idioma. Para los reportes añade la versión practicada. Mantén los nombres de carpeta actuales y escribe los identificadores en inglés en el YAML.

- El esquema 1 usa minutos y días enteros positivos. El lector normaliza daily_time y duration en fichas históricas. Una duración contradictoria se rechaza. Los campos de medición ausentes en el historial quedan sin definir.
- Una traducción incluye translation.source_language y translation.source_version. El equipo toma español como referencia editorial para la edición 1.1.0 de habit-stacking. Una referencia atrasada genera una advertencia.
- Antes de sustituir una edición publicada, conserva su commit, ruta, idioma, duración y versión en [releases.json](../data/releases.json). El archivo incluye las dos ediciones 1.0.0. La edición vigente se consulta en SKILL.md.
- El autor comprueba fuente, ejemplo, disparador, acción mínima, recuperación y forma de registrar el resultado. Un revisor distinto prueba el recorrido sin instrucciones adicionales y compara las traducciones. Los mantenedores asignan personas en cada PR.

## Catálogo inicial y responsabilidades propuestas

| Ficha | Autoría | Revisión |
|---|---|---|
| Encadenar hábitos | Edición de productividad | Revisión bilingüe |
| Definir la siguiente acción | Edición de productividad | Practicante externo |
| Recordar sin consultar apuntes | Edición de aprendizaje | Practicante externo |
| Explicar con palabras propias | Edición de aprendizaje | Practicante externo |
| Parafrasear para confirmar comprensión | Edición de comunicación | Practicante externo |
| Formular una petición concreta | Edición de comunicación | Practicante externo |

## Medición del piloto

En la versión 1.1.0 de Encadenar hábitos se mantiene el mínimo inicial, se permite ampliar desde el día 8 y se separan oportunidades y días practicados. El equipo propone como criterio de constancia completar al menos el 80 % de los días, redondeando hacia arriba, y llegar al final del periodo. En 21 días son 17. El criterio pertenece al piloto y no se atribuye al libro.

## Operación

Con Node.js 22 o superior, ejecutar desde la raíz:

```sh
npm ci
npm run validate
npm test
```

La referencia previa a esta semana es [94a2dd8](https://github.com/devilcannon/skills-for-humans/tree/94a2dd85f6f663003d818945409076f09c7e0283). Pages publica desde la raíz de main. Durante la revisión, el dominio respondió por HTTPS con estado 200 y la opción de forzar HTTPS estaba desactivada. Los formularios necesitan las etiquetas practice-report y reporte-de-practica. La automatización de CI y la agregación de reportes corresponden a las semanas siguientes.
