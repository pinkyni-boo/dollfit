import { NextResponse } from "next/server";

import { baseIdentitySchema } from "@/lib/validators";

export async function POST(request: Request) {
  const json = await request.json();
  const baseIdentity = baseIdentitySchema.parse(json);

  return NextResponse.json({
    baseIdentity,
    saved: true,
  });
}
