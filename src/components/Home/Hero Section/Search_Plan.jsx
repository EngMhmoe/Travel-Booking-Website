//import Components
import DestinationCountriesInput from "../Hero Section/DestinationCountriesInput";
import TourTypeInput from "../Hero Section/TourTypeInput";
import DateRangeCalendarInput from "../Hero Section/DateRangeCalendarInput";
import GuestsInput from "../Hero Section/GuestsInput";

//import Component React Icons
import { FaLocationDot } from "react-icons/fa6";
import { FaPlaneUp } from "react-icons/fa6";
import { FaClock, FaUserPlus } from "react-icons/fa";

//import uuiDv4
import { v4 as uuiDv4 } from "uuid";

export default function Search_Plan() {
  //Data Search_Plan (1)
  const DataHerSection = [
    {
      id: uuiDv4(),
      name: "Destination",
      icon: <FaLocationDot />,
      input: <DestinationCountriesInput />,
      media: 1,
    },

    {
      id: uuiDv4(),
      name: "Tour Type",
      icon: <FaPlaneUp />,
      input: <TourTypeInput />,
      media: 1,
    },

    {
      id: uuiDv4(),
      name: "Check-in",
      icon: <FaClock />,
      input: <DateRangeCalendarInput />,
      media: 1,
    },

    {
      id: uuiDv4(),
      name: "Check-out",
      icon: <FaClock />,
      input: <DateRangeCalendarInput />,
      media: 1,
    },

    {
      id: uuiDv4(),
      name: "Guests",
      icon: <FaUserPlus />,
      input: <GuestsInput />,
      media: 3,
    },
  ];

  /*===========================================================================
  Start Styling Search_Plan
  =============================================================================*/
  const SearchPlan_Styling = {
    Styling1:
      "grid xl:grid-cols-5 lg:grid-cols-3  md:grid-cols-2 grid-cols-1 items-center w-full gap-8",

    ////////////////////////////////////////////////////////////////////////////////////
    ////////////////////////////////////////////////////////////////////////////////////

    Styling2:
      "flex flex-col gap-3 0 shadow-lg shadow-black/20 bg-(--secondary-color) xl:w-60 text-black p-3 rounded-2xl",

    ////////////////////////////////////////////////////////////////////////////////////
    ////////////////////////////////////////////////////////////////////////////////////

    Styling3: "flex items-center gap-2",

    ////////////////////////////////////////////////////////////////////////////////////
    ////////////////////////////////////////////////////////////////////////////////////

    Styling4: "text-(--primary-color)",

    ////////////////////////////////////////////////////////////////////////////////////
    ////////////////////////////////////////////////////////////////////////////////////

    Styling5: "font-bold",

    ////////////////////////////////////////////////////////////////////////////////////
    ////////////////////////////////////////////////////////////////////////////////////

    Styling6:
      "btn btn-error font-bold shadow-2xs shadow-red-500  hover:bg-(--primary-pera) text-white border-0 duration-1500 bg-(--primary-color) xl:absolute h-14 text-2xl rounded-full xl:bottom-44 right-30",
  };

  return (
    <section className={SearchPlan_Styling.Styling1}>
      {DataHerSection.map((data) => {
        return (
          <div key={data.id} className={SearchPlan_Styling.Styling2}>
            <div className={SearchPlan_Styling.Styling3}>
              <span className={SearchPlan_Styling.Styling4}>{data.icon}</span>
              {/* /\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\\//\/\/\/\/\/\ */}
              {/* /\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\\//\/\/\/\/\/\ */}
              <h1 className={SearchPlan_Styling.Styling5}>{data.name}</h1>
            </div>

            {/* /\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\\//\/\/\/\/\/\ */}
            {/* /\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\\//\/\/\/\/\/\ */}

            {data.input}
          </div>
        );
      })}

      {/* /\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\\//\/\/\/\/\/\ */}
      {/* /\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\\//\/\/\/\/\/\ */}

      <button className={SearchPlan_Styling.Styling6}>Search Plan</button>
    </section>
  );
}
