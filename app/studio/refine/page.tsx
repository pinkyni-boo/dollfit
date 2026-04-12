import { CtaLink, ChoiceChip, SectionHeader, StudioCard } from "@/components/studio/primitives";

const quickRefineOptions = [
  "Giảm độ sexy",
  "Tăng độ sáng màu",
  "Tối giản hơn",
  "Táo bạo hơn",
];

export default function RefinePage() {
  return (
    <div className="grid gap-6 lg:grid-cols-[1fr_1fr]">
      <StudioCard>
        <SectionHeader
          title="Bản xem trước hiện tại"
          subtitle="Dùng để so sánh trước và sau khi tinh chỉnh."
        />
        <div className="rounded-3xl border border-[rgba(236,192,209,0.75)] bg-[linear-gradient(180deg,#FFFDFE,#FFEAF2)] p-4">
          <div className="h-[460px] rounded-2xl border border-white bg-white/70" />
        </div>
      </StudioCard>

      <div className="space-y-6">
        <StudioCard>
          <SectionHeader
            title="Điều khiển tinh chỉnh"
            subtitle="Mô tả thay đổi hoặc bấm quick actions."
          />

          <label htmlFor="refine-input" className="text-sm font-medium text-[#6f5a65]">
            Bạn muốn đổi gì?
          </label>
          <textarea
            id="refine-input"
            rows={4}
            defaultValue="Giảm độ sexy 20%, tăng độ sáng da và giữ cảm giác sang."
            className="mt-2 w-full rounded-2xl border border-[rgba(236,192,209,0.75)] bg-white p-3 text-sm text-[#5B4B52] outline-none focus:ring-2 focus:ring-[rgba(223,127,163,0.45)]"
          />

          <div className="mt-4 flex flex-wrap gap-2">
            {quickRefineOptions.map((chip) => (
              <ChoiceChip key={chip}>{chip}</ChoiceChip>
            ))}
          </div>
        </StudioCard>

        <StudioCard>
          <SectionHeader title="Lịch sử (3 phiên bản gần nhất)" />
          <div className="grid grid-cols-3 gap-3">
            {[1, 2, 3].map((item) => (
              <div
                key={item}
                className="h-24 rounded-xl border border-[rgba(236,192,209,0.75)] bg-[#FFF7FA]"
              />
            ))}
          </div>
        </StudioCard>

        <StudioCard>
          <div className="flex flex-wrap gap-3">
            <CtaLink href="/studio/preview">Áp dụng tinh chỉnh</CtaLink>
            <CtaLink href="/studio/entry" variant="secondary">
              Lưu phiên bản này
            </CtaLink>
            <CtaLink href="/studio/chat" variant="ghost">
              Quay lại chat
            </CtaLink>
          </div>
        </StudioCard>
      </div>
    </div>
  );
}
