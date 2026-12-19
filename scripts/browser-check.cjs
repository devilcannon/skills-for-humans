const { chromium }=require('playwright-core')
const fs=require('fs'),assert=require('assert/strict'),http=require('http')
const server=http.createServer((req,res)=>{
 const path=new URL(req.url,'http://localhost').pathname
 const file='dist'+path+(path.endsWith('/')?'index.html':'')
 res.setHeader('Content-Type',file.endsWith('.js')?'text/javascript':file.endsWith('.css')?'text/css':file.endsWith('.svg')?'image/svg+xml':'text/html; charset=utf-8')
 fs.readFile(file,(err,v)=>{res.statusCode=err?404:200;res.end(v)})
})
server.listen(0,'127.0.0.1',async()=>{
 let b
 try{
 b=await chromium.launch({channel:process.platform==='win32'?'msedge':'chrome',headless:true})
 const entries=JSON.parse(fs.readFileSync('dist/catalog.json'))
 const total=new Set(entries.map(s=>s.name)).size
 const root='http://127.0.0.1:'+server.address().port
 for(const width of [360,1280]){
 const p=await b.newPage({viewport:{width,height:860}})
 p.setDefaultTimeout(10000)
 p.on('pageerror',e=>{throw e})
 const count=async n=>assert.equal(await p.locator('#results article:visible').count(),n)
 const fit=async()=>assert.ok(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),p.url())
 await p.goto(root+'/es/');await fit();await count(total)
 await p.locator('[name=q]').fill('HABITOS');await count(1)
 await p.locator('[name=q]').fill('hábitos');await count(1)
 await p.locator('[name=q]').fill('')
 await p.selectOption('[name=category]','learning');await count(2)
 await p.selectOption('[name=minutes]','5');await count(0)
 await p.selectOption('[name=category]','communication');await count(2)
 await p.selectOption('[name=level]','beginner');await p.selectOption('[name=minutes]','5');await count(2)
 await p.reload();await count(2)
 await p.locator('[name=q]').fill('zzNoMatch999');await count(0)
 assert.ok(await p.locator('#empty').isVisible())
 await p.locator('button[type=reset]').press('Enter');await count(total)
 await p.click('#locale');await fit();await count(total)
 await p.locator('[name=q]').fill('habitos');await count(1)
 await p.locator('#results article:visible h3 a').click()
 await p.locator('[hreflang=es]').click()
 assert.ok(p.url().endsWith('/es/skills/habit-stacking/'))
 for(const s of entries){
 await p.goto(root+s.url);await fit()
 assert.ok(await p.locator('article h1').isVisible())
 }
 console.log(width,'passed')
 }
 }catch(err){console.error(err);process.exitCode=1}finally{await b?.close();server.close()}
})
