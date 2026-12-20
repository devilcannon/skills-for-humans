import { launchPages, badge } from './launch.mjs'
import { listing, scores } from './views.mjs'
import { readFileSync, writeFileSync, mkdirSync, cpSync, rmSync } from 'node:fs'
import { dirname } from 'node:path'
import MarkdownIt from 'markdown-it'
import { catalog, checkCatalog } from './skills.mjs'

const read = file => readFileSync(file, 'utf8').replaceAll('\r\n', '\n')
const md = new MarkdownIt({ html: false })
const esc = md.utils.escapeHtml
const cell = value => esc(value).replaceAll('|', '&#124;').replace(/\s+/g, ' ')
const skills = catalog()
checkCatalog(skills)
const repo = 'https://github.com/devilcannon/skills-for-humans'
const origin = 'https://' + read('CNAME').trim()
const categories = JSON.parse(read('data/categories.json'))
const label = s => categories[s.category][s.language].replace('comunicacion', 'comunicación')
const days = s => s.duration_days + ' ' + (s.language === 'es' ? 'día' : 'day') + (s.duration_days === 1 ? '' : 's')
const minutes = s => s.daily_minutes + (s.language === 'es' ? ' min/día' : ' min/day')
const block = (source, content) => {
  const markers = /<!-- catalog:start -->[\s\S]*?<!-- catalog:end -->/
  if (!markers.test(source)) throw Error('Missing catalog markers')
  return source.replace(markers, () => '<!-- catalog:start -->\n\n' + content + '\n\n<!-- catalog:end -->')
}

for (const lang of ['es', 'en']) {
  const file = lang === 'es' ? 'README.es.md' : 'README.md'
  const header = lang === 'es' ? '| Skill | Categoría | Tiempo | Duración | Fuente | Valoraciones |' : '| Skill | Category | Time | Duration | Source | Ratings |'
  const rows = skills.filter(s => s.language === lang).map(s =>
    '| [' + cell(s.title) + '](' + s.path + ') | ' + label(s) + ' | ' + minutes(s) + ' | ' + days(s) + ' | ' + cell(s.source) + ' | [![' + (lang === 'es' ? 'Utilidad' : 'Usefulness') + '](' + origin + '/badges/' + lang + '/' + s.name + '.svg)](' + origin + s.url + ') |')
  const source = read(file)
  const update = block(source, [header, '|---|---|---|---|---|---|', ...rows].join('\n'))
  if (source !== update) {
    if (!process.argv.includes('--write')) throw Error(file + ' is stale. Run npm run catalog')
    writeFileSync(file, update)
  }
}

const page = read('templates/home.html')
const style = page.match(/<style>([\s\S]*?)<\/style>/)[1]
const out = (path, content) => {
  mkdirSync(dirname('dist/' + path), { recursive: true })
  writeFileSync('dist/' + path, path.endsWith('.html') ? content.replace(/[ \t]+$/gm, '') : content)
}
rmSync('dist', { recursive: true, force: true })
cpSync('assets', 'dist/assets', { recursive: true })
for (const file of ['CNAME', 'robots.txt', 'LICENSE']) out(file, read(file))
out('.nojekyll', '')
out('catalog.json', JSON.stringify(skills.map(({ body, ...meta }) => meta), null, 2) + '\n')
launchPages(out,read,style,origin)
const snapshot = JSON.parse(read('data/ratings.json'))
out('ratings.json', JSON.stringify(snapshot, null, 2) + '\n')
for (const s of skills) {
  out('badges/' + s.language + '/' + s.name + '.svg', badge(s,snapshot))
  const es = s.language === 'es'
  const alt = skills.find(t => t.name === s.name && t.language !== s.language)
  const switcher = alt ? '<a hreflang="' + alt.language + '" href="' + alt.url + '">' + (es ? 'English' : 'Español') + '</a>' : ''
  const summary = [label(s), minutes(s), days(s), 'v' + s.version].join(' · ')
  const id = s.path.slice(7, -9)
  const query = new URLSearchParams({ template: es ? 'reporte-de-practica.yml' : 'practice-report.yml',
    title: (es ? '[Práctica] ' : '[Practice] ') + s.name + ' v' + s.version, skill: id, version: s.version })
  out(s.url.slice(1) + 'index.html', `<!doctype html>
<html lang="${s.language}"><head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${esc(s.title)} · Skills for Humans</title>
<meta name="description" content="${esc(s.description)}">
<link rel="canonical" href="${origin + s.url}">
<link rel="icon" href="/assets/logo.svg">
<style>${style}
.wrap{max-width:780px;overflow-wrap:anywhere}main{padding:32px 0}h1{line-height:1.2;margin:10px 0 24px}
h2{font-size:1.35rem;margin:28px 0 10px}ol{padding-left:24px}article p,article ul{color:var(--text)}
aside{margin:28px 0}header{gap:16px;flex-wrap:wrap}img{max-width:100%}</style>
</head><body><div class="wrap">
<header><a class="logo" href="${es?'/es/':'/'}#catalog"><img src="/assets/logo.svg" alt="">Skills for Humans</a>${switcher}</header>
<main><p class="meta">${summary}</p><article>${md.render(s.body)}</article>
<aside class="card"><h3>${es ? 'Cómo medir la práctica' : 'How to track practice'}</h3>
<p>${esc(s.indicator)}</p><p>${esc(s.completion)}</p></aside>
${scores(s,snapshot,true)}
<p>${es ? 'Fuente' : 'Source'} · ${esc(s.source)}</p>
<p><a href="${es ? '/es/piloto/' : '/en/pilot/'}">${es ? 'Guía del piloto' : 'Pilot guide'}</a></p>
<p><code>${id}</code> · v${s.version}</p>
<a class="btn btn-primary" href="${repo}/issues/new?${esc(query.toString())}">${es ? 'Informar de mi práctica' : 'Report my practice'}</a>
<p class="meta">${es ? 'El informe será público en GitHub. Omite datos personales.' : 'Reports are public on GitHub. Omit personal details.'}</p>
</main><footer><a href="${es?'/es/':'/'}#catalog">${es ? 'Catálogo' : 'Catalog'}</a> · <a href="https://creativecommons.org/licenses/by-sa/4.0/">CC BY-SA 4.0</a></footer>
</div></body></html>
`)
}
const tools = '<link rel="stylesheet" href="/assets/catalog.css"><script defer src="/assets/catalog.js"></script>'
out('index.html', block(page, listing(skills,snapshot,false))
  .replace('</head>', tools + '</head>')
  .replace(repo + '/blob/main/README.es.md', origin + '/es/')
  .replace('<nav>', '<nav><a href="/es/">Español</a><a href="/en/pilot/">Pilot guide</a>'))
out('es/index.html', `<!doctype html><html lang="es"><head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>Catálogo · Skills for Humans</title>
<link rel="canonical" href="${origin}/es/"><link rel="alternate" hreflang="en" href="${origin}/">
<link rel="icon" href="/assets/logo.svg"><style>${style}</style>${tools}
</head><body><div class="wrap">
<header><a class="logo" href="/es/"><img src="/assets/logo.svg" alt="">Skills for Humans</a><a href="${repo}">GitHub</a></header>
<main><section id="catalog"><h1>Catálogo de habilidades</h1>
<p>Elige una habilidad para practicar y aprende a medir tu progreso. <a href="/es/piloto/">Guía del piloto</a></p>
${listing(skills,snapshot,true)}</section></main>
<footer><a href="${repo}/blob/main/CONTRIBUTING.es.md">Contribuir</a> · <a href="https://creativecommons.org/licenses/by-sa/4.0/">CC BY-SA 4.0</a></footer>
</div></body></html>`)
out('sitemap.xml', '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' +
  ['/', '/es/', '/es/piloto/', '/en/pilot/', ...skills.map(s => s.url)].map(url => '  <url><loc>' + origin + url + '</loc></url>').join('\n') + '\n</urlset>\n')
console.log('dist: ' + new Set(skills.map(s => s.name)).size + ' skills, ' + skills.length + ' editions')
