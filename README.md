# Laravel Vue Starter

بیس خام و داکرایزشده برای شروع پروژه‌های جدید: بک‌اند Laravel 13، فرانت‌اند Vue 3 (با Vite) و WebSocket با Laravel Reverb.

## سرویس‌ها

| سرویس | توضیح |
|---|---|
| `api` | Laravel 13 روی PHP-FPM |
| `reverb` | سرور WebSocket (پورت داخلی 8080) |
| `ui` | Vue 3 که با Vite build و با Nginx سرو می‌شود |
| `web-server` | ورودی اصلی پروژه (Nginx) |
| `mysql` | MySQL 9.4 |
| `redis` | Redis 7.4 |

## ساختار پوشه‌ها

```
.
├── api/      # پروژه‌ی Laravel
├── ui/       # پروژه‌ی Vue (Dockerfile و default.conf خودش را دارد)
└── infra/    # docker-compose.yml و کانفیگ web-server
```

## پیش‌نیازها

- Docker و Docker Compose
- ایمیج `nginx` مبتنی بر linuxserver.io (مسیرهای کانفیگ پروژه به آن وابسته است)

## راه‌اندازی

### ۱. کلون

```bash
git clone https://github.com/smmhnp/laravel-vue-starter.git
cd laravel-vue-starter
```

### ۲. فایل‌های env

```bash
cp infra/.env.example infra/.env
cp api/.env.example api/.env
```

در `api/.env` (رمزها باید با `infra/.env` یکی باشند):

```env
DB_CONNECTION=mysql
DB_HOST=mysql
DB_DATABASE=Laravel
DB_USERNAME=laravel
DB_PASSWORD=

REDIS_HOST=redis
REDIS_PASSWORD=

BROADCAST_CONNECTION=reverb
REVERB_APP_ID=
REVERB_APP_KEY=
REVERB_APP_SECRET=
REVERB_HOST=reverb
REVERB_PORT=8080
REVERB_SCHEME=http
```

برای `REVERB_APP_ID` یک عدد و برای `KEY` و `SECRET` رشته‌ی تصادفی بگذارید (مثلاً خروجی `openssl rand -hex 16`).

### ۳. اجرا

```bash
cd infra
docker compose up -d --build
docker compose exec api php artisan key:generate
docker compose exec api php artisan migrate
```

## دسترسی

| مسیر | مقصد |
|---|---|
| `/` | Vue |
| `/api/` و `/broadcasting/` | Laravel |
| `/app/` | Reverb |


## دستورهای پرکاربرد

```bash
docker compose ps                     # وضعیت سرویس‌ها
docker compose logs -f api reverb     # لاگ‌ها
docker compose restart reverb         # بعد از تغییر کدهای بک‌اند
docker compose exec api php artisan   # دستورهای artisan
docker compose down                   # خاموش کردن
```