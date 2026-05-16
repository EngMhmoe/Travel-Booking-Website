import { useState } from "react";

//import useBooking
import useBooking from "./useBooking";

export default function GuestsBox() {
  const { data, update } = useBooking();
  const [open, setOpen] = useState(false);

  const Counter = (label, key) => (
    <div className="flex justify-between items-center">
      <span className="text-lg">{label}</span>

      <div className="flex gap-3.5">
        <button
          className="btn bg-(--primary-pera) hover:bg-(--primary-color2) duration-1000 font-bold rounded-md w-9 h-fit text-white  text-2xl cursor-pointer"
          onClick={() => update({ [key]: Math.max(1, data[key] - 1) })}
        >
          -
        </button>
        <span className="text-(--primary-color) font-bold text-xl">
          {data[key]}
        </span>
        <button
          className="btn bg-(--primary-pera) hover:bg-green-600 duration-1000 font-bold rounded-md w-9 h-fit text-white  text-2xl cursor-pointer"
          onClick={() => update({ [key]: data[key] + 1 })}
        >
          +
        </button>
      </div>
    </div>
  );

  return (
    <div className="relative font-semibold">
      <div
        onClick={() => setOpen(!open)}
        className="flex flex-col gap-1 border border-(--primary-color) rounded-2xl p-4 cursor-pointer"
      >
        <p className="text-md">Rooms, Guests</p>
        <h4 className="text-(--primary-color2)">
          {data.rooms} Rooms, {data.guests} Guests
        </h4>
      </div>

      {/* ////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////// */}
      {/* ////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////// */}
      {/* ////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////// */}

      {open && (
        <div className="absolute w-full bg-white shadow-lg rounded-xl p-4 mt-2 space-y-5 z-10">
          {Counter("Rooms", "rooms")}
          {Counter("Guests", "guests")}
        </div>
      )}
    </div>
  );
}
