<div align="center">
  <img src="assets/logo.svg" alt="Skills for Humans logo" width="160">
</div>

# Skills for Humans (SfH)

> *Human knowledge should be versioned, practiced, and improved in community, just like software.*

[Español](README.es.md)

## What is this

Humans learn skills through many methods; one of them is books. But a book delivers *declarative* knowledge (what to do and why), not *procedural* knowledge (how to execute it, when to apply it, how to tell if you're doing it right). The typical result: hundreds of pages read and a single sentence that sticks as the lesson, with no execution plan and no feedback.

**Skills for Humans** is a middle ground between an *AI skill* and learning from a book. Each skill is one atomic ability distilled into an executable format:

- **Core idea** — the sentence that sticks, in one or two lines.
- **When to use it** — observable triggers.
- **Procedure** — executable steps, not theory.
- **Practice** — a daily exercise with progression, explicit time and duration.
- **Progress signals** — how to tell if you're doing well *and* if you're doing badly.
- **Common mistakes** — what people get wrong when they try it.

The book is the *source*; the skill is the distillation. It is not a summary: a summary compresses content, a skill turns it into an execution system.

## Skills catalog

[Browse catalog](https://skills-for-humans.org/#catalog) · [Pilot guide](https://skills-for-humans.org/en/pilot/) · [Enrollment (ES)](docs/semana-5.md) · [Follow-up and report (ES)](docs/semana-6.md)

<!-- catalog:start -->

| Skill | Category | Time | Duration | Source | Ratings |
|---|---|---|---|---|---|
| [Habit Stacking](skills/en/productivity/habit-stacking/SKILL.md) | productivity | 5 min/day | 21 days | Atomic Habits — James Clear | [![Usefulness](https://skills-for-humans.org/badges/en/habit-stacking.svg)](https://skills-for-humans.org/en/skills/habit-stacking/) |

<!-- catalog:end -->

## How the community works

- **Always the latest version.** Every skill is versioned. If something in a previous version was better, open a PR to bring it back or fork your own variant — the open source model applied to learning.
- **Improvement through evidence.** Whoever practices a skill rates it with stars per aspect (clarity, ease of practice, usefulness, progress signals, real time), the way you rate an Airbnb stay. Aspect-based ratings are a diagnosis: they say exactly which section needs fixing.
- **Regardless of language.** The structure is universal; content is translated by folder (`skills/es/`, `skills/en/`, …). Any human can help improve it.

## Structure

```
skills/
  es/                  # skills in Spanish, by category
  en/                  # skills in English
templates/
  SKILL.template.md    # official skill template
docs/
  ESPECIFICACION.md    # full project specification (Spanish)
```

## Contributing

Read [CONTRIBUTING.md](CONTRIBUTING.md). In short: use the template, one ability per skill, and bring practice evidence when you propose changes.

## License

Skill content is published under [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/): you may share and adapt it, with attribution and under the same license.
