const {json,list}=require('./access')
const db=require('./store')
module.exports=async(action,{id},res)=>{
 const prefix=({messages:'inbox/',remove:'inbox/',media:'images/',backups:'history/',recover:'history/'})[action]
 let items=[],cursor
 do{
 const r=await list({prefix,cursor,limit:1000})
 items.push(...r.blobs)
 cursor=r.cursor
 }while(cursor&&items.length<5000)
 items.sort((a,b)=>b.uploadedAt-a.uploadedAt)
 if(action==='remove'||action==='recover'){
 const b=items.find(b=>b.pathname===id)
 if(!b)return res.status(404).json({})
 if(action==='recover')return res.json({data:await json(id)})
 await db.del(id)
 return res.json({ok:true})
 }
 return res.json({items:await Promise.all(items.slice(0,80).map(async b=>({id:b.pathname,date:b.uploadedAt,...(action==='messages'?await json(b.pathname):{})})))})
}
