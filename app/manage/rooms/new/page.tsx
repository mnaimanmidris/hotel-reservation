import { Suspense } from "react";
import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { connection } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { getActiveHotel, getManagedHotels } from "@/lib/manager";
import { AddRoomForm } from "../add-room-form";

export const metadata = { title: "Add room" };

async function AddRoom({
  searchParams,
}: {
  searchParams: Promise<{ hotel?: string }>;
}) {
  await connection();

  const supabase = await createClient();
  const { data: auth } = await supabase.auth.getClaims();
  const userId = auth?.claims?.sub;
  if (!userId) {
    redirect("/login");
  }

  const { data: profile } = await supabase
    .from("users")
    .select("role")
    .eq("user_id", userId)
    .maybeSingle();
  if (profile?.role !== "hotel_management") {
    notFound();
  }

  const { hotel: hotelParam } = await searchParams;
  const hotels = await getManagedHotels(supabase, userId);
  const hotel =
    hotels.find((h) => h.hotel_id === hotelParam) ??
    (await getActiveHotel(supabase, userId));
  if (!hotel) {
    return <p>No hotel is linked to your account yet.</p>;
  }

  return (
    <>
      <p className="mb-4 text-sm text-muted-foreground">
        Adding a room to {hotel.hotel_name}
      </p>
      <AddRoomForm hotelId={hotel.hotel_id} />
    </>
  );
}

export default function AddRoomPage({
  searchParams,
}: {
  searchParams: Promise<{ hotel?: string }>;
}) {
  return (
    <main className="mx-auto w-full max-w-5xl p-4 sm:p-8">
      <Link href="/manage/rooms" className="text-sm underline">
        Back to room listings
      </Link>
      <h1 className="my-6 text-2xl font-semibold">Add room</h1>
      <Suspense fallback={<p>Loading...</p>}>
        <AddRoom searchParams={searchParams} />
      </Suspense>
    </main>
  );
}