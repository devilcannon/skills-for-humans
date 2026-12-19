# Contribuir a Skills for Humans

Gracias por querer mejorar cómo aprenden los humanos. Hay tres formas de contribuir:

## 1. Practicar y calificar (la más valiosa)

La evidencia de práctica es el motor del proyecto. Si practicaste una skill:

1. Abre un issue con la plantilla **Reporte de práctica**.
2. Califica con estrellas (1–5) cada aspecto: claridad, facilidad de práctica, utilidad, señales de progreso y tiempo real.
3. Indica la **versión que practicaste**, cuántos días la practicaste y en qué situación la usaste.

Una calificación tras completar el periodo pesa más que una tras dos días: como en Airbnb, solo calificas si te hospedaste.

## 2. Mejorar una skill existente

- Abre un PR con el cambio. Idealmente cita las calificaciones o reportes que lo motivan.
- Sube la `version` en el frontmatter: mayor si cambia la idea o el procedimiento de fondo; menor si mejora la práctica o las señales; parche si es redacción o traducción.
- Si tu variante es para un contexto específico (trabajadores nocturnos, padres primerizos, estudiantes…), considera una bifurcación o una skill derivada que enlace a la original.

## 3. Crear una skill nueva

1. Copia [`templates/SKILL.template.es.md`](templates/SKILL.template.es.md) a `skills/<idioma>/<categoría>/<nombre-de-la-skill>/SKILL.md`.
2. **Una habilidad por skill.** Un libro puede generar varias skills; el libro es la fuente, no la unidad.
3. Completa las seis secciones de la plantilla. Incluye un ejemplo, una forma de retomar la práctica y una medición.
4. La `description` debe decir en una línea qué logras y cuándo usarla. Si no cabe en una línea, la skill está mal definida.
5. Declara `daily_minutes` y `duration_days` con honestidad: el compromiso explícito filtra expectativas.
6. **Atribución sin copia.** La skill es una destilación con tus palabras; cita la fuente en `source`, pero no copies texto del libro.

## Traducir

Conserva `name` y `category`. Añade `translation` con `source_language` y `source_version` del original. Actualiza la referencia después de revisar los cambios.

## Validación local

Usa Node.js 22 o posterior. Desde la raíz ejecuta `npm ci`, `npm run validate` y `npm test`. Consulta la [taxonomía](docs/fase-1.md) y el [esquema](schemas/skill.schema.json). Los tiempos se expresan en enteros positivos. Escribe en `indicator` qué observar y en `completion` cuándo dar la práctica por completada.

## Código de conducta

El contenido trata sobre la vida de las personas, no solo código. Sé respetuoso, critica ideas y no personas, y recuerda que detrás de cada calificación hay alguien que practicó de verdad.

## Actualizar el catálogo

Ejecuta `npm run catalog` para regenerar las tablas de ambos README y el sitio en `dist/`. Incluye las tablas actualizadas en el PR. Ejecuta `npm run check` antes de subir los cambios. Consulta la [guía del generador](docs/catalogo.md).
