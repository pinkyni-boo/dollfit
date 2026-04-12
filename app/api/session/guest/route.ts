import { NextResponse } from "next/server";

import { getOrCreateGuestId } from "@/lib/session/guest";

export async function POST() {
  const guestId = await getOrCreateGuestId();

  return NextResponse.json({
    guestId,
    mode: "guest",
    memoryScope: "same-device",
  });
}
