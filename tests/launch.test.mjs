import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { parse } from 'yaml'
import { aggregate } from '../scripts/ratings.mjs'
import { badge } from '../scripts/launch.mjs'
import { catalog } from '../scripts/skills.mjs'
import { scores } from '../scripts/views.mjs'

const entries = catalog()
const examples = JSON.parse(readFileSync('tests/fixtures/reports.json','utf8'))
test('ES and EN issue lifecycle from form answers to badges and detail', () => {
  const reports = examples.map((example,i) => {
    const form = example.language === 'es' ? 'reporte-de-practica' : 'practice-report'
    const {body} = parse(readFileSync('.github/ISSUE_TEMPLATE/' + form + '.yml','utf8'))
    const text = body.filter(f => f.id).map(f => '### ' + f.attributes.label + '\n\n' + (example[f.id] ?? '_No response_')).join('\n\n')
    return {number:i+1,updated_at:'2026-12-01T00:00:00Z',user:{id:1},labels:[{name:'practice-report'}],body:text}
  })
  const [es,en] = examples.map(e => entries.find(s => s.path === 'skills/' + e.skill + '/SKILL.md'))
  const render = () => ({...aggregate(reports,entries),updated:'2026-12-01'})
  assert.match(badge(es,render()),/5.00\/5/)
  assert.match(badge(en,render()),/3.00\/5/)
  reports[0].body = reports[0].body.replace('Utilidad ★\n\n5','Utilidad ★\n\n2')
  assert.match(scores(es,render(),true),/Utilidad 2.00/)
  assert.match(badge(es,render()),/2.00\/5/)
  reports[1].labels = []
  assert.match(badge(en,render()),/No reports/)
  assert.equal(render().ratings['es/active-recall/1.0.0'].count,1)
})
