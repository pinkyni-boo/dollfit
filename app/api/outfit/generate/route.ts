import { NextResponse } from "next/server";

import { getOutfitResponse } from "@/lib/ai/provider";
import { outfitRequestSchema } from "@/lib/validators";

export async function POST(request: Request) {
  const json = await request.json();
  const payload = outfitRequestSchema.parse(json);

  const result = await getOutfitResponse(payload);

  return NextResponse.json(result);
}
