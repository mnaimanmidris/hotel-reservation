import { Suspense } from "react";
import { createClient } from "@/lib/supabase/server";
import { getActiveHotel, getManagedHotels } from "@/lib/manager";
import { HotelSwitcher } from "./hotel-switcher";

async function Switcher() {
  const supabase = await createClient();
  const { data: auth } = await supabase.auth.getClaims();
  const userId = auth?.claims?.sub;
  if (!userId) {
    return null;
  }

  const hotels = await getManagedHotels(supabase, userId);
  if (hotels.length < 2) {
    return null;
  }
  const active = await getActiveHotel(supabase, userId);
  if (!active) {
    return null;
  }

  return (
    <div className="mb-4">
      <HotelSwitcher hotels={hotels} activeId={active.hotel_id} />
    </div>
  );
}

// Placed at the top of a management page, inside the page's own column
export function HotelSwitcherSlot() {
  return (
    <Suspense fallback={null}>
      <Switcher />
    </Suspense>
  );
}
