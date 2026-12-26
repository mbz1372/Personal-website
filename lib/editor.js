const {load}=require('cheerio')
const pages=require('./pages.json')
for(const key of ['index','resume','scm','smartone','b2b-crm']){
 const $=load(pages[key]);require('./profile')(key,$);pages[key]=$.html()
}
const hire=load(pages.articles);require('./hire')(hire);pages.hire=hire.html()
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
 const opt=d.settings||{}
 if(typeof opt!=='object'||!Object.values(opt).every(v=>typeof v==='string'&&v.length<5000))return false
 if(opt.ga&&!/^G-[A-Z0-9]{5,20}$/.test(opt.ga)||opt.gsc&&!/^[a-zA-Z0-9_-]{10,200}$/.test(opt.gsc)||opt.calendar&&!/^https:\/\/[A-Za-z0-9.-]+\//.test(opt.calendar))return false
 if(opt.slots&&opt.slots.split('\n').filter(Boolean).some(s=>!/^\d{4}-\d\d-\d\dT\d\d:\d\d:00.000Z$/.test(s)||!Number.isFinite(Date.parse(s))))return false
 const seen=new Set()
 for(const p of d.entries){
 if(!p||!['project','article'].includes(p.type)||typeof p.slug!=='string'||!/^[a-z0-9][a-z0-9-]{0,70}$/.test(p.slug)||seen.has(p.slug))return false
 if(p.publishAt&&(typeof p.publishAt!=='string'||!Number.isFinite(Date.parse(p.publishAt))))return false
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
 for(const lang of ['en','fa']){
 const raw=(lang==='en'?post.body:post.faBody)||post.body||post.faBody
 const clean=require('sanitize-html')(require('marked').marked.parse(raw),{allowedTags:['p','ul','ol','li','h2','h3','h4','strong','em','blockquote','code','pre','br','table','thead','tbody','tr','td','th','a'],allowedAttributes:{a:['href']},allowedSchemes:['http','https','mailto'],allowProtocolRelative:false})
 box.append($('<div class="story">').attr('lang',lang).html(clean))
 }
 }else if(['index','projects','articles'].includes(key)){
 const box=$('<section class="wrap journal">')
 for(const p of data.entries){
 if(key!=='index'&&key!==p.type+'s')continue
 const link=$('<a style="display:flex;align-items:center;gap:20px;padding:22px 0;border-bottom:1px solid #8886;overflow-wrap:anywhere">').attr('href','/entry-'+p.slug+'.html')
 if(p.photo)link.append($('<img loading="lazy" alt="" style="width:22%;border-radius:12px">').attr('src',imageUrl(p.photo)))
 const excerpt=v=>v.replace(/^## .*$/gm,'').trim().slice(0,105)+'…'
 const text=$('<div>').append(bilingual($('<small>'),p.type==='article'?'Article ↗':'Project ↗',p.type==='article'?'مقاله ↗':'پروژه ↗'),bilingual($('<h2>'),p.title,p.fa),bilingual($('<p>'),excerpt(p.body||p.faBody),excerpt(p.faBody||p.body)))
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
 const opt=data.settings||{}
 if(opt.gsc)$('<meta name="google-site-verification">').attr('content',opt.gsc).appendTo('head')
 if(opt.ga)$('body').attr('data-analytics',opt.ga)
 if(key==='hire'){
 if(opt.calendar)$('#meeting').before(bilingual($('<a class="btn">').attr('href',opt.calendar),'Book a meeting ↗','رزرو جلسه ↗'))
 if(opt.slots)$('#meeting').prepend('<select name="slot" hidden aria-label="Meeting time"></select>')
 if(opt.quote&&opt.author){
 const quote=$('<blockquote class="caseRow" dir="auto">').text(opt.quote)
 quote.append($('<cite style="display:block">').text(opt.author))
 $('#ask').parent().append(quote)
 }
 }
 if(key==='index'){
 const box=$('<section class="wrap hiring" id="write"></section>').appendTo('main')
 const lead=$('<div>').appendTo(box)
 lead.append(bilingual($('<small>'),'CONTACT  /  MBZ','ارتباط مستقیم'),bilingual($('<h2>'),'Let’s talk.','گفت‌وگو کنیم.'),bilingual($('<p>'),'Have a role or a project in mind? Tell me what you’re working on and where I can help.','برای همکاری یا استخدام، از مسئله‌ای بنویسید که تیم‌تان می‌خواهد حل کند.'),$('<a dir="ltr" href="mailto:mbz1372@gmail.com">mbz1372@gmail.com ↗</a>'))
 const form=$('<form id="meeting" method="post"><input type="hidden" name="kind" value="contact"><input hidden name="website"></form>').appendTo(box)
 for(const [name,en,fa] of [['name','Your name','نام شما'],['email','Email','ایمیل'],['message','Message','پیام']]){
 const label=$('<label>').appendTo(form).append(bilingual($('<span>'),en,fa))
 label.append(name==='message'?'<textarea required rows="5" name="message" maxlength="2000" dir="auto"></textarea>':$('<input required dir="auto">').attr({name,type:name==='email'?'email':'text',maxlength:name==='email'?200:90}))
 }
 form.append(bilingual($('<small style="display:block;margin-bottom:12px">'),'Messages stay in my private inbox for up to 90 days.','پیام‌ها تا ۹۰ روز در صندوق خصوصی من نگهداری می‌شوند.'),bilingual($('<button class="btn">'),'Send message','ارسال پیام'),$('<output role="status"></output>'))
 $('#contact').prepend(bilingual($('<a class="wrap hirelink" href="#write">'),'Send a message ↗','ارسال پیام ↗'))
 }
 if(key==='index')$('.intro').append(bilingual($('<a class="hirelink" href="hire.html">'),'Hiring? See my experience ↗','برای استخدام، تجربه‌های من را ببینید ↗'))
 if(key==='b2b-crm'||key==='smartone')$('main').append('<div id="crmDemo" class="hiring"></div>')
 if(key==='hire'){
 const rows=[]
 for(const name of ['scm','smartone','b2b-crm','resume','about','linkgenius','capacity-monitor']){
 const doc=load(render(name,data))
 doc('main [data-en]').each((i,e)=>{
 const en=doc(e).attr('data-en'),fa=doc(e).attr('data-fa')
 if(en.length>55)rows.push({name,en,fa})
 })
 }
 $('#answer').attr('data-rows',JSON.stringify(rows))
 }
 $('head').append('<link rel="stylesheet" href="/assets/career.css?v=8"><script defer src="/assets/career.js?v=5"></script>')
 $('script[src^="portfolio-2026"]').attr('src','/portfolio-2026.js?v=career2')
 if(key==='resume')$('#word,#download').each((i,e)=>$(e).attr('href',$(e).attr('href').replace('assets/MBZ-','/api/resume?file=MBZ-')))
 return $.html()
}
module.exports={load,catalog,valid,render,photo}
