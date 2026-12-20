// The existing Pages branch publisher reads the repository root.
import { cpSync } from 'node:fs'
for (const name of ['404.html','index.html','ratings.json','catalog.json','sitemap.xml','es','en','badges']) {
  cpSync('dist/' + name, name, {recursive:true})
}
