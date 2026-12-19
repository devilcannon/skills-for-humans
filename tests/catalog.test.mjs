import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { parse } from 'yaml'
import { catalog } from '../scripts/skills.mjs'
import { checkVersion, checkLinks } from '../scripts/checks.mjs'

const read = p => readFileSync(p, 'utf8')
const entries = catalog()
test('reject changes without a higher semantic version', () => {
  const {path} = entries[0]
  const old = read(path)
  const changed = old + '\nExtra text'
  assert.throws(() => checkVersion(path,old,changed), /increment version/)
  assert.throws(() => checkVersion(path,old,changed.replace(/^version: .+$/m,'version: 0.9.9')), /increment version/)
  checkVersion(path,old,changed.replace(/^version: .+$/m,'version: 10.0.0'))
  checkVersion(path,old,old.replaceAll('\r\n','\n'))
})
test('check local links and image paths', () => {
  checkLinks('README.md','[A](docs/fase-1.md#datos) ![B](assets/logo.svg)')
  assert.throws(() => checkLinks('README.md','[A](not_here.md)'), /broken link/)
  assert.throws(() => checkLinks('README.md','![B](assets/missing.png)'), /broken link/)
})
test('all editions include a stable url and content', () => {
  for (const s of entries) {
    assert.equal(s.url, '/' + s.language + '/skills/' + s.name + '/')
    assert.ok(s.body.startsWith('# ' + s.title))
  }
})
for (const report of JSON.parse(read('tests/fixtures/reports.json'))) {
  test('report form matches fixture ' + report.language, () => {
    const file = report.language === 'es' ? 'reporte-de-practica' : 'practice-report'
    const form = parse(read('.github/ISSUE_TEMPLATE/' + file + '.yml'))
    const fields = form.body.filter(f => f.id)
    assert.equal(new Set(fields.map(f => f.id)).size, fields.length)
    assert.equal(fields.filter(f => f.attributes.label.includes('★')).length,5)
    assert.ok([...entries, ...JSON.parse(read('data/releases.json'))].some(s => s.path === 'skills/' + report.skill + '/SKILL.md' && s.version === report.version))
    for (const field of fields) {
      if (field.validations?.required) assert.ok(report[field.id], field.id)
      if (field.type === 'dropdown') assert.ok(field.attributes.options.includes(report[field.id]))
    }
  })
}
