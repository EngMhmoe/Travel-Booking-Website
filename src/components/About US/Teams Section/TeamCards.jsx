//import React Icons
import {
  FaFacebookF,
  FaTwitter,
  FaInstagram,
  FaLinkedinIn,
} from "react-icons/fa";

//import react-router-dom
import { Link } from "react-router-dom";

//import uuiDv4
import { v4 as uuiDv4 } from "uuid";

export default function TeamCards({ Data_TeamSection }) {
  //buttons that show up when FAB is open (1)
  const buttons = [
    {
      id: uuiDv4(),
      title: "FaFacebook",
      icon: <FaFacebookF />,
      href: "/",
    },

    {
      id: uuiDv4(),
      title: "FaTwitter",
      icon: <FaTwitter />,
      href: "/",
    },

    {
      id: uuiDv4(),
      title: "LinkedinIn",
      icon: <FaLinkedinIn />,
      href: "/",
    },

    {
      id: uuiDv4(),
      title: "Instagram",
      icon: <FaInstagram />,
      href: "/",
    },
  ];

  /*===========================================================================
  Start Styling HomePage (2)
  =============================================================================*/
  const HomePage_Styling = {
    Styling1:
      "grid sm:grid-cols-2 xl:grid-cols-4 justify-items-center gap-10 mt-20",

    ////////////////////////////////////////////////////////////////////////////////////
    ////////////////////////////////////////////////////////////////////////////////////

    Styling2: "text-center group transition duration-1000 group",

    ////////////////////////////////////////////////////////////////////////////////////
    ////////////////////////////////////////////////////////////////////////////////////

    Styling3: "relative w-70 h-70 mx-auto",

    ////////////////////////////////////////////////////////////////////////////////////
    ////////////////////////////////////////////////////////////////////////////////////

    Styling4:
      "bg-white shadow-lg border w-full border-black/5 rounded-full py-4 px-7 relative flex justify-between items-center",

    ////////////////////////////////////////////////////////////////////////////////////
    ////////////////////////////////////////////////////////////////////////////////////

    Styling5: "flex flex-col text-start",

    ////////////////////////////////////////////////////////////////////////////////////
    ////////////////////////////////////////////////////////////////////////////////////

    Styling6: "text-lg text-(--primary-pera) font-bold",

    ////////////////////////////////////////////////////////////////////////////////////
    ////////////////////////////////////////////////////////////////////////////////////

    Styling7: "text-(--primary-color) text-md mt-1",

    ////////////////////////////////////////////////////////////////////////////////////
    ////////////////////////////////////////////////////////////////////////////////////

    Styling8: "fab absolute top-0",

    ////////////////////////////////////////////////////////////////////////////////////
    ////////////////////////////////////////////////////////////////////////////////////

    Styling9:
      "btn btn-lg btn-circle btn-success bg-(--primary-color) border-0 text-white shadow shadow-white hover:bg-(--primary-pera) duration-1000 group-hover:bg-(--primary-pera)",

    ////////////////////////////////////////////////////////////////////////////////////
    ////////////////////////////////////////////////////////////////////////////////////

    Styling10:
      "btn btn-lg btn-circle bg-(--primary-color) text-white hover:bg-(--primary-pera) duration-1000 border-0",
  };

  return (
    <div className={HomePage_Styling.Styling1}>
      {Data_TeamSection.map((member) => (
        <div key={member.id} className={HomePage_Styling.Styling2}>
          {/* Image */}
          <div className={HomePage_Styling.Styling3}>
            <img
              src={member.image}
              alt={member.name}
              className="w-full h-full object-cover rounded-full border-4 border-white shadow-lg group-hover:scale-105 transition duration-1000"
            />
          </div>

          {/* /\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\// */}
          {/* /\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\// */}

          {/* Info */}
          <div className={HomePage_Styling.Styling4}>
            <div className={HomePage_Styling.Styling5}>
              <h3 className={HomePage_Styling.Styling6}>{member.name}</h3>
              {/* /\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\// */}
              {/* /\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\// */}
              <p className={HomePage_Styling.Styling7}>{member.role}</p>
            </div>

            {/* /\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\// */}
            {/* /\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\// */}

            <div className={HomePage_Styling.Styling8}>
              <div tabIndex={1} className={HomePage_Styling.Styling9}>
                T
              </div>

              {/* /\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\// */}
              {/* /\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\// */}

              {/* buttons that show up when FAB is open */}
              {buttons.map((btn) => {
                return (
                  <Link to={btn.href} key={btn.id}>
                    <button className={HomePage_Styling.Styling10}>
                      {btn.icon}
                    </button>
                  </Link>
                );
              })}
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
