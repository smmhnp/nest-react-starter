# Nest React Starter

بیس خام و داکرایزشده برای شروع پروژه‌های جدید: بک‌اند NestJS، فرانت‌اند React (با TypeScript و Vite)، دیتابیس PostgreSQL و Redis.

## سرویس‌ها

| سرویس | توضیح |
|---|---|
| `api` | NestJS روی Node.js (پورت داخلی 3000) |
| `ui` | React که با Vite build و با Nginx سرو می‌شود |
| `web-server` | ورودی اصلی پروژه (Nginx) |
| `postgres` | PostgreSQL 18 |
| `redis` | Redis 7.4 |

## ساختار پوشه‌ها

```
.
├── api/      # پروژه‌ی NestJS
├── ui/       # پروژه‌ی React (Dockerfile و default.conf خودش را دارد)
└── infra/    # docker-compose.yml و کانفیگ web-server
```

## پیش‌نیازها

- Docker و Docker Compose
- ایمیج `nginx` مبتنی بر linuxserver.io (مسیرهای کانفیگ پروژه به آن وابسته است)

## راه‌اندازی

### ۱. کلون

```bash
git clone https://github.com/smmhnp/nest-react-starter.git
cd nest-react-starter
```

### ۲. فایل env

```bash
cp infra/.env.example infra/.env
```

### ۳. اجرا

```bash
cd infra
docker compose up -d --build
```

بار اول نصب پکیج‌های `api` کمی طول می‌کشد.

## دسترسی

| مسیر | مقصد |
|---|---|
| `/` | React |
| `/api/` | NestJS |

آدرس برنامه: http://localhost:8080

## دستورهای پرکاربرد

```bash
docker compose ps                     # وضعیت سرویس‌ها
docker compose logs -f api            # لاگ‌ها
docker compose restart api            # ری‌استارت بک‌اند
docker compose up -d --build -V ui    # build دوباره‌ی فرانت
docker compose down                   # خاموش کردن
```