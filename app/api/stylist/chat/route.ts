import { NextResponse } from "next/server";

import { getStylistResponse } from "@/lib/ai/provider";
import { stylistChatRequestSchema } from "@/lib/validators";

export async function POST(request: Request) {
  const json = await request.json();
  const payload = stylistChatRequestSchema.parse(json);

  const result = await getStylistResponse({
    dollProfile: payload.dollProfile,
    baseIdentity: payload.baseIdentity,
    currentVibe: payload.currentVibe,
    message: payload.message,
  });

  return NextResponse.json(result);
}
