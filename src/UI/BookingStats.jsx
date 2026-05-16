//import React Icon
import { FaUsers, FaAward, FaGlobe, FaCheckCircle } from "react-icons/fa";

//import ReactBits
import CountUp from "../ReactBits/CountUp";

//import uuiDv4
import { v4 as uuiDv4 } from "uuid";

const BookingStats = ({ position, roundedButtonLeft }) => {
  //Start Data BookingStats (1)
  const stats = [
    {
      id: uuiDv4(),
      icon: <FaUsers className="text-3xl text-(--primary-color)  mx-auto" />,
      number: "100",
      label: "Happy Clients",
    },

    {
      id: uuiDv4(),
      icon: <FaAward className="text-3xl text-(--primary-color) mx-auto " />,
      number: "2",
      label: "Years Experience",
    },

    {
      id: uuiDv4(),
      icon: <FaGlobe className="text-3xl text-(--primary-color) mx-auto" />,
      number: "25",
      label: "Destinations",
    },

    {
      id: uuiDv4(),
      icon: (
        <FaCheckCircle className="text-3xl text-(--primary-color) mx-auto " />
      ),
      number: "300",
      label: "Bookings Completed",
    },
  ];

  /*===========================================================================
  Start Styling BookingStats
  =============================================================================*/
  const BookingStats_Styling = {
    Styling1: `BookingStats ${position} m-auto md:-bottom-18 -bottom-70  xl:w-[80%] sm:w-[90%] w-full rounded-tr-[100px] rounded-bl-[${roundedButtonLeft}] grid grid-cols-2 md:grid-cols-4 gap-y-10  justify-items-center items-center text-center py-12 bg-(--primary-color)`,

    ////////////////////////////////////////////////////////////////////////////////////
    ////////////////////////////////////////////////////////////////////////////////////

    Styling2: "lg:flex lg:items-center lg:gap-4",

    ////////////////////////////////////////////////////////////////////////////////////
    ////////////////////////////////////////////////////////////////////////////////////

    Styling3: "bg-white p-3 mb-2 rounded-full w-fit m-auto",

    ////////////////////////////////////////////////////////////////////////////////////
    ////////////////////////////////////////////////////////////////////////////////////

    Styling4: "text-3xl font-bold text-white",

    ////////////////////////////////////////////////////////////////////////////////////
    ////////////////////////////////////////////////////////////////////////////////////

    Styling5: "text-(--primary-pera)",
  };

  return (
    <section className={BookingStats_Styling.Styling1}>
      {stats.map((state) => {
        return (
          <div key={state.id} className={BookingStats_Styling.Styling2}>
            <section className={BookingStats_Styling.Styling3}>
              {state.icon}
            </section>

            {/* /\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\// */}
            {/* /\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\// */}

            <section>
              <h2 className={BookingStats_Styling.Styling4}>
                <CountUp
                  from={0}
                  to={state.number}
                  separator=","
                  direction="up"
                  duration={2}
                  className="count-up-text"
                  startCounting={false}
                />
                +
              </h2>
              {/* /\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\// */}
              {/* /\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\// */}
              <p className={BookingStats_Styling.Styling5}>{state.label}</p>
            </section>
          </div>
        );
      })}
    </section>
  );
};

export default BookingStats;
