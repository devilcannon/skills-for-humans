<div align="center">
  <img src="assets/logo.svg" alt="Logo de Skills for Humans" width="160">
</div>

# Skills for Humans (SfH)

> *El conocimiento humano debería versionarse, practicarse y mejorarse en comunidad, al igual que el software.*
>
> *Human knowledge should be versioned, practiced, and improved in community, just like software.*

[English](README.md)

## Qué es esto

Los humanos aprendemos habilidades por varios métodos; uno de ellos son los libros. Pero un libro entrega conocimiento *declarativo* (qué hacer y por qué), no conocimiento *procedimental* (cómo ejecutarlo, cuándo aplicarlo, cómo saber si vas bien). El resultado típico: cientos de páginas leídas y una sola frase que queda como aprendizaje, sin plan de ejecución ni retroalimentación.

**Skills for Humans** es un punto medio entre una *skill de IA* y el aprendizaje de un libro. Cada skill es una habilidad atómica destilada en un formato ejecutable:

- **Idea central** — la frase que te queda, en una o dos líneas.
- **Cuándo usarla** — disparadores observables.
- **Procedimiento** — pasos ejecutables, no teoría.
- **Práctica** — ejercicio diario con progresión, tiempo y duración explícitos.
- **Señales de progreso** — cómo saber si vas bien *y* si vas mal.
- **Errores comunes** — lo que la gente hace mal al intentarla.

El libro es la *fuente*; la skill es la destilación. No es un resumen: un resumen comprime contenido, una skill lo convierte en un sistema de ejecución.

## Catálogo de skills

[Abrir catálogo](https://skills-for-humans.org/es/) · [Guía del piloto](https://skills-for-humans.org/es/piloto/) · [Coordinación](docs/organizacion-piloto.md) · [Registro](docs/semana-5.md) · [Seguimiento e informe](docs/semana-6.md)

<!-- catalog:start -->

| Skill | Categoría | Tiempo | Duración | Fuente | Valoraciones |
|---|---|---|---|---|---|
| [Recordar sin consultar apuntes](skills/es/aprendizaje/active-recall/SKILL.md) | aprendizaje | 10 min/día | 14 días | Make It Stick — Peter C. Brown, Henry L. Roediger III y Mark A. McDaniel. Ejercicio y registro diseñados para SfH. | [![Utilidad](https://skills-for-humans.org/badges/es/active-recall.svg)](https://skills-for-humans.org/es/skills/active-recall/) |
| [Explicar un concepto con palabras propias](skills/es/aprendizaje/explain-in-own-words/SKILL.md) | aprendizaje | 10 min/día | 7 días | Ejercicio original de Skills for Humans para el piloto. | [![Utilidad](https://skills-for-humans.org/badges/es/explain-in-own-words.svg)](https://skills-for-humans.org/es/skills/explain-in-own-words/) |
| [Formular una petición concreta](skills/es/comunicacion/concrete-request/SKILL.md) | comunicación | 5 min/día | 7 días | Ejercicio original de Skills for Humans para el piloto. | [![Utilidad](https://skills-for-humans.org/badges/es/concrete-request.svg)](https://skills-for-humans.org/es/skills/concrete-request/) |
| [Parafrasear para confirmar comprensión](skills/es/comunicacion/confirm-understanding/SKILL.md) | comunicación | 5 min/día | 7 días | Ejercicio original de Skills for Humans para el piloto. | [![Utilidad](https://skills-for-humans.org/badges/es/confirm-understanding.svg)](https://skills-for-humans.org/es/skills/confirm-understanding/) |
| [Encadenar hábitos (Habit Stacking)](skills/es/productividad/habit-stacking/SKILL.md) | productividad | 5 min/día | 21 días | Hábitos atómicos — James Clear | [![Utilidad](https://skills-for-humans.org/badges/es/habit-stacking.svg)](https://skills-for-humans.org/es/skills/habit-stacking/) |
| [Definir la siguiente acción](skills/es/productividad/next-action/SKILL.md) | productividad | 5 min/día | 7 días | Organízate con eficacia (Getting Things Done) — David Allen. Ejercicio y registro diseñados para SfH. | [![Utilidad](https://skills-for-humans.org/badges/es/next-action.svg)](https://skills-for-humans.org/es/skills/next-action/) |

<!-- catalog:end -->

## Cómo funciona la comunidad

- **Siempre la última versión.** Cada skill se versiona. Si algo de una versión anterior era mejor, se propone un PR para reintegrarlo o se crea una bifurcación (fork) con tu variante — el modelo open source aplicado al aprendizaje.
- **Mejora con evidencia.** Quien practica una skill la califica con estrellas por aspecto (claridad, facilidad de práctica, utilidad, señales de progreso, tiempo real), como se califica una estadía de Airbnb. La calificación por aspectos es un diagnóstico: dice exactamente qué sección hay que corregir.
- **Sin importar el idioma.** La estructura es universal; el contenido se traduce por carpetas (`skills/es/`, `skills/en/`, …). Cualquier humano puede ayudar a mejorar.

## Estructura

```
skills/
  es/                  # skills en español, por categoría
  en/                  # skills en inglés
templates/
  SKILL.template.es.md    # plantilla oficial de una skill
docs/
  ESPECIFICACION.md    # especificación completa del proyecto
```

## Contribuir

Lee [CONTRIBUTING.md](CONTRIBUTING.md). En resumen: usa la plantilla, una habilidad por skill, y trae evidencia de práctica cuando propongas cambios.

## Licencia

El contenido de las skills se publica bajo [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/): puedes compartirlo y adaptarlo, con atribución y bajo la misma licencia.
