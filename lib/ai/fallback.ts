import type {
  BaseIdentity,
  CurrentVibe,
  DollProfile,
  OutfitOption,
  OutfitResponse,
  PreviewRender,
  PreviewTarget,
  StyleDirection,
  StylistResponse,
} from "@/lib/types/studio";

const paletteMap: Record<string, string[]> = {
  "Cute nhẹ": ["Sakura pink", "Milk cream", "Rose beige"],
  "Sexy sang": ["Cherry wine", "Dusty rose", "Champagne"],
  "Cool girl": ["Blush grey", "Soft mocha", "Muted berry"],
  "Thử màu mới": ["Coral pink", "Matcha cream", "Butter yellow"],
  "Soft pink": ["Petal pink", "Mauve milk", "Pearl white"],
  "Date night": ["Berry pink", "Rose taupe", "Silk nude"],
};

function pickPalette(vibe: string, favoriteColors: string[]) {
  const palette = paletteMap[vibe] ?? ["Sakura pink", "Cream", "Taupe rose"];
  return [...favoriteColors.slice(0, 2), ...palette].slice(0, 4);
}

function buildSummary(
  baseIdentity: BaseIdentity,
  currentVibe: CurrentVibe,
  dollProfile: DollProfile,
) {
  return `Đi theo hướng ${currentVibe.vibe.toLowerCase()} nhưng vẫn giữ chất ${baseIdentity.signatureStyle.toLowerCase()}, ưu tiên form tôn tỷ lệ ${dollProfile.bodyType.toLowerCase()} và bảng màu ${currentVibe.colorGoal.toLowerCase()}.`;
}

export function generateFallbackStylistResponse(input: {
  dollProfile: DollProfile;
  baseIdentity: BaseIdentity;
  currentVibe: CurrentVibe;
  message: string;
}): StylistResponse {
  const palette = pickPalette(
    input.currentVibe.vibe,
    input.baseIdentity.favoriteColors,
  );

  const direction: StyleDirection = {
    title: `${input.currentVibe.vibe} cho ${input.currentVibe.occasion}`,
    summary: buildSummary(
      input.baseIdentity,
      input.currentVibe,
      input.dollProfile,
    ),
    palette,
    silhouettes: [
      "Dáng ôm vừa phần trên",
      "Nhấn eo mềm",
      "Chân váy hoặc quần cạp cao để kéo tỷ lệ",
    ],
    beautyNotes: [
      `${input.baseIdentity.makeupComfort} với má hồng lạnh nhẹ`,
      `Tóc ${input.dollProfile.hairStyle.toLowerCase()} phối ${input.dollProfile.hairColor.toLowerCase()}`,
      "Highlight da bóng nhẹ để ảnh lên mềm và sang",
    ],
    stylingFocus: [
      `Giữ màu chủ đạo ${palette[0]}`,
      "Có một điểm nhấn sexy tinh tế, không phô",
      "Ưu tiên look chụp story đẹp trước camera điện thoại",
    ],
  };

  return {
    assistantMessage: `Mình hiểu bạn đang muốn ${input.message.toLowerCase()}. Hướng mình chốt là ${direction.summary}`,
    styleDirection: direction,
  };
}

export function generateFallbackOutfits(input: {
  dollProfile: DollProfile;
  baseIdentity: BaseIdentity;
  currentVibe: CurrentVibe;
  styleDirection: StyleDirection;
  prompt?: string;
  previewSourcePreference: PreviewTarget;
}): OutfitResponse {
  const palette = input.styleDirection.palette;
  const basePieces = input.currentVibe.vibe === "Sexy sang"
    ? [
        ["Áo corset mềm", "Chân váy midi xẻ nhẹ", "Sandal quai mảnh"],
        ["Slip dress lụa", "Khoác cardigan mỏng", "Khuyên ngọc trai"],
        ["Baby tee ôm", "Quần suông cạp cao", "Heels mũi nhọn"],
      ]
    : [
        ["Cardigan crop", "Chân váy chữ A", "Mary Jane mềm"],
        ["Áo ôm cổ vuông", "Quần ống suông", "Túi mini pastel"],
        ["Blouse voan", "Skort ngắn", "Sneaker kem hồng"],
      ];

  const outfits: OutfitOption[] = basePieces.map((pieces, index) => ({
    id: `outfit_${index + 1}`,
    title: `Look ${index + 1}`,
    description:
      index === 0
        ? "Phiên bản cân bằng giữa nữ tính và lên ảnh story rất nịnh."
        : index === 1
          ? "Phiên bản mềm mại, sang và hợp ánh sáng buổi tối."
          : "Phiên bản trẻ hơn, dễ mặc lại cho nhiều dịp.",
    pieces,
    palette: [palette[index % palette.length], ...palette.slice(0, 2)],
    stylingNotes:
      input.prompt?.trim()
        ? `Refine theo yêu cầu: ${input.prompt}`
        : "Giữ tỷ lệ chân dài hơn, phần trên gọn, nhấn vào làn da và khí chất.",
    previewMode: input.previewSourcePreference,
  }));

  return {
    assistantMessage:
      "Mình đã lên 3 option để bạn so nhanh giữa bản an toàn, bản nổi bật và bản linh hoạt nhất.",
    outfits,
  };
}

export function generateFallbackPreview(input: {
  outfit: OutfitOption;
  currentVibe: CurrentVibe;
  previewTarget: PreviewTarget;
  hasReferenceImage: boolean;
}): PreviewRender {
  return {
    id: `preview_${crypto.randomUUID()}`,
    mode: input.previewTarget,
    title: `${input.outfit.title} preview`,
    summary:
      input.previewTarget === "photo"
        ? "Preview ảnh thật đang ở chế độ concept overlay để bạn kiểm vibe nhanh."
        : "Preview doll đang khóa đúng tỷ lệ mềm và bảng màu outfit.",
    overlays: input.outfit.palette.map((color, index) => ({
      label: index === 0 ? input.currentVibe.vibe : color,
      color:
        index === 0
          ? "#F7BFD2"
          : index === 1
            ? "#FFDDEA"
            : index === 2
              ? "#FFC9DE"
              : "#E8B7C7",
    })),
    fallbackReason:
      input.previewTarget === "photo" && !input.hasReferenceImage
        ? "Chưa có ảnh thật nên hệ thống dùng concept preview trước."
        : "Đang dùng local preview để test nhanh mùa 1.",
  };
}
