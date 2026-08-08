import { motion } from "framer-motion";

const FloatingCards = () => {
  return (
    <>
      <motion.div
        animate={{ y: [-8, 8, -8] }}
        transition={{ repeat: Infinity, duration: 4 }}
        className="absolute left-0 top-16 rounded-2xl bg-white p-4 shadow-xl"
      >
        <p className="text-sm font-semibold">🚚 Free Shipping</p>
      </motion.div>

      <motion.div
        animate={{ y: [8, -8, 8] }}
        transition={{ repeat: Infinity, duration: 5 }}
        className="absolute right-0 bottom-16 rounded-2xl bg-white p-4 shadow-xl"
      >
        <p className="text-sm font-semibold">🔥 Up to 50% OFF</p>
      </motion.div>
    </>
  );
};

export default FloatingCards;