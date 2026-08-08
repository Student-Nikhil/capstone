import { motion } from "framer-motion";

const CategoryCard = ({ category }) => {
  const Icon = category.icon;

  return (
    <motion.div
      whileHover={{
        y: -10,
        scale: 1.04,
      }}
      transition={{ duration: 0.25 }}
      className={`rounded-3xl bg-gradient-to-r ${category.color} p-8 text-white shadow-lg cursor-pointer`}
    >
      <Icon size={42} />

      <h3 className="mt-6 text-2xl font-bold">
        {category.title}
      </h3>

      <p className="mt-2 opacity-90">
        {category.products}
      </p>
    </motion.div>
  );
};

export default CategoryCard;