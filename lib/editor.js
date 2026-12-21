const {load}=require('cheerio')
const pages=require('./pages.json')
const catalog={}
function fields($,apply){
 let n=0
 const field=(name,value,set)=>apply('f'+n++,name,value||'',set)
 field('title',$('title').text(),v=> $('title').text(v))
 field('عنوان',$('body').attr('data-title'),v=>$('body').attr('data-title',v))
 field('SEO',$('meta[name=description]').attr('content'),v=>$('meta[name=description]').attr('content',v))
 $('[data-en][data-fa]').each((i,e)=>{
 const el=$(e)
 for(const lang of ['en','fa'])field(lang,el.attr('data-'+lang),v=>{
 el.attr('data-'+lang,v)
 if(lang==='en')el.text(v)
 })
 })
 $('img').each((i,e)=>field('image',$(e).attr('src'),v=>$(e).attr('src',v)))
 $('a[href]').each((i,e)=>field('link',$(e).attr('href'),v=>$(e).attr('href',v)))
}
for(const [key,html] of Object.entries(pages)){
 const map=catalog[key]={}
 fields(load(html),(k,type,value)=>map[k]={type,value})
}
const photo=/^[a-f0-9]{48}$/
function valid(d){
 if(!d||!Array.isArray(d.entries)||d.entries.length>200||!d.edits||JSON.stringify(d).length>700000)return false
 const seen=new Set()
 for(const p of d.entries){
 if(!p||!['project','article'].includes(p.type)||typeof p.slug!=='string'||!/^[a-z0-9][a-z0-9-]{0,70}$/.test(p.slug)||seen.has(p.slug))return false
 seen.add(p.slug)
 if(!['title','fa','body','faBody','photo'].every(k=>typeof p[k]==='string')||!(p.title.trim()||p.fa.trim())||p.photo&&!photo.test(p.photo))return false
 }
 for(const [key,changes] of Object.entries(d.edits)){
 if(!Object.hasOwn(catalog,key)||!changes)return false
 for(const [k,v] of Object.entries(changes)){
 const f=catalog[key][k]
 if(!Object.hasOwn(catalog[key],k)||typeof v!=='string'||v.length>30000)return false
 if(f.type==='image'&&!photo.test(v))return false
 if(f.type==='link'&&(!/^(https:\/\/|mailto:|tel:|[#/?]|[a-zA-Z0-9_-]+[./])/i.test(v)||/[\x00-\x20\\]/.test(v)||v.startsWith('//')||v.split(/[/?#]/)[0].includes(':')&&!/^(https:|mailto:|tel:)/i.test(v)))return false
 }
 }
 return true
}
const imageUrl=id=>'/api/photo?id='+id
function render(key,data){
 const post=data.entries.find(p=>'entry-'+p.slug===key)
 const template=post?'articles':key
 if(!Object.hasOwn(pages,template))return
 const $=load(pages[template])
 fields($,(k,type,value,set)=>{
 const v=data.edits[template]?.[k]
 if(typeof v==='string')set(type==='image'?imageUrl(v):v)
 })
 const bilingual=(el,en,fa)=>el.attr({'data-en':en||fa,'data-fa':fa||en,dir:'auto'}).text(en||fa)
 if(post){
 const url='https://mbzolfaghari.ir/'+key+'.html'
 $('link[rel=canonical]').attr('href',url)
 $('meta[property="og:url"]').attr('content',url)
 $('script[type="application/ld+json"]').remove()
 $('title').text((post.title||post.fa)+' | MBZ')
 $('body').attr('data-title',(post.fa||post.title)+' | MBZ')
 $('meta[name=description]').attr('content',(post.body||post.faBody).slice(0,160))
 const box=$('main').empty().append('<article style="max-width:760px;margin:auto;padding:5rem 0;overflow-wrap:anywhere"></article>').find('article')
 box.append(bilingual($('<h1>'),post.title,post.fa))
 if(post.photo){
 box.append($('<img style="width:100%;border-radius:16px;margin:2rem auto" alt="">').attr('src',imageUrl(post.photo)))
 $('meta[property="og:image"]').attr('content','https://mbzolfaghari.ir'+imageUrl(post.photo))
 }
 box.append(bilingual($('<p style="white-space:pre-wrap;font-size:1.15rem;line-height:2">'),post.body,post.faBody))
 }else if(['index','projects','articles'].includes(key)){
 const box=$('<section class="wrap" style="padding-block:2rem">')
 for(const p of data.entries){
 if(key!=='index'&&key!==p.type+'s')continue
 const link=$('<a style="display:flex;align-items:center;gap:20px;padding:22px 0;border-bottom:1px solid #8886;overflow-wrap:anywhere">').attr('href','/entry-'+p.slug+'.html')
 if(p.photo)link.append($('<img loading="lazy" alt="" style="width:22%;border-radius:12px">').attr('src',imageUrl(p.photo)))
 const text=$('<div>').append(bilingual($('<h2>'),p.title,p.fa),bilingual($('<p>'),p.body.slice(0,120),p.faBody.slice(0,120)))
 box.append(link.append(text))
 }
 if(box.children().length){
 box.prepend(bilingual($('<h2>'),'Latest','تازه‌ها'))
 if(key==='index')$('main').append(box)
 else $('main').prepend(box)
 }
 }
 $('meta[property="og:title"]').attr('content',$('title').text())
 $('meta[property="og:description"]').attr('content',$('meta[name=description]').attr('content')||'')
 return $.html()
}
module.exports={catalog,valid,render,photo}
