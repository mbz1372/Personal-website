(()=>{
const $=s=>document.querySelector(s),lang=()=>document.documentElement.lang,t=(en,fa)=>lang()==='fa'?fa:en
const count=name=>{if(!location.search.includes('preview=1'))navigator.sendBeacon('/api/event?name='+name)}
document.addEventListener('click',e=>{
 const a=e.target.closest('a')
 if(!a)return
 const match=a.href.match(/MBZ-(en|fa)\.(pdf|docx)/)
 if(match)count('download-'+match[1]+'-'+match[2])
 else if(a.protocol==='mailto:')count('email')
 else if(a.protocol==='tel:')count('phone')
 else if(a.hostname.endsWith('linkedin.com'))count('linkedin')
 else if(/wa.me|t.me|instagram.com/.test(a.hostname))count('contact')
})
const ga=document.body.dataset.analytics
if(ga&&!location.search.includes('preview=1')){
 const start=()=>{
 const tag=document.createElement('script');tag.src='https://www.googletagmanager.com/gtag/js?id='+ga;tag.async=true
 window.dataLayer=window.dataLayer||[]
 function track(){window.dataLayer.push(arguments)}
 track('js',new Date());track('config',ga)
 document.head.append(tag)
 }
 try{
 const pref=localStorage.getItem('mbz-ga')
 if(pref==='yes')start()
 else if(!pref){
 const bar=document.createElement('div')
 bar.className='wrap caseRow'
 bar.textContent=t('Allow Google Analytics? ','اجازهٔ استفاده از آمار گوگل را می‌دهید؟ ')
 for(const opt of ['yes','no']){
 const btn=document.createElement('button');btn.className='btn'
 btn.textContent=opt==='yes'?t('Allow','بله'):t('Decline','خیر')
 btn.onclick=()=>{localStorage.setItem('mbz-ga',opt);bar.remove();if(opt==='yes')start()}
 bar.append(btn)
 }
 document.body.append(bar)
 }
 }catch{}
}
const slot=$('#meeting select')
if(slot)fetch('/api/contact').then(r=>r.json()).then(times=>{
 slot.hidden=!times.length
 slot.add(new Option(t('Propose another time','پیشنهاد زمان دیگر'),''))
 for(const time of times)slot.add(new Option(new Date(time).toLocaleString()+' · 30 min',time))
}).catch(()=>{})
if($('#ask'))$('#ask').onsubmit=async e=>{
 e.preventDefault()
 const box=$('#answer'),words=[...new Set($('#ask input').value.toLowerCase().match(/[\p{L}\d]{3,}/gu)||[])].filter(x=>!['what','the','and','you','how','your','about','است','چطور','برای'].includes(x))
 let hits=JSON.parse(box.dataset.rows).map(r=>({...r,score:words.filter(w=>(r.en+' '+r.fa).toLowerCase().includes(w)).length})).filter(r=>r.score).sort((a,b)=>b.score-a.score).slice(0,3)
 if(hits.length>1&&window.LanguageModel){
 let model
 try{
 if(await LanguageModel.availability()==='available'){
 model=await LanguageModel.create()
 const choice=await model.prompt('Select the most relevant numbered excerpt for this question. Return only its index. '+JSON.stringify({question:$('#ask input').value,excerpts:hits.map((r,i)=>[i,r.en])}))
 if(/^[0-2]$/.test(choice.trim())&&hits[Number(choice)])hits=[hits[Number(choice)]]
 }
 }catch{}finally{model?.destroy()}
 }
 box.textContent=hits.length?'':t('No match. Send me a question below.','نتیجه‌ای پیدا نشد. پایین صفحه پیام بدهید.')
 for(const r of hits){
 const a=document.createElement('a');a.className='caseRow';a.textContent=t(r.en,r.fa)+' ↗';a.href=r.name+'.html';box.append(a)
 }
}
if($('#meeting'))$('#meeting').onsubmit=async e=>{
 e.preventDefault()
 const f=e.target,out=f.querySelector('output')
 f.querySelector('button').disabled=true
 try{
 const r=await fetch('/api/contact',{method:'POST',headers:{'content-type':'application/json','x-mbz':'1'},body:JSON.stringify(Object.fromEntries(new FormData(f)))})
 if(!r.ok)throw Error()
 if(slot?.value){slot.remove(slot.selectedIndex);out.textContent=t('Slot reserved.','زمان رزرو شد.');f.reset();count('meeting');return}
 const direct=!!f.elements.kind;f.reset();out.textContent=direct?t('Message received.','پیام شما دریافت شد.'):t('Request received.','درخواست شما ثبت شد.');count(direct?'contact':'meeting')
 }catch{out.textContent=t('Please email mbz1372@gmail.com','لطفاً به mbz1372@gmail.com ایمیل بزنید.')}
 finally{f.querySelector('button').disabled=false}
}
if($('#crmDemo')){
 const draw=()=>{
 const box=$('#crmDemo')
 box.innerHTML='<h2></h2><p></p><select aria-label="Owner"><option></option><option></option></select><input type="date" aria-label="Follow-up"><button class="btn"></button><output></output>'
 box.querySelector('h2').textContent=t('Try a handoff · Sample data','تحویل مشتری را امتحان کنید · دادهٔ نمونه')
 box.querySelector('p').textContent=t('A company needs 12 rooms. Assign a sales owner and a date for the quote.','یک شرکت ۱۲ اتاق می‌خواهد. مسئول فروش و تاریخ ارسال پیشنهاد را تعیین کنید.')
 const select=box.querySelector('select')
 select.options[0].text=t('Unassigned','بدون مسئول');select.options[1].text=t('Sara · B2B sales','سارا · فروش سازمانی')
 box.querySelector('button').textContent=t('Transfer lead','انتقال سرنخ')
 box.querySelector('button').onclick=()=>{
 const date=box.querySelector('input').value
 box.querySelector('output').textContent=select.selectedIndex&&date?t('Sara owns the quote · ','مسئول پیشنهاد سارا · ')+date:t('Missing owner or follow-up date.','مسئول یا تاریخ پیگیری مشخص نشده است.')
 }
 }
 draw();new MutationObserver(draw).observe(document.documentElement,{attributes:true,attributeFilter:['lang']})
}
})()
