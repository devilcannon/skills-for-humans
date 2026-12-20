import test from 'node:test'
import assert from 'node:assert/strict'
import { catalog } from '../scripts/skills.mjs'
import { day, empty, next, minimum, ready, summary, validate } from '../scripts/pilot/model.mjs'
const skills=catalog()
const start='2026-12-29'
const person={code:'SF-12345678',start,consent:start,skill:'habit-stacking',lang:'es',version:'1.1.0',
  duration:21,checked:[],baseline:'1/2',final:'',days:1,status:'En curso',issue:null,block:'Tiempo'}
const db={...empty(),start,people:[person]}
const check=(p,when='2027-01-30')=>validate({...db,people:[{...person,...p}]},skills,when)
test('no people or rates are implied by a blank register',()=>{
  assert.equal(summary(empty()).rate,null)
  assert.equal(summary(check({status:'Pendiente',days:0,baseline:''})).started,0)
})
test('three independent readers with mobile coverage',()=>{
  const readers=Array.from({length:3},()=>({minutes:3,help:false,block:'Ninguno',passed:true,mobile:false}))
  assert.equal(ready({readers}),false)
  readers[1].mobile=true
  assert.equal(ready({readers}),true)
  readers[2].help=true
  assert.equal(ready({readers}),false)
})
test('inclusive calendar and milestone progression',()=>{
  assert.equal(day(start,7),'2027-01-04')
  assert.equal(next(person).date,'2027-01-04')
  assert.equal(next({...person,checked:[7]}).date,'2027-01-11')
  assert.equal(next({...person,checked:[7,14]}).date,'2027-01-18')
  assert.equal(next({...person,status:'Abandono'}),null)
  assert.deepEqual([7,14,21].map(duration=>minimum({duration})),[6,12,17])
})
test('consent, date, duplicate and state constraints',()=>{
  for(const p of [{consent:''},{consent:'2027-02-01'},{status:'Pendiente'},{days:0},{days:22},{start:'2026-12-32'}])
    assert.throws(()=>check(p))
  for(const p of [{status:'Cierre'},{days:2},{checked:[7]},{status:'Sin respuesta'}]) assert.throws(()=>check(p,start))
  assert.throws(()=>validate({...db,people:[person,person]},skills,start))
})
test('late entries excluded, all starting participants included in denominator',()=>{
  const people=[{status:'Cierre',days:17,issue:18},{status:'Cierre',days:16},{status:'Sin respuesta'},{status:'Abandono'},{start:day(start,2)}]
    .map((v,i)=>({...person,...v,code:'SF-1234567'+i}))
  const totals=summary(validate({...db,people},skills,'2027-02-01'))
  assert.deepEqual(totals,{invited:0,registered:4,late:1,started:4,completed:1,partial:1,stopped:1,silent:1,rate:25,reports:1,skills:1})
  assert.ok(!JSON.stringify(totals).includes('SF-'))
  people[1].issue=18
  assert.throws(()=>validate({...db,people},skills,'2027-02-01'))
})
