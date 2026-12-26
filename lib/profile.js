const copy={
index:{
0:['Product Leader | TravelTech, Supply Chain & Business Automation','رهبری محصول | فناوری سفر، زنجیرهٔ تأمین و اتوماسیون کسب‌وکار'],
3:['I manage supply for about 3,200 listings at IranHotelOnline. I built a tool to flag room shortages and designed a CRM so sales teams can see who owns each follow-up.','در ایران هتل آنلاین تأمین حدود ۳۲۰۰ اقامتگاه را مدیریت می‌کنم. برای شناسایی کمبود اتاق ابزار پایش موجودی ساختم و برای تیم فروش، CRM طراحی کردم تا مسئول هر پیگیری مشخص باشد.'],
4:['See my work','مطالعهٔ پروژه‌ها'],
26:['Which hotel needs a call today?','امروز با کدام هتل تماس بگیریم؟'],
28:['Who owns the next sales call?','پیگیری بعدی فروش با چه کسی است؟']},
resume:{1:['Product Leader | TravelTech, Supply Chain & Business Automation','رهبری محصول | فناوری سفر، زنجیرهٔ تأمین و اتوماسیون کسب‌وکار']},
scm:{
6:['I mapped the daily rate and inventory checks, defined KPIs and worked with engineers to automate repeat checks. I prioritized hotels using booking volume, conversion and margin. A high-demand date with no rooms calls for a check of the rate plan and inventory feed before a request for more rooms.','بررسی روزانهٔ نرخ و موجودی را مستند کردم، شاخص‌ها را تعریف کردم و با تیم فنی بررسی‌های تکراری را خودکار کردیم. برای اولویت‌بندی هتل‌ها از حجم رزرو، نرخ تبدیل و حاشیهٔ سود استفاده کردم. در تاریخ پرتقاضا، پیش از درخواست اتاق بیشتر، نرخ‌نامه و انتقال موجودی را بررسی می‌کنیم.'],
1:['When a bookable room disappears','وقتی یک اتاق قابل رزرو از سایت ناپدید می‌شود'],
2:['I manage supply across about 3,200 listings at IranHotelOnline. My team needs to know when to call a hotel and when to investigate a data issue first.','در ایران هتل آنلاین مسئول تأمین حدود ۳۲۰۰ اقامتگاه هستم. تیم باید تشخیص دهد چه وقت با هتل تماس بگیرد و چه وقت اول انتقال اطلاعات را بررسی کند.'],
3:['One symptom, three possible causes','یک نشانه و سه علت محتمل'],
5:['How I organized the daily queue','چطور کارهای روزانه را اولویت‌بندی کردم'],
7:['How to verify a fix','چطور از رفع مشکل مطمئن شویم؟']},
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
