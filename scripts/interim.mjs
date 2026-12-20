import { readFileSync,writeFileSync,mkdirSync } from 'node:fs'
import { validate } from './pilot/model.mjs'
import { report,validateReviews } from './pilot/interim.mjs'
import { catalog } from './skills.mjs'
import { aggregate,download } from './ratings.mjs'

const now=new Date()
const cut=new Date(+now-now.getTimezoneOffset()*60000).toISOString().slice(0,10)
const read=path=>JSON.parse(readFileSync(path,'utf8').replace(/^\uFEFF/,''))
const skills=catalog()
const db=process.env.SFH_REGISTER?validate(read(process.env.SFH_REGISTER),skills,cut):null
for(const p of db?.people??[]) validateReviews(p,cut)
let publicCheck=null
if (process.argv.includes('--github')) {
  const {ratings,rejected}=aggregate(await download(),[...skills,...read('data/releases.json')])
  publicCheck={valid:Object.values(ratings).reduce((n,r)=>n+r.count,0),rejected:rejected.length}
}
const content=report(db,cut,publicCheck)
mkdirSync('pilot-local',{recursive:true})
const path='pilot-local/sfh-intermedio-'+cut+'.md'
writeFileSync(path,content)
console.log('Informe generado en '+path)
