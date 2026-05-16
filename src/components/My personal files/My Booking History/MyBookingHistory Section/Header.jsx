//import framer-motion
import { motion } from "framer-motion";

//import React Icons
import { FiShoppingBag } from "react-icons/fi";

export default function Header({ orders }) {
  return (
    <div className="flex flex-wrap items-center  justify-between gap-4 mb-9">
      <div>
        <h2 className="text-4xl md:text-3xl font-bold text-(--primary-color)">
          Booking History
        </h2>

        {/* ////////////////////////////////////////////////////////////// */}
        {/* ////////////////////////////////////////////////////////////// */}

        <p className="mt-1">Manage all your reservations professionally</p>
      </div>

      {/* ////////////////////////////////////////////////////////////// */}
      {/* ////////////////////////////////////////////////////////////// */}

      <motion.div
        whileHover={{ scale: 1.04 }}
        transition={{ duration: 0.5 }}
        className="flex items-center gap-2 w-fit ms-auto bg-red-500/20 text-(--primary-color2)  px-4 py-1.5 rounded-4xl rounded-bl-none font-semibold"
      >
        <FiShoppingBag />
        {orders.length} Orders
      </motion.div>
    </div>
  );
}
