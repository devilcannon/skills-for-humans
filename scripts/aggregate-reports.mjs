import { readFileSync, writeFileSync, renameSync } from 'node:fs'
import { catalog } from './skills.mjs'
import { aggregate, download } from './ratings.mjs'

const releases = JSON.parse(readFileSync('data/releases.json','utf8'))
const issues = await download()
const {ratings,rejected} = aggregate(issues, [...catalog(), ...releases])
if (rejected.length) console.warn('Review issue numbers:', rejected.join(', '))
const path = 'data/ratings.json'
writeFileSync(path + '.tmp', JSON.stringify({updated:new Date().toISOString(),ratings}, null, 2) + '\n')
renameSync(path + '.tmp', path)
console.log('Reports:', Object.values(ratings).reduce((n,r) => n + r.count, 0))
