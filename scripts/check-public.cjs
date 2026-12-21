const {chromium}=require('playwright')
const assert=require('node:assert/strict')
;(async()=>{
 const b=await chromium.launch({channel:'chrome'})
 try{
 const p=await b.newPage({baseURL:'https://mbzolfaghari.ir'})
 p.setDefaultTimeout(16000)
 p.on('pageerror',e=>console.log('ERROR',e.message.slice(0,100)))
 for(const path of ['/','/hire.html','/b2b-crm.html','/smartone.html','/resume.html','/scm.html']){
 const r=await p.goto(path)
 assert.equal(r.status(),200)
 await p.evaluate(()=>document.fonts.ready)
 for(const width of [360,1440]){
 await p.setViewportSize({width,height:860})
 for(let i=0;i<2;i++){
 const result=await p.evaluate(()=>[document.documentElement.lang,document.documentElement.scrollWidth])
 if(result[1]>width)console.log('overflow',path,width,result)
 await p.evaluate(()=>document.querySelector('#language-toggle')?.click())
 }
 }
 if(path==='/hire.html'){
 await p.fill('#ask input','CRM');await p.click('#ask button')
 assert(await p.locator('#answer a').count()>0)
 }
 if(path==='/b2b-crm.html'){
 await p.selectOption('#crmDemo select',{index:1})
 await p.fill('#crmDemo input','2030-12-01')
 await p.click('#crmDemo button')
 assert((await p.innerText('#crmDemo output')).includes('2030'))
 }
 console.log(path,'OK')
 }
 }finally{await b.close()}
})()
