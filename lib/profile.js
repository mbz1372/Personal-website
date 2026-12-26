const copy={
index:{
0:['Product Leader | TravelTech, Supply Chain & Business Automation','رهبری محصول | فناوری سفر، زنجیرهٔ تأمین و اتوماسیون کسب‌وکار'],
3:['I manage supply for about 3,200 listings at IranHotelOnline. I built a tool to flag room shortages and designed a CRM so sales teams can see who owns each follow-up.','در ایران هتل آنلاین تأمین حدود ۳۲۰۰ اقامتگاه را مدیریت می‌کنم. برای شناسایی کمبود اتاق ابزار پایش موجودی ساختم و برای تیم فروش، CRM طراحی کردم تا مسئول هر پیگیری مشخص باشد.'],
4:['See my work','مطالعهٔ پروژه‌ها'],
26:['SCM · Hotel supply management','SCM؛ مدیریت زنجیرهٔ تأمین هتل'],
28:['Who owns the next sales call?','پیگیری بعدی فروش با چه کسی است؟']},
resume:{1:['Product Leader | TravelTech, Supply Chain & Business Automation','رهبری محصول | فناوری سفر، زنجیرهٔ تأمین و اتوماسیون کسب‌وکار']},
scm:{
1:['SCM · Hotel supply management','SCM؛ سامانهٔ مدیریت زنجیرهٔ تأمین هتل'],
2:['At IranHotelOnline I manage supply across about 3,200 listings. IranHotel OS connects hotel records, rates, room availability and team assignments so we can decide where manual work is still needed.','در ایران هتل آنلاین، تأمین حدود ۳۲۰۰ اقامتگاه را مدیریت می‌کنم. در سامانهٔ IranHotel OS پروندهٔ هتل، نرخ، ظرفیت و کارهای تیم را کنار هم قرار دادیم تا مشخص شود کجا هنوز به پیگیری دستی نیاز داریم.'],
3:['How much of a hotel is online?','کدام بخش کار هتل هنوز دستی است؟'],
4:['A live inventory feed can coexist with manual pricing. The automation center checks both sources separately. A hotel qualifies as fully online when a provider supplies both values through an API or the hotel maintains both in its own panel.','دریافت خودکار ظرفیت با ثبت دستی قیمت سازگار است. مرکز اتوماسیون منبع هر دو را جدا بررسی می‌کند. در این مدل، هتل وقتی کاملاً آنلاین است که نرخ و ظرفیت هر دو از وب‌سرویس تأمین‌کننده بیایند یا هر دو را خود هتل در پنل ثبت کند.'],
5:['My role in the operating process','نقش من در طراحی فرایند'],
6:['I mapped rate and availability checks, defined operating procedures and KPIs, and worked with engineering on automation. The team can compare providers, record planned activation dates and turn a proposed switch into an assigned task.','بررسی‌های نرخ و موجودی را مستند کردم، دستورالعمل‌ها و شاخص‌های عملکرد را تعریف کردم و با تیم فنی روی اتوماسیون کار کردم. کارشناس می‌تواند تأمین‌کننده‌ها را مقایسه کند، تاریخ فعال‌سازی را ثبت کند و پیشنهاد انتقال را به کار دارای مسئول تبدیل کند.'],
7:['Example · A hotel with manual rates','نمونهٔ تصمیم برای هتلی با نرخ دستی'],
8:['For a hotel with an inventory feed and manual rates, check whether a provider supports both. Assign the change, schedule activation and compare the same room and rate plan after the switch. Until both sources are verified, keep the hotel in the follow-up queue.','اگر ظرفیت از وب‌سرویس برسد اما نرخ دستی باشد، اول پشتیبانی تأمین‌کننده از هر دو را بررسی می‌کنیم. سپس مسئول و تاریخ انتقال را تعیین می‌کنیم و پس از تغییر، همان اتاق و نرخ‌نامه را می‌سنجیم. تا تأیید هر دو منبع، هتل در صف پیگیری می‌ماند.']},
'b2b-crm':{
1:['From campaign response to sales follow-up','از پاسخ به کمپین تا پیگیری فروش'],
2:['In 2025 I delivered a CRM workflow at IranHotelOnline that gives marketing and B2B sales a shared account history. At handoff, sales can see what the customer asked for and who owes the next call.','در سال ۲۰۲۵ در ایران هتل آنلاین برای بازاریابی و فروش سازمانی یک گردش کار مشترک در CRM طراحی و اجرا کردم. هنگام تحویل مشتری، فروش درخواست اولیه و مسئول تماس بعدی را یک‌جا می‌بیند.'],
3:['What got lost at handoff','چه چیزی هنگام تحویل مشتری گم می‌شد؟'],
5:['Designing the account record','طراحی پروندهٔ مشتری'],
7:['A group booking inquiry','نمونهٔ درخواست رزرو گروهی']},
smartone:{
1:['SmartOne · Keeping work visible when accounts change hands','اسمارت‌وان · پیگیری کارها پس از تغییر مسئول حساب'],
2:['I managed the SmartSync product roadmap for SmartOne, a modular CRM and ERP. I translated requests from business teams into CRM modules, automated tasks and management reports.','در اسمارت‌سینک نقشهٔ راه اسمارت‌وان را مدیریت کردم. نیازهای تیم‌های کسب‌وکار را به ماژول‌های مدیریت مشتری، وظایف خودکار و گزارش‌های مدیریتی تبدیل کردم.'],
3:['The handoff problem','مسئلهٔ انتقال مسئولیت'],
5:['Product and engineering decisions','تصمیم‌های محصول و مهندسی'],
7:['Acceptance test for a transfer','آزمون پذیرش انتقال حساب']}}
module.exports=(key,$)=>{
 for(const [idx,[en,fa]] of Object.entries(copy[key]||{}))$('main [data-en]').eq(+idx).attr({'data-en':en,'data-fa':fa}).text(en)
 if(copy[key]){
 const title='Mohammad Bagher Zolfaghari | '+copy[key][key==='index'?0:1][0]
 $('title').text(title)
 $('meta[name=description]').attr('content',copy[key][key==='index'?3:key==='resume'?1:2][0])
 }
}
