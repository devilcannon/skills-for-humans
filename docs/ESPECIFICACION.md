# Skills for Humans (SfH) — Especificación del proyecto

> *El conocimiento humano debería versionarse, practicarse y mejorarse en comunidad, al igual que el software.*

**Versión del documento:** 0.2 · 19 de diciembre de 2026
**Estado:** borrador de diseño, previo a implementación

---

## 1. El problema

Los humanos aprendemos habilidades por varios métodos; uno de ellos son los libros. Pero leer un libro y comprender el mensaje del autor no siempre es efectivo: el libro entrega conocimiento *declarativo* (qué hacer y por qué), no conocimiento *procedimental* (cómo ejecutarlo, cuándo aplicarlo, cómo saber si vas bien).

El resultado típico: cientos de páginas leídas y, al final, una sola frase que queda como aprendizaje. El resto fue tiempo invertido sin plan de ejecución ni retroalimentación. El libro se descarta, se busca otro, y el ciclo se repite.

Las fallas concretas del formato libro para instalar habilidades:

- **Sin práctica guiada.** El lector queda solo justo en la parte difícil: aplicar.
- **Sin retroalimentación.** Nadie le dice si lo está haciendo bien o mal.
- **Consejo genérico.** Escrito para millones de lectores, no para un contexto concreto.
- **Inspiración confundida con cambio.** La motivación al terminar se siente como progreso, pero no instala nada.
- **Sin costo explícito.** El libro nunca dice cuánto tiempo diario ni cuántos días toma instalar el hábito.
- **Errores congelados.** Se imprime una vez; sus fallas no se corrigen con la experiencia de los lectores.

## 2. La idea

Crear un punto medio entre una *skill de IA* y el aprendizaje de un libro.

Una skill de IA es un paquete reutilizable de instrucciones: nombre, descripción (disparador), procedimiento y reglas, que el agente carga solo cuando la tarea lo amerita. Una **skill para humanos** toma esa estructura y le agrega las tres piezas que un humano necesita y un agente no:

1. **Disparadores** — saber *cuándo* aplicar.
2. **Práctica deliberada** — ejercitar hasta instalar.
3. **Retroalimentación** — saber si vas bien o mal.

El libro es la *fuente*; la skill es la destilación ejecutable. No es un resumen: un resumen comprime contenido, una skill lo convierte en un sistema de ejecución. El libro de 300 páginas se vuelve una tarjeta de una página usable el lunes en la mañana.

**Restricción de diseño (anti-bucle):** esto no es un libro sobre cómo optimizar el consumo de otros libros. Es un repositorio vivo del que se *descarga* la skill que se necesita, igual que un agente carga solo la skill relevante.

**Manifiesto:** *el conocimiento humano debería versionarse, practicarse y mejorarse en comunidad, igual que el software.*

## 3. Principios

1. **Atomicidad.** Una skill = una habilidad. Un libro puede generar varias skills; el libro es la fuente, no la unidad. Esto la hace descargable y practicable.
2. **Contenido como código.** Las skills viven como archivos Markdown en un repositorio Git, con plantilla fija, versionado y revisión por pares.
3. **Mejora con evidencia.** Los cambios vienen de gente que *ejecutó* la skill, no solo que la leyó.
4. **Idioma-agnóstico.** La estructura es universal; el contenido se traduce. Cualquier humano, sin importar su idioma, puede ayudar a mejorar.
5. **Siempre la última versión.** Se usa la versión vigente. Si algo de una versión anterior era mejor, se propone un PR para reintegrarlo o se crea una bifurcación (fork) — el modelo open source aplicado al aprendizaje.
6. **Costo explícito.** Cada skill declara su tiempo de práctica diario y su duración estimada antes de empezar.

## 4. Formato de la skill

### 4.1 Plantilla

```markdown
---
name: nombre-de-la-skill
description: Qué logras con ella y cuándo usarla, en una línea
category: productividad
difficulty: principiante | intermedio | avanzado
daily_time: 10m
duration: 21 días
source: Libro / autor / experiencia de donde salió
language: es
version: 1.0.0
---

# Nombre de la skill

## Idea central
La frase que te queda. Una o dos líneas máximo.

## Cuándo usarla
- Disparadores observables: situaciones concretas donde aplica.

## Procedimiento
1. Paso ejecutable...
2. Paso ejecutable...

## Práctica
- Ejercicio diario y cómo progresa semana a semana.

## Señales de progreso
- Vas bien si... (indicadores observables)
- Vas mal si...

## Errores comunes
- Lo que la gente hace mal al intentarla.
```

### 4.2 Razonamiento de cada pieza

| Pieza | Función |
|---|---|
| `description` | Disparador: lo primero que se lee para decidir "esto me sirve ahora". Si no se resume en una línea cuándo usarla, la skill está mal definida. |
| `daily_time` / `duration` | El compromiso explícito: filtra expectativas antes de empezar. |
| `version` | La comunidad mejora el procedimiento con evidencia; la práctica personal queda atada a una versión conocida. |
| `source` | Atribución honesta. La skill nace de una fuente, pero no es la fuente. |
| Señales en dos direcciones | "Vas mal si" detecta el error temprano: es la mitad de la retroalimentación. |

### 4.3 Mínimo obligatorio

Para aceptar una skill nueva (PR), son **obligatorias**: idea central, cuándo usarla, procedimiento y señales de progreso. El resto (práctica detallada, errores comunes) puede nacer básico y crecer con la comunidad.

### 4.4 Estructura del repositorio

```
skills/
  es/
    productividad/
      nombre-de-la-skill/
        SKILL.md
        field-reports.md      (opcional, fase 1)
  en/
    productivity/
      skill-name/
        SKILL.md
templates/
  SKILL.template.md
.github/
  ISSUE_TEMPLATE/
    reporte-de-practica.yml
  workflows/
    validar-plantilla.yml
README.md
CONTRIBUTING.md
LICENSE
```

- **Idiomas como carpetas** (`es/`, `en/`, …). Una mejora en un idioma puede propagarse a los demás vía PR.
- **Validación automática (CI):** cada PR se revisa contra la plantilla (frontmatter completo, secciones obligatorias presentes). Sin esto, el repo se llena de texto libre y vuelve a ser un libro desordenado.
- **Licencia de contenido:** CC BY-SA 4.0 (atribución + compartir igual), coherente con el espíritu open source.

## 5. Evidencia de práctica: calificación por aspectos

Llenar un archivo de bitácora es evidencia débil: nadie lo lee completo. En su lugar, cada práctica se califica con **estrellas por aspecto**, como se califica una estadía de Airbnb. La calificación por aspectos convierte la evidencia en datos accionables: es un diagnóstico, no solo un aplauso.

### 5.1 Aspectos calificables (1–5 estrellas)

| Aspecto | Pregunta que responde | Si sale bajo, se corrige… |
|---|---|---|
| **Claridad** | ¿El procedimiento se entiende sin releerlo tres veces? | La redacción del procedimiento |
| **Facilidad de práctica** | ¿El ejercicio diario encaja en la vida real? | El diseño de la práctica |
| **Utilidad** | ¿Sirvió en la situación real para la que se descargó? | La idea central / disparadores |
| **Señales de progreso** | ¿Pudiste saber si ibas bien o mal sin adivinar? | La sección de señales |
| **Tiempo real** | ¿El tiempo diario estimado fue honesto? | Los metadatos `daily_time` / `duration` |

Ejemplo de lectura: 5★ en utilidad y 2★ en claridad = la idea es buena, la redacción falla. Ningún libro puede recibir esa señal.

### 5.2 Reglas de la calificación

1. **Ligada a la versión practicada.** Si practicaste la 1.0 y la skill va en la 2.1, tu calificación pertenece a la 1.0. Así se verifica si las mejoras realmente mejoran.
2. **Contexto mínimo obligatorio:** días practicados y situación de uso. Una calificación tras 2 días no pesa igual que tras completar el periodo (como Airbnb: solo calificas si te hospedaste).
3. **Comentario opcional** junto a las estrellas, para el matiz que el número no captura.

### 5.3 Dónde vive (por fase)

- **Fase 1:** plantilla de *issue* en GitHub ("Reporte de práctica") con los campos de estrellas; un proceso automático agrega promedios por skill y por versión, y los muestra en el README/catálogo como insignias.
- **Fase 2:** formulario en la web, con la misma estructura de datos.

## 6. Arquitectura por fases

El repositorio es la *fuente de verdad*; la web es la *capa de experiencia*. El proyecto dejó de ser "un simple repositorio" en cuanto apareció el seguimiento de práctica y la calificación: eso ya es un producto web.

### Fase 0 — Definición (actual)
- [x] Formato de skill y mínimo obligatorio
- [x] Sistema de calificación por aspectos
- [x] Nombre del proyecto: **Skills for Humans (SfH)**
- [ ] Categorías iniciales (taxonomía cerrada y corta)

### Fase 1 — MVP: repo + sitio estático
Objetivo: validar que la gente practica y califica, sin construir cuentas ni backend.

- Repositorio público con plantilla, guía de contribución y CI de validación.
- **5–10 skills semilla** bien hechas (destiladas de libros conocidos y de experiencia propia), en español primero.
- Sitio estático generado desde el Markdown (GitHub Pages): catálogo buscable/filtrable por categoría, dificultad y tiempo diario; página por skill con sus estrellas agregadas.
- Reportes de práctica vía issue template; agregación automática de calificaciones.
- **Criterio de éxito:** practicantes externos completan skills y dejan calificaciones; llegan PRs de mejora o traducción sin pedirlos.

### Fase 2 — Producto web
Objetivo: cerrar el ciclo de ejecución que el libro nunca dio.

- Cuentas de usuario.
- **"Instalar" una skill** = inscribirse a practicarla: seguimiento de días, racha, recordatorios y repetición espaciada.
- Calificación por aspectos dentro de la web (misma estructura de datos de la fase 1).
- Las mejoras propuestas desde la web se convierten en PRs al repo, revisados por mantenedores.
- Stack sugerido: el del autor (.NET + Angular), con el repo Git como fuente de contenido sincronizada.
- **Criterio de éxito:** retención de práctica (usuarios que completan el periodo declarado) medible y creciente.

### Fase 3 — Comunidad y variantes
- Bifurcaciones como variantes de primera clase: adaptaciones por contexto (trabajadores nocturnos, padres primerizos, estudiantes) que pueden volver al tronco si demuestran ser mejores.
- Mantenedores por categoría e idioma; proceso de revisión documentado.
- Traducciones comunitarias con propagación de mejoras entre idiomas.
- Posible API pública de skills (otros productos pueden consumir el catálogo).

## 7. Modelo de datos (fase 2, borrador)

- **Skill**: slug, categoría, dificultad, tiempo diario, duración, fuente, versión vigente.
- **SkillVersion**: skill, versión, contenido (referencia al commit en el repo), fecha, notas de cambio.
- **Translation**: skill, idioma, versión base traducida.
- **Practice** (inscripción): usuario, skill, versión al inscribirse, fecha de inicio, días completados, estado.
- **Rating**: práctica, versión practicada, estrellas por aspecto (claridad, facilidad, utilidad, señales, tiempo real), días practicados, situación, comentario, fecha.
- **Proposal**: usuario, skill, cambio sugerido → se materializa como PR en el repo.

## 8. Gobernanza

- **Mantenedores** revisan PRs contra la plantilla y la evidencia: un cambio al procedimiento idealmente cita calificaciones o reportes que lo motivan.
- **Versionado semántico adaptado:** mayor = cambia la idea o el procedimiento de fondo; menor = mejora de práctica/señales; parche = redacción/traducción.
- **Código de conducta** breve desde el día uno; el contenido es sobre la vida de las personas, no solo código.

## 9. Riesgos y preguntas abiertas

1. **Calidad desigual:** sin curaduría, el catálogo se llena de skills flojas. Mitigación: plantilla estricta + mantenedores + estrellas visibles (las malas se hunden solas).
2. **Consejo dañino:** categorías como salud o finanzas exigen revisión extra y descargos claros; quizá excluirlas del MVP.
3. **Derechos de autor:** la skill es destilación con atribución, no copia del libro; la guía de contribución debe prohibir texto copiado.
4. **Arranque en frío:** sin practicantes no hay calificaciones; sin calificaciones no hay mejora. Mitigación: skills semilla fuertes y practicarlas públicamente.
5. **¿Calificar al terminar el periodo o en cada uso real?** (decisión pendiente; afecta el diseño del reporte).

## 10. Decisiones tomadas

| Fecha | Decisión |
|---|---|
| 2026-12-19 | Granularidad atómica: una skill por habilidad, el libro es la fuente. |
| 2026-12-19 | Mínimo obligatorio: idea central, cuándo usarla, procedimiento, señales de progreso. |
| 2026-12-19 | Evidencia = calificación por aspectos con estrellas (modelo Airbnb), no archivo de bitácora. |
| 2026-12-19 | Siempre la última versión; reintegración vía PR o bifurcación (modelo open source). |
| 2026-12-19 | El proyecto es repo (fuente de verdad) + web (experiencia), por fases. |
| 2026-12-19 | Nombre: **Skills for Humans (SfH)**, sobre Human Knowledge (HK). Manifiesto: "El conocimiento humano debería versionarse, practicarse y mejorarse en comunidad, al igual que el software." |
