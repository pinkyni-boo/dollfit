import { CtaLink, ChoiceChip, SectionHeader, StudioCard } from "@/components/studio/primitives";

const scenes = ["Quán cà phê", "Bãi biển", "Ban đêm"];

export default function PreviewPage() {
  return (
    <div className="grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
      <StudioCard>
        <SectionHeader
          title="Xem trước"
          subtitle="Ưu tiên ảnh thật. Nếu tạo ảnh lỗi, hệ thống sẽ tự chuyển sang doll để giữ trải nghiệm mượt."
        />

        <div className="rounded-3xl border border-[rgba(236,192,209,0.75)] bg-[linear-gradient(180deg,#FFFDFE,#FFEAF2)] p-4">
          <div className="relative h-[520px] rounded-2xl border border-white bg-white/70">
            <span className="absolute left-4 top-4 rounded-full bg-white px-3 py-1 text-xs text-[#7b6671]">
              Xem trước ảnh thật
            </span>
          </div>
        </div>
      </StudioCard>

      <div className="space-y-6">
        <StudioCard>
          <SectionHeader title="Đối tượng xem trước" />
          <div className="flex flex-wrap gap-2">
            <ChoiceChip active>Ảnh thật</ChoiceChip>
            <ChoiceChip>Búp bê</ChoiceChip>
          </div>
        </StudioCard>

        <StudioCard>
          <SectionHeader
            title="Tùy chọn bối cảnh doll"
            subtitle="Chỉ dùng khi bạn đang bật chế độ xem doll."
          />
          <div className="flex flex-wrap gap-2">
            {scenes.map((scene) => (
              <ChoiceChip key={scene}>{scene}</ChoiceChip>
            ))}
          </div>
        </StudioCard>

        <StudioCard>
          <SectionHeader title="Hành động" />
          <div className="flex flex-wrap gap-3">
            <CtaLink href="/studio/refine">Tinh chỉnh</CtaLink>
            <CtaLink href="/studio/entry" variant="secondary">
              Lưu look
            </CtaLink>
          </div>
        </StudioCard>
      </div>
    </div>
  );
}
