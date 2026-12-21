const db=require('../lib/store')
const {render,catalog}=require('../lib/editor')
module.exports=async(req,res)=>{
 const key=req.query.page
 res.setHeader('Cache-Control','private,no-store')
 if(typeof key!=='string'||!/^[a-z0-9-]{1,80}$/.test(key))return res.status(404).end()
 let data={edits:{},entries:[]}
 const preview=req.query.preview==='1'
 if(preview){
 res.setHeader('X-Robots-Tag','noindex')
 if(!await db.session(req))return res.status(403).end()
 }
 try{
 const s=await db.state()
 data=preview&&s.draft?s.draft:s.live
 }catch{
 if(preview)return res.status(503).end()
 res.setHeader('X-MBZ-Fallback','1')
 }
 if(key==='sitemap'){
 data.entries=data.entries.filter(p=>!p.publishAt||Date.parse(p.publishAt)<=Date.now())
 const urls=[...Object.keys(catalog),...data.entries.map(p=>'entry-'+p.slug)]
 res.setHeader('Content-Type','application/xml')
 return res.end('<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">'+urls.map(k=>'<url><loc>https://mbzolfaghari.ir/'+(k==='index'?'':k+'.html')+'</loc></url>').join('')+'</urlset>')
 }
 if(!preview)data={...data,entries:data.entries.filter(p=>!p.publishAt||Date.parse(p.publishAt)<=Date.now())}
 const html=render(key,data)
 if(!html)return res.status(404).end()
 if(!preview&&req.method==='GET'&&req.headers['sec-fetch-dest']==='document'&&!/bot|spider|crawl/i.test(req.headers['user-agent']||'')){
 require('../lib/metrics')(req,key)
 }
 res.setHeader('Content-Type','text/html; charset=utf-8')
 res.end(html)
}
