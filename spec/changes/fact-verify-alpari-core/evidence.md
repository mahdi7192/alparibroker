# شواهد راستی‌آزمایی رسمی `src/data/alpari.json` (`evidence.md`)

> **قاعده منبع واحد (Guardrail #1):** هیچ عددی بدون استعلام مستقیم از منابع سطح ۱ تا ۴ در `src/data/alpari.json` ثبت نشود. اولویت تعارض: `Tier 1 (Public Registries) > Tier 2 (Alpari EN Legal/Specs) > Tier 3 (Alpari FA Site) > Tier 4 (Verified Official Channels)`.
> **ممنوعیت اسکلیپشن برای کاربر:** تنها در صورتی به کاربر ارجاع شود که سایت مرجع با CAPTCHA/Cloudflare مسدود باشد یا تناقض حل‌نشدنی بین اسناد رسمی وجود داشته باشد.

## ۱. فهرست موارد `TODO_VERIFY` نیازمند استعلام مستقیم

<!-- FILL: برای هر ردیف، لینک مستقیم HTTPS منبع رسمی، مقدار دقیق مشاهده‌شده، تاریخ چک و مغایرت احتمالی EN با FA را ثبت کنید. -->

| شناسه فیلد در `alpari.json` | موضوع بررسی | منبع هدف پیشنهادی (Tier) | لینک دقیق استعلام‌شده (`https://`) | مقدار / نقل‌قول مشاهده‌شده | تاریخ بررسی | وضعیت |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| `sources.misa-register` & `regulation.registryEntityDiscrepancy` | مجوز `T2023236` (`Alpari (Comoros) Ltd` vs `Parlance Trading Ltd`) و اطلاعیه احتمالی `banque-comores.km` | Tier 1 (`regulatory-registry`) | — | — | — | `TODO_VERIFY` |
| `accounts[standard-mt4]` | حداقل واریز، اسپرد، کمیسیون، لوریج، مارجین‌کال، استاپ‌اوت، اسلامی، Rewards | Tier 2 (`official-legal-en`) + Tier 3 | — | — | — | `TODO_VERIFY` |
| `accounts[standard-mt5]` | مشخصات کامل حساب Standard MT5 | Tier 2 + Tier 3 | — | — | — | `TODO_VERIFY` |
| `accounts[ecn-mt4]` | مشخصات کامل حساب ECN MT4 (به‌ویژه فرمول کمیسیون) | Tier 2 + Tier 3 | — | — | — | `TODO_VERIFY` |
| `accounts[pro-ecn-mt4-mt5]` | مشخصات کامل حساب Pro ECN MT4/MT5 و کمیسیون دلاری/میلیون نوشنال | Tier 2 + Tier 3 | — | — | — | `TODO_VERIFY` |
| `accounts[micro-mt4]` | مشخصات کامل حساب Micro MT4 و رفع مغایرت ۱.۲ در برابر ۱.۵ پیپ | Tier 2 + Tier 3 | — | — | — | `TODO_VERIFY` |
| `changelog[nano-mt4-discontinued]` & `changelog[micro-mt4-active]` | تاریخ دقیق توقف `Nano MT4` و عرضه `Micro MT4` | Tier 2 / آرشیو رسمی | — | — | — | `TODO_VERIFY` |
| `sources.alpari-tg-official` & دامنه‌های آینه‌ای | آیدی کانال تلگرام فارسی و دامنه‌های رسمی مستقیماً از فوتر `alpari.com/fa/` | Tier 3 / Tier 4 | — | — | — | `TODO_VERIFY` |
| پنجره تغییر IB + لیست سرورهای MT4/MT5 | بازه زمانی تغییر کد معرف و آدرس سرورهای رسمی معاملاتی | Tier 2 / Tier 3 | — | — | — | `TODO_VERIFY` |

## ۲. تناقض‌های مشاهده‌شده میان اسناد رسمی (Discrepancy Notes)
<!-- FILL: ثبت دقیق هر اختلاف بین نسخه انگلیسی و فارسی یا بین جدول مقایسه و Contract Specifications -->
