import { motion } from "framer-motion";

//import Lottie animations
import Lottie from "lottie-react";
import groovyWalkAnimation from "../../../../../public/animations/Check okey done.json";

//import React Icon
import { FaArrowRight } from "react-icons/fa";

const SuccessSection = () => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 150 }}
      animate={{ opacity: 30, y: 0 }}
      transition={{ duration: 1.5 }}
      className="bg-(--secondary-color) sm:rounded-[80px] rounded-4xl shadow-xl shadow-orange-500/50 sm:p-10 py-8 px-3 sm:border-20 border-10 border-dashed border-orange-500/25 text-center"
    >
      <motion.div
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ delay: 0, type: "spring", stiffness: 15 }}
        className="flex justify-center"
      >
        <Lottie
          animationData={groovyWalkAnimation}
          className="sm:w-55 w-30"
          // loop={false}
        />
      </motion.div>

      {/* ////////////////////////////////////////////////////////////// */}
      {/* ////////////////////////////////////////////////////////////// */}

      <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold mt-3 text-(--primary-color)">
        Your Booking Is Confirmed
      </h1>

      {/* ////////////////////////////////////////////////////////////// */}
      {/* ////////////////////////////////////////////////////////////// */}

      <p className="mt-5 max-w-4xl sm:text-2xl text-xl font-semibold mx-auto">
        Thank you for booking with us. Your reservation has been completed
        successfully.
      </p>

      {/* ////////////////////////////////////////////////////////////// */}
      {/* ////////////////////////////////////////////////////////////// */}

      <motion.button
        whileHover={{ scale: 1.07 }}
        whileTap={{ scale: 0.95 }}
        className="m-auto group bg-(--primary-color) hover:bg-(--primary-pera) text-white sm:px-8 p-4 rounded-full rounded-bl-none cursor-pointer font-semibold
            flex items-center text-lg justify-center gap-3 duration-1000 transition mt-10"
      >
        Explore More Services
        {/* //////////////////////////////////////////////////////////////// */}
        {/* //////////////////////////////////////////////////////////////// */}
        <div className="bg-white p-0.5 rounded-full">
          <FaArrowRight className="duration-1000 text-(--primary-color) group-hover:scale-115 group-hover:-rotate-90" />
        </div>
      </motion.button>
    </motion.div>
  );
};

export default SuccessSection;
