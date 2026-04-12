# Mùa 1 App Router Mapping (1:1)

## Tổng quan kiến trúc

- `Landing` tách riêng ở `/`.
- Toàn bộ màn nội bộ nằm dưới `/studio/*`.
- `/studio/layout.tsx` dùng `StudioAppShell` để giữ `nav + progress + footer` đồng nhất.
- Progress dùng 5 phase high-level:
1. Start
2. Identity
3. Style
4. Generate
5. Preview

## Route mapping theo flow

### Full flow

1. `/` (Landing)
2. `/studio/entry`
3. `/studio/create-doll` hoặc `/studio/use-photo`
4. `/studio/base-identity`
5. `/studio/vibe`
6. `/studio/chat`
7. `/studio/style-direction`
8. `/studio/generate`
9. `/studio/preview`
10. `/studio/refine`

### Fast flow (skip doll)

1. `/` (Landing)
2. `/studio/entry`
3. `/studio/use-photo`
4. `/studio/photo-instant`
5. `/studio/generate`
6. `/studio/preview`
7. `/studio/refine`

## Component system

- `components/studio/app-shell.tsx`
  - Sticky top nav
  - 5-phase progress
  - Footer dùng chung
- `components/studio/primitives.tsx`
  - `StudioCard`
  - `SectionHeader`
  - `CtaLink`
  - `ChoiceChip`
  - `UiStatesRow` (loading/empty/error spec)
- `lib/studio-routes.ts`
  - Route metadata
  - Phase mapping
  - Step order

## Design guardrails đã áp dụng

- Sakura pastel token:
  - `#F7BFD2`
  - `#FFDDEA`
  - `#FFF7FA`
  - `#FFC9DE`
  - `#5B4B52`
- Mobile-first layout
- Spacing nhịp đều (8px-based)
- Có chừa UI states để nối backend/AI sau này không vỡ layout

