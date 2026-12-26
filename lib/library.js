const {json,list}=require('./access')
const db=require('./store')
module.exports=async(action,{id},res)=>{
 const prefix=({unread:'inbox/',seen:'inbox/',messages:'inbox/',remove:'inbox/',media:'images/',backups:'history/',recover:'history/'})[action]
 let items=[],cursor
 do{
 const r=await list({prefix,cursor,limit:1000})
 items.push(...r.blobs)
 cursor=r.cursor
 }while(cursor&&items.length<5000)
 items.sort((a,b)=>b.uploadedAt-a.uploadedAt)
 let seen=new Set()
 if(['messages','unread','seen'].includes(action)){
 seen=new Set((await list({prefix:'seen/',limit:1000})).blobs.map(b=>b.pathname.slice(5)))
 if(action==='unread')return res.json({count:items.filter(b=>!seen.has(b.pathname)).length})
 if(action==='seen'){
 if(!items.some(b=>b.pathname===id))return res.status(404).json({})
 await db.write('seen/'+id,'1',{ttlDays:90,allowOverwrite:true})
 return res.json({ok:true})
 }
 }
 if(action==='remove'||action==='recover'){
 const b=items.find(b=>b.pathname===id)
 if(!b)return res.status(404).json({})
 if(action==='recover')return res.json({data:await json(id)})
 await db.del(id)
 return res.json({ok:true})
 }
 return res.json({items:await Promise.all(items.slice(0,80).map(async b=>({id:b.pathname,date:b.uploadedAt,seen:seen.has(b.pathname),...(action==='messages'?await json(b.pathname):{})})))})
}
