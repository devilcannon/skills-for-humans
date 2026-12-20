// Appended to the offline bundle after model.mjs. Only aggregate fields enter the report.
import { day, dateOK, completed, next, obstacles, ready, summary } from './model.mjs'

export const outcomes=['Sin contestación','Respondió','Apoyo acordado','Resuelto']
export const suggestions={
  Tiempo:'Acordar una franja para el ejercicio mínimo y contrastar los minutos reales.',
  Instrucciones:'Pedir que explique el primer paso y mostrar el ejemplo de la ficha.',
  Dificultad:'Identificar el paso que bloquea la práctica y ensayar el mínimo de la edición.',
  Registro:'Repasar una fila de ejemplo y comprobar que se usa la misma unidad.',
  GitHub:'Ofrecer la respuesta privada y revisar el acceso al formulario sin pedir credenciales.',
  Otro:'Aclarar el obstáculo en privado sin copiar la conversación al registro.'
}

export function validateReviews(p,today) {
  if (p.reviews===undefined) return
  if (!Array.isArray(p.reviews)) throw Error('Historial de controles inválido')
  let last=p.start, days=0
  for (const r of p.reviews) {
    if (!r || typeof r!=='object' || !dateOK(r.date) || r.date<last || r.date>today || !outcomes.includes(r.outcome) ||
      !obstacles.includes(r.block) || !Number.isInteger(r.days) || r.days<days || r.days>p.days ||
      r.date<day(p.start,Math.max(1,r.days))) throw Error('Revisa el orden de fechas y los días acumulados de cada control')
    if (typeof r.due!=='string') throw Error('Revisa la fecha de contacto')
    if (r.due && (!dateOK(r.due) || r.due<=r.date || r.outcome==='Resuelto')) throw Error('El próximo contacto debe ser posterior al control y estar pendiente')
    if (r.outcome==='Sin contestación' && r.block!=='Ninguno') throw Error('No atribuyas un obstáculo sin respuesta')
    last=r.date
    days=r.days
  }
}

export function agenda(p) {
  const control=next(p)
  if (!control) return null
  const review=p.reviews?.at(-1)
  if (review?.due && (review.date>=control.date || review.due<control.date)) {
    return {date:review.due,label:'Retomar contacto · '+control.label}
  }
  return control
}

export function interim(db,cut) {
  const main=db.people.filter(p=>p.start===db.start)
  const active=main.filter(p=>p.status!=='Pendiente')
  const due=p=>day(p.start,p.duration)<=cut
  const groups=[7,14,21].map(n=>{
    const cohort=active.filter(p=>p.duration===n)
    const finished=cohort.filter(due)
    return {n,starts:cohort.length,due:finished.length,done:finished.filter(completed).length,
      partial:finished.filter(p=>p.status==='Cierre'&&!completed(p)).length,
      waiting:finished.filter(p=>p.status==='En curso').length,
      dropout:cohort.filter(p=>p.status==='Abandono').length,
      silent:cohort.filter(p=>p.status==='Sin respuesta').length}
  })
  const blocks=obstacles.slice(1).map(block=>{
    const people=main.filter(p=>p.block===block || p.reviews?.some(r=>r.block===block))
    const open=people.filter(p=>{
      const last=p.reviews?.filter(r=>r.block===block).at(-1)
      return last ? last.outcome!=='Resuelto' : p.block===block
    })
    return {block,count:people.length,open:open.length}
  }).filter(b=>b.count).sort((a,b)=>b.open-a.open || b.count-a.count)
  const controls=main.map(agenda).filter(Boolean)
  const pending=controls.filter(c=>c.date<=cut).length
  const reviewed=main.filter(p=>p.reviews?.length).length
  const answered=main.filter(p=>p.reviews?.some(r=>r.outcome!=='Sin contestación')).length
  const eligible=active.filter(due).length
  const done=active.filter(completed).length
  const s=summary(db)
  const missingBaseline=active.filter(p=>!p.baseline.trim()).length
  const missingFinal=active.filter(p=>p.status==='Cierre' && !p.final.trim()).length
  return {s,groups,blocks,pending,reviewed,answered,eligible,done,missingBaseline,missingFinal,
    coming:controls.filter(c=>c.date>cut && c.date<=day(cut,8)).length}
}

export function report(db,cut,publicCheck=null) {
  if (!dateOK(cut)) throw Error('Fecha inválida')
  const lines=['# Skills for Humans · Informe intermedio de la semana 6','','Corte del '+cut+'. Estado del registro disponible al generar el informe.','']
  if (publicCheck) {
    lines.push('## Revisión de GitHub','',
      'Se revisaron los issues públicos de [Skills for Humans](https://github.com/devilcannon/skills-for-humans/issues), abiertos y cerrados.',
      'Informes válidos tras deduplicar por cuenta y edición · '+publicCheck.valid+'. Informes para revisión · '+publicCheck.rejected+'.',
      'Estos totales públicos no acreditan pertenencia al grupo ni sustituyen las respuestas privadas.','')
  }
  if (!db) {
    lines.push('## Estado de la cohorte','','No se proporcionó un registro privado ni se confirmó el día 1. No es posible situar a la cohorte en el día 14. Las inscripciones, los inicios, la adherencia, los abandonos y las respuestas pendientes no se pueden cuantificar.','',
      '## Dificultades y decisiones','','No hay evidencia individual disponible para atribuir dificultades a una habilidad. La falta de registro es una limitación del análisis. No se recomienda cambiar los ejercicios ni sus duraciones a partir de este corte.','',
      '## Próximos controles','','1. Confirmar las tres pruebas de lectura, la fecha del grupo y el registro consentido. Abrir la última copia privada en el panel.',
      '2. Verificar los cierres de siete días, cerrar los de catorce al llegar a su fecha y revisar el segundo control de los programas de veintiún días.',
      '3. Registrar las respuestas y los apoyos pendientes, comprobar los informes autorizados y volver a generar este documento.')
  } else {
    const {s,groups,blocks,pending,reviewed,answered,eligible,done,missingBaseline,missingFinal,coming}=interim(db,cut)
    const rate=(x,n)=>n ? x+'/'+n+' ('+(100*x/n).toFixed(1).replace('.',',')+' %)' : 'sin denominador'
    lines.push('## Grupo principal','', 'Día 1 · '+(db.start||'sin definir')+'. Prueba de lectura · '+(ready(db)?'superada':'pendiente')+'.',
      'Invitaciones totales · '+s.invited+'. Inscripciones principales · '+s.registered+'. Incorporaciones tardías excluidas · '+s.late+'.',
      'Inicios confirmados · '+s.started+'. Inscripciones pendientes · '+(s.registered-s.started)+'.',
      'Personas con seguimiento documentado · '+reviewed+'. Con alguna respuesta · '+answered+'.',
      'Controles pendientes hasta hoy · '+pending+'. Próximos siete días · '+coming+'.','',
      '## Avance por duración','',
      '| Días | Inicios | Plazo cumplido | Completos | Parciales | Cierre pendiente | Abandonos | Sin respuesta |',
      '|---|---|---|---|---|---|---|---|',...groups.map(g=>'| '+[g.n,g.starts,g.due,g.done,g.partial,g.waiting,g.dropout,g.silent].join(' | ')+' |'),'',
      'Finalización entre quienes alcanzaron su fecha de cierre · '+rate(done,eligible)+'. Incluye abandonos y faltas de respuesta con plazo vencido. Los abandonos de la tabla pueden ocurrir antes del vencimiento.',
      'El objetivo final del 60 % se evalúa al terminar todos los programas. Los mínimos son 6/7, 12/14 y 17/21 días con cierre confirmado.','',
      '## Dificultades y apoyo','',...(blocks.length?blocks.map(b=>'- **'+b.block+'** · '+b.count+' personas, '+b.open+' casos sin resolución registrada. '+(b.open?suggestions[b.block]:'Apoyo resuelto.')):['No hay dificultades registradas. Esto no confirma ausencia de obstáculos.']),
      '','Cada persona cuenta una vez por categoría. Una misma persona puede indicar más de un obstáculo.','',
      '## Calidad del registro','',
      'Inicios sin medida inicial · '+missingBaseline+'. Cierres sin medida final · '+missingFinal+'. Informes autorizados vinculados a finalizaciones · '+s.reports+' en '+s.skills+' habilidades.',
      '','## Acciones de coordinación','',
      ...(!ready(db)?['- Completar las pruebas de lectura pendientes.']:[]),
      ...(s.started<20?['- Revisar la captación y los motivos de no inicio antes de ampliar el grupo.']:[]),
      ...(pending?['- Abrir la agenda privada y atender los controles vencidos.']:[]),
      ...(s.silent>0 && s.silent/eligible>0.2?['- Investigar la falta de respuesta superior al 20 % de los inicios con plazo cumplido.']:[]),
      '- Confirmar las mediciones en la misma unidad y mantener la edición elegida hasta el cierre.')
  }
  return lines.concat('','Uso interno. Revisar el riesgo de identificación en grupos pequeños antes de compartir.','').join('\n')
}
