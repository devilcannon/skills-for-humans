# Contributing to Skills for Humans

[Español](CONTRIBUTING.es.md)

Thanks for wanting to improve how humans learn. There are three ways to contribute:

## 1. Practice and rate (the most valuable)

Practice evidence is the engine of this project. If you practiced a skill:

1. Open an issue with the **Practice report** template.
2. Rate each aspect with stars (1–5): clarity, ease of practice, usefulness, progress signals, and real time.
3. State the **version you practiced**, how many days you practiced it, and the situation where you used it.

A rating after completing the full period weighs more than one after two days: like Airbnb, you only rate if you stayed.

## 2. Improve an existing skill

- Open a PR with the change. Ideally cite the ratings or reports that motivate it.
- Bump the `version` in the frontmatter: major if the core idea or procedure changes fundamentally; minor if practice or signals improve; patch for wording or translation.
- If your variant is for a specific context (night-shift workers, new parents, students…), consider a fork or a derived skill that links to the original.

## 3. Create a new skill

1. Copy [`templates/SKILL.template.md`](templates/SKILL.template.md) to `skills/<language>/<category>/<skill-name>/SKILL.md`.
2. **One ability per skill.** A book can generate several skills; the book is the source, not the unit.
3. **Required** sections: core idea, when to use it, procedure, and progress signals.
4. The `description` must say in one line what you achieve and when to use it. If it doesn't fit in one line, the skill is poorly defined.
5. Declare `daily_time` and `duration` honestly: an explicit commitment filters expectations.
6. **Attribution without copying.** The skill is a distillation in your own words; cite the source in `source`, but do not copy text from the book.

## Translating

Create the skill in your language folder (`skills/<language>/…`) keeping the same structure and the same `name` when possible. If an improvement is born in one language, a PR can propagate it to the others.

## Code of conduct

This content is about people's lives, not just code. Be respectful, critique ideas rather than people, and remember that behind every rating there is someone who actually practiced.
