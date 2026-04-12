import { CtaLink, ChoiceChip, SectionHeader, StudioCard } from "@/components/studio/primitives";

const sections = [
  {
    title: "Màu bạn thích",
    options: ["Hồng pastel", "Champagne", "Kem sáng", "Mocha", "Berry rose"],
    active: "Hồng pastel",
  },
  {
    title: "Màu bạn tránh",
    options: ["Vàng neon", "Xanh quá chói", "Cam đậm", "Tím lạnh"],
    active: "Vàng neon",
  },
  {
    title: "Phong cách ưa thích",
    options: ["Nữ tính", "Tối giản", "Gợi cảm", "Đời thường"],
    active: "Gợi cảm",
  },
  {
    title: "Mức độ thử nghiệm",
    options: ["An toàn", "Vừa phải", "Táo bạo"],
    active: "Vừa phải",
  },
  {
    title: "Mức makeup thoải mái",
    options: ["Nhẹ", "Vừa phải", "Nổi bật"],
    active: "Vừa phải",
  },
];

export default function BaseIdentityPage() {
  return (
    <div className="space-y-6">
      <StudioCard>
        <SectionHeader
          title="Cho DollFit biết gu của bạn"
          subtitle="Onboarding nhanh bằng chip, không bắt bạn điền form dài."
        />

        <div className="grid gap-4 md:grid-cols-2">
          {sections.map((section) => (
            <div
              key={section.title}
              className="rounded-2xl border border-[rgba(236,192,209,0.75)] bg-white p-4"
            >
              <p className="text-sm font-semibold text-[#5B4B52]">{section.title}</p>
              <div className="mt-3 flex flex-wrap gap-2">
                {section.options.map((option) => (
                  <ChoiceChip key={option} active={option === section.active}>
                    {option}
                  </ChoiceChip>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="mt-6 flex flex-wrap gap-3">
          <CtaLink href="/studio/vibe">Tiếp tục</CtaLink>
          <CtaLink href="/studio/chat" variant="secondary">
            Bỏ qua và vào chat
          </CtaLink>
        </div>
      </StudioCard>
    </div>
  );
}
