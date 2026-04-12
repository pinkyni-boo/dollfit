import { NextResponse } from "next/server";

import { dollProfileSchema } from "@/lib/validators";

export async function POST(request: Request) {
  const json = await request.json();
  const dollProfile = dollProfileSchema.parse(json);

  return NextResponse.json({
    dollProfile,
    summary:
      dollProfile.mode === "photo-inspired"
        ? "Photo-inspired doll đã khóa vibe, aura và tỷ lệ cơ thể."
        : "Quick doll đã sẵn sàng để lên style direction.",
  });
}
