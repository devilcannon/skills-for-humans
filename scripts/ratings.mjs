import { readFileSync } from 'node:fs'
import { parse } from 'yaml'

export const aspects = ['clarity','ease','usefulness','signals','time']
const forms = ['practice-report','reporte-de-practica'].map(name =>
  parse(readFileSync(new URL('../.github/ISSUE_TEMPLATE/' + name + '.yml', import.meta.url), 'utf8')).body.filter(f => f.id))
const labels = new Set(['practice-report','reporte-de-practica'])
const keys = { claridad:'clarity', facilidad:'ease', utilidad:'usefulness', senales:'signals',
  tiempo:'time', dias:'days', situacion:'situation' }
export const key = s => [s.language, s.name, s.version].join('/')

function answers(body) {
  const parts = body.replaceAll('\r\n','\n').split(/^### (.+)$/m)
  const fields = new Map()
  for (let i = 1; i < parts.length; i += 2) {
    const heading = parts[i].trim()
    if (fields.has(heading)) return null
    fields.set(heading, parts[i+1].trim())
  }
  const form = forms.find(list => fields.has(list.find(f => f.id === 'skill').attributes.label))
  if (!form) return null
  const result = {}
  for (const {id,attributes} of form) {
    const value = fields.get(attributes.label)
    if (!value || value === '_No response_') continue
    if (attributes.options && !attributes.options.includes(value)) return null
    result[keys[id] ?? id] = value
  }
  return result
}

export function aggregate(issues, editions) {
  const known = new Map(editions.map(s => [s.path.slice(7,-9) + '@' + s.version, s]))
  const selected = new Map()
  const rejected = []
  for (const issue of issues) {
    const tags = issue.labels.map(l => l.name.toLowerCase())
    if (issue.pull_request || !tags.some(t => labels.has(t)) ||
        tags.some(t => ['invalid','spam','test','prueba','duplicate'].includes(t))) continue
    const data = answers(issue.body ?? '')
    const edition = data && known.get(data.skill + '@' + data.version)
    if (!edition || !issue.user?.id || !data.situation || !/^[1-9]\d*$/.test(data.days) ||
        !Number.isSafeInteger(Number(data.days)) || !aspects.every(k => /^[1-5]$/.test(data[k]))) {
      rejected.push(issue.number)
      continue
    }
    const group = key(edition)
    const id = group + '/' + issue.user.id
    const previous = selected.get(id)
    if (previous && (previous.date > issue.updated_at ||
      (previous.date === issue.updated_at && previous.number >= issue.number))) continue
    selected.set(id, {group, date:issue.updated_at, number:issue.number,
      weight:Math.min(1, Number(data.days) / edition.duration_days),
      completed:['Completed','Completada'].includes(data.status), unknown:!data.status,
      scores:aspects.map(k => Number(data[k]))})
  }
  const ratings = {}
  for (const s of editions) {
    const group = key(s)
    const rows = [...selected.values()].filter(r => r.group === group)
    const total = rows.reduce((sum,r) => sum + r.weight,0)
    const mean = weighted => Object.fromEntries(aspects.map((aspect,i) => [aspect,
      rows.reduce((sum,r) => sum + r.scores[i] * (weighted ? r.weight : 1),0) / (weighted ? total : rows.length)]))
    ratings[group] = { count: rows.length, completed:rows.filter(r => r.completed).length,
      unknown:rows.filter(r => r.unknown).length, weighted:rows.length ? mean(true) : null,
      simple:rows.length ? mean(false) : null }
  }
  return {ratings, rejected}
}

export async function download(fetchPage = fetch, token = process.env.GITHUB_TOKEN) {
  const headers = {Accept:'application/vnd.github+json'}
  if (token) headers.Authorization = 'Bearer ' + token
  const issues = []
  for (let page=1; ;page++) {
    const url = 'https://api.github.com/repos/devilcannon/skills-for-humans/issues?state=all&sort=created&direction=asc&per_page=100&page=' + page
    const response = await fetchPage(url,{headers,redirect:'error',signal:AbortSignal.timeout(30000)})
    if (!response.ok) throw Error('GitHub page ' + page + ' HTTP ' + response.status)
    const batch = await response.json()
    if (!Array.isArray(batch)) throw Error('Invalid response')
    issues.push(...batch)
    const more = response.headers.get('link')?.includes('rel="next"')
    if (!more && batch.length < 100) break
    if (!batch.length) throw Error('Incomplete page')
  }
  return issues
}
