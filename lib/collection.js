module.exports=[
['project','hotel-workspace','Hotel CRM · A shared account workspace','CRM هتل‌ها؛ پروندهٔ مشترک تیم تأمین',
`## What should I know before calling a hotel?

An account manager checking availability may also need to know whether a contract is current or a colleague has already opened a task. I brought those questions into the hotel record in IranHotel OS.

## The workflow

The team can import hotel records from Excel, review capacity and account health, then check contracts, documents and outstanding tasks. The hotel is the starting point for the conversation. The task is where a named person takes responsibility.

## A decision to test

Imagine a hotel with an open inventory issue and a contract awaiting review. Can a colleague find both records before placing a second call? I would test that handoff with a new team member and count how often they need to ask the previous owner for context.`,
`## قبل از تماس با هتل چه باید بدانیم؟

کارشناس برای پیگیری ظرفیت گاهی باید بداند قرارداد معتبر است یا همکار دیگری همین مشکل را پیگیری کرده است. در IranHotel OS این اطلاعات را در پروندهٔ هتل کنار هم آوردم.

## مسیر کار

تیم می‌تواند فهرست هتل‌ها را از اکسل وارد کند، وضعیت همکاری و ظرفیت را ببیند و قرارداد، اسناد و کارهای باز را بررسی کند. پروندهٔ هتل سابقهٔ همکاری را نشان می‌دهد و هر کار، مسئول پیگیری خودش را دارد.

## آزمون تحویل حساب

هتلی را تصور کنید که هم مشکل موجودی دارد و هم قراردادش منتظر بررسی است. آیا کارشناس تازه‌وارد قبل از تماس دوم هر دو مورد را پیدا می‌کند؟ برای ارزیابی، تعداد دفعاتی را می‌شمارم که برای فهمیدن سابقه مجبور می‌شود از مسئول قبلی سؤال کند.`],
['project','task-center','Task Center · From assignment to handoff','مرکز کارها؛ از ارجاع تا تحویل مسئولیت',
`## The handoff

A hotel issue can start with the rates team and end with the inventory team. When responsibility changes, the next person needs the previous decision and the due date.

## What I built

In the operations workspace I connected a Kanban board with assignees, participants, labels, activity history and progress. A Persian calendar puts tasks, events and reminders on the same timeline. Managers can filter reports by person and date.

## Walkthrough

For a sample rate mismatch, assign the investigation, add the inventory specialist as a participant and record the rate check. Transfer ownership only when the next action changes. At review time, look for overdue tasks with no recent activity before counting closed cards.`,
`## وقتی مسئول عوض می‌شود

بررسی مشکل یک هتل ممکن است با تیم نرخ شروع شود و به تیم ظرفیت برسد. نفر بعد باید بداند آخرین تصمیم چه بوده و تا چه زمانی فرصت دارد.

## آنچه ساختم

در مرکز کارهای سامانهٔ عملیات، بورد کانبان را به مسئول، مشارکت‌کننده‌ها، برچسب، سابقهٔ فعالیت و میزان پیشرفت وصل کردم. تقویم شمسی کارها، رویدادها و یادآورها را کنار هم نشان می‌دهد. مدیر هم می‌تواند گزارش را بر اساس فرد و تاریخ فیلتر کند.

## نمونهٔ استفاده

برای مغایرت نرخ، بررسی را به کارشناس نرخ بسپارید و کارشناس ظرفیت را به‌عنوان مشارکت‌کننده اضافه کنید. نتیجهٔ بررسی را ثبت کنید. اگر اقدام بعدی به تیم ظرفیت مربوط بود، مسئول را تغییر دهید. در جلسهٔ پیگیری اول سراغ کارهای عقب‌افتاده‌ای بروید که مدتی بدون فعالیت مانده‌اند.`],
['project','tripjet','TripJet · A Persian tour booking prototype','تریپ‌جت؛ نمونهٔ فارسی رزرو تور',
`## A traveler’s decision

When comparing tours, I want departure dates, prices and trip details to be easy to scan in Persian. I built a right-to-left front-end prototype to explore that experience.

## Design review

My review starts with a narrow phone screen. I look at how Persian labels sit next to numbers and Latin destination names, then follow the booking path and check whether the selected trip stays clear at each step.

## Scope

This is a front-end project built with Vite. Live supplier inventory, payment settlement and confirmed booking volume are outside the scope of this case study.`,
`## تصمیم مسافر

هنگام مقایسهٔ تورها، تاریخ حرکت، قیمت و جزئیات سفر باید به فارسی و در یک نگاه خوانا باشند. برای بررسی این تجربه، نمونهٔ رابط راست‌به‌چپ رزرو تور را ساختم.

## بررسی طراحی

بررسی را از صفحهٔ باریک موبایل شروع می‌کنم. اول چیدمان برچسب‌های فارسی کنار عددها و نام لاتین مقصد را می‌سنجم. بعد مسیر رزرو را قدم‌به‌قدم طی می‌کنم تا ببینم مسافر در هر مرحله می‌داند کدام سفر را انتخاب کرده است یا نه.

## محدودهٔ پروژه

این نمونهٔ فرانت‌اند با Vite ساخته شده است. اتصال به موجودی زندهٔ تأمین‌کننده، تسویهٔ پرداخت و آمار رزرو قطعی در محدودهٔ این معرفی نیستند.`],
['article','online-hotel','When is a hotel really online?','یک هتل چه زمانی واقعاً آنلاین است؟',
`A hotel can appear on a booking site while a specialist still updates its rates every morning. Counting that property as automated hides the daily work behind the listing.

## Ask two questions

Who supplies the rate? Who supplies the room count? Record the answer separately for each. A hotel with an inventory feed and manually entered prices still depends on the rates desk.

## Use the answer to plan the next step

If the hotel updates both values independently in its own panel, the operations team can focus on exceptions. If a provider supplies both, check the last successful update. If a specialist still handles one field, identify what prevents that field from moving online.

## Keep the denominator visible

Report the number of hotels reviewed alongside the percentage. Put unknown sources in a separate group. Otherwise a cleanup of missing records can look like progress in automation.`,
`ممکن است مسافر یک هتل را در سایت ببیند و کارشناس هنوز هر صبح نرخ آن را وارد کند. اگر چنین هتلی را خودکار حساب کنیم، بخشی از کار روزانهٔ تیم در گزارش گم می‌شود.

## دو سؤال جدا بپرسید

نرخ را چه کسی می‌فرستد؟ تعداد اتاق را چه کسی به‌روز می‌کند؟ پاسخ‌ها را جدا ثبت کنید. هتلی که ظرفیتش از وب‌سرویس می‌آید و قیمتش دستی ثبت می‌شود، همچنان به کارشناس نرخ وابسته است.

## از پاسخ به اقدام برسید

وقتی هتل هر دو مقدار را خودش در پنل به‌روز می‌کند، تیم عملیات می‌تواند روی استثناها تمرکز کند. وقتی هر دو از تأمین‌کننده می‌آیند، آخرین به‌روزرسانی موفق را بررسی کنید. اگر یک فیلد هنوز دستی است، مانع انتقال همان فیلد را پیدا کنید.

## مخرج کسر را نشان دهید

کنار درصد، تعداد هتل‌های بررسی‌شده را بنویسید. مواردی را که منبعشان نامعلوم است جدا نگه دارید. وگرنه اصلاح چند رکورد ناقص ممکن است در گزارش شبیه پیشرفت اتوماسیون دیده شود.`],
['article','crm-next-step','The CRM field I check before a sales handoff','قبل از تحویل مشتری به فروش کدام فیلد را می‌خوانم؟',
`“Interested” sounds promising. It gives the next salesperson very little to work with. Consider a company asking for twelve rooms. Does it need a quote today, or is it waiting for approval of the travel dates?

## Write the next action as a sentence

“Send a quote for twelve rooms by Tuesday after confirming breakfast” captures a decision, a deadline and a dependency. Put the owner in a separate field so the team can filter its queue.

## Test the handoff

Ask someone who missed the original call to open the record. Can they act without asking the customer to repeat the request? If they cannot, find the missing detail before adding another mandatory field.

## Measure the gap

During a weekly review I would count open requests that lack an owner or a next date. Count a request missing both only once. Then read five examples to see where the workflow broke.`,
`برچسب «علاقه‌مند» امیدوارکننده است. اما کارشناس فروش با دیدن آن نمی‌داند چه کند. شرکتی دوازده اتاق خواسته است. امروز قیمت می‌خواهد یا منتظر تأیید تاریخ سفر است؟

## اقدام بعدی را در یک جمله بنویسید

«بعد از تأیید صبحانه، تا سه‌شنبه پیشنهاد قیمت دوازده اتاق را بفرست.» این جمله اقدام، مهلت و پیش‌نیاز را روشن می‌کند. مسئول را در فیلد جداگانه بگذارید تا هرکس صف کار خودش را ببیند.

## تحویل را امتحان کنید

از کسی که در تماس اول نبوده بخواهید پرونده را باز کند. آیا می‌تواند بدون تکرار سؤال از مشتری کار را ادامه بدهد؟ اگر نمی‌تواند، پیش از اجباری‌کردن فیلد دیگری، اطلاعات گمشده را پیدا کنید.

## شکاف را اندازه بگیرید

در مرور هفتگی، درخواست‌های بازی را می‌شمارم که مسئول یا تاریخ اقدام بعدی ندارند. موردی که هر دو را ندارد یک‌بار شمرده می‌شود. سپس پنج نمونه را می‌خوانم تا معلوم شود جریان کار کجا قطع شده است.`],
['article','provider-switch','A safer way to switch hotel inventory providers','چطور تأمین‌کنندهٔ موجودی هتل را عوض کنیم؟',
`Suppose a new provider reports more rooms than the current one. Before switching, compare the same room, occupancy, meal plan and cancellation policy. Two offers with different terms can look like a supply gap.

## Separate readiness from activation

A signed agreement and a working feed are different milestones. Record the planned activation date, the person responsible and a sample search that should succeed after the switch.

## Start with a small comparison

Check a weekday, a busy weekend and a date with no stock. The last case matters because an incorrect positive result can lead to a booking the hotel cannot honor.

## Close the task with evidence

Repeat the sample searches after activation. Attach the time of the check and the result. If prices differ unexpectedly, pause the rollout and review the mapping before moving another hotel.`,
`فرض کنید تأمین‌کنندهٔ جدید اتاق بیشتری نشان می‌دهد. قبل از تغییر، نوع اتاق، تعداد نفرات، وعدهٔ غذایی و شرایط لغو را یکسان کنید. دو پیشنهاد با شرایط متفاوت ممکن است شبیه اختلاف موجودی دیده شوند.

## آمادگی را از فعال‌سازی جدا کنید

امضای قرارداد و دریافت موفق موجودی دو مرحلهٔ متفاوت‌اند. تاریخ برنامه‌ریزی‌شده، مسئول تغییر و یک جست‌وجوی نمونه را که باید پس از انتقال جواب بدهد ثبت کنید.

## با یک مقایسهٔ کوچک شروع کنید

یک روز وسط هفته، یک آخر هفتهٔ شلوغ و یک تاریخ بدون موجودی را بررسی کنید. مورد آخر مهم است چون نمایش اشتباه اتاق آزاد می‌تواند به رزروی منجر شود که هتل امکان پذیرش آن را ندارد.

## کار را با مدرک ببندید

بعد از فعال‌سازی همان جست‌وجوها را تکرار کنید. زمان بررسی و نتیجه را ثبت کنید. اگر اختلاف قیمت توضیح‌پذیر نیست، انتقال هتل بعدی را متوقف و تطبیق اتاق‌ها و نرخ‌ها را بازبینی کنید.`]
].map(([type,slug,title,fa,body,faBody])=>({type,slug,title,fa,body,faBody,photo:''}))
