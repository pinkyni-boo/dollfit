import type {
  BaseIdentity,
  CurrentVibe,
  DollProfile,
  OutfitOption,
  StyleDirection,
} from "@/lib/types/studio";

type PromptPayload = {
  dollProfile: DollProfile;
  baseIdentity: BaseIdentity;
  currentVibe: CurrentVibe;
  message?: string;
  styleDirection?: StyleDirection;
  outfit?: OutfitOption;
};

type PreviewPromptPayload = {
  currentVibe: CurrentVibe;
  outfit?: OutfitOption;
  previewTarget: string;
};

export function buildStylistPrompt(payload: PromptPayload) {
  return `
Bạn là AI stylist cho DollFit.
Hãy trả về JSON hợp lệ, không có markdown, không có giải thích ngoài JSON.
Mục tiêu:
- hiểu user muốn gì
- giữ đúng gu nữ tính, premium, không quá generic
- outfit phải hợp vibe, hợp màu da, hợp body
- doll chỉ lấy cảm hứng từ vibe và aura, không mô phỏng chính xác khuôn mặt thật

Ngữ cảnh:
${JSON.stringify(payload, null, 2)}

JSON cần có:
{
  "assistantMessage": "string",
  "styleDirection": {
    "title": "string",
    "summary": "string",
    "palette": ["string"],
    "silhouettes": ["string"],
    "beautyNotes": ["string"],
    "stylingFocus": ["string"]
  }
}
`.trim();
}

export function buildOutfitPrompt(payload: PromptPayload) {
  return `
Bạn là AI stylist cho DollFit.
Hãy trả về JSON hợp lệ, không có markdown.
Tạo 3 outfit option theo style direction bên dưới.
Mỗi outfit phải rõ món đồ, màu, vibe và notes để preview trên ảnh hoặc doll.

Ngữ cảnh:
${JSON.stringify(payload, null, 2)}

JSON cần có:
{
  "assistantMessage": "string",
  "outfits": [
    {
      "id": "string",
      "title": "string",
      "description": "string",
      "pieces": ["string"],
      "palette": ["string"],
      "stylingNotes": "string",
      "previewMode": "photo"
    }
  ]
}
`.trim();
}

export function buildPreviewPrompt(payload: PreviewPromptPayload) {
  const styleNotes = payload.outfit
    ? `${payload.outfit.title}. ${payload.outfit.description}. ${payload.outfit.stylingNotes}`
    : "";

  return `
Tạo một fashion preview mềm mại, premium, tông sakura pastel.
Giữ đúng vibe outfit và body proportion.
Nếu có ảnh tham chiếu người thật thì chỉ lấy tỷ lệ cơ thể và aura, không copy chính xác gương mặt.
Mục tiêu previewTarget: ${payload.previewTarget}.
Style notes: ${styleNotes}
Palette: ${payload.outfit?.palette.join(", ")}
`.trim();
}
