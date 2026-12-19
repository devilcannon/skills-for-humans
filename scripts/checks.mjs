import { execFileSync } from 'node:child_process'
import { existsSync, readFileSync } from 'node:fs'
import { dirname, resolve, relative, isAbsolute } from 'node:path'
import MarkdownIt from 'markdown-it'
import { parseSkill } from './skills.mjs'

const markdown = new MarkdownIt()
export function checkLinks(file, source) {
  const tokens = markdown.parse(source, {})
  for (const token of tokens.flatMap(t => t.children ?? [])) {
    const url = token.attrGet('href') ?? token.attrGet('src')
    if (!url || /^(https?:|mailto:|#)/i.test(url)) continue
    const path = decodeURIComponent(url.split(/[?#]/)[0])
    const target = resolve(path.startsWith('/') ? '.' : dirname(file), path.replace(/^\//, ''))
    const local = relative('.', target)
    if (local.startsWith('..') || isAbsolute(local) || !existsSync(target)) throw Error(file + ': broken link ' + url)
  }
}

export function checkVersion(path, before, after) {
  const clean = s => s.replaceAll('\r\n', '\n').trim()
  if (clean(before) === clean(after)) return
  const previous = parseSkill(before).version
  const next = parseSkill(after).version
  const old = previous.split('.').map(Number)
  const parts = next.split('.').map(Number)
  const i = parts.findIndex((v, index) => v !== old[index])
  if (i < 0 || parts[i] < old[i]) throw Error(path + ': increment version above ' + previous)
}

export function checkBase(entries, base) {
  if (!base || /^0+$/.test(base)) return
  if (!/^[0-9a-f]{40}$/.test(base)) throw Error('Invalid BASE_SHA')
  const git = (...args) => execFileSync('git', args, { encoding: 'utf8' })
  const paths = git('ls-tree', '-r', '--name-only', base, 'skills').split('\n')
  const previous = new Map()
  for (const path of paths.filter(p => p.endsWith('/SKILL.md'))) {
    const source = git('show', base + ':' + path)
    const { language, name } = parseSkill(source)
    previous.set(language + '/' + name, source)
  }
  for (const { language, name, path } of entries) {
    const before = previous.get(language + '/' + name)
    if (before) checkVersion(path, before, readFileSync(path, 'utf8'))
  }
}
