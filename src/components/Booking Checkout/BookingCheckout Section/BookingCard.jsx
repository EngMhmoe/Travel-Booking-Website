// import { motion } from "framer-motion";

// const BookingCard = ({ item }) => {
//   return (
//     <motion.div
//       whileHover={{ y: -5, scale: 1.02 }}
//       className="bg-white rounded-2xl shadow-lg overflow-hidden"
//     >
//       <img
//         src={item.image}
//         alt={item.title}
//         className="w-full h-36 object-cover"
//       />

//       <div className="p-4">
//         <h3 className="font-bold text-lg">{item.title}</h3>

//         <p className="text-sm text-gray-500 mt-1">{item.desc}</p>

//         <p className="mt-3 text-emerald-600 font-bold">${item.price}</p>
//       </div>
//     </motion.div>
//   );
// };

// export default BookingCard;

// ==========================================
// src/components/summary/BookingCard.jsx
// ==========================================

import { motion } from "framer-motion";

const BookingCard = ({ item }) => {
  return (
    <motion.div
      whileHover={{ y: -5 }}
      className="bg-white rounded-2xl overflow-hidden shadow-lg"
    >
      <img src={item.image} className="h-32 w-full object-cover" />

      <div className="p-4">
        <h3 className="font-bold">{item.title}</h3>

        <p className="text-sm text-gray-500">{item.desc}</p>

        <p className="mt-2 text-emerald-600 font-bold">${item.price}</p>
      </div>
    </motion.div>
  );
};

export default BookingCard;
