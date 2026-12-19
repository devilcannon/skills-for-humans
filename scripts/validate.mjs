import { checkBase, checkLinks } from './checks.mjs'
import { readFileSync } from 'node:fs'
import { catalog, checkCatalog, parseSkill } from './skills.mjs'

const entries = catalog()
if (!entries.length) throw Error('Empty catalog')
checkCatalog(entries)
checkBase(entries, process.env.BASE_SHA)
for (const file of ['README.md', 'README.es.md', 'CONTRIBUTING.md', 'CONTRIBUTING.es.md', ...entries.map(s => s.path)]) {
  checkLinks(file, readFileSync(file, 'utf8'))
}
for (const suffix of ['', '.es']) {
  const file = 'templates/SKILL.template' + suffix + '.md'
  const skill = parseSkill(readFileSync(file, 'utf8'))
  if (skill.language !== (suffix ? 'es' : 'en')) throw Error(file)
}
console.log(entries.length + ' editions and 2 templates validated')
