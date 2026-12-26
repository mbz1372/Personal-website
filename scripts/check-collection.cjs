const {request}=require("playwright-core")
const assert=require("node:assert/strict")
;(async()=>{
 const c=await request.newContext({baseURL:"https://mbzolfaghari.ir"})
 try{
 const map=await(await c.get("/sitemap.xml")).text()
 await Promise.all(require("../lib/collection").map(async p=>{
 const u="/entry-"+p.slug+".html"
 const r=await c.get(u),h=await r.text()
 assert.equal(r.status(),200,u)
 assert(h.includes(p.fa)&&h.includes(p.title)&&map.includes(u)&&h.includes('class="story"'),u)
 console.log(u,"OK")
 }))
 }finally{await c.dispose()}
})()
