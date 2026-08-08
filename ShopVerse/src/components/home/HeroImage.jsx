import { motion } from "framer-motion";
import heroImage from "../../assets/images/hero.png";
import FloatingCards from "./FloatingCards";

const HeroImage = () => {
  return (
    <motion.div
      initial={{ opacity: 0, x: 60 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.8 }}
      className="relative flex justify-center"
    >
      <div className="absolute h-80 w-80 rounded-full bg-blue-100 blur-3xl" />

      <img
        src={heroImage}
        alt="Hero Product"
        className="relative z-10 w-full max-w-md"
      />

      <FloatingCards />
    </motion.div>
  );
};

export default HeroImage;