const db=require('../lib/store')
module.exports=async(req,res)=>{
 const id=req.query.id
 res.setHeader('Cache-Control','private,no-store')
 if(typeof id!=='string'||!/^[a-f0-9]{48}$/.test(id))return res.status(404).end()
 const {live}=await db.state()
 if(!live.entries.some(p=>p.photo===id&&(!p.publishAt||Date.parse(p.publishAt)<=Date.now()))&&!Object.values(live.edits).some(m=>Object.values(m).includes(id))&&!await db.session(req))return res.status(404).end()
 const r=await db.read('images/'+id+'.webp')
 if(!r)return res.status(404).end()
 res.setHeader('Content-Type','image/webp')
 res.end(Buffer.from(await new Response(r.stream).arrayBuffer()))
}
