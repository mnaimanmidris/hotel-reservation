import "server-only";
import { cookies } from "next/headers";
import { createClient } from "@/lib/supabase/server";

export const ACTIVE_HOTEL_COOKIE = "active_hotel";

type ServerClient = Awaited<ReturnType<typeof createClient>>;

export type ManagedHotel = { hotel_id: string; hotel_name: string };

// All hotels linked to this management account, in name order
export async function getManagedHotels(
  supabase: ServerClient,
  userId: string
): Promise<ManagedHotel[]> {
  const { data } = await supabase
    .from("hotels")
    .select("hotel_id, hotel_name")
    .eq("user_id", userId)
    .order("hotel_name");
  return (data ?? []) as ManagedHotel[];
}

// The hotel the manager is working on: the one chosen in the selector,
// or the first linked hotel when none is chosen yet
export async function getActiveHotel(
  supabase: ServerClient,
  userId: string
): Promise<ManagedHotel | null> {
  const hotels = await getManagedHotels(supabase, userId);
  if (hotels.length === 0) {
    return null;
  }
  const chosen = (await cookies()).get(ACTIVE_HOTEL_COOKIE)?.value;
  return hotels.find((h) => h.hotel_id === chosen) ?? hotels[0];
}

export async function getManagerContext() {
  const supabase = await createClient();
  const { data: auth } = await supabase.auth.getClaims();
  const userId = auth?.claims?.sub;
  if (!userId) {
    return null;
  }

  const { data: profile } = await supabase
    .from("users")
    .select("role")
    .eq("user_id", userId)
    .maybeSingle();
  if (profile?.role !== "hotel_management") {
    return null;
  }

  const hotel = await getActiveHotel(supabase, userId);
  if (!hotel) {
    return null;
  }

  return {
    userId,
    hotelId: hotel.hotel_id,
    hotelName: hotel.hotel_name,
  };
}
