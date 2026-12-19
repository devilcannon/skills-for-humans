import { readFileSync } from 'node:fs'
import { catalog, checkCatalog, parseSkill } from './skills.mjs'

const entries = catalog()
if (!entries.length) throw Error('Empty catalog')
checkCatalog(entries)
for (const suffix of ['', '.es']) {
  const file = 'templates/SKILL.template' + suffix + '.md'
  const skill = parseSkill(readFileSync(file, 'utf8'))
  if (skill.language !== (suffix ? 'es' : 'en')) throw Error(file)
}
console.log(entries.length + ' skills and 2 templates validated')
