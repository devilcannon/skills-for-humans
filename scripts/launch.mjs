import { key } from './ratings.mjs'
import MarkdownIt from 'markdown-it'
const md = new MarkdownIt()
const esc = md.utils.escapeHtml
export function badge(skill,snapshot) {
  const row = snapshot.ratings[key(skill)]
  const es = skill.language === 'es'
  const title = es ? 'Utilidad' : 'Usefulness'
  const value = row?.count ? row.weighted.usefulness.toFixed(2) + '/5 · n=' + row.count : es ? 'Sin reportes' : 'No reports'
  const right = Math.max(106, value.length * 8 + 16)
  const color = row?.count ? '#176442' : '#485768'
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${92+right}" height="24" role="img" aria-label="${title} · ${esc(value)}">
<title>${title} · ${esc(value)}</title><rect width="100%" height="24" rx="5" fill="${color}"/>
<path d="M5 0H92V24H5Q0 24 0 19V5Q0 0 5 0" fill="#212b37"/>
<g fill="white" font-family="Verdana,sans-serif" font-size="12" text-anchor="middle">
<text x="46" y="16">${title}</text><text x="${92+right/2}" y="16">${esc(value)}</text></g></svg>\n`
}

export function launchPages(out,read,style,origin) {
  for (const lang of ['es','en']) {
    const es = lang === 'es'
    const path = es ? 'es/piloto/' : 'en/pilot/'
    const other = es ? '/en/pilot/' : '/es/piloto/'
    const home = es ? '/es/#catalog' : '/#catalog'
    const body = read(es ? 'docs/piloto.md' : 'docs/pilot.md')
    out(path + 'index.html', `<!doctype html><html lang="${lang}"><head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${es?'Guía del piloto':'Pilot guide'} · Skills for Humans</title>
<link rel="canonical" href="${origin}/${path}"><link rel="icon" href="/assets/logo.svg">
<style>${style}
.wrap{max-width:760px;overflow-wrap:anywhere}header{flex-wrap:wrap;gap:12px}main{padding:36px 0}
h1{line-height:1.2;margin-bottom:18px}h2{font-size:1.4rem;margin:24px 0 12px}
ol{padding-left:22px}main p,main ul{color:var(--text)}
@media print{header,footer,.btn{display:none}body,main p,main ul,li strong,p strong{color:black;background:white}}
</style></head><body><div class="wrap"><header><a class="logo" href="${home}">Skills for Humans</a>
<a href="${other}">${es?'English':'Español'}</a></header><main>${md.render(body)}
<a class="btn btn-primary" href="${home}">${es?'Elegir una habilidad':'Choose a skill'}</a>
</main></div></body></html>`)
  }
  out('404.html', `<!doctype html><html lang="es"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>404 · Skills for Humans</title><style>${style}</style></head>
<body><main class="wrap"><h1>404 · Página no encontrada</h1><p><a href="/es/">Volver al catálogo</a> · <a lang="en" href="/#catalog">Back to catalog</a></p></main></body></html>`)
}
