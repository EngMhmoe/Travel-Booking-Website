//import React Icons
import { GoCheck } from "react-icons/go";
import { GoX } from "react-icons/go";

const Data = {
  Included: [
    "Airfare",
    "Local Transportation",
    "Accommodation",
    "Tour Guide",
    "Air Conditioned Coach",
  ],

  NotIncluded: [
    "Entrance Fees",
    "Guide Gratuity",
    "Food & Drinks",
    "Digital Guide",
    "Premium Services",
  ],
};

export const Included = () => (
  <div>
    <h3 className="font-semibold text-2xl text-(--primary-color) text-shadow-lg text-shadow-black/10 mb-3">
      Included
    </h3>

    {/* //////////////////////////////////////////////////////////////// */}
    {/* //////////////////////////////////////////////////////////////// */}

    <ul className="space-y-3 text-(--primary-pera)">
      {Data.Included.map((item, index) => (
        <li key={index} className="flex items-center gap-2">
          <GoCheck className="text-green-600 text-xl font-bold" /> {item}
        </li>
      ))}
    </ul>
  </div>
);

{
  /* ////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////// */
}
{
  /* ////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////// */
}
{
  /* ////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////// */
}

export const NotIncluded = () => (
  <div>
    <h3 className="font-semibold text-2xl text-(--primary-color) text-shadow-lg text-shadow-black/10 mb-3">
      Not Included
    </h3>

    {/* //////////////////////////////////////////////////////////////// */}
    {/* //////////////////////////////////////////////////////////////// */}

    <ul className="space-y-3 text-(--primary-pera)">
      {Data.NotIncluded.map((item, index) => (
        <li key={index} className="flex items-center gap-2">
          <GoX className="text-(--primary-color2) text-xl font-bold" /> {item}
        </li>
      ))}
    </ul>
  </div>
);
