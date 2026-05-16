//import React Icons
import { FaPhoneAlt, FaEnvelope, FaMapMarkerAlt } from "react-icons/fa";

//import uuiDv4
import { v4 as uuiDv4 } from "uuid";

const FooterTop = () => {
  //Data Personal
  const Data_Personal = [
    {
      id: uuiDv4(),
      icon: <FaPhoneAlt className="text-(--primary-color)" />,
      title: "+20 100 456 789",
    },
    {
      id: uuiDv4(),
      icon: <FaMapMarkerAlt className="text-(--primary-color)" />,
      title: "Alexandria, Abu Qir",
    },
    {
      id: uuiDv4(),
      icon: <FaEnvelope className="text-(--primary-color)" />,
      title: "support@tripelo.com",
    },
  ];

  ////////////////////////////////////////////////////////////////////////////////////
  ////////////////////////////////////////////////////////////////////////////////////

  //Start Styling FooterTop
  const FooterTop_Styling = {
    Styling1: "text-4xl font-bold text-white mb-5",

    ////////////////////////////////////////////////////////////////////////////////////
    ////////////////////////////////////////////////////////////////////////////////////

    Styling2: "text-(--primary-color)",

    ////////////////////////////////////////////////////////////////////////////////////
    ////////////////////////////////////////////////////////////////////////////////////

    Styling3: "text-gray-300 mb-6 leading-relaxed",

    ////////////////////////////////////////////////////////////////////////////////////
    ////////////////////////////////////////////////////////////////////////////////////

    Styling4: "space-y-3 text-white",

    ////////////////////////////////////////////////////////////////////////////////////
    ////////////////////////////////////////////////////////////////////////////////////

    Styling5: "flex items-center gap-3",
  };

  return (
    <section>
      <h2 className={FooterTop_Styling.Styling1}>
        <span className={FooterTop_Styling.Styling2}>Trip</span>elo
      </h2>

      {/* /\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\\//\/\/\/\/\/\ */}
      {/* /\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\\//\/\/\/\/\/\ */}

      <p className={FooterTop_Styling.Styling3}>
        Explore the world with Tripelo. Discover the best tours, hotels,
        transports, and restaurants for unforgettable trips.
      </p>

      {/* /\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\\//\/\/\/\/\/\ */}
      {/* /\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\\//\/\/\/\/\/\ */}

      <div className={FooterTop_Styling.Styling4}>
        {Data_Personal.map((item) => {
          return (
            <div key={item.id} className={FooterTop_Styling.Styling5}>
              {item.icon}

              {/* /\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\\//\/\/\/\/\/\ */}
              {/* /\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\\//\/\/\/\/\/\ */}

              {item.title}
            </div>
          );
        })}
      </div>
    </section>
  );
};

export default FooterTop;
