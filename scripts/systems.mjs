export const systems = [
 ['scm','SCM','Hotel supply operations','مدیریت زنجیرهٔ تأمین هتل',
 'At IranHotelOnline, I manage the work behind rates and availability across a portfolio of about 3,200 listings.',
 'در ایران‌هتل‌آنلاین مدیریت عملیات نرخ و ظرفیت را در سبدی با حدود ۳٬۲۰۰ اقامتگاه بر عهده دارم.',
 'A missing room can mean a sold-out hotel, a booking restriction or an inventory update that never reached the site. Treating all three as a request for more rooms wastes time.',
 'نبود اتاق در سایت ممکن است به‌دلیل تکمیل ظرفیت، محدودیت رزرو یا نرسیدن آخرین موجودی باشد. درخواست اتاق بیشتر برای هر سه وضعیت وقت تیم را می‌گیرد.',
 'I mapped the daily rate and inventory checks, defined operating procedures and KPIs, and worked with product, engineering and operations to automate repetitive tasks. The supply dashboard connects hotel priorities with booking activity and follow-up deadlines.',
 'کنترل روزانهٔ نرخ و موجودی را بازطراحی کردم، دستورالعمل اجرایی و شاخص‌های عملکرد را تعریف کردم و با تیم‌های محصول، فنی و عملیات روی خودکارسازی کارهای تکراری کار کردم. داشبورد تأمین، اولویت هتل را کنار روند رزرو و مهلت پیگیری نشان می‌دهد.',
 'For a high-demand date, compare the same room and rate plan on both sides. If the partner still has inventory, check the last sync before calling. Repeat the original search after the correction. I would track time to resolution and the share resolved within the service deadline.',
 'برای یک تاریخ پرتقاضا، اتاق و طرح نرخ یکسان را در دو سمت مقایسه می‌کنیم. اگر هتل موجودی دارد، قبل از تماس زمان آخرین به‌روزرسانی را می‌بینیم. بعد از اصلاح، جست‌وجوی اولیه را تکرار می‌کنیم. معیار پیشنهادی من زمان حل مسئله و سهم موارد حل‌شده در مهلت مقرر است.',
 'capacity-monitor.html#lab','Try the capacity monitor','آزمایش پایش ظرفیت'],
 ['b2b-crm','CRM / 01','Marketing &amp; B2B CRM','CRM بازاریابی و فروش سازمانی',
 'In 2025 I designed and delivered a shared customer workflow for the marketing and B2B teams at IranHotelOnline.',
 'در سال ۲۰۲۵ برای تیم‌های بازاریابی و فروش سازمانی ایران‌هتل‌آنلاین سامانهٔ مشترک مدیریت ارتباط با مشتری طراحی و پیاده‌سازی کردم.',
 'Campaign details and customer conversations were scattered. When marketing handed an account to sales, the next person had to reconstruct what had already happened.',
 'اطلاعات کمپین و مکالمات مشتری پراکنده بود. وقتی بازاریابی پرونده‌ای را به فروش می‌سپرد، کارشناس جدید باید سابقهٔ آن را از چند جا جمع می‌کرد.',
 'I defined the customer data model, follow-up stages, team responsibilities and status dashboard. I put the history of a relationship and its next action in the same workflow so managers could review open work across campaigns.',
 'مدل دادهٔ مشتری، مراحل پیگیری، مسئولیت اعضا و داشبورد وضعیت را تعریف کردم. سابقهٔ ارتباط و اقدام بعدی را در یک جریان کاری قرار دادم تا مدیر بتواند پیگیری‌های باز را در کمپین‌های مختلف ببیند.',
 'Suppose a company asks for group rates during a campaign. Marketing records the request and sales takes ownership of the quote. At handoff, the useful question is how many open requests have neither an owner nor a follow-up date.',
 'فرض کنید شرکتی در یک کمپین نرخ گروهی می‌خواهد. بازاریابی درخواست را ثبت می‌کند و فروش مسئول پیشنهاد قیمت می‌شود. هنگام تحویل کار بررسی می‌کنیم چند درخواست باز بدون مسئول و تاریخ پیگیری مانده‌اند.',
 'smartone.html','Explore SmartOne','مشاهدهٔ اسمارت‌وان'],
 ['smartone','CRM / 02','SmartOne · SmartSync CRM and ERP','اسمارت‌وان · مدیریت مشتری و منابع سازمانی',
 'SmartOne is the CRM and ERP platform for SmartSync. My product work on SmartSync covered the roadmap, CRM modules, automation and management reporting.',
 'اسمارت‌وان پلتفرم مدیریت مشتری و منابع سازمانی اسمارت‌سینک است. در اسمارت‌سینک روی نقشهٔ راه، ماژول‌های ارتباط با مشتری، اتوماسیون و گزارش مدیریتی کار کردم.',
 'A sales conversation can create work for several teams. A contact list alone leaves the team to work out who owns the request and what should happen next.',
 'یک گفت‌وگوی فروش می‌تواند برای چند تیم کار ایجاد کند. ثبت مشخصات مشتری به‌تنهایی مسئول درخواست و مرحلهٔ بعدی را روشن نمی‌کند.',
 'I translated business requirements into modules and coordinated the development roadmap. SmartOne uses a modular Next.js application, PostgreSQL for records, object storage for files and a background worker for asynchronous tasks.',
 'نیازهای کسب‌وکار را به ماژول‌های محصول تبدیل و نقشهٔ راه توسعه را هماهنگ کردم. اسمارت‌وان از ساختار ماژولار Next.js، پایگاه دادهٔ PostgreSQL، فضای ذخیرهٔ فایل و پردازشگر وظایف پس‌زمینه استفاده می‌کند.',
 'One acceptance test I would use is to transfer a customer while a task is pending. Can the new owner find the history, attachments and next action without asking the former owner? The manager should also see the change in the open-work report.',
 'برای آزمون تحویل کار، مشتری را در حالی به کارشناس دیگری واگذار می‌کنیم که یک کار باز دارد. آیا مسئول جدید بدون پرسش از نفر قبلی به سابقه، فایل‌ها و اقدام بعدی می‌رسد؟ تغییر مسئول باید در گزارش کارهای باز هم دیده شود.',
 'https://github.com/mbz1372/smartone','View source on GitHub','کد پروژه در گیت‌هاب']
]
export function renderSystems(t){
 const card=([id,tag,a,b,c,d])=>`<a class="product" href="${id}.html"><b dir="ltr">${tag} ↗</b><h3>${t(a,b)}</h3><p>${t(c,d)}</p></a>`
 const cards='<div class="products">'+systems.map(card).join('')+card(['linkgenius','CRM / 03','LinkGenius','لینک‌جنیوس','From requirements to the first release of a custom CRM.','از نیازسنجی تا عرضهٔ نخستین نسخهٔ CRM اختصاصی.'])+'</div>'
 const pages=Object.fromEntries(systems.map(([id,tag,a,b,c,d,e,f,g,h,i,j,href,k,l])=>[id,`<main class="container study">
 <a class="kicker" href="projects.html">${t('Projects','پروژه‌ها')} / ${tag}</a>
 <h1>${t(a,b)}</h1><p>${t(c,d)}</p>
 <h2>${t('Where work stalled','مشکل کجا بود؟')}</h2><p>${t(e,f)}</p>
 <div class="brief"><strong>${t('My contribution','نقش من')}</strong><p>${t(g,h)}</p></div>
 <h2>${t('A scenario to test','یک سناریو برای آزمون')}</h2><p>${t(i,j)}</p>
 <div class="actions"><a class="btn" href="${href}">${t(k,l)} ↗</a><a href="#contact">${t('Discuss this project','گفت‌وگو دربارهٔ پروژه')}</a></div>
 </main>`]))
 return {cards,pages}
}
