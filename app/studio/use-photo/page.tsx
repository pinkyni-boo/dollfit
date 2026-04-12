import { ImagePlus, RefreshCcw, Scissors, ZoomIn } from "lucide-react";

import { CtaLink, SectionHeader, StudioCard } from "@/components/studio/primitives";

const tools = [
  { label: "Cắt", icon: Scissors },
  { label: "Phóng to", icon: ZoomIn },
  { label: "Đặt lại", icon: RefreshCcw },
];

export default function UsePhotoPage() {
  return (
    <div className="grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
      <StudioCard>
        <SectionHeader
          title="Dùng ảnh của bạn"
          subtitle="Tải ảnh thật để thử outfit trực tiếp trên tỷ lệ cơ thể của bạn."
        />

        <div className="rounded-3xl border-2 border-dashed border-[rgba(236,192,209,0.75)] bg-[#FFF7FA] p-6 text-center">
          <ImagePlus className="mx-auto size-8 text-[#ba6f8c]" />
          <p className="mt-3 text-sm font-semibold text-[#5B4B52]">Kéo thả ảnh vào đây</p>
          <p className="mt-1 text-sm text-[#7b6671]">Hoặc chọn ảnh từ thiết bị của bạn</p>
          <div className="mt-4">
            <CtaLink href="/studio/photo-instant">Chọn ảnh</CtaLink>
          </div>
        </div>

        <div className="mt-4 rounded-3xl border border-[rgba(236,192,209,0.75)] bg-white p-4">
          <p className="text-xs font-semibold uppercase tracking-wide text-[#9c6f81]">
            Xem trước sau khi tải ảnh
          </p>
          <div className="mt-3 h-64 rounded-2xl bg-[linear-gradient(180deg,#FFFDFE,#FFEAF2)]" />
        </div>
      </StudioCard>

      <div className="space-y-6">
        <StudioCard>
          <SectionHeader
            title="Chế độ ưu tiên ảnh thật"
            subtitle="Không cần tạo doll trước. Bạn có thể tạo outfit từ ảnh thật ngay."
          />
          <span className="inline-flex rounded-full bg-[#FFDDEA] px-3 py-1 text-xs font-semibold text-[#5B4B52]">
            Ưu tiên ảnh thật / Không cần doll
          </span>
        </StudioCard>

        <StudioCard>
          <SectionHeader title="Công cụ nhanh" />
          <div className="space-y-3">
            {tools.map((tool) => (
              <button
                key={tool.label}
                type="button"
                className="flex w-full items-center gap-3 rounded-2xl border border-[rgba(236,192,209,0.75)] bg-white px-4 py-3 text-sm text-[#5B4B52] transition-colors hover:bg-[#FFF7FA]"
              >
                <tool.icon className="size-4 text-[#ba6f8c]" />
                {tool.label}
              </button>
            ))}
          </div>
          <p className="mt-4 text-sm leading-6 text-[#7b6671]">
            Ảnh khuôn mặt không bị sao chép. Ảnh chỉ dùng để render xem trước outfit.
          </p>
        </StudioCard>

        <StudioCard>
          <div className="flex flex-wrap gap-3">
            <CtaLink href="/studio/photo-instant" className="flex-1 justify-center">
              Tạo outfit ngay
            </CtaLink>
            <CtaLink href="/studio/create-doll" variant="secondary" className="flex-1 justify-center">
              Chuyển sang tạo doll
            </CtaLink>
          </div>
        </StudioCard>
      </div>
    </div>
  );
}
