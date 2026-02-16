import { motion } from "motion/react";
const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2,
    },
  },
};
const item = {
  hidden: { opacity: 0, y: 40 },
  show: { opacity: 1, y: 0 },
};

const Variant = () => {
  return (
    <motion.ul
      variants={container}
      initial={"hidden"}
      animate="show"
      className="space-y-4"
      transition={{ duration: 5, delay: 0.5, }} 
    >
      {[1, 2, 3].map((i, index) => {
        return (
          <motion.li
            variants={item}
            key={index}
            className="bg-slate-200 rounded-b-lg shadow"
          >
            item:{i}
          </motion.li>
        );
      })}
    </motion.ul>
  );
};

export default Variant;
