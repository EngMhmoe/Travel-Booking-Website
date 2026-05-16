import { useState } from "react";

//import useBooking
import useBooking from "./useBooking";

export default function DateBox() {
  const { data, update } = useBooking();

  const [open, setOpen] = useState(false);

  return (
    <div className="space-y-5 font-semibold">
      {/* DISPLAY */}
      <div
        onClick={() => setOpen(!open)}
        className="flex flex-col gap-1 border border-(--primary-color) rounded-2xl p-4 cursor-pointer"
      >
        <p className="text-md">Journey Date</p>
        <h4 className="text-(--primary-color2)">{data.checkIn}</h4>
      </div>

      {/* ////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////// */}
      {/* ////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////// */}
      {/* ////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////// */}

      <div
        onClick={() => setOpen(!open)}
        className="flex flex-col gap-1 border border-(--primary-color) rounded-2xl p-4 cursor-pointer"
      >
        <p className="text-md">Return Date</p>
        <h4 className="text-(--primary-color2)">{data.checkOut}</h4>
      </div>

      {/* ////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////// */}
      {/* ////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////// */}
      {/* ////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////// */}

      {/* CALENDAR */}
      {open && (
        <div className="flex flex-col gap-5 border border-(--primary-color) rounded-2xl p-4 cursor-pointer">
          <input
            type="date"
            value={data.checkIn}
            onChange={(e) => update({ checkIn: e.target.value })}
            className="border border-(--primary-color) p-2.5 w-full rounded-xl cursor-pointer"
          />

          <input
            type="date"
            value={data.checkOut}
            onChange={(e) => update({ checkOut: e.target.value })}
            className="border border-(--primary-color) p-2.5 w-full rounded-xl cursor-pointer"
          />
        </div>
      )}
    </div>
  );
}
