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
 const urls=[...Object.keys(catalog),...data.entries.map(p=>'entry-'+p.slug)]
 res.setHeader('Content-Type','application/xml')
 return res.end('<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">'+urls.map(k=>'<url><loc>https://mbzolfaghari.ir/'+(k==='index'?'':k+'.html')+'</loc></url>').join('')+'</urlset>')
 }
 const html=render(key,data)
 if(!html)return res.status(404).end()
 if(!preview&&req.method==='GET'&&req.headers['sec-fetch-dest']==='document'&&!/bot|spider|crawl/i.test(req.headers['user-agent']||'')){
 await db.write('views/'+new Date().toISOString().slice(0,10)+'/'+key+'/'+db.id(),'1',{ttlDays:30}).catch(()=>console.error('view failed'))
 }
 res.setHeader('Content-Type','text/html; charset=utf-8')
 res.end(html)
}
