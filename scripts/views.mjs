import { key, aspects } from './ratings.mjs'
import MarkdownIt from 'markdown-it'
const esc = new MarkdownIt().utils.escapeHtml
const terms = {
  productivity:['Productivity','Productividad'], learning:['Learning','Aprendizaje'],
  communication:['Communication','Comunicación'], beginner:['Beginner','Principiante'],
  intermediate:['Intermediate','Intermedio'], advanced:['Advanced','Avanzado']
}
export function scores(skill, snapshot, detail = false) {
  const es = skill.language === 'es'
  const titles = es ? ['Claridad','Facilidad','Utilidad','Señales','Tiempo'] : ['Clarity','Ease','Usefulness','Signals','Time']
  const render = row => {
    if (!row?.count) return es ? 'Sin reportes' : 'No reports'
    const initial = row.count < 5 ? (es ? 'Muestra inicial · ' : 'Small sample · ') : ''
    const stars = aspects.map((k,i) => titles[i] + ' ' + row.weighted[k].toFixed(2) + ' ★')
    return initial + 'n = ' + row.count + ' · ' + (es ? 'Completados ' : 'Completed ') + row.completed + '<br>' + stars.join(' · ')
  }
  const id = key(skill)
  const summary = render(snapshot.ratings[id])
  if (!detail) return summary
  const history = Object.entries(snapshot.ratings).filter(([k]) => k.startsWith(skill.language + '/' + skill.name + '/') && k !== id)
  return `<aside class="card"><h3>${es?'Valoraciones':'Ratings'} · v${skill.version}</h3><p>${summary}</p>
    ${history.length ? '<details><summary>' + (es?'Historial':'History') + '</summary>' +
    history.map(([k,r]) => '<p>v' + esc(k.split('/')[2]) + ' · ' + render(r) + '</p>').join('') + '</details>' : ''}
    <small>${es?'Media ponderada por días de práctica':'Weighted by days practiced'} · ${esc(snapshot.updated.slice(0,10))} UTC</small></aside>`
}

export function listing(skills,snapshot,es) {
  const tr = k => terms[k][Number(es)]
  const options = values => values.map(k => '<option value="' + k + '">' + tr(k) + '</option>').join('')
  const all = '<option value="">' + (es?'Todas las opciones':'All') + '</option>'
  const cards = []
  for (const s of skills) {
    const alt = skills.find(t => t.name === s.name && t.language !== s.language)
    if (alt && (s.language === 'es') !== es) continue
    const link = alt ? ' · <a href="' + alt.url + '">' + (es?'English':'Español') + '</a>' : ''
    const search = [s,alt].filter(Boolean).map(t => [t.title,t.description,t.source,tr(t.category),t.name].join(' ')).join(' ')
    cards.push(`<article class="skill-card" data-search="${esc(search)}" data-category="${s.category}" data-minutes="${s.daily_minutes}" data-level="${s.difficulty}">
      <span class="tag">${tr(s.category)} · ${tr(s.difficulty)}</span>
      <h3 lang="${s.language}"><a href="${s.url}">${esc(s.title)}</a></h3>
      <p lang="${s.language}">${esc(s.description)}</p>
      <p class="meta">${s.daily_minutes} min/${es?'día':'day'} · ${s.duration_days} ${es?'días':'days'} · ${s.language==='es'?'Español':'English'}${link}</p>
      <small lang="${s.language}">${scores(s,snapshot)}</small>
    </article>`)
  }
  return `<a id="locale" href="${es?'/':'/es/'}#catalog">${es?'English':'Español'}</a>
  <form id="filters" hidden role="search">
    <label>${es?'Buscar habilidades':'Search skills'}<input type="search" name="q" placeholder="${es?'Tema, habilidad o autor':'Topic, skill or author'}"></label>
    <label>${es?'Categoría':'Category'}<select name="category">${all}${options(['productivity','learning','communication'])}</select></label>
    <label>${es?'Dificultad':'Difficulty'}<select name="level">${all}${options(['beginner','intermediate','advanced'])}</select></label>
    <label>${es?'Tiempo máximo diario':'Daily time limit'}<select name="minutes">${all}${[5,10,15,30].map(m=>'<option value="'+m+'">'+m+' min</option>').join('')}</select></label>
    <output id="count" aria-live="polite"></output><button type="reset">${es?'Limpiar filtros':'Clear filters'}</button>
  </form>
  <p hidden id="empty">${es?'Sin coincidencias. Prueba otra búsqueda o limpia los filtros.':'No matches. Try a different search or clear the filters.'}</p>
  <div id="results">${cards.join('\n')}</div>`
}
