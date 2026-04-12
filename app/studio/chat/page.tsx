import { CtaLink, ChoiceChip, SectionHeader, StudioCard } from "@/components/studio/primitives";

const suggestedPrompts = [
  "Mình muốn quyến rũ nhưng đừng quá lố",
  "Mình thích hồng nhưng không quá bánh bèo",
  "Mình muốn thử màu mới mà vẫn tôn da",
];

const chatMessages = [
  {
    role: "assistant",
    content:
      "Mình là AI stylist của bạn. Bạn đi đâu và cần outfit cho chụp ảnh hay đi thật?",
  },
  {
    role: "user",
    content:
      "Mình đi hẹn hò tối, muốn sexy sang, tôn da nhưng không quá phô.",
  },
  {
    role: "assistant",
    content:
      "Đã rõ. Mình sẽ ưu tiên form ôm vừa, bảng màu berry/champagne và makeup glow nhẹ để lên ảnh đẹp.",
  },
];

const identitySummary = [
  "Phong cách nền: gợi cảm tinh tế",
  "Màu hay chọn: hồng pastel, kem sáng",
  "Màu hay tránh: vàng neon",
  "Mức thử nghiệm: vừa phải",
  "Mức makeup thoải mái: vừa phải",
];

export default function ChatPage() {
  return (
    <div className="grid gap-6 lg:grid-cols-[1.25fr_0.75fr]">
      <StudioCard>
        <SectionHeader
          title="Chat với AI Stylist"
          subtitle="Màn cốt lõi: AI làm rõ ngữ cảnh trước khi đề xuất outfit."
        />

        <div className="space-y-3">
          {chatMessages.map((message, index) => (
            <div
              key={`${message.role}-${index}`}
              className={
                message.role === "assistant"
                  ? "mr-10 rounded-2xl border border-[rgba(236,192,209,0.75)] bg-white p-4 text-sm leading-6 text-[#5B4B52]"
                  : "ml-10 rounded-2xl border border-transparent bg-[#FFDDEA] p-4 text-sm leading-6 text-[#5B4B52]"
              }
            >
              {message.content}
            </div>
          ))}
        </div>

        <div className="mt-4 flex flex-wrap gap-2">
          {suggestedPrompts.map((prompt) => (
            <ChoiceChip key={prompt}>{prompt}</ChoiceChip>
          ))}
        </div>

        <div className="mt-4 rounded-2xl border border-[rgba(236,192,209,0.75)] bg-[#FFF7FA] p-4">
          <label htmlFor="chat-box" className="text-sm font-medium text-[#6f5a65]">
            Bạn muốn mặc gì hôm nay?
          </label>
          <textarea
            id="chat-box"
            rows={4}
            defaultValue="Mình muốn outfit sexy sang cho buổi tối, lên ảnh đẹp, không quá lố."
            className="mt-2 w-full rounded-2xl border border-[rgba(236,192,209,0.75)] bg-white p-3 text-sm text-[#5B4B52] outline-none focus:ring-2 focus:ring-[rgba(223,127,163,0.45)]"
          />
        </div>

        <div className="mt-5 flex flex-wrap gap-3">
          <CtaLink href="/studio/generate">Generate outfit</CtaLink>
          <CtaLink href="/studio/style-direction" variant="secondary">
            Xem style direction
          </CtaLink>
        </div>
      </StudioCard>

      <div className="space-y-6">
        <StudioCard>
          <SectionHeader title="Vibe hiện tại" />
          <div className="flex flex-wrap gap-2">
            <ChoiceChip active>Quyến rũ buổi tối</ChoiceChip>
            <ChoiceChip>Hẹn hò</ChoiceChip>
            <ChoiceChip>Ban đêm</ChoiceChip>
          </div>
        </StudioCard>

        <StudioCard>
          <SectionHeader title="Tóm tắt nhận diện nền" />
          <ul className="space-y-2 text-sm text-[#7b6671]">
            {identitySummary.map((item) => (
              <li key={item} className="rounded-xl bg-[#FFF7FA] px-3 py-2">
                {item}
              </li>
            ))}
          </ul>
        </StudioCard>
      </div>
    </div>
  );
}
