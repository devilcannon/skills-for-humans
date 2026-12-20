import { readFileSync,writeFileSync,mkdirSync } from 'node:fs'
import { catalog } from './skills.mjs'
const read = file => readFileSync('scripts/pilot/'+file,'utf8').replaceAll('\r\n','\n')
const skills = catalog().map(({name,title,language,version,duration_days,indicator,url}) =>
  ({name,title,language,version,duration_days,indicator,url}))
const code = 'const skills = '+JSON.stringify(skills).replaceAll('<','\\u003c')+';\n'+
  read('model.mjs').replace(/^export /gm,'')+'\n'+
  read('interim.mjs').replace(/^import .*$/gm,'').replace(/^export /gm,'')+'\n'+
  read('ui.js')+'\n'+read('followup.js')
mkdirSync('pilot-local',{recursive:true})
writeFileSync('pilot-local/panel.html',read('panel.html').replace('/* application */',()=>code))
console.log('pilot-local/panel.html')
