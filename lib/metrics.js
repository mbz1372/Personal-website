const db=require('./store')
const {waitUntil}=require('@vercel/functions')
module.exports=(req,page)=>{
 const country=/^[A-Z]{2}$/.test(req.headers['x-vercel-ip-country'])?req.headers['x-vercel-ip-country']:'XX'
 let source='direct'
 try{
 const host=new URL(req.headers.referer).hostname
 source=host==='mbzolfaghari.ir'?'internal':host.replace(/[^a-z0-9.-]/gi,'').slice(0,64)
 }catch{}
 waitUntil(db.write('views/'+new Date().toISOString().slice(0,10)+'/'+page+'/'+country+'/'+source+'/'+db.id(),'1',{ttlDays:30}).catch(()=>console.error('analytics unavailable')))
}
