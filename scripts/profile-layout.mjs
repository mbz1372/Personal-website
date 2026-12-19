import {channels,history,certificates,collections} from './profile.mjs'
export function profile(t) {
 const links=channels.map(([a,b,url,label])=>`<a href="${url}"><strong>${t(a,b)} ↗</strong><small dir="ltr">${label}</small></a>`).join('\n')
 const contact=`<div class="channels">${links}</div>
 <div class="actions"><a class="btn" href="assets/MBZ.vcf" download>${t('Save contact','ذخیرهٔ مخاطب')} ↓</a>
 <a href="assets/MBZ-en.pdf" download>English CV ↓</a>
 <a href="assets/MBZ-fa.pdf" download lang="fa">رزومهٔ فارسی ↓</a></div>`
 const career=`<ol class="career">${history.map(([a,b,c,d])=>`<li><strong>${t(c,d)}</strong><small>${t(a,b)}</small></li>`).join('')}</ol>`
 const training=`<section class="wrap block split"><div><div class="kicker">03 / ${t('Professional development','توسعهٔ حرفه‌ای')}</div>
 <h2>${t('Credentials','گواهی‌ها')}</h2>
 <p>${t('Listed by issue date.','به ترتیب تاریخ صدور.')}</p>
 <a class="under" href="${channels[0][2]}">${t('View LinkedIn profile','مشاهدهٔ پروفایل لینکدین')} ↗</a></div>
 <div>${certificates.map(([a,b,by,date])=>`<div class="cert"><strong>${t(a,b)}</strong><small dir="ltr">${by} · ${date}</small></div>`).join('\n')}</div></section>`
 const archive=`<main id="main" class="wrap archive">
 <div class="kicker">MBZ / ${t('Project index','فهرست پروژه‌ها')}</div>
 <h1>${t('Projects','پروژه‌ها')}<em>.</em></h1>
 <p>${t('Browse case studies, internal tools, research and public prototypes. Repository links open the source code.','مطالعات موردی، ابزارهای داخلی، پژوهش‌ها و نمونه‌های عمومی را اینجا ببینید. لینک مخزن، کد پروژه را باز می‌کند.')}</p>
 <div class="actions"><a class="btn" href="index.html#work">${t('Four case studies','چهار مطالعهٔ موردی')} ↗</a><a href="capacity-monitor.html#lab">${t('Capacity demo','دموی ظرفیت هتل')} ↗</a></div>
 ${collections.map(([a,b,list])=>`<section class="split block"><h2>${t(a,b)}</h2><div>${list.map(([name,en,fa,repo])=>`<article><h3 dir="ltr">${name}</h3><p>${t(en,fa)}</p>${repo?`<a class="under" href="https://github.com/mbz1372/${repo}">${t('Repository','مخزن پروژه')} ↗</a>`:''}</article>`).join('\n')}</div></section>`).join('\n')}</main>`
 return {contact,career,training,archive}
}
