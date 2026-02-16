import { motion } from "motion/react";
const Card = () => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 1 }}
      className="w-80 p-5 bg-white rounded-xl shadow-md"
    >
      Card
    </motion.div>
  );
};

export default Card;
