function historyView(){
  $('history').replaceChildren()
  for (const r of log) {
    $('history').append(node('p',r.date+' · '+r.outcome+' · '+r.days+' días · '+r.block+(r.due?' · Próximo contacto '+r.due:'')))
  }
  $('undo').hidden=!log.length
}
function clearReview(){
  $('contact').value=today()
  $('outcome').value=''
  $('difficulty').value='Ninguno'
  $('due').value=''
}
function draft(){
  if (!$('outcome').value) return log
  return [...log,{date:$('contact').value,outcome:$('outcome').value,block:$('difficulty').value,
    days:+$('days').value,due:$('due').value}]
}
options($('outcome'),outcomes)
options($('difficulty'),obstacles)
$('undo').onclick=()=>{
  if (confirm('¿Quitar el último control de esta edición? Aplica y guarda para confirmar el cambio.')){
    log.pop()
    historyView()
  }
}
$('difficulty').onchange=()=>{$('advice').textContent=suggestions[$('difficulty').value]??''}
$('interim').onclick=()=>{
  if (!$('editor').hidden) return alert('Aplica o cancela la edición antes de emitir el informe.')
  const content=report(db.start || db.people.length || db.readers.length ? db : null,today())
  const blob=new Blob([content],{type:'text/markdown;charset=utf-8'})
  const a=node('a')
  a.href=URL.createObjectURL(blob)
  a.download='sfh-intermedio-'+today()+'.md'
  a.click()
  setTimeout(()=>URL.revokeObjectURL(a.href),30000)
}
function dashboard(){
  const d=interim(db,today())
  $('pending').textContent=d.pending+' controles para hoy o vencidos · '+d.coming+' en los próximos 7 días · '+d.answered+' personas con respuesta registrada'
  $('quality').textContent='Medidas pendientes · '+d.missingBaseline+' iniciales y '+d.missingFinal+' finales. '+d.done+' finalizaciones de '+d.eligible+' inicios con plazo cumplido.'
  $('friction').replaceChildren()
  if (!d.blocks.length) $('friction').append(node('p','Sin dificultades registradas.'))
  for(const b of d.blocks){
    const line=node('p')
    line.append(node('b',b.block+' · '+b.count+' personas · '+b.open+' sin resolver. '),node('span',b.open?suggestions[b.block]:'Resuelto.'))
    $('friction').append(line)
  }
}
