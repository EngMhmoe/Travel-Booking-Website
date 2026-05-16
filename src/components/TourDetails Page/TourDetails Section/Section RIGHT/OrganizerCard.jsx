import { motion } from "framer-motion";

export default function OrganizerCard() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 100 }}
      whileInView={{ opacity: 10, y: 0 }}
      transition={{ duration: 4 }}
      className="bg-(--secondary-color) p-6 rounded-4xl shadow-lg shadow-red-200 border-2 border-black/5 space-y-5"
    >
      <h3 className="text-(--primary-color) text-2xl font-bold">
        Organized By
      </h3>

      <img
        src="https://i.pravatar.cc/100"
        className="w-25 h-25 rounded-full mx-auto mb-3"
      />

      <div className="flex flex-col justify-center items-center mt-4">
        <h4 className="font-semibold text-lg">Roltak Travel Agency</h4>
        <p className="mb-3">Member Since 2025</p>
        <button className="bg-(--primary-color2) text-white px-6 py-2 cursor-pointer rounded-2xl">
          Send Message
        </button>
      </div>
    </motion.div>
  );
}
