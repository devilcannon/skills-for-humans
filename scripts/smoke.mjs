import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
const origin = 'https://' + readFileSync('CNAME','utf8').trim()
async function check(path, marker, status=200) {
  const url = new URL(path, origin)
  assert.equal(url.origin, origin)
  const res = await fetch(url,{signal:AbortSignal.timeout(20000)})
  assert.equal(res.status,status,path)
  assert.equal(new URL(res.url).origin,origin)
  const content = await res.text()
  assert.ok(content.includes(marker), path + ' missing ' + marker)
  console.log(status,path)
  return content
}
await check('/','id="filters"')
await check('/es/','id="results"')
await check('/en/pilot/','Pilot')
await check('/es/piloto/','registro privado')
await check('/assets/logo.svg','<svg')
await check('/assets/catalog.js','filters')
await check('/robots.txt','sitemap.xml')
await check('/sitemap.xml','/es/piloto/')
await check('/missing-sfh-test-404/','Volver al catálogo',404)
const catalog = JSON.parse(await check('/catalog.json','habit-stacking'))
const ratings = JSON.parse(await check('/ratings.json','updated'))
assert.equal(catalog.length,JSON.parse(readFileSync('dist/catalog.json','utf8')).length)
for (const item of catalog) {
  const {language,name,version,url}=item
  await check(url, 'v' + version)
  await check('/badges/' + language + '/' + name + '.svg','<svg')
  assert.ok(ratings.ratings[[language,name,version].join('/')])
}
