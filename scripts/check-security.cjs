const assert=require('node:assert/strict')
const db=require('../lib/store')
const data=new Map()
const slot=new Date(Date.now()+3600000).toISOString().slice(0,16)+':00.000Z'
db.state=async()=>({live:{settings:{slots:slot}}})
db.read=async path=>data.has(path)?{stream:data.get(path)}:null
db.write=async(path,body,opts={})=>{
 if(data.has(path)&&!opts.allowOverwrite)throw Error('Conflict')
 data.set(path,body)
}
db.del=async path=>data.delete(path)
const access=require('../lib/access')
access.limit=async()=>true
const contact=require('../api/contact')
const response=()=>({code:200,status(n){this.code=n;return this},setHeader(){},json(v){this.value=v},end(){}})
const headers={origin:'https://mbzolfaghari.ir','x-mbz':'1'}
;(async()=>{
 const {generateSecret,generateSync}=await import('otplib')
 const secret=generateSecret(),code=generateSync({secret})
 assert(!await access.confirm(secret,''))
 assert(await access.confirm(secret,code))
 assert(!await access.confirm(secret,code))
 for(const expected of [201,409]){
 const res=response()
 await contact({method:'POST',headers,body:{slot,email:'qa@example.org',message:'test'}},res)
 assert.equal(res.code,expected)
 }
 const res=response()
 await contact({method:'POST',headers:{},body:{}},res)
 assert.equal(res.code,403)
 const {valid,render}=require('../lib/editor')
 const doc={edits:{},entries:[],settings:{slots:slot,ga:'G-123456789',gsc:'abcdefghijklm',calendar:'https://example.org/',author:'Example',quote:'Test example'}}
 assert(valid(doc))
 const html=render('hire',doc)
 for(const term of ['google-site-verification','G-123456789','name="slot"','Test example'])assert(html.includes(term))
 doc.settings.calendar='javascript:void(0)'
 assert(!valid(doc))
 console.log('OTP, replay, slot conflict, origin and integration tests passed')
})()
