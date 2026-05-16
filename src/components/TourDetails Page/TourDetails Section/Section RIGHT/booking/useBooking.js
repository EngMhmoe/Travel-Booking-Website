import { useState, useEffect } from "react";

const KEY = "booking_full";

export default function useBooking() {
  const [data, setData] = useState(() => {
    const saved = localStorage.getItem(KEY);
    return saved
      ? JSON.parse(saved)
      : {
          checkIn: "2026-04-08",
          checkOut: "2026-04-09",
          rooms: 2,
          guests: 2,
        };
        
  });

  useEffect(() => {
    localStorage.setItem(KEY, JSON.stringify(data));
  }, [data]);

  const update = (newData) => {
    setData((prev) => ({ ...prev, ...newData }));
  };

  return { data, update };
}
