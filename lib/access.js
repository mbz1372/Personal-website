const db=require('./store')

const {list}=require('@vercel/blob')
const json=async path=>{
 const r=await db.read(path)
 return r?new Response(r.stream).json():null
}
async function limit(req,kind,max){
 const ip=req.headers['x-vercel-forwarded-for']||req.headers['x-real-ip']||req.headers['x-forwarded-for']||'unknown'
 const prefix='limits/'+kind+'/'+db.hash(ip+process.env.MBZ_ADMIN_HASH).slice(0,24)+'/'+Math.floor(Date.now()/600000)+'/'
 if((await list({prefix,limit:max})).blobs.length>=max)return false
 await db.write(prefix+db.id(),'1',{ttlDays:1})
 return true
}
async function confirm(secret,token){
 if(!/^\d{6}$/.test(token||'')||!(await import("otplib")).verifySync({secret,token:String(token)}).valid)return false
 try{await db.write('used/'+db.hash(secret+token+Math.floor(Date.now()/30000)),'1',{ttlDays:1});return true}catch{return false}
}
const sessions=async()=> (await list({prefix:'sessions/',limit:100})).blobs
async function security(action,body,path,res){
 const config=await json('mfa.json')
 const deny=()=>res.status(400).json({error:400})
 if(action==='devices'){
 const devices=[]
 for(const b of await sessions()){
 const s=await json(b.pathname)
 if(s?.expires>Date.now())devices.push({name:s.name,expires:s.expires,id:db.hash(b.pathname),current:b.pathname===path})
 }
 return res.json({devices,enabled:!!config})
 }
 if(action==='revoke'){
 const found=(await sessions()).find(b=>db.hash(b.pathname)===body.device&&b.pathname!==path)
 if(!found)return deny()
 await db.del(found.pathname)
 return res.json({ok:true})
 }
 if(config)return deny()
 const tmp='pending/'+db.hash(path)
 if(action==='setup'){
 const otp=await import("otplib")
 const secret=otp.generateSecret()
 await db.write(tmp,JSON.stringify({secret,expires:Date.now()+600000}),{allowOverwrite:true,ttlDays:1})
 return res.json({qr:await require('qrcode').toDataURL(otp.generateURI({issuer:'MBZ',label:'Portfolio',secret})),secret})
 }
 const pending=await json(tmp)
 if(!pending||pending.expires<Date.now()||!await confirm(pending.secret,body.code))return deny()
 await db.write('mfa.json',JSON.stringify({secret:pending.secret}))
 await db.del(tmp)
 for(const b of await sessions())if(b.pathname!==path)await db.del(b.pathname)
 return res.json({ok:true})
}
module.exports={json,limit,confirm,security,list}
