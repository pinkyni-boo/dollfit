import { CtaLink, ChoiceChip, SectionHeader, StudioCard, UiStatesRow } from "@/components/studio/primitives";

const generatedLooks = [
  {
    title: "Hẹn hò nhung mềm",
    note: "An toàn, dễ mặc ngoài đời",
  },
  {
    title: "Satin ban đêm",
    note: "Nổi bật nhưng vẫn tinh tế",
  },
  {
    title: "Hồng dịu ánh chiều",
    note: "Thử nghiệm nhẹ với tông màu mềm",
  },
];

export default function GeneratePage() {
  return (
    <div className="grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
      <div className="space-y-6">
        <StudioCard>
          <SectionHeader
            title="Tạo outfit của bạn"
            subtitle="Màn wow moment: sinh option nhanh để bạn refine ngay."
          />
          <div className="rounded-3xl border border-[rgba(236,192,209,0.75)] bg-[linear-gradient(180deg,#FFFDFE,#FFEAF2)] p-4">
            <div className="h-[420px] rounded-2xl border border-white bg-white/70" />
          </div>
        </StudioCard>

        <div className="grid gap-4 md:grid-cols-3">
          {generatedLooks.map((look, index) => (
            <StudioCard key={look.title} className={index === 0 ? "bg-[#FFF7FA]" : ""}>
              <p className="text-sm font-semibold text-[#5B4B52]">{look.title}</p>
              <p className="mt-2 text-sm leading-6 text-[#7b6671]">{look.note}</p>
              <div className="mt-3">
                <CtaLink href="/studio/preview" variant={index === 0 ? "primary" : "secondary"}>
                  Dùng look này
                </CtaLink>
              </div>
            </StudioCard>
          ))}
        </div>
      </div>

      <div className="space-y-6">
        <StudioCard>
          <SectionHeader title="Điều khiển" />
          <p className="text-sm font-medium text-[#6f5a65]">Đổi màu chính</p>
          <div className="mt-2 flex flex-wrap gap-2">
            <ChoiceChip active>Hồng berry</ChoiceChip>
            <ChoiceChip>Champagne</ChoiceChip>
            <ChoiceChip>Vàng nude</ChoiceChip>
            <ChoiceChip>Hồng pastel</ChoiceChip>
          </div>

          <label className="mt-4 block text-sm font-medium text-[#6f5a65]" htmlFor="refine-generate">
            Tinh chỉnh prompt
          </label>
          <textarea
            id="refine-generate"
            rows={4}
            defaultValue="Giảm độ hở vai, tăng cảm giác sang và tinh tế."
            className="mt-2 w-full rounded-2xl border border-[rgba(236,192,209,0.75)] bg-white p-3 text-sm text-[#5B4B52] outline-none focus:ring-2 focus:ring-[rgba(223,127,163,0.45)]"
          />

          <div className="mt-4 flex flex-wrap gap-3">
            <CtaLink href="/studio/generate" variant="secondary">
              Tạo lại
            </CtaLink>
            <CtaLink href="/studio/preview">Dùng look này</CtaLink>
          </div>
        </StudioCard>

        <StudioCard>
          <SectionHeader
            title="Trạng thái UI"
            subtitle="Khóa sẵn hành vi loading/empty/error trước khi nối model thật."
          />
          <UiStatesRow className="md:grid-cols-1" />
        </StudioCard>
      </div>
    </div>
  );
}
