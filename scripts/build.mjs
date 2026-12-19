import {readFileSync, writeFileSync} from 'node:fs'
const read = f => readFileSync(f,'utf8').trim()
const t = (en,fa) => `<span data-en="${en}" data-fa="${fa}">${en}</span>`
const name = 'Mohammad Bagher Zolfaghari'
const url = 'https://mbzolfaghari.ir/'
const mail = 'mbz1372@gmail.com'
const social = ['https://www.linkedin.com/in/mbzolfaghari/', 'https://github.com/mbz1372']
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
<a href="index.html#work">${t('Work','پروژه‌ها')}</a>
<a href="index.html#about">${t('About','دربارهٔ من')}</a>
<a href="articles.html">${t('Notes','نوشته‌ها')}</a>
<a href="resume.html">${t('Résumé','رزومه')}</a>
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
<div class="bottom">${brand}<a href="${social[0]}">LinkedIn ↗</a><a href="${social[1]}">GitHub ↗</a><a href="#top">${t('Back to top','بازگشت به بالا')} ↑</a></div>
</div></footer>`
const jobs = [
 ['IranHotelOnline','Supply Chain Manager','مدیر زنجیرهٔ تأمین','I manage hotel partnerships, pricing and online availability. My work started in account and product coordination.','از هماهنگی امور هتل‌ها و محصول شروع کردم و امروز مسئول مدیریت ارتباط با هتل‌ها، نرخ‌ها و ظرفیت آنلاین هستم.'],
 ['LinkGenius','Product Specialist','متخصص محصول','I worked with the founder on requirements, the roadmap and delivery of a custom CRM.','همراه بنیان‌گذار روی نیازسنجی، نقشهٔ راه و عرضهٔ نرم‌افزار اختصاصی مدیریت ارتباط با مشتری کار کردم.'],
 ['JRLEDs','Research Contributor','همکار تحقیق و توسعه','I explored ways for growers to monitor crop conditions from a phone.','راه‌های پایش وضعیت کشت با گوشی همراه را بررسی کردم.'],
 ['Breeze','Co-founder','هم‌بنیان‌گذار','I helped start a creative business delivering print, advertising and social media projects.','در راه‌اندازی کسب‌وکاری برای اجرای پروژه‌های چاپ، تبلیغات و شبکه‌های اجتماعی مشارکت داشتم.']
]
const home = `<main id="main">
<section class="wrap hero">
<div class="intro">
<div class="kicker"><i></i>${t('Open to global opportunities','آمادهٔ همکاری بین‌المللی')}</div>
<h1>${t('Mohammad','محمدباقر')} ${t('Bagher','')} <br>${t('Zolfaghari','ذوالفقاری')}<em>.</em></h1>
<h2>${t('Product &amp; supply chain manager','مدیر محصول و زنجیرهٔ تأمین')}</h2>
<p class="hero-description">${t('I build tools that help hotel teams spot missing inventory and decide which partners to call first. At IranHotelOnline, that work spans around 3,200 listings.','در ایران‌هتل‌آنلاین برای تیم تأمین ابزارهایی می‌سازم تا از میان حدود ۳٬۲۰۰ اقامتگاه، کمبود ظرفیت را پیدا کند و بداند اول با کدام هتل تماس بگیرد.')}</p>
<div class="actions"><a class="btn" href="#work">${t('Selected work','پروژه‌های منتخب')} ↓</a><a class="under" href="resume.html">${t('View résumé','مشاهدهٔ رزومه')} ↗</a></div>
</div>
<figure><div class="portrait-frame"><img src="assets/portrait.webp" alt="${name}" width="960" height="1080" fetchpriority="high"></div>
<figcaption dir="ltr"><span>36°18′ N &nbsp; 59°36′ E</span><span>MASHHAD, IR</span></figcaption></figure>
</section>
<section class="wrap block" id="work"><div class="kicker">01 / ${t('Portfolio','نمونه‌کارها')}</div>
<h2>${t('Selected work','پروژه‌های منتخب')}<em>.</em></h2>
<div class="grid">${projects.map(([slug,tag,a,b,c,d],i)=>`<a class="study-link" href="${slug}.html">
<div class="art a${i}"><img width="600" height="340" loading="lazy" src="assets/${slug}.svg" alt=""></div>
<div class="kicker" dir="ltr">${tag}</div><h3>${t(a,b)} ↗</h3><p>${t(c,d)}</p></a>`).join('\n')}</div>
<a class="demo" href="capacity-monitor.html#lab"><span class="kicker">LAB / 01</span>${t('Try the hotel capacity monitor','دموی پایش ظرفیت هتل را امتحان کنید')} ↗</a>
</section>
<section id="about" class="wrap block split"><div><div class="kicker">02 / ${t('About','دربارهٔ من')}</div>
<h2>${t('My path','مسیر من')}<em>.</em></h2>
<p>${t('I studied mechanical engineering at Ferdowsi University of Mashhad (2010–2014). My first experience with automation was using image processing on production lines. Today I apply that systems thinking to travel technology.','بین سال‌های ۲۰۱۰ تا ۲۰۱۴ در دانشگاه فردوسی مشهد مهندسی مکانیک خواندم. از پردازش تصویر در خطوط تولید به اتوماسیون علاقه‌مند شدم و امروز همین نگاه سیستمی را در فناوری سفر به کار می‌گیرم.')}</p></div>
<div>${jobs.map(([co,a,b,c,d])=>`<article><b dir="ltr">${co}</b><h3>${t(a,b)}</h3><p>${t(c,d)}</p></article>`).join('\n')}</div></section>
<section class="wrap block split"><div class="kicker">03 / ${t('Field notes','یادداشت‌ها')}</div><a href="articles.html"><h3>${t('Before you call a hotel about missing rooms','قبل از تماس با هتل برای پیگیری ظرفیت')} ↗</h3></a></section></main>`
const person = {'@context':'https://schema.org','@type':'Person',name,url,image:url+'assets/portrait.webp',sameAs:social,jobTitle:'Supply Chain Manager',worksFor:{'@type':'Organization',name:'IranHotelOnline'}}
const pages = [['index',name+' — Product & Operations','محمدباقر ذوالفقاری | محصول و عملیات','Product management and hotel supply operations at IranHotelOnline. Explore my projects in travel technology, CRM and automation.'],
 ...projects.map(([slug,,a,b,c])=>[slug,a,b,c]),
 ['articles','Before you call a hotel','قبل از تماس با هتل','A practical guide to checking hotel availability.'],
 ['resume','Résumé','رزومه',name+' — professional experience and education.'],
 ['videos','Videos','ویدیوها','Video updates and project links.']]
for(const [id,en,fa,desc] of pages){
 const root=id==='index', cv=id==='resume', canonical=url+(root?'':id+'.html')
 const title=root?en:en+' | MBZ'
 let body=root?home:read('content/'+id+'.html')
 if(!root&&!cv)body=body.replace('<main','<main id="main"')
 if(projects.some(p=>p[0]===id))body=body.replace('</h1>',`</h1><img class="cover" width="600" height="340" src="assets/${id}.svg" alt="">`)
 writeFileSync(id+'.html',`<!doctype html>
<html lang="en" dir="ltr" id="top">
<head>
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
<meta property="og:url" content="${canonical}">
<meta property="og:title" content="${title}">
<meta property="og:description" content="${desc}">
<meta property="og:image" content="${url}assets/social.jpg">
<meta name="twitter:card" content="summary_large_image">
${root?'<script type="application/ld+json">'+JSON.stringify(person)+'</script>':''}
<link rel="stylesheet" href="assets/fonts.css">
<link rel="stylesheet" href="${cv?'resume-2026':'portfolio-2026'}.css">
<script defer src="portfolio-2026.js"></script>
</head>
<body data-title="${fa}" data-page="${id}">
${cv?body:header+'\n'+body+'\n'+footer}
</body></html>\n`)
}
