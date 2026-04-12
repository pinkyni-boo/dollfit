import { NextResponse } from "next/server";

import { getPreviewResponse } from "@/lib/ai/provider";
import { previewRequestSchema } from "@/lib/validators";

export async function POST(request: Request) {
  const json = await request.json();
  const payload = previewRequestSchema.parse(json);

  const preview = await getPreviewResponse({
    outfit: payload.outfit,
    currentVibe: payload.currentVibe,
    previewTarget: payload.previewTarget,
    referenceImage: payload.referenceImage,
  });

  return NextResponse.json(preview);
}
