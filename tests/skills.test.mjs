import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { catalog, checkCatalog, parseSkill } from '../scripts/skills.mjs'

const read = path => readFileSync(path, 'utf8')
const releases = JSON.parse(read('data/releases.json'))
const raw = read(releases[0].path)
const es = parseSkill(raw)
const en = parseSkill(read(releases[1].path))

test('language editions agree and source version is current', () => {
  checkCatalog(catalog(), assert.fail)
  for (const key of ['name', 'category', 'difficulty', 'daily_minutes', 'duration_days']) {
    assert.equal(es[key], en[key])
  }
})
test('all category paths work in both languages', () => {
  const categories = JSON.parse(read('data/categories.json'))
  assert.deepEqual(Object.keys(categories).sort(), JSON.parse(read('schemas/skill.schema.json')).properties.category.enum.sort())
  for (const [key, paths] of Object.entries(categories)) {
    for (const {path, language} of releases.slice(0,2)) {
      parseSkill(read(path).replace('category: productivity', 'category: ' + key),
        'skills/' + language + '/' + paths[language] + '/habit-stacking/SKILL.md')
    }
  }
})
test('historical metadata normalizes without invented measurements', () => {
  for (const {path, language} of releases.slice(0,2)) {
    const old = read(path).replace(/^schema_version: .*$/m, '').replace(/^indicator: .*$/m, '')
      .replace(/^completion: .*$/m, '').replace('daily_minutes: 5','daily_time: 5m')
      .replace('duration_days: 21', language === 'es' ? 'duration: 21 días' : 'duration: 21 days')
      .replace('category: productivity', language === 'es' ? 'category: productividad' : 'category: productivity')
      .replace('difficulty: beginner', language === 'es' ? 'difficulty: principiante' : 'difficulty: beginner')
    const skill = parseSkill(old,path)
    assert.equal(skill.indicator, undefined)
    assert.equal(skill.duration_days,21)
    assert.equal(skill.daily_minutes,5)
  }
})
for (const [before, after] of [
  ['duration_days: 21','duration_days: 0'], ['daily_minutes: 5','daily_minutes: 1.5'],
  ['daily_minutes: 5','daily_minutes: 5\ndaily_time: 6m'], ['category: productivity','category: other'],
  ['version: 1.1.0','version: v1'], ['## Práctica','## Otro'], ['indicator:', 'typo:']
]) test('reject ' + after, () => assert.throws(() => parseSkill(raw.replace(before,after))))
test('identity and translation checks', () => {
  assert.throws(() => parseSkill(raw, releases[1].path), /Expected/)
  assert.throws(() => checkCatalog([es,es]), /Duplicate/)
  assert.throws(() => checkCatalog([en]), /Invalid source/)
  const alerts = []
  checkCatalog([{...es, version:'2.0.0'},en], msg => alerts.push(msg))
  assert.equal(alerts.length,1)
})
