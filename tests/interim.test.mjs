import test from 'node:test'
import assert from 'node:assert/strict'
import { empty, validate, day } from '../scripts/pilot/model.mjs'
import { interim, report, agenda, validateReviews } from '../scripts/pilot/interim.mjs'
import { catalog } from '../scripts/skills.mjs'
const start='2026-01-01', cut=day(start,14)
const participant={code:'SF-10101010',skill:'habit-stacking',lang:'es',version:'1.1.0',duration:21,
  start,consent:start,status:'En curso',days:9,checked:[7],baseline:'texto privado',final:'',block:'Ninguno',issue:null}
const log={date:day(start,8),block:'Tiempo',days:6,outcome:'Respondió',due:day(start,11)}
const state=(...people)=>({...empty(),start,people})
test('missing source is different from an empty register',()=>{
  const text=report(null,cut,{valid:0,rejected:0})
  assert.match(text,/no se pueden cuantificar/)
  assert.doesNotMatch(text,/0 %/)
  assert.match(report(empty(),cut),/sin denominador/)
})
test('legacy files, rescheduling and closed activities',()=>{
  const db=validate(state(participant),catalog(),cut)
  validateReviews(participant,cut)
  assert.equal(interim(db,cut).pending,1)
  assert.equal(agenda({...participant,reviews:[log]}).date,log.due)
  assert.equal(agenda({...participant,status:'Abandono',reviews:[log]}),null)
})
test('partial period is independent of late arrivals and longer exercises',()=>{
  const short={...participant,skill:'next-action',duration:7,version:'1.0.0',days:6,checked:[],status:'Cierre',issue:98765,code:'SF-AABBCCDD'}
  const late={...short,start:day(start,2),code:'SF-AAAAAAAA',issue:null}
  const db=validate(state(short,late,participant),catalog(),cut)
  const result=interim(db,cut)
  assert.equal(result.eligible,1)
  assert.equal(result.s.started,2)
  assert.equal(result.done,1)
  assert.equal(result.s.late,1)
  assert.equal(result.missingFinal,1)
  assert.match(report(db,cut),/1\/1 \(100,0 %\)/)
  assert.doesNotMatch(report(db,cut),/SF-|texto privado|98765/)
})
test('count people once and reopen a resolved category',()=>{
  const reviews=[log,{...log,outcome:'Resuelto',due:'',date:day(start,10)}]
  const db=state({...participant,reviews})
  assert.deepEqual(interim(db,cut).blocks,[{block:'Tiempo',count:1,open:0}])
  reviews.push({...log,date:cut,due:''})
  assert.equal(interim(db,cut).blocks[0].open,1)
  assert.equal(interim(db,cut).answered,1)
})
test('no reply does not imply dropout or evidence of a difficulty',()=>{
  const r={...log,outcome:'Sin contestación',block:'Ninguno'}
  const d=interim(state({...participant,reviews:[r]}),cut)
  assert.deepEqual([d.reviewed,d.answered,d.s.stopped,d.s.silent,d.blocks.length],[1,0,0,0,0])
})
test('reject impossible controls and decreasing totals',()=>{
  for(const change of [{days:10},{days:5},{date:'2026-01-20'},{due:log.date},{outcome:'Resuelto'},
    {outcome:'Sin contestación'},{block:'Unknown'},{date:'2026-01-05'}]) {
    assert.throws(()=>validateReviews({...participant,reviews:[log,{...log,...change}]},cut))
  }
})
