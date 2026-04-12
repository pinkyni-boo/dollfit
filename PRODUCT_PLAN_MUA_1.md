# PRODUCT PLAN MÙA 1

## DollFit Mùa 1 Alpha

### Mục tiêu
- Tạo bản web alpha để chính bạn test trước.
- Ưu tiên chạy được `doll + AI stylist + style direction + outfit + preview + refine`.
- Chưa tập trung vào tính năng cộng đồng, admin, affiliate hay thương mại.

### Định vị sản phẩm
- DollFit không chỉ là công cụ tạo ảnh.
- DollFit là `AI Fashion Studio` có khả năng nhớ gu, nhớ vibe và gợi ý có hệ thống.
- Khác biệt chính so với các công cụ tạo ảnh thông thường là:
- có `Base Identity`
- có `Current Vibe`
- có luồng chat để AI làm rõ nhu cầu trước khi đề xuất outfit
- có hướng phát triển thành stylist cá nhân thay vì chỉ là prompt machine

### Mùa 1 sẽ làm gì
1. Vào app và dùng ngay, không cần login.
2. Tạo đại diện bằng `Quick Doll` hoặc `Photo-Inspired Doll`.
3. Chọn `Current Vibe` theo từng phiên.
4. Onboarding nhanh để lưu `Base Identity`.
5. Chat với `AI Stylist` để làm rõ bối cảnh và mong muốn.
6. AI trả `Style Direction`.
7. AI gợi ý outfit.
8. Preview trên ảnh thật là ưu tiên, nếu không ổn thì fallback sang doll.
9. User refine tiếp bằng chat cho đến khi ra look đúng ý.

### Quy tắc sản phẩm
- Mùa 1 là `no-login alpha`.
- Dùng `guest_id` ẩn để nhớ trên cùng thiết bị.
- `Photo-Inspired Doll` chỉ lấy cảm hứng từ vibe, aura, tỷ lệ cơ thể.
- Không sao chép chính xác khuôn mặt thật.
- `Base Identity` là phần ít đổi.
- `Current Vibe` là phần đổi mỗi lần vào app.
- `Chat-first UX`: chat là trung tâm, không bắt user điền form dài ở ngay đầu.
- Nếu preview ảnh thật lỗi hoặc kết quả không đẹp, hệ thống phải fallback sang doll để không gãy flow.

### Không nằm trong mùa 1
- Đăng nhập đăng ký đầy đủ
- Social/community
- Affiliate và hoa hồng
- Tiền ảo
- Tìm link sàn thương mại
- Drag-drop phức tạp và animation bóc tách hoàn mỹ
- Admin system

### Tech chốt cho khung sườn
- Frontend: `Next.js App Router + TypeScript + Tailwind CSS`
- UI: `shadcn/ui + Framer Motion`
- State: `Zustand`
- Data fetching: `TanStack Query`
- API: `Next.js Route Handlers`
- Database/Storage: `Supabase`
- AI provider strategy: `adapter pattern`, mặc định ưu tiên `Gemini`
- Deploy: `Vercel + Supabase`

### API dự kiến
- `POST /api/session/guest`
- `POST /api/identity/doll`
- `POST /api/identity/base`
- `POST /api/vibe/current`
- `POST /api/stylist/chat`
- `POST /api/outfit/recommend`
- `POST /api/outfit/generate`
- `POST /api/preview/render`
- `POST /api/look/save-guest`

### Data model tối thiểu
- `guest_sessions`
- `base_identity_profiles`
- `current_vibe_sessions`
- `chat_threads`
- `chat_messages`
- `outfit_generations`
- `preview_renders`
- `saved_looks`

### Theme UI
- Visual direction: `Sakura Pastel`
- Bảng màu nên dùng CSS variables:
- `--color-primary: #F7BFD2`
- `--color-secondary: #FFDDEA`
- `--color-surface: #FFF7FA`
- `--color-accent: #FFC9DE`
- `--color-text: #5B4B52`

### Tiêu chí đạt ở giai đoạn scaffold
- Đã có cấu trúc thư mục rõ ràng.
- Đã có package và lib cần thiết.
- Đã có file env mẫu.
- Đã có helper Supabase và AI adapter skeleton.
- Đã có tài liệu để tiếp tục code tính năng.
