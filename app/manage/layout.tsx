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

  return <HotelSwitcher hotels={hotels} activeId={active.hotel_id} />;
}

export default function ManageLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <Suspense fallback={null}>
        <Switcher />
      </Suspense>
      {children}
    </>
  );
}
