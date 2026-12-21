'use strict'
const $=s=>document.querySelector(s), view=$('#view'), form=$('form')
let data,catalog,version,backup,tab=0,page='index',dirty=false,url='/',busy=false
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
 form.hidden=false
 $('footer').hidden=$('#exit').hidden=true
 $('nav').replaceChildren()
 view.replaceChildren()
}
async function api(action,args={}){
 const r=await fetch('/api/manage',{method:'POST',headers:{'Content-Type':'application/json','X-MBZ':'1'},body:JSON.stringify({action,...args})})
 if(!r.ok){
 if(r.status===401)login()
 throw Error(({401:'کلید معتبر نیست یا زمان ورود تمام شده است.',409:'نسخه جدیدتری ذخیره شده است. صفحه را تازه کن.',400:'عنوان و نشانی یکتای انگلیسی و لینک‌ها را بررسی کن.',422:'عکس خوانده نشد. JPG، PNG یا WebP انتخاب کن.',413:'حجم فایل زیاد است.'})[r.status]||'ارتباط با سرور برقرار نشد. '+r.status)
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
 await api('login',{key:form.querySelector('input').value})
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
 ;['صفحه‌ها','پروژه‌ها','مقاله‌ها','آمار','نسخه‌ها'].forEach((t,i)=>{
 button($('nav'),t,()=>{tab=i;draw()}).className=i===tab?'active':''
 })
 if(tab===0){
 const box=el(view,'section')
 el(box,'h2','ویرایش صفحه')
 const select=el(box,'select')
 for(const k of ['index',...Object.keys(catalog).filter(k=>k!=='index')])el(select,'option',names[k]||k).value=k
 select.value=page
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
 photo(g,p.photo,id=>p.photo=id)
 button(g,'حذف',()=>{if(confirm('این مورد از فهرست حذف شود؟')){data.entries.splice(data.entries.indexOf(p),1);changed();draw()}}).className='danger'
 }
 }else if(tab===3){
 const box=el(view,'section')
 el(box,'h2','بازدیدهای ۳۰ روز اخیر')
 el(box,'small','درخواست‌های نمایش صفحه در مرورگر به وقت UTC. هر بار بارگذاری مجدد هم حساب می‌شود.')
 api('stats').then(s=>{
 el(box,'h1',s.count.toLocaleString('fa')+(s.capped?' +':'')+' بازدید')
 for(const [i,map] of [s.pages,s.days].entries()){
 el(box,'h3',i?'روزها':'صفحه‌ها')
 for(const [k,v] of Object.entries(map).sort((a,b)=>i?b[0].localeCompare(a[0]):b[1]-a[1])){
 const row=el(box,'div',names[k]||k);row.className='row'
 const bar=el(row,'progress');bar.max=Math.max(...Object.values(map));bar.value=v
 el(row,'b',v.toLocaleString('fa'))
 }
 }
 })
 }else{
 const box=el(view,'section')
 el(box,'h2','مدیریت نسخه‌ها')
 for(const [action,title] of [['discard','حذف پیش‌نویس و بازگشت به سایت فعلی'],['restore','بازگرداندن انتشار قبلی به پیش‌نویس']]){
 if(action==='restore'&&!backup)continue
 button(box,title,()=>{if(confirm('پیش‌نویس فعلی جایگزین شود؟'))return save(action)})
 }
 }
}
start().catch(e=>{if(form.hidden)say(e.message)})
