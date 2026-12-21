const {chromium}=require('playwright'),fs=require('fs'),assert=require('assert')
;(async()=>{
const browser=await chromium.launch({channel:'chrome'})
try{
const p=await browser.newPage()
await p.route('**/*',r=>r.fulfill({path:'.'+new URL(r.request().url()).pathname}))
for(const lang of ['en','fa']){
await p.goto('https://mbzolfaghari.ir/resume.html?lang='+lang)
await p.emulateMedia({media:'print'})
await p.evaluate(()=>document.fonts.ready)
assert.equal(await p.locator('html').getAttribute('lang'),lang)
const buf=await p.pdf({format:'A4',preferCSSPageSize:true,tagged:true})
assert.equal(buf.toString('latin1').match(/\/Type\s*\/Page\b/g)?.length,1,lang+' resume exceeds one page')
fs.writeFileSync('assets/MBZ-'+lang+'.pdf',buf)
if(process.env.PROOF)await p.screenshot({path:process.env.PROOF+'/'+lang+'.png',fullPage:true})
}
}finally{await browser.close()}
})()
