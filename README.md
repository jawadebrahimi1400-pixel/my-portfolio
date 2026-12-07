# Jawad Ebrahemi - Personal Portfolio

## ساختار فایل‌ها

```
index.html                  صفحهٔ اصلی (ساختار)
css/style.css               همهٔ استایل‌ها
js/script.js                منو، مهارت‌ها، فرم تماس (تنظیمات تماس بالای فایل است)
images/profile.jpg          عکس شما
images/og-image.jpg         تصویری که هنگام اشتراک لینک نمایش داده می‌شود
images/certificates/        تصویر اصلی گواهی‌ها (برای Lightbox)
images/certificates/thumbs/ نسخهٔ کوچک WebP گواهی‌ها (برای کارت‌ها)
images/profile.webp         نسخهٔ سبک عکس (profile.jpg به‌عنوان جایگزین می‌ماند)
images/favicon.svg          آیکن تب مرورگر
assets/Jawad_Ebrahemi_CV.pdf   فایل CV (دکمه‌های Download CV این فایل را دانلود می‌کنند)
```

برای دیدن سایت، فایل `index.html` را در مرورگر باز کنید.

## ۱. جایگزین کردن CV

فایل `assets/Jawad_Ebrahemi_CV.pdf` از روی اطلاعات تأییدشدهٔ سایت ساخته شده است.
اگر CV خودتان را دارید، آن را با **همین نام** در پوشهٔ `assets` بگذارید و فایل قبلی را جایگزین کنید.

## ۲. فرم تماس (ارسال مستقیم با Formspree)

بدون تنظیم، فرم فقط برنامهٔ ایمیل بازدیدکننده را باز می‌کند. برای ارسال مستقیم به ایمیل شما:

1. در https://formspree.io ثبت‌نام کنید (رایگان) و یک فرم جدید بسازید.
2. آدرس فرم شبیه `https://formspree.io/f/abcdwxyz` است. آن را کپی کنید.
3. در فایل `js/script.js` بالای فایل، این خط را پیدا کنید و آدرس را بین کوتیشن‌ها بگذارید:

```js
formEndpoint:'https://formspree.io/f/abcdwxyz',
```

Formspree یک بار ایمیل تأیید می‌فرستد؛ بعد از تأیید، پیام‌ها مستقیم به ایمیل شما می‌رسند.

## ۳. اضافه کردن شبکهٔ اجتماعی

در `js/script.js` داخل `CONTACT` و لیست `links` یک خط اضافه کنید:

```js
{name:'Telegram', icon:'link', url:'https://t.me/yourname', label:'@yourname'}
```

## ۴. اضافه کردن پروژهٔ واقعی

در `index.html` بخش `id="projects"` یک کارت مثل این اضافه کنید (نام، توضیح و لینک را عوض کنید):

```html
<article class="card rv">
  <span class="tag">Python</span>
  <h3>Project name</h3>
  <p>Short description of what it does.</p>
  <a class="btn sm" href="https://github.com/jawadebrahimi1400-pixel/REPO" target="_blank" rel="noopener noreferrer">GitHub</a>
</article>
```

## ۵. انتشار روی GitHub Pages

1. در GitHub به مخزن `my-portfolio` بروید.
2. همهٔ فایل‌ها و پوشه‌های این پروژه را آپلود کنید، طوری که `index.html` در ریشهٔ مخزن (root) باشد.
   (Add file > Upload files، همه را بکشید و Commit کنید.)
3. به Settings > Pages بروید، Source را روی **Deploy from a branch** بگذارید، شاخهٔ `main` و پوشهٔ `/ (root)` را انتخاب کنید و Save بزنید.
4. بعد از یکی دو دقیقه سایت در این آدرس باز می‌شود:
   https://jawadebrahimi1400-pixel.github.io/my-portfolio/

بعد از انتشار می‌توانید لینک را در WhatsApp یا LinkedIn بفرستید تا کارت پیش‌نمایش با عکس و نام شما نمایش داده شود.
