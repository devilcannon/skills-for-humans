const {chromium}=require('playwright-core')
const {pathToFileURL}=require('node:url')
const {resolve}=require('node:path')
const assert=require('node:assert/strict')
const fs=require('node:fs/promises')
async function test(){
  const browser=await chromium.launch({channel:process.platform==='win32'?'msedge':'chrome'})
  try{
    for(const width of [360,1280]){
      const p=await browser.newPage({viewport:{width,height:850},offline:true})
      p.setDefaultTimeout(5000)
      const errors=[]
      p.on('pageerror',e=>errors.push(e.message))
      p.on('dialog',d=>d.accept())
      const url=pathToFileURL(resolve('pilot-local/panel.html')).href
      await p.goto(url)
      const fit=async()=>assert.ok(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth))
      await fit()
      await p.fill('#start','2025-01-01')
      await p.fill('#invited','30')
      await p.click('#settings button')
      for (let i=0;i<3;i++){
        const form=p.locator('#readers form').nth(i)
        await form.locator('[name=minutes]').fill('3')
        if (!i) await form.locator('[name=mobile]').check()
        await form.locator('[name=passed]').check()
        await form.locator('button').click()
      }
      assert.match(await p.innerText('#readiness'),/superada/)
      await p.click('#add')
      await p.fill('#consent','2025-01-01')
      await p.selectOption('#skill','es/next-action')
      await p.click('#person .primary')
      assert.match(await p.innerText('#list'),/Confirmar inicio/)
      await p.click('#list button')
      await p.selectOption('#state','Cierre')
      await p.fill('#days','6')
      await p.fill('#baseline','2/3')
      await fit()
      await p.click('#person .primary')
      assert.match(await p.innerText('#list'),/Completado/)
      const download=async id=>{
        const saved=p.waitForEvent('download')
        await p.click(id)
        return (await saved).path()
      }
      const privateFile=await download('#save')
      const totals=JSON.parse(await fs.readFile(await download('#export'),'utf8'))
      assert.equal(totals.completed,1)
      assert.equal(totals.rate,100)
      assert.ok(!JSON.stringify(totals).includes('2/3'))
      await p.reload()
      await p.setInputFiles('#file',privateFile)
      await p.getByText('Completado',{exact:true}).waitFor()
      await p.click('#list button')
      await p.click('#remove')
      assert.match(await p.innerText('#list'),/Sin participantes/)
      assert.deepEqual(errors,[])
      await p.close()
      console.log('Offline pilot',width,'passed')
    }
  }finally{await browser.close()}
}
test().catch(e=>{console.error(e);process.exitCode=1})
