//import React Icons
import { FaClock } from "react-icons/fa";
import { MdDateRange } from "react-icons/md";
import { HiUserGroup } from "react-icons/hi2";
import { FaGlobeAmericas } from "react-icons/fa";

export default function StateDetails() {
  const StateDetails = [
    // Duration
    {
      name: "Duration",
      Data: "3 Days , 2 Night",
      icon: <FaClock />,
    },

    //Data
    {
      name: "Data",
      Data: "25 Oct - 31 Oct",
      icon: <MdDateRange />,
    },

    //Group Size
    {
      name: "Group Size",
      Data: 40,
      icon: <HiUserGroup />,
    },

    //Tour Type
    {
      name: "Tour Type",
      Data: "Historical Place",
      icon: <FaGlobeAmericas />,
    },
  ];

  return (
    <section className="flex flex-wrap items-center justify-between gap-y-10 gap-x-5">
      {StateDetails.map((state, index) => (
        <div key={index} className="flex items-center gap-2">
          {/* icon */}
          <h1 className="bg-(--primary-color2) text-white p-2.5 rounded-full rounded-bl-none font-black text-lg">
            {state.icon}
          </h1>

          {/* ////////////////////////////////////////////////////////// */}
          {/* ////////////////////////////////////////////////////////// */}

          {/* Data */}
          <section className="flex flex-col gap-0.5 text-sm text-(--primary-pera) font-semibold">
            <h1 className="text-lg">{state.name}</h1>
            <p className=" opacity-85">{state.Data}</p>
          </section>
        </div>
      ))}
    </section>
  );
}
