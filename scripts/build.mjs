import {systems,renderSystems} from './systems.mjs'
import {createHash} from 'node:crypto'
import {profile} from './profile-layout.mjs'
import {channels} from './profile.mjs'
import {readFileSync, writeFileSync} from 'node:fs'
const read = f => readFileSync(f,'utf8').trim()
const t = (en,fa) => `<span data-en="${en}" data-fa="${fa}">${en}</span>`
const asset = path => path + '?v=' + createHash('sha256').update(readFileSync(path,'utf8').replaceAll('\r','')).digest('hex').slice(0,10)
const name = 'Mohammad Bagher Zolfaghari'
const url = 'https://mbzolfaghari.ir/'
const mail = 'mbz1372@gmail.com'
const social = [0,1,3,4].map(i=>channels[i][2])
const {contact,career,training,archive}=profile(t)
writeFileSync('assets/MBZ.vcf',[
 'BEGIN:VCARD','VERSION:3.0','N:Zolfaghari;Mohammad Bagher;;;','FN:'+name,
 'ORG:IranHotelOnline','TITLE:Supply Chain Operations Manager','EMAIL;TYPE=INTERNET:'+mail,
 'TEL;TYPE=CELL:'+channels[5][2].slice(4),'URL:'+url,...channels.slice(0,5).map(c=>'URL:'+c[2]),
 'END:VCARD',''
].join('\r\n'))
const projects = [
 ['hotel-priorities','01 / SUPPLY','Which hotels need attention first?','کدام هتل‌ها در اولویت‌اند؟','Prioritizing daily work across a portfolio of about 3,200 listings.','اولویت‌بندی کار روزانه در سبدی با حدود ۳٬۲۰۰ اقامتگاه.'],
 ['capacity-monitor','02 / AUTOMATION','Finding rooms that disappear online','ردیابی ظرفیت‌های ناپدیدشده','A monitoring tool for hotel teams, with an interactive demo.','ابزار پایش ظرفیت برای تیم تأمین، همراه با دموی تعاملی.'],
 ['linkgenius','03 / CRM','Bringing LinkGenius to launch','از ایده تا عرضهٔ لینک‌جنیوس','Turning customer requirements into a working CRM.','تبدیل نیازهای مشتریان به نرم‌افزار مدیریت ارتباط با مشتری.'],
 ['crop-monitoring','04 / RESEARCH','A closer look at remote farming','پایش مزرعه از راه دور','Exploring what growers can learn from strawberry field sensors.','بررسی کاربرد داده‌های حسگرها در کشت توت‌فرنگی.']
]
const brand = `<a class="brand" href="index.html" aria-label="MBZ"><img src="favicon.svg" width="40" height="40" alt="">MBZ</a>`
const header = `<a class="skip" href="#main">${t('Skip to content','رفتن به محتوا')}</a>
<header><div class="wrap bar">${brand}
<nav id="site-nav">
<a href="projects.html">${t('Work','پروژه‌ها')}</a>
<a href="about.html">${t('About','دربارهٔ من')}</a>
<a href="articles.html">${t('Notes','نوشته‌ها')}</a>
<a href="resume.html">${t('Résumé','رزومه')}</a>
<a class="mobile-contact" href="#contact">${t("Contact","تماس")}</a>
</nav>
<div class="tools">
<button id="theme" aria-label="Dark mode" aria-pressed="false">◐</button>
<button id="language-toggle"><span id="language-label">فا</span></button>
<a class="btn nav-cta" href="#contact">${t('Get in touch','تماس')} ↗</a>
<button id="menu-toggle" aria-controls="site-nav" aria-expanded="false" aria-label="Menu">☰</button>
</div></div></header>`
const footer = `<footer id="contact"><div class="wrap">
<div class="kicker">${t('Contact','ارتباط با من')}</div>
<h2>${t('Let’s work together.','با هم کار کنیم.')}</h2>
<p>${t('Open to international product and operations roles, especially in travel and marketplaces.','برای همکاری بین‌المللی در حوزهٔ محصول و عملیات، به‌ویژه در صنعت سفر و بازارگاه‌ها، آماده‌ام.')}</p>
<div class="actions"><a dir="ltr" href="mailto:${mail}">${mail} ↗</a><button id="copy-email">${t('Copy email','کپی ایمیل')}</button><span id="status-message" role="status"></span></div>
${contact}
<div class="bottom">${brand}<a href="projects.html">${t("Projects","پروژه‌ها")}</a><a href="#top">${t('Back to top','بازگشت به بالا')} ↑</a></div>
</div></footer>`
const jobs = [
 ['IranHotelOnline','Supply Chain Manager','مدیر زنجیرهٔ تأمین','I manage hotel partnerships, pricing and online availability. My work started in account and product coordination.','از هماهنگی امور هتل‌ها و محصول شروع کردم و امروز مسئول مدیریت ارتباط با هتل‌ها، نرخ‌ها و ظرفیت آنلاین هستم.'],
 ['LinkGenius','Product Specialist','متخصص محصول','I worked with the founder on requirements, the roadmap and delivery of a custom CRM.','همراه بنیان‌گذار روی نیازسنجی، نقشهٔ راه و عرضهٔ نرم‌افزار اختصاصی مدیریت ارتباط با مشتری کار کردم.'],
 ['JRLEDs','Research Contributor','همکار تحقیق و توسعه','I explored ways for growers to monitor crop conditions from a phone.','راه‌های پایش وضعیت کشت با گوشی همراه را بررسی کردم.'],
 ['Breeze','Co-founder','هم‌بنیان‌گذار','I helped start a creative business delivering print, advertising and social media projects.','در راه‌اندازی کسب‌وکاری برای اجرای پروژه‌های چاپ، تبلیغات و شبکه‌های اجتماعی مشارکت داشتم.']
]
const {cards,pages:details}=renderSystems(t)
const home = `<main id="main">
<section class="stage"><div class="wrap hero">
<div class="intro">
<div class="kicker">${t('TravelTech · Product &amp; Supply Operations','فناوری سفر · مدیریت محصول و عملیات تأمین')}</div>
<h1>${t('Mohammad Bagher','محمدباقر')} <em>${t('Zolfaghari','ذوالفقاری')}</em></h1>
<p class="hero-description">${t('I manage hotel supply across about 3,200 listings at IranHotelOnline. I built a tool to flag room shortages and designed a CRM that lets marketing and sales share customer follow-ups.','در ایران‌هتل‌آنلاین مسئول تأمین حدود ۳٬۲۰۰ اقامتگاه هستم. برای شناسایی کمبود ظرفیت اتاق ابزار ساختم و برای پیگیری مشترک مشتریان، سامانهٔ مدیریت ارتباط با مشتری را برای تیم‌های بازاریابی و فروش طراحی کردم.')}</p>
<div class="actions"><a class="btn" href="#work">${t('Explore my work','پروژه‌های من')} ↓</a><a class="under" href="resume.html">${t('Résumé · PDF / Word','رزومه · PDF / Word')} ↗</a></div></div>
<div class="desk">
<div class="kicker">${t('Supply desk　/　Sample data','میز تأمین　/　داده‌های فرضی')}</div>
<h2>${t('Which hotel would you call first?','اول با کدام هتل تماس می‌گیرید؟')}</h2>
<small>${t("Choose a hotel to see 14 days of searches.","برای دیدن روند جست‌وجوی ۱۴ روز گذشته یک هتل را انتخاب کنید.")}</small>
<div id="plot" dir="ltr"></div>
<div id="queue">
${[['Cedar','سرو',0,84],['Maple','افرا',8,25],['Pine','کاج',2,62]].map(([a,b,n,d],i)=>`<button aria-pressed="${i===0}"><b>${t(a,b)}</b><span>${d} ${t('searches','جست‌وجو')}</span><span>${n} ${t('left','اتاق')}</span><span>↗</span></button>`).join('')}
</div>
<div id="decision" aria-live="polite">
<p>${t('Call Cedar first. Demand is highest and no rooms are listed. Confirm a sellout or check the inventory feed.','اول با سرو تماس بگیرید. بیشترین تقاضا را دارد و هیچ اتاقی در دسترس نیست. تکمیل ظرفیت یا اختلال در ارسال موجودی را بررسی کنید.')}</p>
<p hidden>${t('Maple still has eight rooms. Check rates and cancellation terms before asking for more inventory.','افرا هنوز هشت اتاق دارد. پیش از درخواست ظرفیت بیشتر، نرخ و شرایط لغو را بررسی کنید.')}</p>
<p hidden>${t('Pine is running low. After Cedar, check whether the hotel can release more rooms.','ظرفیت کاج رو به اتمام است. بعد از سرو، امکان دریافت اتاق بیشتر از کاج را بررسی کنید.')}</p>
</div>
</div></div>
<div class="wrap rail"><span class="kicker">${t('Selected work','پروژه‌های منتخب')}</span><a href="scm.html">01　${t('Hotel supply','تأمین هتل')} ↗</a><a href="b2b-crm.html">02　${t('B2B CRM','فروش سازمانی')} ↗</a><a href="smartone.html">03　SmartOne ↗</a></div></section>
<section class="wrap block" id="work"><div class="kicker">01 / ${t('Portfolio','نمونه‌کارها')}</div>
<h2>${t('Selected work','پروژه‌های منتخب')}<em>.</em></h2>
${cards}
<div class="grid">${projects.map(([slug,tag,a,b,c,d],i)=>`<a class="study-link" href="${slug}.html">
<div class="art a${i}"><img width="600" height="340" loading="lazy" src="assets/${slug}.svg" alt=""></div>
<div class="kicker" dir="ltr">${tag}</div><h3>${t(a,b)} ↗</h3><p>${t(c,d)}</p></a>`).join('\n')}</div>
<a class="demo" href="capacity-monitor.html#lab"><span class="kicker">LAB / 01</span>${t('Try the hotel capacity monitor','دموی پایش ظرفیت هتل را امتحان کنید')} ↗</a>
<div class="actions"><a class="btn" href="projects.html">${t("Explore all projects","همهٔ پروژه‌ها")} ↗</a></div>
</section>
<section id="about" class="wrap block split"><div><div class="kicker">02 / ${t('About','دربارهٔ من')}</div>
<h2>${t('From engineering to hotel operations','از مهندسی تا عملیات هتل')}<em>.</em></h2>
<p>${t('My first automation project involved image processing on a production line. Today I work on a different kind of gap: a hotel has an empty room, but a guest cannot book it.','اولین تجربه‌ام در اتوماسیون، پردازش تصویر در خط تولید بود. امروز روی مسئله‌ای از جنس دیگری کار می‌کنم. گاهی هتل اتاق خالی دارد، اما مسافر نمی‌تواند آن را رزرو کند.')}</p>
<a class="under" href="about.html">${t('More about me','بیشتر دربارهٔ من')} ↗</a><img class="etch" src="assets/hotel.svg" alt="" loading="lazy"></div>
<div>${jobs.map(([co,a,b,c,d],i)=>`<article><b dir="ltr">${co}</b><h3>${t(a,b)}</h3><p>${t(c,d)}</p>${i===0?career:i===1?"<small>"+t("Dec 2020 – Dec 2023","دی ۱۳۹۹ تا دی ۱۴۰۲")+"</small>":""}</article>`).join('\n')}</div></section>
${training}
<section class="wrap block split"><div class="kicker">04 / ${t('Field notes','یادداشت‌ها')}</div><a href="articles.html"><h3>${t('Before you call a hotel about missing rooms','قبل از تماس با هتل برای پیگیری ظرفیت')} ↗</h3></a></section><section class="wrap network" id="network">
<div class="orbit"><canvas id="earth" aria-hidden="true"></canvas></div><div class="zone">
<div class="kicker">05 / ${t('Time zones','مناطق زمانی')}</div>
<h2>${t('Across borders','فراتر از مرزها')}<em>.</em></h2>
<p>${t('Based in Mashhad, Iran. Pick a city to compare local times for a call.','ساکن مشهد هستم. برای هماهنگی تماس، یک شهر را انتخاب کنید و ساعت محلی را مقایسه کنید.')}</p>
<div id="cities">
${[['London','لندن'],['Dubai','دبی'],['Singapore','سنگاپور'],['Toronto','تورنتو']].map(([a,b],i)=>`<button aria-pressed="${i===0}">${t(a,b)}</button>`).join('')}
</div>
<div class="times" aria-live="polite"><div>${t('Mashhad','مشهد')}<strong id="local"></strong></div><div><span id="place"></span><strong id="remote"></strong></div></div>
<a class="under" href="mailto:${mail}">${t('Arrange a call','هماهنگی تماس')} ↗</a>
</div></section>
</main>`
const person = {'@context':'https://schema.org','@type':'Person',name,url,image:url+"assets/portrait.webp",sameAs:social,email:mail,telephone:channels[5][2].slice(4),alumniOf:{'@type':'CollegeOrUniversity',name:'Ferdowsi University of Mashhad'},jobTitle:'Supply Chain Manager',worksFor:{'@type':'Organization',name:'IranHotelOnline'}}
const pages = [['index',name+' | TravelTech Product &amp; Supply Operations','محمدباقر ذوالفقاری | مدیریت محصول و عملیات تأمین در فناوری سفر','Product management and hotel supply operations at IranHotelOnline. Explore my projects in travel technology, CRM and automation.'],
 ['projects','Project index','پروژه‌ها','Travel, hotel operations, CRM, e-commerce and research projects by Mohammad Bagher Zolfaghari.'],
 ['about','About Mohammad Bagher Zolfaghari','دربارهٔ محمدباقر ذوالفقاری','My path from mechanical engineering in Mashhad to CRM design, hotel supply and product management at IranHotelOnline.'],
 ...systems.map(([id,,en,fa,d])=>[id,en,fa,d]),
 ...projects.map(([slug,,a,b,c])=>[slug,a,b,c]),
 ['articles','Before you call a hotel','قبل از تماس با هتل','A practical guide to checking hotel availability.'],
 ['resume','Mohammad Bagher Zolfaghari — TravelTech · Product &amp; Supply Operations | Résumé','رزومه',name+' — professional experience and education.'],
 ['videos','Videos','ویدیوها','Video updates and project links.']]
for(const [id,en,fa,desc] of pages){
 const root=id==='index', cv=id==='resume', canonical=url+(root?'':id+'.html')
 const title=root?en:en+' | MBZ'
 let body=root?home:id==='projects'?archive.replace('<section',cards+'<section'):details[id]||read('content/'+id+'.html')
 if(!root&&!cv&&id!=='projects')body=body.replace('<main','<main id="main"')
 if(projects.some(p=>p[0]===id))body=body.replace('</h1>',`</h1><img class="cover" width="600" height="340" src="assets/${id}.svg" alt="">`)
 writeFileSync(id+'.html',`<!doctype html>
<html lang="en" dir="ltr" id="top">
<head>
<meta name="theme-color" content="#080c10">
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${title}</title>
<meta name="description" content="${desc}">
${id==='videos'?'<meta name="robots" content="noindex,follow">':''}
<link rel="canonical" href="${canonical}">
<link rel="icon" href="favicon.ico" sizes="any">
<link rel="icon" href="favicon.svg" type="image/svg+xml">
<link rel="apple-touch-icon" href="assets/icon-180.png">
<link rel="manifest" href="site.webmanifest">
<meta property="og:type" content="${root?'profile':'website'}">
<meta property="og:url" content="${canonical}">
<meta property="og:title" content="${title}">
<meta property="og:description" content="${desc}">
<meta property="og:image" content="${url}assets/leader.jpg">
<meta name="twitter:card" content="summary_large_image">
${(root||id==='about')?'<script type="application/ld+json">'+JSON.stringify(person)+'</script>':''}
<link rel="stylesheet" href="assets/fonts.css">
<link rel="stylesheet" href="${asset(cv?'resume-2026.css':'portfolio-2026.css')}">
<script defer src="${asset('portfolio-2026.js')}"></script>
${root?`<script defer src="${asset('assets/land.js')}"></script><script defer src="${asset('assets/motion.js')}"></script>`:''}
${details[id]?'<script type="application/ld+json">'+JSON.stringify({'@context':'https://schema.org','@type':'CreativeWork',name:en.replace('&amp;','&'),description:desc,url:canonical,author:person})+'</script>':''}
</head>
<body data-title="${fa}" data-page="${id}">
${cv?body:header+'\n'+body+'\n'+footer}
</body></html>\n`)
}
