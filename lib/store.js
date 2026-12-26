const {get,put,del,list}=require('@vercel/blob')
const {createHash,randomBytes}=require('node:crypto')
const hash=s=>createHash('sha256').update(s).digest('hex')
const id=()=>randomBytes(24).toString('hex')
const read=path=>get(path,{access:'private',useCache:false})
const write=(path,data,opts={})=>put(path,data,{access:'private',addRandomSuffix:false,...opts})
async function state(){
 const r=await read('portfolio.json')
 const result=r?{...await new Response(r.stream).json(),version:r.blob.etag}:{version:'',live:{edits:{},entries:[]}}
 for(const d of [result.live,result.draft,result.previous]){
 if(!d||d.collectionVersion)continue
 d.entries.push(...require('./collection').filter(p=>!d.entries.some(saved=>saved.slug===p.slug)))
 d.collectionVersion=1
 }
 return result
}
async function session(req){
 const key=req.headers.cookie?.match(/(?:^|; *)__Host-mbz=([a-f0-9]{48})(?:;|$)/)?.[1]
 if(!key)return
 const path='sessions/'+hash(key)
 const r=await read(path)
 if(r){
 const s=await new Response(r.stream).json()
 if(s.expires>Date.now()&&s.generation===hash(process.env.MBZ_ADMIN_HASH))return path
 }
}
async function stats(){
 const pages={},days={},countries={},sources={},events={},week={}
 const bump=(map,key)=>map[key]=(Object.hasOwn(map,key)?map[key]:0)+1
 let cursor,count=0
 do{
 const result=await list({prefix:'views/',limit:1000,cursor})
 for(const row of result.blobs){
 const [,day,page,country,source]=row.pathname.split('/')
 if(page.startsWith('event-')){bump(events,page.slice(6));continue}
 if(source){bump(countries,country);bump(sources,source)}
 if(Date.now()-Date.parse(day)<7*86400000)bump(week,page)
 pages[page]=(pages[page]||0)+1
 days[day]=(days[day]||0)+1
 count++
 }
 cursor=result.cursor
 }while(cursor && count<10000)
 return {pages,days,countries,sources,events,week,count,capped:!!cursor}
}
module.exports={read,write,state,session,hash,id,del,stats}
