const access=require('../lib/access')
const db=require('../lib/store')
const {catalog,valid}=require('../lib/editor')
const {timingSafeEqual}=require('node:crypto')
module.exports=async(req,res)=>{
 res.setHeader('Cache-Control','private,no-store')
 const fail=n=>res.status(n).json({error:n})
 if(req.method!=='POST'||req.headers.origin!=='https://mbzolfaghari.ir'||req.headers['x-mbz']!=='1'||!req.headers['content-type']?.startsWith('application/json'))return fail(403)
 try{
 const {action,key,data,version,file}=req.body||{}
 if(action==='login'){
 if(!await access.limit(req,'login',12))return fail(429)
 const expected=Buffer.from((process.env.MBZ_ADMIN_HASH||'').trim(),'hex')
 if(typeof key!=='string'||expected.length!==32||!timingSafeEqual(expected,Buffer.from(db.hash(key.trim()),'hex')))return fail(401)
 const config=await access.json('mfa.json')
 if(config&&!await access.confirm(config.secret,req.body.code))return fail(401)
 const token=db.id()
 await db.write('sessions/'+db.hash(token),JSON.stringify({expires:Date.now()+28800000,name:(req.headers['user-agent']||'').slice(0,160),generation:db.hash(process.env.MBZ_ADMIN_HASH)}),{ttlDays:1})
 res.setHeader('Set-Cookie','__Host-mbz='+token+'; Path=/; Secure; HttpOnly; SameSite=Strict; Max-Age=28800')
 return res.json({ok:true})
 }
 const path=await db.session(req)
 if(!path)return fail(401)
 if(['devices','setup','enable','revoke'].includes(action))return await access.security(action,req.body,path,res)
 if(['unread','seen','messages','remove','media','backups','recover'].includes(action))return await require('../lib/library')(action,req.body,res)
 if(action==='logout'){
 await db.del(path)
 res.setHeader('Set-Cookie','__Host-mbz=; Path=/; Secure; HttpOnly; SameSite=Strict; Max-Age=0')
 return res.json({ok:true})
 }
 if(action==='stats')return res.json(await db.stats())
 if(action==='upload'){
 let bytes
 try{
 const sharp=require('sharp')
 const source=sharp(Buffer.from(file,'base64'),{limitInputPixels:45000000})
 if(!['jpeg','webp','png'].includes((await source.metadata()).format))return fail(400)
 bytes=await source.rotate().resize({width:1920,height:1920,fit:'inside',withoutEnlargement:true}).webp({quality:85}).toBuffer()
 }catch{return fail(422)}
 const id=db.id()
 await db.write('images/'+id+'.webp',bytes,{contentType:'image/webp'})
 return res.json({id})
 }
 const s=await db.state()
 if(action==='open')return res.json({catalog,data:s.draft||s.live,version:s.version,draft:!!s.draft,backup:!!s.previous})
 if(s.version!==version)return fail(409)
 const updated={live:s.live,previous:s.previous}
 if(action==='restore'&&s.previous)updated.draft=s.previous
 else if(action==='draft'&&valid(data))updated.draft=data
 else if(action==='publish'&&valid(data)){updated.live=data;updated.previous=s.live}
 else if(action!=='discard')return fail(400)
 if(action==='publish')await db.write('history/'+Date.now()+'-'+db.id(),JSON.stringify(s.live),{ttlDays:90})
 const result=await db.write('portfolio.json',JSON.stringify(updated),version?{allowOverwrite:true,ifMatch:version}:{})
 return res.json({version:result.etag})
 }catch(e){console.error(e.name);return fail(/Precondition|AlreadyExists/.test(e.name)?409:503)}
}
