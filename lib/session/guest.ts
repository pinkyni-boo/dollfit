import { cookies } from "next/headers";

export const GUEST_COOKIE_NAME = "dollfit_guest_id";

export function createGuestId() {
  return `guest_${crypto.randomUUID()}`;
}

export async function getOrCreateGuestId() {
  const cookieStore = await cookies();
  const existing = cookieStore.get(GUEST_COOKIE_NAME)?.value;

  if (existing) {
    return existing;
  }

  const guestId = createGuestId();
  cookieStore.set(GUEST_COOKIE_NAME, guestId, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    maxAge: 60 * 60 * 24 * 30,
    path: "/",
  });

  return guestId;
}
