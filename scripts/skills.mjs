import { readFileSync, readdirSync } from 'node:fs'
import Ajv from 'ajv'
import { parse } from 'yaml'

const read = path => readFileSync(path, 'utf8')
const categories = JSON.parse(read('data/categories.json'))
const schema = JSON.parse(read('schemas/skill.schema.json'))
const ajv = new Ajv({ allErrors: true })
const current = ajv.compile(schema)
const historical = ajv.compile({ ...schema, required: schema.required.filter(k => !['indicator', 'completion'].includes(k)) })
const headings = {
  es: ['Idea central', 'Cuándo usarla', 'Procedimiento', 'Señales de progreso', 'Práctica', 'Errores comunes'],
  en: ['Core idea', 'When to use it', 'Procedure', 'Progress signals', 'Practice', 'Common mistakes']
}

function time(meta, old, key, pattern) {
  if (!(old in meta)) return
  const match = String(meta[old]).match(pattern)
  if (!match || (key in meta && meta[key] !== Number(match[1]))) {
    throw Error(old + ' conflicts with ' + key)
  }
  meta[key] = Number(match[1])
  delete meta[old]
}

export function parseSkill(text, path) {
  const parts = text.replaceAll('\r\n', '\n').match(/^---\n([\s\S]+?)\n---\n([\s\S]*)$/)
  if (!parts) throw Error('Missing YAML front matter')
  const meta = parse(parts[1])
  const legacy = !('schema_version' in meta) && 'daily_time' in meta && 'duration' in meta
  time(meta, 'daily_time', 'daily_minutes', /^([1-9]\d*)m$/)
  time(meta, 'duration', 'duration_days', /^([1-9]\d*) (?:days?|días?)$/)
  if (legacy) {
    meta.schema_version = 1
    meta.category = Object.keys(categories).find(id =>
      id === meta.category || Object.values(categories[id]).includes(meta.category))
    const levels = { principiante: 'beginner', intermedio: 'intermediate', avanzado: 'advanced' }
    meta.difficulty = levels[meta.difficulty] ?? meta.difficulty
  }
  // Old releases did not collect measurement fields. Never invent values for them.
  const validate = legacy ? historical : current
  if (!validate(meta)) throw Error(validate.errors.map(e => e.instancePath + ' ' + e.message).join(', '))
  const { language, category, name, translation } = meta
  if (translation?.source_language === language) throw Error('Translation points to itself')
  const expected = ['skills', language, categories[category][language], name, 'SKILL.md'].join('/')
  if (path && path !== expected) throw Error('Expected ' + expected)
  const sections = parts[2].split(/^## /m).slice(1)
  for (const heading of headings[language].slice(0, legacy ? 4 : 6)) {
    const matches = sections.filter(s => s.startsWith(heading + '\n'))
    if (matches.length !== 1 || !matches[0].slice(heading.length).trim()) throw Error('Check section ' + heading)
  }
  return meta
}

export function checkCatalog(entries, warn = console.warn) {
  const index = new Map()
  for (const skill of entries) {
    const key = skill.name + '/' + skill.language
    if (index.has(key)) throw Error('Duplicate ' + key)
    index.set(key, skill)
  }
  for (const { name, category, translation } of entries) {
    if (!translation) continue
    const base = index.get(name + '/' + translation.source_language)
    if (!base || base.category !== category || base.translation) throw Error('Invalid source for ' + name)
    if (base.version !== translation.source_version) warn('Check translation of ' + name + ' against ' + base.version)
  }
}

export function catalog() {
  return readdirSync('skills', { recursive: true })
    .map(p => 'skills/' + p.replaceAll('\\', '/'))
    .filter(p => p.endsWith('/SKILL.md'))
    .sort()
    .map(path => {
      try {
        const text = read(path).replaceAll('\r\n', '\n')
        const meta = parseSkill(text, path)
        const body = text.slice(text.indexOf('\n---\n') + 5).trim()
        const title = body.match(/^# (.+)$/m)?.[1].trim()
        if (!title || !body.startsWith('# ')) throw Error('Missing title')
        return { ...meta, title, body, path, url: '/' + meta.language + '/skills/' + meta.name + '/' }
      }
      catch (error) { throw Error(path + ': ' + error.message) }
    })
}
