const {limit}=require('../lib/access')
const db=require('../lib/store')
async function available(){
 const {live}=await db.state()
 return (live.settings?.slots||'').split('\n').filter(s=>Date.parse(s)>Date.now())
}
module.exports=async(req,res)=>{
 res.setHeader('Cache-Control','no-store')
 if(req.method==='GET'){
 const times=await available()
 const {list}=require('@vercel/blob')
 const taken=new Set((await list({prefix:'inbox/slot-',limit:1000})).blobs.map(b=>b.pathname))
 return res.json(times.filter(t=>!taken.has('inbox/slot-'+Date.parse(t))))
 }
 if(req.method!=='POST'||req.headers.origin!=='https://mbzolfaghari.ir'||req.headers['x-mbz']!=='1')return res.status(403).end()
 const {email,message,website,slot,name,kind}=req.body||{}
 if(kind==="contact"&&(typeof name!=="string"||!name.trim()||name.length>90))return res.status(400).end()
 if(website||typeof email!=='string'||email.length>200||!/^\S+@\S+\.\S+$/.test(email)||typeof message!=='string'||!message.trim()||message.length>2000)return res.status(400).end()
 if(!await limit(req,'contact',4))return res.status(429).end()
 if(slot){
 if(!(await available()).includes(slot))return res.status(409).end()
 try{await db.write('inbox/slot-'+Date.parse(slot),JSON.stringify({email,message,slot}),{ttlDays:90})}
 catch{return res.status(409).end()}
 }else await db.write('inbox/'+Date.now()+'-'+db.id(),JSON.stringify({email,message,...(kind==="contact"?{name:name.trim(),kind}:{})}),{ttlDays:90})
 res.status(201).json({ok:true})
}

