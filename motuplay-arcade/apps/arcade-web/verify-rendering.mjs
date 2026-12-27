// Usage: node verify-rendering.mjs http://localhost:3000
// Set CHROME_CHANNEL=chrome to use the system browser instead of bundled Chromium.
import { chromium } from 'playwright'
import assert from 'node:assert/strict'
import { readdirSync } from 'node:fs'
const base = new URL(process.argv[2])
const browser = await chromium.launch({channel:process.env.CHROME_CHANNEL,args:['--enable-unsafe-swiftshader']})
const failures=[]
const games=readdirSync(new URL('./public/playables/',import.meta.url),{withFileTypes:true}).filter(d=>d.isDirectory())
try{
  const page=await browser.newPage({viewport:{width:1000,height:640}})
  page.setDefaultTimeout(15000)
  let slug
  page.on('pageerror',e=>failures.push([slug,e.message]))
  page.on('response',r=>{if(r.status()>=400&&r.url().startsWith(base.origin))failures.push([slug,r.status(),r.url()])})
  for(const game of games){
    slug=game.name
    try{
      await page.goto(new URL('/playables/'+slug+'/',base).href)
      if(slug==='capital-flight') await page.keyboard.press('1')
      else if(slug==='seed-duel'||slug==='honey-shift') await page.locator('#pits button:enabled,#board button:enabled').first().click()
      else await page.keyboard.press('Enter')
      await page.waitForFunction(()=>window.MotuAudio?._bgmStep>=2)
      if(slug==='safari-rush')await page.keyboard.press('ArrowUp')
      if(slug==='street-food-tycoon')await page.keyboard.press('1')
      if(slug==='sort-master'){
        await page.keyboard.press('ArrowRight')
        await page.keyboard.press('Enter')
      }
      if(slug==='word-safari') await page.keyboard.press('Space')
      await page.waitForFunction(()=>Array.from(document.querySelectorAll('canvas')).some(c=>{
        const gl=c.getContext('webgl2')||c.getContext('webgl')
        return gl&&!gl.isContextLost()&&c.clientWidth>0&&c.clientHeight>0&&gl.drawingBufferWidth>0
      }))
      if(process.env.SHOTS)await page.screenshot({path:process.env.SHOTS+'/'+slug+'.jpg',quality:83})
      const key=slug==='word-safari'?()=>page.locator('#mp-btn-audio').click():()=>page.keyboard.press('m')
      await key()
      await page.waitForFunction(()=>MotuAudio.isMuted&&MotuAudio.masterGain.gain.value===0)
      await key()
      await page.waitForFunction(()=>!MotuAudio.isMuted&&MotuAudio.masterGain.gain.value>0)
      await page.setViewportSize({width:360,height:590})
      await page.waitForTimeout(220)
      assert(await page.evaluate(()=>document.body.scrollWidth<=innerWidth+1),'page overflows phone width')
      await page.setViewportSize({width:1000,height:640})
      console.log('PASS',slug)
    }catch(err){
      failures.push([slug,err.message.slice(0,160)])
      await page.evaluate(()=>localStorage.removeItem('MotuPlay_audio_settings_v2')).catch(()=>{})
    }
  }
} finally {await browser.close()}
assert.ok(games.length>0)
assert.deepEqual(failures,[])
