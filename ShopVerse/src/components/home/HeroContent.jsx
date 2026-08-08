import { motion } from "framer-motion";
import { ArrowRight, ShoppingBag } from "lucide-react";

const HeroContent = () => {
  return (
    <motion.div
      initial={{ opacity: 0, x: -60 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.8 }}
      className="space-y-8"
    >
      <span className="inline-flex items-center rounded-full bg-blue-100 px-4 py-2 text-sm font-semibold text-blue-700">
        🔥 Biggest Sale of the Year
      </span>

      <h1 className="text-4xl font-extrabold leading-tight text-slate-900 sm:text-5xl lg:text-6xl">
        Discover Your
        <span className="block text-blue-600">
          Perfect Shopping Experience
        </span>
      </h1>

      <p className="max-w-xl text-lg leading-8 text-slate-600">
        Shop thousands of premium fashion, electronics, accessories and
        lifestyle products with exciting offers, secure payments and fast
        delivery.
      </p>

      <div className="flex flex-wrap gap-4">
        <button className="flex items-center gap-2 rounded-full bg-blue-600 px-8 py-4 font-semibold text-white transition hover:bg-blue-700">
          <ShoppingBag size={20} />
          Shop Now
        </button>

        <button className="flex items-center gap-2 rounded-full border border-slate-300 px-8 py-4 font-semibold transition hover:bg-slate-100">
          Explore
          <ArrowRight size={18} />
        </button>
      </div>

      <div className="grid grid-cols-3 gap-6 pt-6">
        <div>
          <h2 className="text-3xl font-bold text-slate-900">15K+</h2>
          <p className="text-slate-500">Products</p>
        </div>

        <div>
          <h2 className="text-3xl font-bold text-slate-900">12K+</h2>
          <p className="text-slate-500">Happy Customers</p>
        </div>

        <div>
          <h2 className="text-3xl font-bold text-slate-900">4.9★</h2>
          <p className="text-slate-500">Ratings</p>
        </div>
      </div>
    </motion.div>
  );
};

export default HeroContent;