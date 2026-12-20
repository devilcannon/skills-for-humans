const $ = id => document.getElementById(id)
const today = () => {
  const now = new Date()
  return new Date(+now - now.getTimezoneOffset()*60000).toISOString().slice(0,10)
}
const node = (tag,text) => {
  const el=document.createElement(tag)
  if (text!==undefined) el.textContent=text
  return el
}
const options = (el,values) => values.forEach(v=>el.add(new Option(v,v)))
for (const s of skills) $('skill').add(new Option(s.title+' · '+s.language.toUpperCase(),s.language+'/'+s.name))
options($('state'),states)
options($('block'),obstacles)
let log=[]
let db=empty(), dirty=false, current=null
const edition = p => skills.find(s=>s.name===p.skill && s.language===p.lang)
function apply(updated) {
  updated.people.forEach(p=>validateReviews(p,today()))
  db=validate(updated,skills,today())
  dirty=true
  $('status').textContent='Cambios en memoria. Pulsa Guardar registro y conserva la copia más reciente.'
  render()
}
function requestClose() {
  if (!$('editor').hidden && !confirm('¿Descartar la edición sin aplicar?')) return false
  $('editor').hidden=true
  return true
}
function render() {
  dashboard()
  $('start').value=db.start
  $('start').disabled=!!db.people.length
  $('invited').value=db.invited
  $('readers').replaceChildren()
  for (let i=0;i<3;i++) {
    const r=db.readers[i]
    const form=node('form')
    form.className='row'
    form.innerHTML='<b>Lector '+(i+1)+'</b><label>Minutos<input name="minutes" style="width:85px" type="number" min="1" max="600" required></label><label><input type="checkbox" name="mobile">Móvil</label><label><input type="checkbox" name="help">Con ayuda</label><label>Obstáculo<select name="block"></select></label><label><input type="checkbox" name="passed">Completó</label><button>Aplicar</button>'
    const f=form.elements
    options(f.block,obstacles)
    if (r) {
      f.minutes.value=r.minutes
      f.block.value=r.block
      for (const k of ['mobile','help','passed']) f[k].checked=r[k]
    }
    form.onsubmit=e=>{
      e.preventDefault()
      const readers=db.readers.slice()
      if (i>readers.length) return alert('Registra primero a los lectores anteriores.')
      readers[i]={minutes:+f.minutes.value,mobile:f.mobile.checked,block:f.block.value,help:f.help.checked,passed:f.passed.checked}
      apply({...db,readers})
    }
    $('readers').append(form)
  }
  $('readiness').textContent=ready(db)?'Prueba previa superada.':'Falta confirmar tres recorridos autónomos, uno en móvil.'
  const s=summary(db)
  $('metrics').replaceChildren()
  for (const [label,value] of Object.entries({'Invitados':s.invited,'Inscritos':s.registered,'Inicios':s.started,'Completados':s.completed,'Sobre inicios':s.rate===null?'—':s.rate+' %','Abandonos':s.stopped,'Sin respuesta':s.silent})) {
    const card=node('div',label)
    card.append(node('b',value))
    $('metrics').append(card)
  }
  $('detail').textContent='Cierres parciales: '+s.partial+' · Incorporaciones tardías: '+s.late+' · Informes de finalización: '+s.reports+' en '+s.skills+' habilidades.'
  $('distribution').replaceChildren()
  for (const skill of skills.filter(s=>s.language==='es')) {
    const count=db.people.filter(p=>p.start===db.start && p.skill===skill.name).length
    $('distribution').append(node('div',skill.title+' · '+count+' de 5 previstos'))
  }
  $('list').replaceChildren()
  if (!db.people.length) $('list').append(node('p','Sin participantes registrados.'))
  const schedule=p=>agenda(p)?.date ?? '9999-12-31'
  for (const p of [...db.people].sort((a,b)=>schedule(a).localeCompare(schedule(b)))) {
    const row=node('div'), control=agenda(p)
    row.className='row'
    const who=node('span')
    who.append(node('b',p.code+(p.start!==db.start?' · Tardía':'')),node('br'),node('small',edition(p).title+' · '+p.lang+' v'+p.version))
    const action=node('span',control ? control.date+' · '+control.label : completed(p)?'Completado':p.status==='Cierre'?'Cierre parcial':p.status)
    if (control && control.date<=today()) action.className='due'
    const last=p.reviews?.at(-1)
    if (last) who.append(node('br'),node('small',last.date+' · '+last.outcome+' · '+last.block))
    const edit=node('button','Actualizar')
    edit.onclick=()=>openEditor(p)
    row.append(who,action,node('small',p.days+'/'+p.duration+' días'),edit)
    $('list').append(row)
  }
}
function showEdition() {
  const s=skills[$('skill').selectedIndex]
  const n=current?.duration ?? s.duration_days
  $('measure').textContent='v'+(current?.version ?? s.version)+' · '+n+' días · mínimo '+Math.ceil(n*0.8)+'. '+s.indicator
  $('days').max=n
  $('checks').replaceChildren()
  for (const k of points({duration:n}).filter(k=>k<n)) {
    const label=node('label','Control realizado · día '+k)
    const box=node('input')
    box.type='checkbox'
    box.value=k
    box.checked=current?.checked.includes(k) ?? false
    label.prepend(box)
    $('checks').append(label)
  }
}
function openEditor(p) {
  if (!db.start) return alert('Configura el día 1 antes de registrar participantes.')
  if (!ready(db) && !p && !confirm('Aún faltan pruebas de lectura. ¿Registrar una inscripción ya consentida?')) return
  if (!requestClose()) return
  current=p
  $('person').reset()
  log=[...(p?.reviews??[])]
  clearReview()
  $('advice').textContent=''
  historyView()
  $('problem').textContent=''
  $('title').textContent=p?.code ?? 'Nueva inscripción consentida'
  $('date').value=p?.start ?? db.start
  $('consent').value=p?.consent ?? ''
  $('consent').max=today()
  $('skill').disabled=!!p
  if (p) $('skill').value=p.lang+'/'+p.skill
  else $('skill').selectedIndex=skills.findIndex(s=>s.language==='es')
  $('days').value=p?.days ?? 0
  $('state').value=p?.status ?? states[0]
  $('block').value=p?.block ?? obstacles[0]
  for (const k of ['baseline','final','issue']) $(k).value=p?.[k] ?? ''
  $('remove').hidden=!p
  showEdition()
  $('editor').hidden=false
  $('editor').scrollIntoView()
  $('consent').focus()
}
$('skill').onchange=showEdition
$('add').onclick=()=>openEditor(null)
$('cancel').onclick=()=>{$('editor').hidden=true}
$('settings').onsubmit=e=>{
  e.preventDefault()
  try { apply({...db,start:$('start').value,invited:+$('invited').value}) }
  catch(err){alert(err.message)}
}
$('person').onsubmit=e=>{
  e.preventDefault()
  const s=skills[$('skill').selectedIndex]
  const p={code:current?.code ?? 'SF-'+crypto.getRandomValues(new Uint32Array(1))[0].toString(16).padStart(8,'0').toUpperCase(),
    skill:s.name,lang:s.language,version:current?.version ?? s.version,duration:current?.duration ?? s.duration_days,
    start:$('date').value,consent:$('consent').value,status:$('state').value,days:+$('days').value,
    baseline:$('baseline').value.trim(),final:$('final').value.trim(),issue:+$('issue').value||null,
    reviews:draft(),block:$('block').value,checked:[...$('checks').querySelectorAll(':checked')].map(b=>+b.value)}
  try {
    if (!$('outcome').value && ($('due').value || $('difficulty').value!=='Ninguno')) throw Error('Selecciona un resultado del control')
    apply({...db,people:current?db.people.map(r=>r.code===p.code?p:r):[...db.people,p]})
    $('editor').hidden=true
    $('list').scrollIntoView()
  } catch(err){$('problem').textContent=err.message}
}
$('remove').onclick=()=>{
  if (!current || !confirm('¿Eliminar el registro de '+current.code+'? Guarda la nueva versión y retira también las copias anteriores.')) return
  apply({...db,people:db.people.filter(p=>p.code!==current.code)})
  $('editor').hidden=true
}
function downloadFile(name,data) {
  const blob=new Blob([JSON.stringify(data,null,2)],{type:'application/json'})
  const a=node('a')
  a.href=URL.createObjectURL(blob)
  a.download=name
  a.click()
  setTimeout(()=>URL.revokeObjectURL(a.href),30000)
}
$('save').onclick=()=>{
  if (!$('editor').hidden) return alert('Aplica o cancela la edición antes de guardar.')
  downloadFile('sfh-privado-'+today()+'.json',db)
  dirty=false
  $('status').textContent='Descarga solicitada. Comprueba que tienes la copia privada antes de cerrar.'
}
$('export').onclick=()=>downloadFile('sfh-totales-'+today()+'.json',summary(db))
$('open').onclick=()=>{
  if (!requestClose() || (dirty && !confirm('¿Reemplazar los cambios sin guardar?'))) return
  $('file').value=''
  $('file').click()
}
$('file').onchange=async()=>{
  try {
    const file=$('file').files[0]
    if (!file) return
    if (file.size>2000000) throw Error('Archivo demasiado grande')
    const incoming=validate(JSON.parse(await file.text()),skills,today())
    incoming.people.forEach(p=>validateReviews(p,today()))
    db=incoming
    dirty=false
    render()
    $('status').textContent='Registro cargado en memoria. Las modificaciones requieren una nueva descarga.'
  }catch(err){alert('No se pudo abrir. '+err.message)}
}
window.onbeforeunload=e=>{if(dirty || !$('editor').hidden){e.preventDefault(); e.returnValue=true}}
render()
