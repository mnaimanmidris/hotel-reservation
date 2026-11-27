"use server";

import { cookies } from "next/headers";
import { revalidatePath } from "next/cache";
import { createClient } from "@/lib/supabase/server";
import { ACTIVE_HOTEL_COOKIE, getManagedHotels } from "@/lib/manager";

export async function switchHotel(hotelId: string) {
  const supabase = await createClient();
  const { data: auth } = await supabase.auth.getClaims();
  const userId = auth?.claims?.sub;
  if (!userId) {
    return;
  }

  // Only a hotel linked to this account can be chosen
  const hotels = await getManagedHotels(supabase, userId);
  if (!hotels.some((h) => h.hotel_id === hotelId)) {
    return;
  }

  (await cookies()).set(ACTIVE_HOTEL_COOKIE, hotelId, {
    path: "/",
    httpOnly: true,
    sameSite: "lax",
    maxAge: 60 * 60 * 24 * 30,
  });
  revalidatePath("/manage", "layout");
}
