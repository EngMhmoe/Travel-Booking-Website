//import React Icons
import { FiX } from "react-icons/fi";

//import framer-motion
import { motion, AnimatePresence } from "framer-motion";

//import react-router-dom
import { Link } from "react-router-dom";

//import Components
import IsTokenTopNavBar from "./IsTokenTopNavBar";
import LinksSocialMedia from "../../UI/LinksSocialMedia";

export default function ViewModalDetails({
  Data_TopNavBar,
  Data_HeaderNavBar,
  HeaderNavBarStyle,
  Component_selectedLang,
  Component_MdLightMode,
  //////////////////////
  ViewModalDetailsValue,
  setViewModalDetails,
}) {
  return (
    <AnimatePresence>
      {ViewModalDetailsValue && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 20 }}
          exit={{ opacity: 0 }}
          onClick={() => setViewModalDetails(false)}
          className="fixed inset-0 bg-black/85 z-50 flex items-center justify-center p-4"
        >
          <motion.div
            initial={{ y: 150, scale: 0.7 }}
            animate={{ y: 0, scale: 1 }}
            exit={{ y: 50, scale: 0.9 }}
            transition={{ duration: 1.2 }}
            className="bg-(--secondary-color) absolute top-25 shadow-lg shadow-red-400 rounded-3xl p-6 max-w-xl w-full"
          >
            {/* Header */}
            <div className="flex justify-between items-center mb-5">
              <section
                className={
                  HeaderNavBarStyle ? "md:flex hidden" : "md:flex hidden"
                }
              >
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

              {/* Section Left */}
              <section
                className={
                  HeaderNavBarStyle
                    ? "md:hidden flex gap-4 col-span-2 items-center md:col-span-4 lg:col-span-6 cursor-pointer"
                    : "md:hidden flex gap-4 col-span-2 items-center md:col-span-4 lg:col-span-6 cursor-pointer"
                }
              >
                <LinksSocialMedia
                  LinksSocialMedia_Styling={
                    "transition-colors duration-1000 text-(--primary-color2) bg-red-100 cursor-pointer  border border-black/5 hover:bg-(--primary-color2) hover:text-white   p-1.5 rounded-full text-xl"
                  }
                />
              </section>

              {/* /////////////////////////////////////////////////////////////////////////////// */}
              {/* /////////////////////////////////////////////////////////////////////////////// */}

              {/* X Button */}
              <button
                onClick={() => setViewModalDetails(false)}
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
            <div className="space-y-4 font-semibold text-(--primary-pera)">
              <section className="flex flex-wrap  gap-y-9 items-center justify-between sm:pt-0 pt-3">
                <section
                  className={
                    "md:hidden font-bold duration-1000 hover:text-(--primary-color) text-black focus:text-(--primary-color) focus:outline-none focus-visible:outline-none  flex items-center gap-9"
                  }
                >
                  {/* Selected Lang */}
                  <div className={"shadow-lg shadow-black"}>
                    {Component_selectedLang}
                  </div>

                  {/* /\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\\//\/\/\/\/\/\ */}
                  {/* /\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\\//\/\/\/\/\/\ */}

                  {/* Dark && Light Mode */}
                  <div
                    className={
                      "shadow-lg shadow-black cursor-pointer transition-colors duration-1000 text-(--primary-color) bg-white  border-white/30 p-1.5 rounded-full text-xl"
                    }
                  >
                    {Component_MdLightMode}
                  </div>
                </section>

                {/* /////////////////////////////////////////////////////////////////////////////// */}
                {/* /////////////////////////////////////////////////////////////////////////////// */}

                <div className={"md:hidden"}>
                  <IsTokenTopNavBar
                    Links_LoginANDSignUP={Data_TopNavBar.Links_LoginANDSignUP}
                  />
                </div>
              </section>

              {/* /////////////////////////////////////////////////////////////////////////////// */}
              {/* /////////////////////////////////////////////////////////////////////////////// */}

              <ul className="text-(--primary-pera) grid md:grid-cols-2 grid-cols-3 items-center w-full">
                {/* Links */}
                {Data_HeaderNavBar.Links_HeaderNavBar.map((link) => {
                  return (
                    <li key={link.id} className={"flex items-stretch my-6"}>
                      <Link
                        to={link.href}
                        className={
                          HeaderNavBarStyle
                            ? "relative  group flex items-center gap-2 py-0 transition-colors duration-1000 hover:text-(--primary-color) lg:text-blue-950  font-bold focus:text-(--primary-color) focus:outline-none focus-visible:outline-none lg:px-5"
                            : "relative group  flex items-center gap-2 py-0 transition-colors duration-1000 hover:text-(--primary-color) lg:text-white font-bold focus:text-(--primary-color) focus:outline-none focus-visible:outline-none lg:px-5"
                        }
                      >
                        <span>{link.name}</span>

                        {/* \/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\ */}
                        {/* \/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\ */}

                        <span
                          className={
                            "absolute left-0  bottom-0 w-0 h-0.5 bg-(--primary-color2) transition-all duration-1000 group-hover:w-full"
                          }
                        ></span>
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
