module.exports=($)=>{
 $('title').text('Hire Mohammad Bagher Zolfaghari | Product & Operations Manager')
 $('body').attr('data-title','همکاری با محمدباقر ذوالفقاری | مدیر محصول و عملیات')
 $('link[rel=canonical]').attr('href','https://mbzolfaghari.ir/hire.html')
 $('meta[property="og:url"]').attr('content','https://mbzolfaghari.ir/hire.html')
 $('meta[name=description]').attr('content','Hiring brief, case studies and résumé for Mohammad Bagher Zolfaghari, a TravelTech product and operations manager in Mashhad, Iran.')
 $('script[type="application/ld+json"]').remove()
 const root=$('main').empty().attr('class','wrap hiring')
 function add(tag,en,fa,parent=root){
 return $('<'+tag+'>').attr({'data-en':en,'data-fa':fa}).text(en).appendTo(parent)
 }
 add('small','Mohammad Bagher Zolfaghari  /  Mashhad, Iran','محمدباقر ذوالفقاری  /  مشهد، ایران')
 add('h1','Product Leader | TravelTech, Supply Chain & Business Automation','رهبری محصول در فناوری سفر، زنجیرهٔ تأمین و اتوماسیون کسب‌وکار')
 add('p','I work at the point where customer demand meets hotel inventory. At IranHotelOnline I manage supply for about 3,200 listings and work with engineers to automate daily checks.','در ایران هتل آنلاین مسئول تأمین حدود ۳۲۰۰ اقامتگاه هستم. با تیم فنی روی خودکارسازی بررسی‌های روزانه کار می‌کنم تا موجودی قابل رزرو با تقاضای مسافر هماهنگ شود.')
 add('a','Read my résumé ↗','مشاهدهٔ رزومه ↗').attr('href','resume.html').addClass('btn')
 add('p','I designed the customer record, follow-up stages and dashboard for two teams at IranHotelOnline. Marketing records the original inquiry. B2B sales takes ownership of the quote and its next deadline.','برای دو تیم ایران هتل آنلاین، پروندهٔ مشتری، مراحل پیگیری و داشبورد را طراحی کردم. بازاریابی درخواست اولیه را ثبت می‌کند و فروش سازمانی مسئولیت پیشنهاد قیمت و موعد پیگیری را می‌پذیرد.')
 add('h2','What would you like to evaluate?','کدام تجربه برای شما مهم است؟')
 for(const [slug,en,fa] of [['scm','Supply operations · Investigating missing inventory','عملیات تأمین · علت‌یابی نبود موجودی'],['b2b-crm','Product design · Handing a lead from marketing to sales','طراحی محصول · انتقال سرنخ از بازاریابی به فروش'],['smartone','Roadmap ownership · Translating requests into CRM modules','مدیریت نقشهٔ راه · تبدیل درخواست‌ها به ماژول‌های CRM'],['capacity-monitor','Interactive demo · Prioritizing hotel calls','دموی تعاملی · اولویت‌بندی تماس با هتل‌ها']])add('a',en+' ↗',fa+' ↗').attr('href',slug+'.html').addClass('caseRow')
 add('h2','Career timeline','مسیر حرفه‌ای')
 for(const [en,fa,desc,text] of [
 ['2025 – present · Supply Chain Operations Manager','۲۰۲۵ تا امروز · مدیر عملیات زنجیرهٔ تأمین','IranHotelOnline · Hotel partnerships, pricing and availability.','ایران هتل آنلاین · همکاری با هتل‌ها، قیمت‌گذاری و موجودی.'],
 ['2023 – 2025 · Product & account management','۲۰۲۳ تا ۲۰۲۵ · مدیریت محصول و حساب‌ها','IranHotelOnline · Connecting hotel account needs with product delivery.','ایران هتل آنلاین · انتقال نیازهای هتل‌ها به تیم محصول.'],
 ['2020 – 2023 · Product specialist','۲۰۲۰ تا ۲۰۲۳ · کارشناس محصول','JRlead · Worked with the founder on LinkGenius from requirements to launch.','JRlead · از شناسایی نیازهای محصول تا عرضهٔ لینک‌جنیوس در کنار بنیان‌گذار.']]){
 const d=$('<details class="caseRow">').appendTo(root)
 add('summary',en,fa,d);add('p',desc,text,d)
 }
 add('h2','Ask about my experience','جست‌وجو در تجربه‌های من')
 add('p','Search my published work in English or Persian. Try “CRM” or “hotel inventory”.','در پروژه‌های منتشرشده به فارسی یا انگلیسی جست‌وجو کنید. مثلاً «موجودی هتل» یا «CRM».')
 root.append('<form id="ask"><input required maxlength="180" aria-label="Question" dir="auto"><button class="btn">↵</button></form><div id="answer" aria-live="polite"></div>')
 add('h2','Request a conversation','درخواست جلسه')
 add('p','Include the role, your time zone and two possible meeting times. I’ll confirm by email. Messages stay in my private inbox for up to 90 days.','عنوان موقعیت، منطقهٔ زمانی و دو زمان پیشنهادی را بنویسید. زمان نهایی را با ایمیل هماهنگ می‌کنم. پیام تا ۹۰ روز در صندوق خصوصی من می‌ماند.')
 const f=$('<form id="meeting"><input name="email" required type="email" placeholder="Email" aria-label="Email"><input hidden name="website"><textarea required name="message" maxlength="2000" rows="5" dir="auto" aria-label="Message"></textarea></form>').appendTo(root)
 add('button','Send request','ارسال درخواست',f).addClass('btn')
 f.append('<output role="status"></output>')
}
