"use client";

import { useTransition } from "react";
import { switchHotel } from "./switch-hotel";

type Props = {
  hotels: { hotel_id: string; hotel_name: string }[];
  activeId: string;
};

export function HotelSwitcher({ hotels, activeId }: Props) {
  const [pending, startTransition] = useTransition();

  return (
    <div className="mb-4 flex flex-wrap items-center gap-2 text-sm">
      <label htmlFor="active-hotel" className="text-muted-foreground">
        Managing hotel
      </label>
      <select
        id="active-hotel"
        value={activeId}
        disabled={pending}
        onChange={(e) => {
          const next = e.target.value;
          startTransition(async () => {
            await switchHotel(next);
          });
        }}
        className="h-9 max-w-full rounded-lg border border-input bg-background px-2 text-sm"
      >
        {hotels.map((h) => (
          <option key={h.hotel_id} value={h.hotel_id}>
            {h.hotel_name}
          </option>
        ))}
      </select>
    </div>
  );
}
