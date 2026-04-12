import { NextResponse } from "next/server";

import { currentVibeSchema } from "@/lib/validators";

export async function POST(request: Request) {
  const json = await request.json();
  const currentVibe = currentVibeSchema.parse(json);

  return NextResponse.json({
    currentVibe,
    saved: true,
  });
}
