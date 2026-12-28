# راهنمای اجرای سایت روی هاست اشتراکی (cPanel · Setup Node.js App)

این سایت یک اپلیکیشن **Next.js** است و با قابلیت **«Setup Node.js App»** در cPanel (که از Phusion Passenger استفاده می‌کند) اجرا می‌شود. فایل `server.js` در ریشه‌ی پروژه دقیقاً برای همین آماده شده است.

> نکته‌ی مهم: بعضی هاست‌های اشتراکی برای `next build` رم کافی ندارند و بیلد را kill می‌کنند. اگر روی سرور بیلد نشد، از **روش ب (بیلد محلی)** در انتهای همین راهنما استفاده کنید.

---

## پیش‌نیازها
- نسخه‌ی Node روی هاست: **۲۰ یا بالاتر** (در cPanel هنگام ساخت اپ انتخاب می‌شود).
- دسترسی به **Terminal** در cPanel (که داری).
- یک دامنه یا ساب‌دامنه که به اپ وصل شود.

---

## گام ۱ — آپلود فایل‌ها
همه‌ی فایل‌های پروژه را به هاست منتقل کن، **به‌جز** این‌ها:
- `node_modules/`
- `.next/`

روش‌ها: از طریق Git (اگر روی گیت‌هاب گذاشتی: `git clone`)، یا فشرده‌سازی و آپلود در File Manager، یا FTP. فرض می‌کنیم فایل‌ها در مسیری مثل `~/freelancer-site` قرار گرفته‌اند.

---

## گام ۲ — ساخت اپ Node در cPanel
در cPanel → **Setup Node.js App** → **Create Application**:
- **Node.js version:** ۲۰ یا بالاتر
- **Application mode:** Production
- **Application root:** `freelancer-site` (پوشه‌ی پروژه)
- **Application URL:** دامنه/ساب‌دامنه‌ی موردنظر
- **Application startup file:** `server.js`

بعد از ساخت، cPanel یک دستور برای فعال‌سازی محیط مجازی نشان می‌دهد؛ چیزی شبیه:
```bash
source /home/USERNAME/nodevenv/freelancer-site/20/bin/activate && cd ~/freelancer-site
```
این دستور را در **Terminal** اجرا کن تا وارد محیط Node اپ شوی. (بقیه‌ی دستورها را داخل همین محیط بزن.)

---

## گام ۳ — نصب و آماده‌سازی دیتابیس (در Terminal)
```bash
npm install
npx prisma generate
npx prisma db push
npm run db:seed
```
- `prisma generate` روی سرور اجرا می‌شود تا **موتور لینوکسی Prisma** به‌طور خودکار دانلود شود (اگر روی ویندوز بیلد می‌کردی موتورش با لینوکس فرق دارد).
- `db push` فایل دیتابیس SQLite را می‌سازد و `db:seed` محتوای اولیه (۲۶ خدمت، مقالات، نمونه‌کار و کاربر ادمین) را وارد می‌کند.

---

## گام ۴ — متغیرهای محیطی
یک فایل `.env` در ریشه‌ی پروژه بساز (یا در بخش **Environment variables** همان اپ در cPanel واردشان کن):
```bash
DATABASE_URL="file:./dev.db"
AUTH_SECRET="یک-رشته-تصادفی-حداقل-۳۲-کاراکتری"   # حتماً عوضش کن
NEXT_PUBLIC_SITE_URL="https://your-domain.com"    # دامنه‌ی واقعی
NODE_ENV="production"

# اختیاری — آنالیتیکس (بعد از رضایت کوکی لود می‌شوند)
NEXT_PUBLIC_GA_ID=""
NEXT_PUBLIC_CLARITY_ID=""

# اختیاری — ایمیل فرم تماس (اگر خالی باشد، پیام‌ها فقط در پنل ذخیره می‌شوند)
RESEND_API_KEY=""
MAIL_FROM="نام شما <hello@your-domain.com>"
MAIL_TO="inbox@your-domain.com"
```
برای ساخت `AUTH_SECRET` می‌توانی این را بزنی:
```bash
node -e "console.log(require('crypto').randomBytes(32).toString('base64'))"
```

---

## گام ۵ — بیلد پروداکشن (در Terminal)
```bash
npm run build
```
اگر بدون خطا تمام شد، عالی است.

---

## گام ۶ — اجرا
در صفحه‌ی **Setup Node.js App**:
1. مطمئن شو **Startup File** روی `server.js` است.
2. دکمه‌ی **Restart** (یا Stop و Start) را بزن.

حالا سایت روی دامنه‌ات بالا است. پنل مدیریت: `https://your-domain.com/admin`
ورود دمو: `admin@ariandev.ir` / `admin1234` — **بعد از ورود حتماً رمز/کاربر را عوض کن.**

---

## نکات مهم و رفع اشکال

**۱) اگر `npm run build` روی سرور kill شد (کمبود رم):** → روش ب پایین.

**۲) مجوز نوشتن:** پوشه‌های `prisma/` (برای فایل دیتابیس) و `public/uploads/` (برای کتابخانه رسانه) باید **قابل نوشتن** باشند (۷۵۵ معمولاً کافی است).

**۳) کتابخانه رسانه:** فایل‌های آپلودی روی دیسک هاست در `public/uploads/` ذخیره می‌شوند — روی هاست اشتراکی درست کار می‌کند. (فقط روی سرورلس مثل Vercel نیاز به فضای ابری دارد.)

**۴) sharp (بهینه‌سازی تصویر):** اگر هنگام نصب خطا داد، سایت باز هم اجرا می‌شود؛ فقط تشخیص ابعاد تصویرِ آپلودی از کار می‌افتد که مهم نیست.

**۵) بعد از هر تغییر کد:** دوباره `npm run build` و سپس **Restart** اپ.

---

## دریافت خودکار نظرهای پارس‌کدرز
سایت نظرهای جدید را از صفحه‌ی عمومی پارس‌کدرز (`parscodersUrl` در `src/config/site.ts`) می‌خواند. برای اجرای روزانه روی سرور لینوکسی:

۱. یک رمز بساز و به `.env` اضافه کن، سپس اپ را ری‌استارت کن:
```bash
printf '\nCRON_SECRET="%s"\n' "$(openssl rand -hex 32)" >> .env
```
۲. با `crontab -e` این خط را اضافه کن (هر روز ساعت ۴ صبح؛ برای یک روز در میان `*/2` را جای `*` اول بگذار):
```
0 4 * * * curl -fsS -m 60 -X POST -H "Authorization: Bearer رمز-بالا" https://your-domain.com/api/cron/reviews
```
نتیجه‌ی آخرین اجرا و دکمه‌ی اجرای دستی در **پنل ← نظرات مشتریان** است. نظری که در پنل مخفی، ویرایش یا حذف شود، در اجرای بعدی برنمی‌گردد.

---

## روش ب — بیلد محلی و آپلود (اگر سرور نمی‌تواند بیلد کند)
1. روی سیستم خودت: `npm run build`
2. پوشه‌ی `.next` را هم به سرور آپلود کن.
3. روی سرور فقط این‌ها را بزن (بدون build):
   ```bash
   npm install
   npx prisma generate     # مهم: موتور لینوکسی Prisma
   npx prisma db push && npm run db:seed
   ```
4. Startup File روی `server.js` → **Restart**.

> چون `.next` عمدتاً جاوااسکریپت است، بین ویندوز و لینوکس جابه‌جا می‌شود؛ فقط **Prisma** و **sharp** باید روی خود سرور نصب/جنریت شوند (که در گام ۳ بالا انجام می‌شود).
