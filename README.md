# DollFit (Mùa 1 Alpha)

DollFit là web app `AI Fashion Studio` cá nhân hóa.  
Bản hiện tại tập trung đúng scope Mùa 1: chạy được khung UX end-to-end trên local theo flow đã chốt.

## Mục tiêu bản này

- Không cần login, vào app dùng ngay.
- Có 2 nhánh:
1. Full flow: doll + base identity + chat + style direction + generate + preview + refine
2. Fast flow: skip doll, upload ảnh thật và generate outfit ngay
- Giao diện `Sakura Pastel` đồng nhất.
- Chưa nối business logic backend thật.

## Tech stack

- `Next.js 16` (App Router)
- `TypeScript`
- `Tailwind CSS v4`
- `shadcn/ui` primitives
- `Supabase` (scaffold)
- `Gemini` adapter (scaffold)

## Chạy local

```bash
npm install
npm run dev
```

Mở:

```text
http://localhost:3000
```

## Script

```bash
npm run dev
npm run lint
npm run build
npm run start
```

## Route map Mùa 1 (App Router)

- `/` Landing
- `/studio/entry`
- `/studio/create-doll`
- `/studio/use-photo`
- `/studio/photo-instant` (skip doll)
- `/studio/base-identity`
- `/studio/vibe`
- `/studio/chat`
- `/studio/style-direction`
- `/studio/generate`
- `/studio/preview`
- `/studio/refine`

Chi tiết kiến trúc và mapping 1:1 xem tại:

- [MUA_1_APP_ROUTING.md](./MUA_1_APP_ROUTING.md)

## Cấu trúc chính

```text
app/
  page.tsx                    # landing
  studio/
    layout.tsx                # app shell (nav/progress/footer)
    */page.tsx                # từng màn trong flow
components/
  studio/
    app-shell.tsx             # shell dùng chung internal pages
    primitives.tsx            # card/chip/cta/ui states
lib/
  studio-routes.ts            # metadata route + phase progress
```

## Biến môi trường

File mẫu: `.env.example`  
File local: `.env.local`

```env
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY=
NEXT_PUBLIC_SUPABASE_ANON_KEY=
SUPABASE_SECRET_KEY=
SUPABASE_SERVICE_ROLE_KEY=
GEMINI_API_KEY=
SENTRY_DSN=
```

## Scope chưa làm ở Mùa 1

- Login/đăng ký đầy đủ
- Social/community
- Payment/affiliate
- Admin
- Marketplace/outbound shopping flow

