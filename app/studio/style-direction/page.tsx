import Image from "next/image";
import { CtaLink, SectionHeader, StudioCard } from "@/components/studio/primitives";

const palette = ["#8E2A53", "#F7BFD2", "#F5E7CC", "#5B4B52"];
const keyItems = [
  "Đầm satin ôm vừa",
  "Blazer mỏng phủ vai",
  "Giày quai mảnh ánh kim",
  "Trang sức ngọc trai nhỏ",
];

const vibeTags = [
  "Sexy sang",
  "Ánh sáng ấm",
  "Tối giản",
  "Bóng nhẹ",
  "Tôn da",
  "Ảnh buổi tối",
];

const options = [
  {
    name: "Phương án A - Thanh lịch",
    description: "Đầm ôm vừa + blazer mỏng để tổng thể sang và gọn.",
    reason: "Ổn định, dễ mặc, phù hợp chụp ảnh studio và đi tiệc nhẹ.",
  },
  {
    name: "Phương án B - Nổi bật",
    description: "Slip dress satin + phụ kiện ánh kim điểm nhấn.",
    reason: "Giữ vibe sexy sang nhưng không phô, lên ảnh tối rất bắt mắt.",
  },
  {
    name: "Phương án C - Thử nghiệm",
    description: "Chơi layer mỏng + texture mềm cho cảm giác cao cấp.",
    reason: "Khác biệt vừa đủ, hợp khi bạn muốn đổi mới mà vẫn tinh tế.",
  },
];

export default function StyleDirectionPage() {
  return (
    <div className="space-y-6">
      <StudioCard>
        <SectionHeader
          title="Định hướng phong cách của bạn"
          subtitle="Sexy sang, tôn da, ưu tiên ảnh buổi tối và cảm giác tinh tế."
        />

        <div className="grid gap-4 lg:grid-cols-[1.1fr_1fr]">
          <StudioCard className="bg-white p-5">
            <p className="text-sm font-semibold text-[#5B4B52]">Tóm tắt vibe</p>
            <p className="mt-2 text-sm leading-6 text-[#7b6671]">
              Form ôm vừa, chất liệu bóng nhẹ, hạn chế chi tiết rườm rà để tổng
              thể nhìn sang, gọn, hợp ánh sáng ấm.
            </p>
            <div className="mt-4 flex flex-wrap gap-2">
              {vibeTags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-full border border-[#f2d1dc] bg-[#fff7fa] px-3 py-1 text-xs font-semibold text-[#7a4450]"
                >
                  {tag}
                </span>
              ))}
            </div>

            <div className="mt-5 grid gap-3 sm:grid-cols-2">
              <div className="rounded-2xl border border-[#f1d3de] bg-[#fff7fa] p-3">
                <p className="text-xs font-semibold uppercase tracking-wide text-[#9c6f81]">
                  Bảng màu gợi ý
                </p>
                <div className="mt-2 flex flex-wrap gap-2">
                  {palette.map((color) => (
                    <span
                      key={color}
                      className="h-8 w-8 rounded-full border border-white shadow"
                      style={{ backgroundColor: color }}
                    />
                  ))}
                </div>
              </div>
              <div className="rounded-2xl border border-[#f1d3de] bg-[#fff7fa] p-3">
                <p className="text-xs font-semibold uppercase tracking-wide text-[#9c6f81]">
                  Món đồ chủ đạo
                </p>
                <ul className="mt-2 space-y-1 text-xs leading-5 text-[#7b6671]">
                  {keyItems.map((item) => (
                    <li key={item}>• {item}</li>
                  ))}
                </ul>
              </div>
            </div>
          </StudioCard>

          <StudioCard className="bg-white p-5">
            <p className="text-sm font-semibold text-[#5B4B52]">Moodboard nhanh</p>
            <div className="mt-3 grid grid-cols-2 gap-3">
              {["/1.png", "/2.png", "/3.png", "/4.png"].map((src) => (
                <div
                  key={src}
                  className="relative overflow-hidden rounded-2xl border border-white"
                >
                  <div className="relative aspect-square">
                    <Image src={src} alt="Moodboard" fill className="object-cover" />
                  </div>
                </div>
              ))}
            </div>
          </StudioCard>
        </div>
      </StudioCard>

      <div className="grid gap-4 lg:grid-cols-3">
        {options.map((option) => (
          <StudioCard key={option.name}>
            <p className="text-sm font-semibold text-[#5B4B52]">{option.name}</p>
            <p className="mt-2 text-sm leading-6 text-[#7b6671]">{option.description}</p>
            <div className="mt-3 rounded-xl bg-[#FFF7FA] p-3">
              <p className="text-xs font-semibold uppercase tracking-wide text-[#9c6f81]">
                Vì sao hợp với bạn
              </p>
              <p className="mt-1 text-sm leading-6 text-[#7b6671]">{option.reason}</p>
            </div>
          </StudioCard>
        ))}
      </div>

      <StudioCard>
        <div className="flex flex-wrap gap-3">
          <CtaLink href="/studio/generate">Tạo outfit</CtaLink>
          <CtaLink href="/studio/chat" variant="secondary">
            Quay lại chat AI
          </CtaLink>
        </div>
      </StudioCard>
    </div>
  );
}
