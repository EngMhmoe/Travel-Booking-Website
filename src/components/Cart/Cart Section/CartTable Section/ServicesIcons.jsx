//import React Icons
import { FaBroom, FaCar, FaUtensils, FaShuttleVan } from "react-icons/fa";

export default function ServicesIcons({ services }) {
  return (
    <div className="flex gap-3 mt-2 flex-wrap">
      {services.includes("cleaning") && (
        <div className="flex items-center gap-1 text-xs bg-red-200 border text-(--primary-color2) hover:bg-(--primary-color2) hover:text-white duration-1000  px-2 py-1 font-semibold rounded-full">
          <FaBroom /> Cleaning
        </div>
      )}

      {/* //////////////////////////////////////////////////// */}
      {/* //////////////////////////////////////////////////// */}

      {services.includes("pickup") && (
        <div className="flex items-center gap-1 text-xs bg-red-200 border text-(--primary-color2) hover:bg-(--primary-color2) hover:text-white duration-1000  px-2 py-1 font-semibold rounded-full">
          <FaShuttleVan /> Airport Pickup
        </div>
      )}

      {/* //////////////////////////////////////////////////// */}
      {/* //////////////////////////////////////////////////// */}

      {services.includes("breakfast") && (
        <div className="flex items-center gap-1 text-xs bg-red-200 border text-(--primary-color2) hover:bg-(--primary-color2) hover:text-white duration-1000  px-2 py-1 font-semibold rounded-full">
          <FaUtensils /> Breakfast
        </div>
      )}

      {/* //////////////////////////////////////////////////// */}
      {/* //////////////////////////////////////////////////// */}

      {services.includes("parking") && (
        <div className="flex items-center gap-1 text-xs bg-red-200 border text-(--primary-color2) hover:bg-(--primary-color2) hover:text-white duration-1000  px-2 py-1 font-semibold rounded-full">
          <FaCar /> Parking
        </div>
      )}
    </div>
  );
}
