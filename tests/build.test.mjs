import { test } from 'node:test'
import assert from 'node:assert/strict'
import { cpSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { spawnSync } from 'node:child_process'
import { join, resolve } from 'node:path'
import { tmpdir } from 'node:os'

test('build rejects stale README and regenerates navigable, escaped skill pages', t => {
  const cwd = mkdtempSync(join(tmpdir(), 'sfh-'))
  t.after(() => rmSync(cwd, { recursive:true, force:true }))
  for (const item of ['README.md','README.es.md','assets','skills','templates','docs','CNAME','robots.txt','LICENSE','schemas','data']) {
    cpSync(item,join(cwd,item),{recursive:true})
  }
  const run = (...args) => spawnSync(process.execPath,[resolve('scripts/build-catalog.mjs'), ...args],{cwd,encoding:'utf8'})
  const read = path => readFileSync(join(cwd,path),'utf8')
  const path = 'skills/es/productividad/next-action/SKILL.md'
  writeFileSync(join(cwd,path),read(path).replace(/^# .+$/m,'# Ejemplo de prueba') + '\n<script>bad()</script>\n')
  const stale = run()
  assert.notEqual(stale.status,0)
  assert.match(stale.stderr,/README.es.md is stale/)
  const built = run('--write')
  assert.equal(built.status,0,built.stderr)
  assert.ok(read('README.es.md').includes('Ejemplo de prueba'))
  const home = read('dist/index.html')
  const entries = JSON.parse(read('dist/catalog.json'))
  assert.equal(new Set(entries.map(s => s.url)).size,entries.length)
  for (const entry of entries) {
    assert.ok(home.includes('href="' + entry.url + '"'))
    const html = read('dist' + entry.url + 'index.html')
    assert.ok(html.includes('<h1>'))
    assert.ok(html.includes('version=' + entry.version))
    assert.ok(!html.includes('<script>bad()'))
    assert.ok(read('dist/sitemap.xml').includes(entry.url))
  }
})
