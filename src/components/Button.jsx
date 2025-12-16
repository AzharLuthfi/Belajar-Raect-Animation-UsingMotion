import { motion } from "motion/react";

function Button({ children, stiffness = 300, damping = 15 }) {
  return (
    <>
      <motion.button
        whileHover={{ scale: 1.2, y: -5 }}
        whileTap={{ scale: 0.9, y: 1 }}
        transition={{ type: "spring", stiffness, damping }}
      >
        {children}
      </motion.button>
    </>
  );
}

export default Button;
