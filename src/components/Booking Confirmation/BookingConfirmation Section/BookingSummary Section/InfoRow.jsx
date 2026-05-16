import { motion } from "framer-motion";

const InfoRow = ({ label, value }) => {
  return (
    <motion.div className="font-semibold flex items-center justify-between py-2">
      <span className="">{label}</span>

      {/* ////////////////////////////////////////////////////////////// */}
      {/* ////////////////////////////////////////////////////////////// */}

      <span className="InfoRow_Value">{value}</span>
    </motion.div>
  );
};

export default InfoRow;
