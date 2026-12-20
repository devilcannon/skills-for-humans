export const day = (start, n) => {
  const d = new Date(start + 'T00:00:00Z')
  d.setUTCDate(d.getUTCDate() + n - 1)
  return d.toISOString().slice(0,10)
}
export const dateOK = value => typeof value === 'string' && /^\d{4}-\d\d-\d\d$/.test(value) &&
  Number.isFinite(Date.parse(value)) && day(value,1) === value
export const states = ['Pendiente','En curso','Cierre','Abandono','Sin respuesta']
export const obstacles = ['Ninguno','Tiempo','Instrucciones','Dificultad','Registro','GitHub','Otro']
export const empty = () => ({format:1,start:'',invited:0,readers:[],people:[]})
export const ready = db => db.readers.length === 3 && db.readers.some(r=>r.mobile) &&
  db.readers.every(r=>r.passed && !r.help)
export const minimum = p => Math.ceil(p.duration * 0.8)
export const completed = p => p.status === 'Cierre' && p.days >= minimum(p)
export const points = p => [7,14,21].filter(n=>n<=p.duration)
export function next(p) {
  if (p.status === 'Pendiente') return {date:p.start,label:'Confirmar inicio'}
  if (p.status !== 'En curso') return null
  const n = points(p).find(n => n===p.duration || !p.checked.includes(n))
  return {date:day(p.start,n),label:(n===p.duration?'Cierre':'Revisión')+' · día '+n}
}
export function validate(db,skills,today) {
  function requireValue(test,message) { if (!test) throw Error(message) }
  const int = (v,a,b) => Number.isSafeInteger(v) && v>=a && v<=b
  requireValue(db.format===1 && Array.isArray(db.people) && Array.isArray(db.readers),'Formato incorrecto')
  requireValue(db.start==='' || dateOK(db.start),'Revisa la fecha del grupo')
  requireValue(int(db.invited,0,9999),'Revisa el total de invitaciones')
  requireValue(db.readers.length<=3 && db.readers.every(r=>typeof r.mobile==='boolean' &&
    typeof r.passed==='boolean' && typeof r.help==='boolean' && int(r.minutes,1,600) && obstacles.includes(r.block)),
    'Revisa las pruebas de lectura')
  const codes = new Set(), issues = new Set()
  for (const p of db.people) {
    requireValue(typeof p.code==='string' && /^SF-[A-F0-9]{8}$/.test(p.code) && !codes.has(p.code),'Código inválido o repetido')
    codes.add(p.code)
    requireValue(skills.some(s=>s.name===p.skill && s.language===p.lang) && /^\d+\.\d+\.\d+$/.test(p.version) &&
      [7,14,21].includes(p.duration),'Edición desconocida')
    requireValue(dateOK(db.start) && dateOK(p.start) && p.start>=db.start,'Indica el inicio del grupo y una fecha igual o posterior para la persona')
    requireValue(dateOK(p.consent) && p.consent<=today && p.consent<=p.start,'Confirma el consentimiento antes de iniciar')
    requireValue(states.includes(p.status) && obstacles.includes(p.block),'Estado o bloqueo no válido')
    requireValue([p.baseline,p.final].every(v=>typeof v==='string' && v.length<=40),'Medición inválida')
    const elapsed = Math.floor((Date.parse(today)-Date.parse(p.start))/86400000)+1
    const pending = p.status==='Pendiente'
    requireValue(int(p.days,0,p.duration) && (pending ? p.days===0 : p.days>=1 && p.days<=elapsed),
      'Pendiente exige 0 días. Para confirmar inicio registra al menos un día y no más de los transcurridos')
    requireValue(Array.isArray(p.checked) && p.checked.every(n=>!pending && n<p.duration && points(p).includes(n) && n<=elapsed),
      'Marca solo controles intermedios que ya se realizaron')
    requireValue(!['Cierre','Sin respuesta'].includes(p.status) || elapsed>=p.duration,'Todavía no llegó la fecha de cierre')
    requireValue(!pending || (!p.baseline && !p.final && !p.issue),'Las mediciones requieren un inicio confirmado')
    if (p.issue!==null) {
      requireValue(int(p.issue,1,999999999) && !issues.has(p.issue),'Número de informe inválido o duplicado')
      issues.add(p.issue)
    }
  }
  return db
}

export function summary(db) {
  const people = db.people.filter(p=>p.start===db.start)
  const started = people.filter(p=>p.status!=='Pendiente')
  const done = started.filter(completed)
  const reports = done.filter(p=>p.issue)
  return {invited:db.invited,registered:people.length,late:db.people.length-people.length,
    started:started.length,completed:done.length,partial:started.filter(p=>p.status==='Cierre' && !completed(p)).length,
    stopped:started.filter(p=>p.status==='Abandono').length,silent:started.filter(p=>p.status==='Sin respuesta').length,
    rate:started.length ? Math.round(done.length*1000/started.length)/10 : null,
    reports:reports.length,skills:new Set(reports.map(p=>p.skill)).size}
}
