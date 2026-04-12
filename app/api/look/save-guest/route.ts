import { NextResponse } from "next/server";

import { saveLookRequestSchema } from "@/lib/validators";

export async function POST(request: Request) {
  const json = await request.json();
  const payload = saveLookRequestSchema.parse(json);

  return NextResponse.json({
    saved: true,
    look: {
      id: `look_${crypto.randomUUID()}`,
      savedAt: new Date().toISOString(),
      outfit: payload.outfit,
      vibe: payload.vibe,
      preview: payload.preview,
    },
  });
}
