import { CtaLink, SectionHeader, StudioCard } from "@/components/studio/primitives";

const vibeCards = [
  "Hồng dịu",
  "Quyến rũ buổi tối",
  "Tối giản sạch",
  "Cool girl",
  "Thử màu mới",
];

export default function VibePage() {
  return (
    <div className="space-y-6">
      <StudioCard>
        <SectionHeader
          title="Hôm nay bạn muốn vibe gì?"
          subtitle="Vibe hiện tại thay đổi theo phiên, còn nhận diện nền vẫn giữ ổn định."
        />

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {vibeCards.map((vibe) => (
            <button
              key={vibe}
              type="button"
              className="group rounded-3xl border border-[rgba(236,192,209,0.75)] bg-white p-4 text-left transition-all hover:-translate-y-1 hover:shadow-[0_20px_45px_-28px_rgba(108,68,85,0.35)]"
            >
              <div className="h-24 rounded-2xl bg-[linear-gradient(135deg,#FFDDEA,#FFF7FA)]" />
              <p className="mt-3 text-sm font-semibold text-[#5B4B52]">{vibe}</p>
            </button>
          ))}
        </div>

        <div className="mt-4 rounded-2xl border border-[rgba(236,192,209,0.75)] bg-[#FFF7FA] p-4">
          <label htmlFor="vibe-note" className="text-sm font-medium text-[#6f5a65]">
            Mô tả vibe theo ý bạn
          </label>
          <textarea
            id="vibe-note"
            rows={3}
            defaultValue="Mình muốn quyến rũ sang nhưng vẫn tinh tế, lên ảnh đêm sáng da."
            className="mt-2 w-full rounded-2xl border border-[rgba(236,192,209,0.75)] bg-white p-3 text-sm text-[#5B4B52] outline-none focus:ring-2 focus:ring-[rgba(223,127,163,0.45)]"
          />
        </div>

        <div className="mt-5 flex flex-wrap gap-3">
          <CtaLink href="/studio/style-direction">Chốt style direction</CtaLink>
          <CtaLink href="/studio/chat" variant="secondary">
            Vào chat stylist AI
          </CtaLink>
        </div>
      </StudioCard>
    </div>
  );
}
