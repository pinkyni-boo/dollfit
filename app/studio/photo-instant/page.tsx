import { CtaLink, ChoiceChip, SectionHeader, StudioCard } from "@/components/studio/primitives";

const vibes = [
  "Hồng nhẹ",
  "Quyến rũ buổi tối",
  "Tối giản sạch",
  "Cool girl",
  "Thử nghiệm",
];
const occasions = ["Đi cà phê", "Hẹn hò tối", "Dự tiệc", "Công sở thời trang"];

export default function PhotoInstantPage() {
  return (
    <div className="grid gap-6 lg:grid-cols-[1fr_1fr]">
      <StudioCard>
        <SectionHeader
          title="Tạo outfit từ ảnh của bạn"
          subtitle="Không cần doll. Đây là đường ngắn nhất để tới kết quả wow đầu tiên."
        />

        <div className="rounded-3xl border border-[rgba(236,192,209,0.75)] bg-[linear-gradient(180deg,#FFFDFE,#FFEAF2)] p-4">
          <div className="h-[460px] rounded-2xl border border-white bg-white/70" />
        </div>

        <p className="mt-4 text-sm leading-6 text-[#7b6671]">
          Nếu xem trước bằng ảnh thật có chất lượng thấp, hệ thống sẽ tự chuyển sang xem bằng doll mà không làm gãy trải nghiệm.
        </p>
      </StudioCard>

      <div className="space-y-6">
        <StudioCard>
          <SectionHeader title="Vibe hiện tại" subtitle="Chọn nhanh 1 vibe để AI bám đúng mood." />
          <div className="flex flex-wrap gap-2">
            {vibes.map((vibe) => (
              <ChoiceChip key={vibe} active={vibe === "Quyến rũ buổi tối"}>
                {vibe}
              </ChoiceChip>
            ))}
          </div>
        </StudioCard>

        <StudioCard>
          <SectionHeader title="Prompt nhanh" />
          <label className="text-sm font-medium text-[#6f5a65]" htmlFor="instant-prompt">
            Mô tả outfit bạn muốn
          </label>
          <textarea
            id="instant-prompt"
            rows={4}
            defaultValue="Mình muốn sexy sang, tôn da, lên ảnh đêm đẹp nhưng không quá phô."
            className="mt-2 w-full rounded-2xl border border-[rgba(236,192,209,0.75)] bg-white p-3 text-sm text-[#5B4B52] outline-none focus:ring-2 focus:ring-[rgba(223,127,163,0.45)]"
          />

          <p className="mt-4 text-sm font-medium text-[#6f5a65]">Hoàn cảnh</p>
          <div className="mt-2 flex flex-wrap gap-2">
            {occasions.map((occasion) => (
              <ChoiceChip key={occasion} active={occasion === "Hẹn hò tối"}>
                {occasion}
              </ChoiceChip>
            ))}
          </div>

          <div className="mt-4 space-y-2">
            <div className="flex items-center justify-between text-sm text-[#6f5a65]">
              <span>Độ nổi bật</span>
              <span>Vừa phải</span>
            </div>
            <input type="range" min={1} max={5} defaultValue={3} className="w-full accent-[#F7BFD2]" />
          </div>
        </StudioCard>

        <StudioCard>
          <div className="flex flex-wrap gap-3">
            <CtaLink href="/studio/generate" className="flex-1 justify-center">
              Tạo ngay
            </CtaLink>
            <CtaLink href="/studio/chat" variant="secondary" className="flex-1 justify-center">
              Mở chat đầy đủ
            </CtaLink>
          </div>
        </StudioCard>
      </div>
    </div>
  );
}
