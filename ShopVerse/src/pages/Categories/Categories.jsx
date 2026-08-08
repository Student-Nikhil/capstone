import { motion } from "framer-motion";
import { Link } from "react-router-dom";

import {
  Shirt,
  Smartphone,
  Gem,
  Laptop,
  Watch,
  ShoppingBag,
  Home,
  Sparkles,
} from "lucide-react";

import Container from "../../components/common/Container";

const categories = [
  {
    title: "Men's Clothing",
    icon: Shirt,
    color: "bg-blue-100 text-blue-600",
    products: "120+ Products",
  },
  {
    title: "Women's Clothing",
    icon: ShoppingBag,
    color: "bg-pink-100 text-pink-600",
    products: "150+ Products",
  },
  {
    title: "Electronics",
    icon: Smartphone,
    color: "bg-green-100 text-green-600",
    products: "200+ Products",
  },
  {
    title: "Jewellery",
    icon: Gem,
    color: "bg-yellow-100 text-yellow-600",
    products: "90+ Products",
  },
  {
    title: "Laptops",
    icon: Laptop,
    color: "bg-purple-100 text-purple-600",
    products: "60+ Products",
  },
  {
    title: "Watches",
    icon: Watch,
    color: "bg-red-100 text-red-600",
    products: "85+ Products",
  },
  {
    title: "Home Essentials",
    icon: Home,
    color: "bg-orange-100 text-orange-600",
    products: "140+ Products",
  },
  {
    title: "New Arrivals",
    icon: Sparkles,
    color: "bg-indigo-100 text-indigo-600",
    products: "75+ Products",
  },
];

const Categories = () => {
  return (
    <section className="min-h-screen bg-slate-50 pt-32 pb-20">
      <Container>
        {/* Hero */}

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mb-16 text-center"
        >
          <h1 className="text-5xl font-bold text-slate-900">
            Shop by Categories
          </h1>

          <p className="mx-auto mt-6 max-w-2xl text-lg text-slate-600">
            Discover premium products across multiple categories.
            Find fashion, electronics, accessories, lifestyle
            essentials, and much more.
          </p>
        </motion.div>

        {/* Categories */}

        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {categories.map((category, index) => {
            const Icon = category.icon;

            return (
              <motion.div
                key={category.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.4,
                  delay: index * 0.08,
                }}
                viewport={{ once: true }}
                whileHover={{
                  y: -10,
                  scale: 1.03,
                }}
                className="rounded-3xl bg-white p-8 shadow-sm transition hover:shadow-xl"
              >
                <div
                  className={`mb-6 flex h-16 w-16 items-center justify-center rounded-2xl ${category.color}`}
                >
                  <Icon size={32} />
                </div>

                <h2 className="text-2xl font-bold">
                  {category.title}
                </h2>

                <p className="mt-3 text-slate-500">
                  {category.products}
                </p>

                <Link
                  to="/shop"
                  className="
                    mt-8
                    inline-block
                    rounded-xl
                    bg-blue-600
                    px-6
                    py-3
                    font-semibold
                    text-white
                    transition
                    hover:bg-blue-700
                  "
                >
                  Explore
                </Link>
              </motion.div>
            );
          })}
        </div>

        {/* Bottom CTA */}

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          viewport={{ once: true }}
          className="mt-20 rounded-3xl bg-blue-600 p-14 text-center text-white"
        >
          <h2 className="text-4xl font-bold">
            Can't Decide?
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-blue-100">
            Browse our complete collection of premium products
            carefully selected for quality, style, and value.
          </p>

          <Link
            to="/shop"
            className="
              mt-8
              inline-block
              rounded-xl
              bg-white
              px-8
              py-4
              font-semibold
              text-blue-600
              transition
              hover:scale-105
            "
          >
            Browse All Products
          </Link>
        </motion.div>
      </Container>
    </section>
  );
};

export default Categories;