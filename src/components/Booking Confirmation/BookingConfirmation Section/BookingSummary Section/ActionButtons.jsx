import { motion } from "framer-motion";

//import React Icons
import { FaPrint, FaTimesCircle } from "react-icons/fa";

const ActionButtons = () => {
  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="flex flex-col sm:flex-row gap-4 justify-center mt-15">
      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        transition={{ duration: 0.5 }}
        onClick={handlePrint}
        className="bg-green-600 text-white px-8 py-4 rounded-full font-semibold flex items-center justify-center gap-2 cursor-pointer"
      >
        <FaPrint /> Print Booking{" "}
      </motion.button>
      {/* ////////////////////////////////////////////////////////////// */}
      {/* ////////////////////////////////////////////////////////////// */}
      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        transition={{ duration: 0.5 }}
        className="bg-(--primary-color2) text-white px-8 py-4 rounded-full font-semibold flex items-center justify-center gap-2 cursor-pointer"
      >
        {" "}
        <FaTimesCircle /> Cancel Booking{" "}
      </motion.button>{" "}
    </div>
  );
};
export default ActionButtons;
