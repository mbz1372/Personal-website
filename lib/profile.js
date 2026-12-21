const copy={
index:{
0:['Product & Operations Manager · TravelTech','مدیر محصول و عملیات در صنعت سفر'],
3:['I manage supply for about 3,200 hotel listings at IranHotelOnline. I build tools that help teams spot missing rooms, prioritize hotel calls and follow a sales lead from first contact to the next decision.','در ایران هتل آنلاین، تأمین حدود ۳۲۰۰ اقامتگاه را مدیریت می‌کنم. ابزارهایی ساخته‌ام که به تیم‌ها کمک می‌کنند اتاق‌های ناموجود را بررسی کنند، تماس با هتل‌ها را اولویت بدهند و سرنخ فروش را تا تصمیم بعدی پیگیری کنند.'],
4:['See my work','مطالعهٔ پروژه‌ها'],
26:['Which hotel needs a call today?','امروز با کدام هتل تماس بگیریم؟'],
28:['Who owns the next sales call?','پیگیری بعدی فروش با چه کسی است؟']},
resume:{1:['Product & Operations Manager · TravelTech','مدیر محصول و عملیات در صنعت سفر']},
scm:{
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
