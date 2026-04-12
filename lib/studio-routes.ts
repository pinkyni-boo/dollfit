export type StudioPhaseId = "start" | "identity" | "style" | "generate" | "preview";

export type StudioPhase = {
  id: StudioPhaseId;
  label: string;
  description: string;
};

export type StudioRouteMeta = {
  title: string;
  subtitle: string;
  phase: StudioPhaseId;
  order: number;
};

export const STUDIO_PHASES: StudioPhase[] = [
  { id: "start", label: "Bắt đầu", description: "Vào app và chọn đường đi nhanh" },
  { id: "identity", label: "Nhận diện", description: "Xác định đại diện và gu nền" },
  { id: "style", label: "Phong cách", description: "Chat AI, chốt vibe và định hướng" },
  { id: "generate", label: "Tạo outfit", description: "Sinh phương án outfit phù hợp" },
  { id: "preview", label: "Xem trước", description: "Xem, tinh chỉnh và lưu phiên bản" },
];

export const STUDIO_ROUTE_MAP: Record<string, StudioRouteMeta> = {
  "/studio/entry": {
    title: "Bạn muốn bắt đầu theo cách nào?",
    subtitle: "Chọn nhanh module: vibe, chat AI, generate outfit hoặc preview",
    phase: "start",
    order: 1,
  },
  "/studio/create-doll": {
    title: "Tạo doll của bạn",
    subtitle: "Thiết lập nhanh tỷ lệ cơ thể và vibe đại diện",
    phase: "identity",
    order: 2,
  },
  "/studio/use-photo": {
    title: "Dùng ảnh của bạn",
    subtitle: "Tải ảnh thật để thử outfit trực tiếp",
    phase: "start",
    order: 3,
  },
  "/studio/photo-instant": {
    title: "Bắt đầu tức thì bằng ảnh",
    subtitle: "Bỏ qua doll, chọn vibe nhanh rồi tạo outfit ngay",
    phase: "style",
    order: 4,
  },
  "/studio/base-identity": {
    title: "Nhận diện nền",
    subtitle: "Lưu màu thích/tránh, style quen và mức thử nghiệm",
    phase: "identity",
    order: 5,
  },
  "/studio/vibe": {
    title: "Vibe hiện tại",
    subtitle: "Chọn mood cho phiên dùng hiện tại",
    phase: "style",
    order: 6,
  },
  "/studio/chat": {
    title: "Trò chuyện với AI stylist",
    subtitle: "AI làm rõ bối cảnh trước khi đề xuất outfit",
    phase: "style",
    order: 7,
  },
  "/studio/style-direction": {
    title: "Định hướng phong cách",
    subtitle: "Tóm tắt chiến lược phối và lý do phù hợp",
    phase: "style",
    order: 8,
  },
  "/studio/generate": {
    title: "Tạo outfit",
    subtitle: "Sinh 2-3 phương án để chọn và tinh chỉnh",
    phase: "generate",
    order: 9,
  },
  "/studio/preview": {
    title: "Xem trước",
    subtitle: "Ưu tiên ảnh thật, tự chuyển sang doll khi cần",
    phase: "preview",
    order: 10,
  },
  "/studio/refine": {
    title: "Vòng lặp tinh chỉnh",
    subtitle: "Tinh chỉnh nhanh đến khi ra look đúng ý",
    phase: "preview",
    order: 11,
  },
};

export const STUDIO_TOTAL_ROUTES = Object.keys(STUDIO_ROUTE_MAP).length;

export function normalizePathname(pathname: string): string {
  if (!pathname) return "/studio/entry";
  if (pathname.length > 1 && pathname.endsWith("/")) {
    return pathname.slice(0, -1);
  }
  return pathname;
}

export function getStudioRouteMeta(pathname: string): StudioRouteMeta {
  const normalized = normalizePathname(pathname);
  return STUDIO_ROUTE_MAP[normalized] ?? STUDIO_ROUTE_MAP["/studio/entry"];
}
