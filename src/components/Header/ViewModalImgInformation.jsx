//import React Icons
import { FiX } from "react-icons/fi";
import { FiLogOut } from "react-icons/fi";
import { FaRegUser } from "react-icons/fa";
import { RiDashboard3Line } from "react-icons/ri";
import { IoBagCheckOutline } from "react-icons/io5";
import { FaHistory } from "react-icons/fa";
import { IoSettingsOutline } from "react-icons/io5";

//import framer-motion
import { motion, AnimatePresence } from "framer-motion";

//import react-router-dom
import { Link, useNavigate } from "react-router-dom";

//
import { useEffect } from "react";

export default function ViewModalImgInformation({
  ViewModalImgInformationValue,
  setViewModalImgInformationValue,
}) {
  //
  const Data_Links = [
    {
      id: 1,
      name: "My Profile",
      icon: (
        <FaRegUser className="text-[18px] text-(--primary-color2) group-hover:text-white group-hover:ml-2 duration-800" />
      ),

      href: "MyProfile_Page",
    },

    {
      id: 2,
      name: "My DashBoard",
      icon: (
        <RiDashboard3Line className="text-[18px] text-(--primary-color2) group-hover:text-white group-hover:ml-2 duration-800" />
      ),

      href: "MyDashBoard_Page",
    },

    {
      id: 3,
      name: "My Booking",
      icon: (
        <IoBagCheckOutline className="text-[18px] text-(--primary-color2) group-hover:text-white group-hover:ml-2 duration-800" />
      ),
      href: "MyBooking_Page",
    },

    {
      id: 4,
      name: "Booking History",
      icon: (
        <FaHistory className="text-[18px] text-(--primary-color2) group-hover:text-white group-hover:ml-2 duration-800" />
      ),
      href: "MyBookingHistory_Page",
    },

    {
      id: 5,
      name: "MySettings_Page",
      icon: (
        <IoSettingsOutline className="text-[18px] text-(--primary-color2) group-hover:text-white group-hover:ml-2 duration-800" />
      ),
      href: "MySettings_Page",
    },
  ];

  //Navigate
  const Navigate = useNavigate();

  //
  useEffect(() => {
    window.onscroll = () => {
      if (scrollY >= 60.20000076293945) {
        setViewModalImgInformationValue(false);
        // alert();
      }
    };
  }, [ViewModalImgInformationValue]);

  return (
    <AnimatePresence>
      {ViewModalImgInformationValue && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 20 }}
          exit={{ opacity: 0 }}
          onClick={() => setViewModalImgInformationValue(false)}
          className="fixed inset-0 bg-black/90 z-999 flex items-center justify-center p-4"
        >
          <motion.div
            initial={{ y: 150, scale: 0.7 }}
            animate={{ y: 0, scale: 1 }}
            exit={{ y: 50, scale: 0.9 }}
            transition={{ duration: 1.2 }}
            className="bg-(--secondary-color) absolute top-43 shadow-lg shadow-red-400 rounded-3xl p-6 max-w-xl w-full"
          >
            {/* Header */}
            <div className="flex justify-between items-center mb-5">
              <section>
                <motion.h1
                  initial={{ y: 70, scale: 5 }}
                  animate={{ y: 0, scale: 1 }}
                  exit={{ y: 50, scale: 0.7 }}
                  transition={{ duration: 0.9 }}
                  className={"text-3xl font-bold text-(--primary-color2)"}
                >
                  <span className="text-5xl font-extrabold text-(--primary-color)">
                    T
                  </span>
                  <span className="text-(--primary-pera)">Trip</span>
                  <span className="text-green-700">e</span>lo
                </motion.h1>
              </section>

              {/* /////////////////////////////////////////////////////////////////////////////// */}
              {/* /////////////////////////////////////////////////////////////////////////////// */}

              {/* X Button */}
              <button
                onClick={() => setViewModalImgInformationValue(false)}
                className="group ms-auto w-10 h-10 rounded-xl text-(--primary-color2) bg-red-200 font-bold text-2xl cursor-pointer hover:bg-(--primary-color2) hover:text-white duration-1000 transition"
              >
                <motion.h1
                  initial={{ rotate: 0 }}
                  animate={{ rotate: 360 }}
                  transition={{ duration: 2 }}
                >
                  <FiX className="mx-auto group-hover:rotate-360 duration-1000" />
                </motion.h1>
              </button>
            </div>

            {/* /////////////////////////////////////////////////////////////////////////////// */}
            {/* /////////////////////////////////////////////////////////////////////////////// */}

            {/* Content */}
            <ul className="text-(--primary-pera) flex flex-col gap-4  p-2">
              {Data_Links.map((item) => (
                <li
                  key={item.id}
                  className="group hover:bg-(--primary-color) hover:text-white rounded-4xl duration-1000 p-2"
                >
                  <Link
                    to={`/${item.href}`}
                    className="flex items-center gap-2.5"
                  >
                    {item.icon}

                    {/* /\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\\//\/\/\/\/\/\ */}
                    {/* /\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\\//\/\/\/\/\/\ */}
                    <h1 className="text-xl">{item.name}</h1>
                  </Link>
                </li>
              ))}

              {/* /\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\\//\/\/\/\/\/\ */}
              {/* /\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\\//\/\/\/\/\/\ */}

              {/* Log Out */}
              <li className="group hover:bg-(--primary-color) hover:text-white rounded-4xl duration-1000 p-2">
                <button
                  onClick={() => {
                    localStorage.removeItem("token");
                    Navigate("/");
                    window.location.reload();
                  }}
                  className="flex items-center gap-2.5"
                >
                  <FiLogOut className="text-[18px] text-(--primary-color2) group-hover:text-white group-hover:ml-2 duration-800" />
                  {/* /\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\\//\/\/\/\/\/\ */}
                  {/* /\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\\//\/\/\/\/\/\ */}
                  <h1 className="text-xl">Log Out</h1>
                </button>
              </li>
            </ul>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
