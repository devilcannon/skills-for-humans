import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { aggregate, download } from '../scripts/ratings.mjs'
import { scores } from '../scripts/views.mjs'
import { catalog } from '../scripts/skills.mjs'
const all = [...catalog(), ...JSON.parse(readFileSync('data/releases.json'))]
const skill = all.find(s => s.name === 'next-action')
const id = 'es/next-action/1.0.0'
const build = issues => aggregate(issues,all)
function report(n,days=7,rating=5) {
  const fields = {'Skill practicada':'es/productividad/next-action','Versión practicada':'1.0.0',
    'Días practicados':days,'Situación de uso':'contexto privado','Estado de la práctica':'Completada',
    'Claridad ★':rating,'Facilidad de práctica ★':3,'Utilidad ★':4,'Señales de progreso ★':2,'Tiempo real ★':1}
  return {number:n,user:{id:n,login:'confidencial'},updated_at:'2026-12-01T00:00:00Z',
    labels:[{name:'practice-report'}],body:Object.entries(fields).map(([k,v])=>'### '+k+'\n\n'+v).join('\n\n')}
}
test('weights, cap, sample size, display and privacy',()=>{
  const result = build([report(1),report(2,2,2)])
  const row = result.ratings[id]
  assert.ok(Math.abs(row.weighted.clarity-13/3)<1e-9)
  assert.equal(row.simple.clarity,3.5)
  assert.equal(row.weighted.time,1)
  assert.equal(row.count,2)
  assert.equal(row.completed,2)
  assert.equal(build([report(1,70),report(2,2,2)]).ratings[id].weighted.clarity,row.weighted.clarity)
  assert.match(scores(skill,result),/Muestra inicial.*4.33/)
  assert.doesNotMatch(JSON.stringify(result),/privado|confidencial/)
  assert.equal(scores(skill,build([])),'Sin reportes')
})
test('retain latest valid per account, break ties by issue, ignore removed labels and PRs',()=>{
  const a = report(1), b = {...report(2,7,2),user:a.user}
  assert.equal(build([b,a]).ratings[id].weighted.clarity,2)
  a.updated_at = '2026-12-02T00:00:00Z'
  assert.equal(build([b,a]).ratings[id].weighted.clarity,5)
  assert.equal(build([b,{...a,body:'invalid'}]).ratings[id].weighted.clarity,2)
  for (const name of ['spam','test','invalid','duplicate']) {
    assert.equal(build([{...a,labels:[...a.labels,{name}]}]).ratings[id].count,0)
  }
  assert.equal(build([{...b,labels:[]},{...a,pull_request:{}}]).ratings[id].count,0)
})
test('reject unknown versions, zero or fractional days, missing context and invalid stars',()=>{
  const a=report(1)
  for (const issue of [report(1,0),report(1,1.5),report(1,1,6),
    {...a,body:a.body.replace('1.0.0','9.9.9')},{...a,body:a.body.replace('contexto privado','')}]) {
    assert.deepEqual(build([issue]).rejected,[1])
  }
})
test('language, release and legacy status stay independent',()=>{
  const a = report(1)
  const legacy = {...a,labels:[{name:'reporte-de-practica'}],body:a.body.replace('next-action','habit-stacking').replace('### Estado de la práctica\n\nCompletada','')}
  const en = {...a,body:'### Skill practiced\r\n\r\nen/productivity/habit-stacking\r\n\r\n### Version practiced\n1.0.0\n### Days practiced\n5\n### Situation of use\nTest\n### Clarity ★\n1\n### Ease of practice ★\n2\n### Usefulness ★\n3\n### Progress signals ★\n4\n### Real time ★\n5'}
  const {ratings}=build([legacy,en])
  assert.equal(ratings['es/habit-stacking/1.0.0'].unknown,1)
  assert.equal(ratings['en/habit-stacking/1.0.0'].weighted.clarity,1)
  assert.equal(ratings['es/habit-stacking/1.1.0'].count,0)
})
test('follow pagination and abort on incomplete API retrieval',async()=>{
  const first=()=> Response.json([report(1)],{headers:{link:'<next>; rel="next"'}})
  const result=await download(async url=>url.endsWith('page=1') ? first() : Response.json([report(2)]))
  assert.equal(result.length,2)
  await assert.rejects(download(async url=>url.endsWith('page=1')?first():new Response(null,{status:503})),/503/)
})
