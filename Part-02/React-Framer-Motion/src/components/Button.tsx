import { motion } from "motion/react";

const Button = () => {
  return (
    <div className="h-screen flex items-center justify-center bg-slate-100 w-screen">
      <motion.button
        className="px-4 py-2 rounded-xl text-lg cursor-pointer bg-black text-white"
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
        transition={{ type: "spring", stiffness: 300 }}
      >
        Click Me
      </motion.button>
    </div>
  );
};

export default Button;
