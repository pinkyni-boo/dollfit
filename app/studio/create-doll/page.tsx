import { CtaLink, ChoiceChip, SectionHeader, StudioCard } from "@/components/studio/primitives";

const bodyTypes = ["Mảnh", "Cân đối", "Đầy đặn"];
const styleVibes = ["Nữ tính", "Gợi cảm", "Tối giản", "Đời thường"];
const skinTones = ["#F9DFD1", "#EFC8B0", "#DCA688", "#BA7C60", "#8E5641"];
const hairColors = ["Đen", "Nâu lạnh", "Nâu chocolate", "Nâu khói", "Đỏ cherry"];

export default function CreateDollPage() {
  return (
    <div className="grid gap-6 lg:grid-cols-[1fr_1.1fr]">
      <StudioCard className="relative min-h-[520px] overflow-hidden">
        <SectionHeader
          title="Xem trước doll trực tiếp"
          subtitle="Doll nhanh hoặc doll lấy cảm hứng từ ảnh: giống vibe, không sao chép khuôn mặt thật."
        />

        <div className="absolute inset-6 rounded-3xl border border-white bg-[linear-gradient(180deg,rgba(255,255,255,0.95),rgba(255,231,239,0.9))]">
          <div className="absolute left-4 top-4 rounded-full bg-white/90 px-3 py-1 text-xs text-[#7b6671]">
            Chế độ doll nhanh
          </div>
          <div className="grid h-full place-items-center">
            <div className="relative">
              <div className="h-64 w-64 rounded-full bg-[radial-gradient(circle,rgba(255,255,255,0.95),rgba(255,224,234,0.4),transparent_72%)]" />
              <div className="absolute left-1/2 top-1/2 flex -translate-x-1/2 -translate-y-1/2 flex-col items-center">
                <div className="h-20 w-20 rounded-full bg-[linear-gradient(180deg,#F3D4C3,#E0B399)]" />
                <div className="mt-[-8px] h-48 w-32 rounded-[56px] bg-[linear-gradient(180deg,#F2C7B1,#E6AF95)]" />
                <div className="absolute top-20 h-20 w-28 rounded-[32px] bg-[linear-gradient(180deg,#F7BFD2,#EF98B7)]" />
                <div className="absolute top-40 h-24 w-24 rounded-[28px] bg-[linear-gradient(180deg,#FFE7B6,#FFC890)]" />
              </div>
            </div>
          </div>
        </div>
      </StudioCard>

      <div className="space-y-6">
        <StudioCard>
          <SectionHeader
            title="Cơ thể"
            subtitle="Dùng slider để ra form gần đúng trước, bạn có thể tinh chỉnh tiếp sau."
          />
          <div className="space-y-4">
            <div className="space-y-2">
              <div className="flex items-center justify-between text-sm text-[#6f5a65]">
                <span>Chiều cao</span>
                <span>162 cm</span>
              </div>
              <input type="range" min={140} max={185} defaultValue={162} className="w-full accent-[#F7BFD2]" />
            </div>

            <div className="space-y-2">
              <div className="flex items-center justify-between text-sm text-[#6f5a65]">
                <span>Cân nặng</span>
                <span>49 kg</span>
              </div>
              <input type="range" min={35} max={85} defaultValue={49} className="w-full accent-[#F7BFD2]" />
            </div>

            <div className="flex flex-wrap gap-2">
              {bodyTypes.map((type) => (
                <ChoiceChip key={type} active={type === "Cân đối"}>
                  {type}
                </ChoiceChip>
              ))}
            </div>
          </div>
        </StudioCard>

        <StudioCard>
          <SectionHeader title="Tông da và tóc" />
          <div className="space-y-4">
            <div>
              <p className="mb-2 text-sm font-medium text-[#6f5a65]">Tông da</p>
              <div className="flex flex-wrap gap-2">
                {skinTones.map((tone, index) => (
                  <button
                    key={tone}
                    type="button"
                    className="h-8 w-8 rounded-full border border-white shadow"
                    style={{
                      backgroundColor: tone,
                      outline: index === 1 ? "2px solid #df9db8" : "none",
                    }}
                    aria-label={`Tông da ${index + 1}`}
                  />
                ))}
              </div>
            </div>

            <div>
              <p className="mb-2 text-sm font-medium text-[#6f5a65]">Màu tóc</p>
              <div className="flex flex-wrap gap-2">
                {hairColors.map((color) => (
                  <ChoiceChip key={color} active={color === "Nâu lạnh"}>
                    {color}
                  </ChoiceChip>
                ))}
              </div>
            </div>
          </div>
        </StudioCard>

        <StudioCard>
          <SectionHeader title="Vibe đại diện" />
          <div className="flex flex-wrap gap-2">
            {styleVibes.map((vibe) => (
              <ChoiceChip key={vibe} active={vibe === "Nữ tính"}>
                {vibe}
              </ChoiceChip>
            ))}
          </div>
        </StudioCard>

        <StudioCard>
          <div className="flex flex-wrap gap-3">
            <CtaLink href="/studio/base-identity">Tiếp tục</CtaLink>
            <CtaLink href="/studio/photo-instant" variant="secondary">
              Bỏ qua doll, dùng ảnh thật
            </CtaLink>
          </div>
        </StudioCard>
      </div>
    </div>
  );
}
