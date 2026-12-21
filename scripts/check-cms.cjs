const {chromium}=require('playwright')
const fs=require('fs')
const assert=require('assert')
;(async()=>{
 const browser=await chromium.launch({channel:'chrome'})
 try{
 const ctx=await browser.newContext({viewport:{width:375,height:810},baseURL:'https://mbzolfaghari.ir'})
 const p=await ctx.newPage()
 p.setDefaultTimeout(24000); await p.route('https://mbzolfaghari.ir/**', async route=>{try{await route.fulfill({response:await route.fetch({maxRedirects:0})})}catch{await route.abort()}}); await p.goto('/'); console.log('home',await p.title())
 p.on('pageerror',e=>console.log('page error',e.name))
 p.on('response',r=>{if(r.url().includes('/api/manage'))console.log('manage',r.status())})
 const r=await p.goto('/admin')
 console.log('admin',r.status(),await p.title())
 assert.equal(r.url(),'https://mbzolfaghari.ir/admin')
 const key=fs.readFileSync(process.env.USERPROFILE+'/Documents/ChatGPT/My Website/MBZ-Admin-Login.txt','utf8').trim().split(/\s+/).pop()
 await p.fill('[type=password]',key)
 await p.click('form button')
 await p.waitForSelector('#exit')
 for(const width of [375,1440]){
 await p.setViewportSize({width,height:850})
 for(let i=0;i<5;i++){
 await p.locator('nav button').nth(i).click()
 assert(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth))
 }
 console.log('tabs OK',width)
 }
 await p.locator('nav button').nth(3).click()
 await p.waitForSelector('#view h1')
 console.log('stats',await p.innerText('#view h1'))
 await p.click('#exit')
 await p.waitForSelector('form')
 console.log('logout ok')
 }finally{await browser.close()}
})().catch(e=>{console.log(e.name,e.message.split('\n')[0].slice(0,100));process.exitCode=1})

