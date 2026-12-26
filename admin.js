'use strict'
const $=s=>document.querySelector(s), view=$('#view'), form=$('form')
let data,catalog,version,backup,tab=6,page='index',dirty=false,url='/',busy=false
const say=text=>$('#msg').textContent=text
const names={index:'خانه',about:'درباره من',projects:'پروژه‌ها',articles:'مقاله‌ها',resume:'رزومه',videos:'ویدیوها'}
function el(parent,tag,text=''){
 const e=document.createElement(tag)
 e.textContent=text
 parent.append(e)
 return e
}
function button(parent,text,fn){
 const b=el(parent,'button',text)
 b.onclick=fn
 return b
}
function login(){
 $('#pageHeading').textContent=''
 form.hidden=false
 $('footer').hidden=$('#exit').hidden=true
 $('nav').replaceChildren()
 view.replaceChildren()
}
async function api(action,args={}){
 const r=await fetch('/api/manage',{method:'POST',headers:{'Content-Type':'application/json','X-MBZ':'1'},body:JSON.stringify({action,...args})})
 if(!r.ok){
 if(r.status===401)login()
 throw Error(({429:'تعداد تلاش‌ها زیاد است. ده دقیقه صبر کن.',401:'کد دومرحله‌ای یا کلید معتبر نیست یا زمان ورود تمام شده است.',409:'نسخه جدیدتری ذخیره شده است. صفحه را تازه کن.',400:'عنوان و نشانی یکتای انگلیسی و لینک‌ها را بررسی کن.',422:'عکس خوانده نشد. JPG، PNG یا WebP انتخاب کن.',413:'حجم فایل زیاد است.'})[r.status]||'ارتباط با سرور برقرار نشد. '+r.status)
 }
 return r.json()
}
window.addEventListener('unhandledrejection',e=>say(e.reason.message))
window.onbeforeunload=e=>{if(dirty){e.preventDefault();e.returnValue=true}}
async function start(){
 const s=await api('open')
 ;({data,catalog,version,backup}=s)
 dirty=false
 form.hidden=true
 $('footer').hidden=$('#exit').hidden=false
 say(s.draft?'پیش‌نویس ذخیره‌شده':'نسخه منتشرشده')
 draw()
}
form.onsubmit=async e=>{
 e.preventDefault()
 await api('login',{key:form.querySelector('input').value,code:$('#otp').value})
 form.reset()
 await start()
}
$('#exit').onclick=async()=>{
 if(dirty&&!confirm('تغییرات ذخیره نشده‌اند. خارج می‌شوی؟'))return
 await api('logout')
 dirty=false
 location.reload()
}
function changed(){dirty=true;say('تغییرات ذخیره نشده‌اند')}
async function save(action){
 if(busy)return false
 busy=true
 document.querySelector('main').inert=true
 try{
 const result=await api(action,{data,version})
 version=result.version
 dirty=false
 if(action==='draft')say('پیش‌نویس ذخیره شد')
 else await start()
 return true
 }finally{busy=false;$('main').inert=false}
}
$('#save').onclick=()=>save('draft')
$('#publish').onclick=()=>{if(confirm('همه تغییرات برای عموم منتشر شود؟'))return save('publish')}
$('#preview').onclick=async()=>{
 const win=window.open('about:blank','_blank')
 try{if(await save('draft')){if(win)win.location=url+'?preview=1';else location.href=url+'?preview=1'}}catch(e){win?.close();throw e}
}
function field(parent,label,value,fn,long=false,dir='auto'){
 const box=el(parent,'label',label)
 const input=el(box,long?'textarea':'input')
 input.dir=dir
 input.value=value
 input.oninput=()=>{fn(input.value);changed()}
 return input
}
function photo(parent,id,fn,original=''){
 const img=el(parent,'img')
 if(id||original)img.src=id?'/api/photo?id='+id:original
 const input=el(el(parent,'label','انتخاب تصویر'),'input')
 input.type='file';input.accept='image/jpeg,image/png,image/webp'
 input.onchange=async()=>{
 const f=input.files[0]
 if(!f||busy)return
 busy=true
 say('در حال ارسال تصویر…')
 try{
 const bitmap=await createImageBitmap(f)
 const c=document.createElement('canvas'),scale=Math.min(1,1920/Math.max(bitmap.width,bitmap.height))
 c.width=bitmap.width*scale;c.height=bitmap.height*scale
 c.getContext('2d').drawImage(bitmap,0,0,c.width,c.height)
 bitmap.close()
 const r=await api('upload',{file:c.toDataURL('image/webp',.85).split(',')[1]})
 fn(r.id);changed();img.src='/api/photo?id='+r.id
 }finally{busy=false}
 }
 button(parent,'بازنشانی تصویر',()=>{fn('');img.src=original;changed()})
}
function draw(){
 view.replaceChildren()
 $('nav').replaceChildren()
 url='/'
 ;['صفحه‌ها','پروژه‌ها','مقاله‌ها','آمار','نسخه‌ها','امنیت','پیام‌ها','رسانه','رزومه','اتصال‌ها'].forEach((t,i)=>{
 button($('nav'),t,()=>{tab=i;draw()}).className=i===tab?'active':''
 })
 $('#pageHeading').textContent=$('nav').children[tab].textContent
 $('footer').hidden=[3,5,6,7].includes(tab)
 refreshCount()
 if(tab===0||tab===8){
 if(tab===8)page="resume"
 const box=el(view,'section')
 el(box,'h2','ویرایش صفحه')
 const select=el(box,'select')
 for(const k of ['index',...Object.keys(catalog).filter(k=>k!=='index')])el(select,'option',names[k]||k).value=k
 select.value=page
 if(tab===8){
 select.hidden=true
 el(box,'p','بعد از انتشار، فایل‌های زیر از محتوای جدید تولید می‌شوند.')
 for(const item of ['fa.pdf','fa.docx','en.pdf','en.docx']){
 const a=el(box,'a',' ↓ '+item+'　')
 a.href='/api/resume?file=MBZ-'+item
 }
 }
 select.onchange=()=>{page=select.value;draw()}
 url='/'+page+'.html'
 const changes=data.edits[page]??={}
 const groups={}
 for(const t of ['سئو و عنوان','تصویرها','متن‌ها','پیوندها']){
 const g=groups[t]=el(view,'details')
 el(g,'summary',t)
 }
 for(const [key,{type,value}] of Object.entries(catalog[page])){
 const group=groups[({image:'تصویرها',link:'پیوندها',en:'متن‌ها',fa:'متن‌ها'})[type]||'سئو و عنوان']
 const set=v=>{if(v===value||type==='image'&&!v)delete changes[key];else changes[key]=v}
 if(type==='image')photo(group,changes[key],set,value)
 else field(group,({fa:'فارسی',en:'English',link:'نشانی',title:'Title',SEO:'توضیحات سئو'})[type]||type,changes[key]??value,set,type!=='link',type==='fa'?'rtl':'ltr')
 }
 if(!groups['تصویرها'].querySelector('input'))groups['تصویرها'].remove()
 }else if(tab<3){
 const type=tab===1?'project':'article'
 button(el(view,'section'),tab===1?'＋ پروژه جدید':'＋ مقاله جدید',()=>{
 data.entries.unshift({type,title:'',fa:'',slug:'',body:'',faBody:'',photo:''})
 changed();draw();$('details').open=true
 })
 el(view,'small','برای ویرایش موارد قدیمی از بخش صفحه‌ها استفاده کن. برای پیش‌نمایش، مورد دلخواه را باز کن.')
 for(const p of data.entries.filter(x=>x.type===type)){
 const g=el(view,'details'),summary=el(g,'summary',p.fa||p.title||'جدید')
 const target=()=>url='/entry-'+p.slug+'.html'
 g.ontoggle=()=>{if(g.open)target()}
 field(g,'نشانی یکتا با حروف کوچک انگلیسی، عدد و خط تیره',p.slug,v=>{p.slug=v;target()},false,'ltr')
 for(const [key,label] of Object.entries({fa:'عنوان',title:'Title',faBody:'متن فارسی',body:'English'})){
 field(g,label,p[key],v=>{p[key]=v;summary.textContent=p.fa||p.title;target()},true,key.startsWith('fa')?'rtl':'ltr')
 }
 const date=field(g,'انتشار خودکار به وقت دستگاه (خالی برای انتشار فوری)', '',v=>p.publishAt=v?new Date(v).toISOString():'')
 date.type='datetime-local'
 if(p.publishAt){const d=new Date(p.publishAt);date.value=new Date(+d-d.getTimezoneOffset()*60000).toISOString().slice(0,16)}
 el(g,'small','متن با Markdown پشتیبانی می‌شود. برای درج جدول یا تیتر، ابتدا کادر متن دلخواه را انتخاب کن.')
 let selected=g.querySelectorAll('textarea')[2]
 for(const t of Array.from(g.querySelectorAll('textarea')).slice(2))t.onfocus=()=>selected=t
 for(const [label,code] of [['تیتر','\\n## عنوان\\n'],['برجسته','**متن**'],['جدول','\\n| ستون اول | ستون دوم |\\n|---|---|\\n| الف | ب |\\n']])button(g,label,()=>{selected.setRangeText(code.replaceAll('\\\\n','\\n'));selected.oninput();selected.focus()})
 photo(g,p.photo,id=>p.photo=id)
 button(g,'حذف',()=>{if(confirm('این مورد از فهرست حذف شود؟')){data.entries.splice(data.entries.indexOf(p),1);changed();draw()}}).className='danger'
 }
 }else if(tab===3){
 const box=el(view,'section')
 el(box,'h2','بازدیدهای ۳۰ روز اخیر')
 el(box,'small','درخواست‌های نمایش صفحه در مرورگر به وقت UTC. هر بار بارگذاری مجدد هم حساب می‌شود.')
 api('stats').then(s=>{
 el(box,'h1',s.count.toLocaleString('fa')+(s.capped?' +':'')+' بازدید')
 for(const [i,map] of [s.pages,s.days,s.week,s.events,s.countries,s.sources].entries()){
 el(box,'h3',['صفحه‌ها','روزها','گزارش هفت روز اخیر','کلیک‌ها و درخواست‌ها','کشورها','دامنهٔ ارجاع'][i])
 for(const [k,v] of Object.entries(map).sort((a,b)=>i===1?b[0].localeCompare(a[0]):b[1]-a[1])){
 const row=el(box,'div',names[k]||k);row.className='row'
 const bar=el(row,'progress');bar.max=Math.max(...Object.values(map));bar.value=v
 el(row,'b',v.toLocaleString('fa'))
 }
 }
 })
 }else if(tab===4){
 const box=el(view,'section')
 historyList(box)
 el(box,'h2','مدیریت نسخه‌ها')
 for(const [action,title] of [['discard','حذف پیش‌نویس و بازگشت به سایت فعلی'],['restore','بازگرداندن انتشار قبلی به پیش‌نویس']]){
 if(action==='restore'&&!backup)continue
 button(box,title,()=>{if(confirm('پیش‌نویس فعلی جایگزین شود؟'))return save(action)})
 }
 }else toolsPane(tab,el(view,'section'))
}
async function historyList(box){
 const {items}=await api('backups')
 el(box,'h3','نسخه‌های قبل از انتشار · ۹۰ روز')
 for(const item of items)button(box,new Date(item.date).toLocaleString('fa'),async()=>{
 if(confirm('بازیابی برای ویرایش؟ تغییرات ذخیره‌نشده جایگزین می‌شود.')){
 data=(await api('recover',{id:item.id})).data;changed();tab=0;draw()
 }
 })
}
async function toolsPane(tab,box){
 if(tab===9){
 const opt=data.settings??={}
 el(box,'h2','سرویس‌های سایت')
 for(const [k,label] of [['ga','شناسه Google Analytics · G-…'],['gsc','کد تأیید Search Console (فقط مقدار content)'],['calendar','لینک HTTPS رزرو جلسه'],['quote','توصیه‌نامه با رضایت صاحب متن'],['author','نام و سمت نویسنده']])field(box,label,opt[k]||'',v=>opt[k]=v.trim(),k==='quote')
 el(box,'h3','زمان‌های قابل رزرو')
 el(box,'small','زمان محلی دستگاه · هر نوبت ۳۰ دقیقه است. پیش از انتشار تقویمت را بررسی کن.')
 const when=field(box,'شروع جلسه','',()=>{})
 when.type='datetime-local'
 const slots=(opt.slots||'').split('\n').filter(Boolean)
 function update(){
 opt.slots=slots.sort().join('\n');changed();draw()
 }
 button(box,'افزودن زمان',()=>{
 const start=Date.parse(when.value)
 if(!(start>Date.now()&&start<Date.now()+85*86400000)||slots.some(v=>Math.abs(Date.parse(v)-start)<1800000))return say('زمان آینده و بدون تداخل انتخاب کن.')
 slots.push(new Date(start).toISOString());update()
 })
 slots.forEach((s,i)=>button(box,new Date(s).toLocaleString('fa')+' ×',()=>{slots.splice(i,1);update()}))
 return
 }
 if(tab===5){
 const {devices,enabled}=await api('devices')
 el(box,'h2','ورود دومرحله‌ای · '+(enabled?'فعال':'غیرفعال'))
 if(!enabled)button(box,'اتصال به برنامهٔ رمزساز',async e=>{
 e.target.disabled=true
 const {qr,secret}=await api('setup')
 const group=el(box,'section')
 el(group,'p','کد را با برنامهٔ رمزساز اسکن کن. کلید زیر را برای بازیابی در محل امن نگه دار.')
 el(group,'img').src=qr
 el(group,'code',secret)
 const code=field(group,'کد شش‌رقمی','',()=>{})
 code.inputMode='numeric'
 button(group,'تأیید و خروج دستگاه‌های دیگر',async()=>{await api('enable',{code:code.value});draw()})
 })
 el(box,'h3','نشست‌های فعال')
 for(const d of devices){
 const group=el(box,'section')
 el(group,'p',d.name)
 el(group,'small','تا '+new Date(d.expires).toLocaleString('fa'))
 if(d.current)el(group,'b',' · همین دستگاه')
 else button(group,'قطع دسترسی',async()=>{await api('revoke',{device:d.id});draw()})
 }
 return
 }
 const mail=tab===6
 el(box,'h2',mail?'صندوق ورودی':'تصاویر آپلودشده')
 if(mail){
 box.className='inbox'
 const search=el(box,'input');search.placeholder='جست‌وجو در نام، ایمیل یا متن پیام'
 search.oninput=()=>box.querySelectorAll('section').forEach(row=>row.hidden=!row.textContent.toLowerCase().includes(search.value.trim().toLowerCase()))
 button(box,'به‌روزرسانی',draw)
 }
 if(!mail)photo(box,'',()=>draw())
 const {items}=await api(mail?'messages':'media')
 if(!items.length)el(box,'p',mail?'صندوق خالی است. پیام‌های فرم تماس و درخواست‌های جلسه اینجا نمایش داده می‌شوند.':'هنوز تصویری بارگذاری نشده است.')
 for(const item of items){
 const group=el(box,'section')
 el(group,'small',new Date(item.date).toLocaleString('fa'))
 if(mail){
 el(group,'strong',item.kind==='contact'?' · فرم تماس':' · درخواست جلسه')
 if(item.name)el(group,'h3',item.name)
 if(!item.seen)button(group,'جدید · خواندم',async e=>{await api('seen',{id:item.id});e.target.remove();refreshCount()})
 el(group,'a',' پاسخ با ایمیل ↗').href='mailto:'+encodeURIComponent(item.email).replace('%40','@')
 if(item.slot)el(group,'b',new Date(item.slot).toLocaleString('fa'));el(group,'p',item.email);el(group,'p',item.message).dir='auto'
 button(group,'حذف پیام',async()=>{if(confirm('پیام حذف شود؟')){await api('remove',{id:item.id});draw()}})
 }else{
 const id=item.id.split('/')[1].split('.')[0]
 const img=el(group,'img');img.loading='lazy';img.src='/api/photo?id='+id
 const select=el(group,'select')
 for(const [i,p] of data.entries.entries())el(select,'option',p.fa||p.title).value=i
 if(data.entries.length)button(group,'استفاده در این مطلب',()=>{data.entries[select.value].photo=id;changed()})
 }
 }
}
start().catch(e=>{if(form.hidden)say(e.message)})


async function refreshCount(){
 const b=document.querySelectorAll('nav button')[6]
 if(!b||document.hidden)return
 try{
 const {count}=await api('unread')
 b.textContent=count?'پیام‌ها ('+count.toLocaleString('fa')+')':'پیام‌ها'
 }catch{}
}
setInterval(refreshCount,60000)
