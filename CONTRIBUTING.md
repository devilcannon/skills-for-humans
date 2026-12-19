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

1. Copia [`templates/SKILL.template.md`](templates/SKILL.template.md) a `skills/<idioma>/<categoría>/<nombre-de-la-skill>/SKILL.md`.
2. **Una habilidad por skill.** Un libro puede generar varias skills; el libro es la fuente, no la unidad.
3. Secciones **obligatorias**: idea central, cuándo usarla, procedimiento y señales de progreso.
4. La `description` debe decir en una línea qué logras y cuándo usarla. Si no cabe en una línea, la skill está mal definida.
5. Declara `daily_time` y `duration` con honestidad: el compromiso explícito filtra expectativas.
6. **Atribución sin copia.** La skill es una destilación con tus palabras; cita la fuente en `source`, pero no copies texto del libro.

## Traducir

Crea la skill en la carpeta de tu idioma (`skills/<idioma>/…`) manteniendo la misma estructura y el mismo `name` cuando sea posible. Si una mejora nace en un idioma, un PR puede propagarla a los demás.

## Código de conducta

El contenido trata sobre la vida de las personas, no solo código. Sé respetuoso, critica ideas y no personas, y recuerda que detrás de cada calificación hay alguien que practicó de verdad.
